// The collapsed "Based on N sources" block with the sources list, for steps, documents and letters.

import type { Verification } from "../content/types";
import { formatDate } from "./format";
import { extLink, html, type Html } from "./html";
import { languageName, siteOf, verificationView } from "./verification";

export function verificationDetails(v: Verification, opts: { levelText?: string; open?: boolean } = {}): Html {
  const view = verificationView(v);
  return html`<details class="verification" ${opts.open ? html`open` : null}>
    <summary>${view.label}</summary>
    <div class="verification-body">
      <p>${opts.levelText && v.verification === "unverified" ? opts.levelText : view.levelText}</p>
      ${view.sources.length
        ? html`<h4>Sources (${view.sourceCount} ${view.sourceCount === 1 ? "publisher" : "publishers"}, ${view.pageCount} ${view.pageCount === 1 ? "page" : "pages"})</h4>
          <ul class="sources">${view.sources.map(
            (s) => html`<li>${extLink(s.url, s.title)}
              <span class="meta">${siteOf(s)} · ${languageName(s.language)}${s.last_updated ? ` · page updated ${formatDate(s.last_updated)}` : ""} · read ${formatDate(s.fetched)}${s.archived_from ? " · archived copy" : ""}</span></li>`,
          )}</ul>`
        : null}
    </div>
  </details>`;
}
