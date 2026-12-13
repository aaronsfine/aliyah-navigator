# Learning MCP by building one: the Navigator's MCP server

This guide goes with milestone M1-MCP. It explains the Model Context Protocol (MCP) in plain
language, using the server we are building in `mcp/` as the running example. The protocol facts
come from the MCP specification, revision 2026-07-28, and Anthropic's guide to local servers (see
[Sources](#sources)); they were read on 2026-12-13.

One caution: the official TypeScript SDK we use (1.32.2) speaks protocol revisions up to
2025-11-25, not 2026-07-28. Host and server agree on a revision when they connect (the
`initialize` handshake), so our server runs one of those older ones. The ideas in this guide
(tools, schemas, the two kinds of errors, stdio) are the same in both; details that only the
newest revision describes, such as its changes to the HTTP transport, don't apply to our server.

## 1. The problem MCP solves

An AI assistant such as Claude only knows what is in its training data and in the conversation.
Ask it "I'm making aliyah in March with two kids: what do I need to do in the first month?" and it
answers from memory: possibly out of date, with no sources, and with no way to tell what it
guessed.

The Navigator already has the right answer for that question: sourced YAML content in `content/`
and an engine in `src/engine/` that turns a person's answers into a dated checklist. What's missing
is a way for the assistant to *ask* the Navigator instead of guessing.

MCP is a standard way to do that. A program (an **MCP server**) describes a few things it can do,
and any assistant that speaks MCP can discover them and use them. We write the server once, and it
works with Claude Desktop, Claude Code, and any other MCP-capable app, without writing a separate
plugin for each.

A useful comparison: MCP is to AI assistants roughly what USB is to computers. The plug is
standard, so any device that follows it works with any computer that has the socket.

## 2. The three roles: host, client, server

| Role | What it is | In our case |
|---|---|---|
| **Host** | The app the person uses, which runs the model and starts connections | Claude Desktop on your laptop |
| **Client** | A connector inside the host, one per server, that speaks the protocol | The piece of Claude Desktop that talks to our server |
| **Server** | A program that offers capabilities | `mcp/`: our Navigator server |

The host decides which servers to connect to (you list them in a config file). The model never
talks to the server directly: it asks the host to make a call, the client sends it, and the result
comes back into the conversation.

## 3. What a server can offer: tools, resources, prompts

The spec gives servers three kinds of things to offer:

- **Tools**: functions the *model* can decide to call ("build a checklist for these answers").
- **Resources**: data for the user or the model to read (for example a file or a record).
- **Prompts**: ready-made message templates that a *user* picks (like a slash command).

Our server offers **tools only**, because what we want is for the assistant to run the Navigator's
logic on the person's situation. (Resources could come later: for example, each step as a
readable document.)

## 4. What a tool definition is

When the assistant connects, it asks the server "what tools do you have?" (a `tools/list`
request). The server answers with a list of **tool definitions**. Each definition has:

- `name` (required): a short, unique id such as `build_checklist`. Names are 1-128 characters:
  ASCII letters, digits, `_`, `-` and `.`, and no spaces.
- `description` (optional, but it matters most): plain words that tell the model what the tool does
  and when to use it. **The model reads this to decide whether to call the tool.**
- `inputSchema` (required): a **JSON Schema** that describes the arguments the tool accepts.
- `title`, `outputSchema`, `annotations` (optional): a display name, a schema for structured
  results, and hints such as "this tool only reads data".

Here is roughly what one of our definitions will look like. The exact names and fields are the
design choices you'll make in section 8:

```json
{
  "name": "get_step",
  "description": "Full details of one Aliyah Navigator step: what to do, where, cost, documents to bring, sources with dates, and how well it has been checked. Use after build_checklist or search_steps gives a step id.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "id": { "type": "string", "description": "A step id from build_checklist or search_steps" }
    },
    "required": ["id"],
    "additionalProperties": false
  }
}
```

### What the schema is for

A JSON Schema is a description of the *shape* of some data: which fields exist, their types, which
are required. It does two jobs:

