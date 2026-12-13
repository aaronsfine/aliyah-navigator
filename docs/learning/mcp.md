# Learning MCP by building one: the Navigator's MCP server

This guide goes with milestone M1-MCP. It explains the Model Context Protocol (MCP) in plain
language, using the server we are building in `mcp/` as the running example. The protocol facts
come from the MCP specification, revision 2026-07-28, and Anthropic's guide to local servers (see
[Sources](#sources)); they were read on 2026-12-13.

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

- A **protocol error** means the call itself was broken (an unknown tool name, a malformed
  request). It comes back as a JSON-RPC error, and the model may never see it.
- A **tool error** means the tool ran but couldn't do the job ("no step with id X"; "the arrival
  date must look like 2027-03-01"). It comes back as a normal result with `isError: true`, and the
  spec says clients should show it to the model, **so the model can fix its call and try
  again**. That's why tool errors should be written for the model: say what was wrong and what
  a valid value looks like.

## 6. Transports: how the messages travel

MCP messages are JSON-RPC: small JSON objects such as `{"jsonrpc":"2.0","id":1,"method":"tools/list"}`.
The **transport** is how those objects get from client to server. The spec defines two:

### stdio (what we use)

- The host **starts our server as a child process** (like running `node mcp/dist/server.js`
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

(Filled in as you make each choice: the options, their tradeoffs, and what you chose.)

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
