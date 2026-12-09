// Where the site is published from, set at build time (vite.config.ts): the GitHub repository
// that takes problem reports, the build's version, and an optional contact address.
// "Report a problem" is a plain link to GitHub's new-issue page with the step filled in: nothing
// is sent until the person submits the issue on GitHub themselves, and none of their answers
// are put in it.

export interface SiteInfo {
  /** "owner/name" on GitHub, or null when not known (local builds without a remote). */
  repo: string | null;
  /** Short commit id of the build, or "dev". */
  version: string;
  /** Optional e-mail address for the About page. */
  contact: string | null;
}

export const NO_SITE: SiteInfo = { repo: null, version: "dev", contact: null };

const REPO_RE = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

/** The site info with anything malformed dropped. */
export function cleanSite(s: Partial<SiteInfo>): SiteInfo {
  return {
    repo: s.repo && REPO_RE.test(s.repo) ? s.repo : null,
    version: s.version && /^[\w.-]{1,40}$/.test(s.version) ? s.version : "dev",
    contact: s.contact && EMAIL_RE.test(s.contact) ? s.contact : null,
  };
}

/** Parses "owner/name" out of a GitHub remote URL (https or ssh), or null. */
export function repoFromRemote(url: string): string | null {
  const m = /github\.com[:/]([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/.exec(url.trim());
  return m ? `${m[1]}/${m[2]}` : null;
}

export const issuesUrl = (repo: string): string => `https://github.com/${repo}/issues`;

export interface ReportedStep {
  /** Content id (a task or document id, never an item id: those can carry a birth year). */
  id: string;
  kind: "step" | "document";
  title: string;
  /** The verification label shown, e.g. "Based on 3 sources · last checked 9 Dec 2026". */
  label: string;
}

/** GitHub's new-issue page with the step filled in. Contains no answers. */
export function reportUrl(repo: string, step: ReportedStep, version: string): string {
  const title = `Problem with ${step.kind === "step" ? "step" : "document"}: ${step.title}`;
  const body = [
    `**${step.kind === "step" ? "Step" : "Document"}:** ${step.title} (\`${step.id}\`)`,
    `**Shown:** ${step.label}`,
    `**Site version:** ${version}`,
    "",
    "**What is wrong, missing or out of date?**",
    "",
    "",
    "**A page that shows the correct information (link), if you have one:**",
    "",
    "",
    "---",
    "This issue is public. Please don't include personal details (dates, ID numbers, family details).",
    "The site did not send anything: only what you type here is posted.",
  ].join("\n");
  return `${issuesUrl(repo)}/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}