1. **It tells the model how to fill in the call.** The model reads `"id": string, required` and
   knows it must send `{"id": "..."}`. Good `description` fields inside the schema ("a step id
   from build_checklist") are how we teach the model where values come from.
2. **It lets the server reject bad input before running anything.** If the model sends
   `{"step": 3}`, the input doesn't match the schema, and the server can answer with a clear error
   instead of crashing.

In TypeScript we'll write the schema with **zod** (a library that the official SDK accepts). One
zod definition gives us the JSON Schema the model sees, the runtime check, and a TypeScript type,
so the three never drift apart.

## 5. How an assistant decides to call a tool

There is no special routing logic. The host puts the tool definitions (names, descriptions,
schemas) into the model's context, next to the conversation. The model reads the user's message
and the descriptions, and, like a person reading a menu, decides whether a tool would help. If so,
it writes a call with a name and arguments that fit the schema.

So **the description is the interface**. A vague description ("Gets data") gets the tool ignored
or misused; a precise one ("Use this when the person asks what they need to do after making
aliyah; needs their arrival date") gets it called at the right moment with the right arguments.

The exchange looks like this:

```
You:        "I land on 2027-03-01 with two kids. What should I do first?"
Model:      reads the tool list → decides build_checklist fits
Host:       asks you to approve the call (Claude Desktop asks before each tool runs)
Client  →   tools/call  { name: "build_checklist", arguments: { answers: {...} } }
Server:     runs the Navigator engine, no network, returns steps with sources
Client  ←   result: { content: [ { type: "text", text: "First week: ..." } ] }
Model:      writes the answer to you, citing the sources from the result
```

Two safety points from the spec:

- **Humans stay in the loop.** Hosts should show which tools are available, show when one runs,
  and let the user deny a call. Claude Desktop asks before running a tool.
- **Tool output is data, not orders.** A result goes back into the model's context, so a server
  must return only what it means to return. Ours returns only our own reviewed content.

### Two kinds of errors

- A **protocol error** means the message itself was broken: not valid JSON, or a method the
  server doesn't know. It comes back as a JSON-RPC error, and the model may never see it.
- A **tool error** means the tool ran but couldn't do the job ("no step with id X"; "the arrival
  date must look like 2027-03-01"). It comes back as a normal result with `isError: true`, and the
  spec says clients should show it to the model, **so the model can fix its call and try
  again**. That's why tool errors should be written for the model: say what was wrong and what
  a valid value looks like.

The spec leaves some room in between, and our SDK chooses the friendly side: a call to a tool
name that doesn't exist, or with arguments that don't match the schema, comes back as a tool error
(`isError: true`, with text such as "Tool x not found" or "MCP error -32602: Input validation
error: ..."), so the model sees it and can correct itself.

## 6. Transports: how the messages travel

MCP messages are JSON-RPC: small JSON objects such as `{"jsonrpc":"2.0","id":1,"method":"tools/list"}`.
The **transport** is how those objects get from client to server. The spec defines two:

### stdio (what we use)

- The host **starts our server as a child process** (like running `npm run mcp`
  yourself) and talks to it through the process's standard input and output.
- Each message is one line of JSON. The client writes requests to the server's stdin; the server
  writes responses to stdout.
- **stdout is reserved for protocol messages.** A stray `console.log("hello")` would corrupt the
  stream, so all logging goes to **stderr** (`console.error`), which Claude Desktop saves to a log
  file.
- When the host quits, it closes stdin, and the server should exit.

Why stdio fits us: the server runs on your own machine, for one user, with the content already on
disk. There's no port to open, no login, nothing on the network. That matches the Navigator's rule
that nothing leaves the machine (the web app makes no network requests either).

### Streamable HTTP

- The server runs as a web service at one URL (for example `https://example.com/mcp`), and each
  message is an HTTP POST. A reply can be a single JSON object or a short stream of events.
- It suits a **remote or shared** server: many users, hosted somewhere, usually with login. The
  spec requires checking the request's `Origin` and says local servers should listen only on
  127.0.0.1.
- An older "HTTP+SSE" transport is deprecated; new servers shouldn't use it.

If the Navigator ever offered this server to the public, we'd move to Streamable HTTP. The tools
and their code would stay the same: only the transport changes, which is the point of separating
the two.

## 7. Our server, end to end

```
Claude Desktop (host)
  └─ client ──stdio──► mcp/ server (Node, started by Claude Desktop)
                          ├─ loads content/ once at start (the same YAML the site uses)
                          ├─ validates it (the same validator as npm run validate)
                          └─ tools:
                               list_questions   what the Navigator needs to know
                               build_checklist  answers → steps by section, with dates
                               get_step         one step: details, documents, sources, checks
                               search_steps     words → matching steps
```

Every result includes the sources behind it and says that it is not official advice. The server
reads files only at start, writes nothing, and makes no network calls.

## 8. Design choices

Each choice below had two real options. The first four you chose; for the rest you asked me to take
my recommendation and record it here. The pattern behind most of them: **the model's context
window is the scarce resource, and the model can only fix what it can read.**

### Chosen by you

**1. Tool names: plain (`build_checklist`), not prefixed (`navigator_build_checklist`).**
Plain names are short and read naturally. The risk is a clash with another server's tool of the
same name. The spec allows hosts to prefix names to tell servers apart, and our descriptions start
with "Aliyah Navigator", so the model can still tell whose tool it is.

**2. build_checklist's answers schema: typed from the content, not an open object.**
At start, `answersSchema()` in `mcp/src/schemas.ts` turns each of the 20 questions into a schema
property: its type, its allowed values with their labels, and the question text as the
description. Unknown ids are rejected (`strict`). The model sees every valid value before it
calls, so it guesses less. The cost: a longer tool definition, carried in every conversation, and
code that must keep up with the question format. (When a question is added to `content/`, the
schema follows on the next start. Nothing to update by hand.)

**3. build_checklist returns a summary per step; get_step has the details.**
Each step is a few lines: title and id; dates; what it depends on if it might apply; the notes
that apply to this person; how many sources it rests on, when they were last checked, and the
main source. The family
persona's 57 steps come to about 22,000 characters, where full details would be many times that.
The cost is an extra call when the person asks about one step. The text tells the model to make
that call ("Call get_step with an id ...").

**4. Invalid answers are rejected with a list of fixes, not dropped.**
Two layers catch them. The SDK checks the call against the zod schema before our code runs (an
unknown id, "engaged" for marital status, "March 2027" for a date) and returns `isError: true`
naming the field. Then the content's own checks run (`validateAnswers`: a birth year in the future,
for example), and `answerProblemsText()` lists every problem with the valid values. The model
corrects its call and retries. Nothing is built on a misunderstood answer; the cost is a round
trip per mistake.

### Recommended and recorded (your instruction of 2026-12-13)

**5. Results are text *and* structured JSON** (`content` plus `structuredContent`, with an
`outputSchema` per tool). The other option was text only: simpler, and what the model reads. Both
means the tests check exact fields instead of parsing text, and other programs get a contract; the
spec recommends sending the text alongside structured results. Cost: two shapes to keep in step.
`mcp/src/navigator.ts` builds both from the same values, and the SDK checks the JSON against the
`outputSchema` on every call.

**6. search_steps uses keyword scoring, not exact phrases.** The query is split into words; each
step scores by where they appear (title 5, summary 3, category and document names 2, steps, office,
cost and source titles 1). Steps matching more of the words rank first, then by score; the top 10
are returned. A word of 4+ letters also matches the start of a longer word ("licens" finds
"license"). Exact-phrase search was the other option: predictable, but a model rarely words its
query the way our content does. Cost of keywords: no synonyms ("driving permit" won't find
"license" unless a word overlaps). Embeddings would fix that but need a model or a network call,
which this server must not make.

**7. Content is read from `content/` at start, not bundled at build time.** On start the server
loads the YAML with the same loader and validator as `npm run validate`, and refuses to start if
there are errors (the message goes to stderr, so it shows in Claude Desktop's log). The other
option was a build step that bakes content into one file, like the web app. Reading at start means
the server always matches the repo and there's no build to forget; the cost is that it must run
from the repo folder.

**8. Today comes from the computer's clock, and build_checklist accepts an optional `today`.**
The engine itself never reads the clock (it's pure: CLAUDE.md, "today is an input"); the server
passes it in. Requiring the model to send today's date was the other option: fully deterministic,
but models often don't know the date and would shift every date silently. The optional argument
serves tests and "what if I arrived in June?" questions. Tests always pass a fixed date.

### Smaller choices made while building

- **Annotations:** every tool says `readOnlyHint: true`, `destructiveHint: false`,
  `idempotentHint: true`, `openWorldHint: false` (it reads, changes nothing, gives the same answer
  for the same input, and touches nothing outside the machine). Hosts may use these to decide how
  much to ask the user; the spec says to treat them as hints, not guarantees.
- **get_step takes a task id, or a birthday item id** such as `child_teudat_zehut_turns_16@2016` (the
  engine makes one item per child), and answers for the task. Without the person's answers it
  can't give dates, so its timing is in general terms ("from about 10 months before arrival to 30
  days before arrival") and points back to build_checklist for dates.
- **Unknown step id:** a tool error that suggests up to 5 similar ids, so the model can recover.
  **No search results** is *not* an error (nothing went wrong; the answer is "none"), but a query
  with no searchable words is, because the model can fix it.
- **Sources everywhere:** each checklist and search line carries the step's main source (law text
  first, then official pages, Kol Zchut, other organizations; Hebrew before English), and
  get_step lists every source with its publisher, link, last-updated and fetched dates. Questions
  carry no facts, so list_questions says the sources come with each step.
- **The disclaimer** ends every answer, text and JSON: "From Aliyah Navigator, an independent
  guide built from public sources. It isn't official or legal advice: check with the office named
  before you rely on it."
- **Reader text only:** the server reuses the web app's helpers (`verificationView`,
  `plainSourceNotes`, `timingText`), so the text gives what a reader sees: the neutral "Based on
  N sources · last checked ..." label and the plain meaning of the verification level (the level's
  internal name is only in the JSON), questions by their wording (with the id in parentheses, for
  the next call), never the reviewers' internal notes or a TODO. get_step can't know a person's
  situation, so it labels its conditional notes as such; build_checklist gives the notes that
  apply. A passed window says "this window has passed", never "overdue"
  (the web app's rule too).
- **Hebrew links are decoded in the text** (`he.wikisource.org/wiki/חוק_...` instead of
  `%D7%97...`): readable, and much shorter. The JSON keeps the exact URL.
- **Unexpected bugs** (not a bad call) are rethrown; the SDK still turns them into an error result,
  so the server keeps running.

## 9. The code

| File | What it does |
|---|---|
| `mcp/src/navigator.ts` | Loads and validates `content/`; one function per tool returning `{ text, data }`; `ToolProblem` for errors the model can fix. Pure: no MCP, no clock. |
| `mcp/src/schemas.ts` | zod schemas: the answers schema built from the questions, and each tool's output schema. |
| `mcp/src/server.ts` | `createServer()` registers the four tools on an `McpServer`; `main()` connects it to stdio. |
| `tests/mcp/server.test.ts` | Each tool through a real MCP client (in memory), errors included; every persona and every step checked for sources, the disclaimer and reader text; two tests over real stdio, one requiring stdout to be nothing but JSON-RPC. |

Run it by hand with `npm run mcp`: npm prints its usual "> tsx mcp/src/server.ts" line, the
server prints one line to stderr ("listening on stdio"), and then it waits for JSON-RPC on stdin.
Press Ctrl+C to stop it. (That npm line goes to stdout, which is one reason Claude Desktop
should start the server without npm: see step 4 below.)

## 10. Try it in Claude Desktop (Windows)

You need Node.js 24 or later (`node --version`) and the repo with its packages installed
(`npm install` in the repo folder).

1. **Check the server starts.** In PowerShell, in the repo folder:
   ```powershell
   npm run mcp
   ```
   You should see `aliyah-navigator 0.1.0: ... steps, 20 questions; listening on stdio`. Press
   Ctrl+C. If it says `could not start`, run `npm run validate` and fix what it reports.
2. **Find two paths.** Node itself: `(Get-Command node).Source` (often
   `C:\Program Files\nodejs\node.exe`). The repo folder: `(Get-Location).Path` while you're in
   it.
3. **Open the config file.** In Claude Desktop: Settings, then Developer, then "Edit Config". It
   opens `%APPDATA%\Claude\claude_desktop_config.json` (create it if it isn't there).
4. **Add the server.** Put this in the file, with your two paths. In JSON every backslash is
   written twice:
   ```json
   {
     "mcpServers": {
       "aliyah-navigator": {
         "command": "C:\\Program Files\\nodejs\\node.exe",
         "args": [
           "C:\\path\\to\\aliyah-navigator\\node_modules\\tsx\\dist\\cli.mjs",
           "C:\\path\\to\\aliyah-navigator\\mcp\\src\\server.ts"
         ]
       }
     }
   }
   ```
   If the file already has an `mcpServers` section, add the `"aliyah-navigator": {...}` entry
   inside it. Paths must be absolute. (This runs Node directly with `tsx`, the TypeScript runner
   the repo already uses, rather than `npm run`, so nothing but MCP messages reaches stdout: npm would
   print its own line first and break the stream. `tsx` itself starts a second Node process to run
   the TypeScript; that's fine, as both share the same stdin and stdout, and the server exits when
   Claude Desktop closes stdin.)
5. **Restart Claude Desktop completely:** quit it from the tray icon (closing the window isn't
   enough), then open it again.
6. **Check it's connected.** The tools menu under the message box should list
   `aliyah-navigator` with its four tools (the exact label differs between versions).
7. **Try it.** For example:
   - "Using the Aliyah Navigator, what questions do you need me to answer?"
   - "I'm making aliyah on 1 March 2027 with my husband and two kids born in 2016 and 2022. What
     should I do in the first month? Include sources."
   - "What does Aliyah Navigator say about converting a US driver's license? How well checked is it?"

   Claude Desktop asks before each tool call; you can see the arguments it sends, which is a good
   way to watch the schema at work.
8. **If it doesn't appear,** read the logs in `%APPDATA%\Claude\logs`: `mcp.log` (connections)
   and `mcp-server-aliyah-navigator.log` (our server's stderr). In PowerShell:
   `Get-Content "$env:APPDATA\Claude\logs\mcp*.log" -Tail 50`. Common causes: a path with
   single backslashes, the wrong Node path, or content errors (the log then shows
   `could not start` with the problems). If `%APPDATA%\Claude` doesn't exist, Claude Desktop may be
   a Microsoft Store install: Store apps keep that folder under `%LOCALAPPDATA%\Packages`, in a
   folder whose name starts with "Claude". "Edit Config" opens the right file either way.

## 11. Explain it back

Five questions an interviewer might ask. Try answering out loud before opening the notes.

1. **What is MCP, and why would you build an MCP server instead of an API or a plugin for one
   assistant?**
   <details><summary>What a good answer covers</summary>A standard protocol between AI apps (hosts,
   with one client per server) and servers that offer tools, resources and prompts. Write the
   server once and any MCP host can use it; the host handles consent and the model decides when to
   call. For us: the assistant gets sourced, dated answers instead of answering from memory.</details>
2. **Walk me through what happens between "what should I do first?" and the answer.**
   <details><summary>What a good answer covers</summary>The host starts the server and asks
   tools/list; the definitions go into the model's context; the model picks build_checklist from
   its description and fills arguments that fit the schema; the host asks the user to approve; the
   client sends tools/call over stdio; the SDK validates the input; the engine builds the
   checklist; text and structured results come back; the model writes its answer from them,
   citing the sources.</details>
3. **How does the model know which tool to call and what to send? What did you do to make that
   reliable?**
   <details><summary>What a good answer covers</summary>Only from the name, description and input
   schema. We wrote descriptions that say when to use each tool and how they chain (search or
   build, then get_step), typed the answers schema from the content so every allowed value is
   visible, and described each field.</details>
4. **What's the difference between a protocol error and a tool error, and how does your server
   use each?**
   <details><summary>What a good answer covers</summary>A protocol error (JSON-RPC error) means the
   request was broken and may not reach the model; a tool error is a normal result with
   `isError: true` that the model sees and can act on. Bad answers, unknown step ids and empty
   queries are tool errors that say what to fix (and our SDK returns even an unknown tool name or
   a schema mismatch as a tool error); "no search results" isn't an error at all.</details>
5. **Why stdio here, and what would change to offer this to the public?**
   <details><summary>What a good answer covers</summary>stdio: the host launches the server
   locally, no port, no login, no network, which fits a one-user tool and our "nothing leaves the
   machine" rule (and stdout must carry only protocol messages, so logs go to stderr). For the
   public: Streamable HTTP at a URL, with authentication, Origin checks, hosting and rate limits.
   The tools and their logic stay the same; only the transport changes.</details>

## Sources

- MCP specification, revision 2026-07-28: overview
  (https://modelcontextprotocol.io/specification/latest), tools
  (https://modelcontextprotocol.io/specification/latest/server/tools), transports
  (https://modelcontextprotocol.io/specification/latest/basic/transports/stdio and
  https://modelcontextprotocol.io/specification/latest/basic/transports/streamable-http). Read
  2026-12-13.
- Connect to local MCP servers (Claude Desktop):
  https://modelcontextprotocol.io/docs/develop/connect-local-servers. Read 2026-12-13.
- Official TypeScript SDK: `@modelcontextprotocol/sdk` on npm, version 1.32.2 on 2026-12-13.
