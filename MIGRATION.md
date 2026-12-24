# Migrating from ASDS 0.1 to 0.2

ASDS 0.2 is a breaking draft revision. This guide is for a site that adopted 0.1, and for a reader of 0.1 documents. The normative rules are in [SPEC.md](SPEC.md); the 0.1 text remains in the repository's Git history. The 0.1 edition's licence is kept at [licenses/MITNC-1.0.txt](licenses/MITNC-1.0.txt).

## At a glance

| Area | 0.1 | 0.2 |
|---|---|---|
| Entry | Primary name `/agent-service-docs.md`; `/llms.txt` was a byte-identical alias. | The only entry is the site root `/llms.txt`. The old path is withdrawn; a 301/308 redirect is optional. |
| Version block | `Site version: 2026.12.1` (date-like), `Updated: 2026-12-24` (date), `Changelog`; last in the detail area. | After `Base URL:` and before the first H2: `Site version: YYYY.MM.DD.N`, `Updated: RFC3339 with offset`, `Changelog`, `Spec`. |
| Version scope | One wording asked surfaces to agree, but page dates could differ. | One site-wide `siteVersion` on every current public page and every HTML/Markdown/JSON/Atom view; no per-page date version. |
| Release record | Loose minimum example with `releasedAt` dates. | One ledger, `release-v2` JSON, required fields, Markdown + JSON views (HTML/Atom if published), append-only. |
| Link targets | Links could go to HTML or other resources. | H2 file-list links are Agent-readable Markdown; HTML is an optional human layer with `describedby` and `alternate` links. |
| Licence | MIT + NO CLAUDE (MITNC-1.0), source-available. | Text/docs CC BY 4.0; code, examples, scripts and schemas Apache-2.0. 0.1 text keeps its old licence only as history. |

## Steps

1. **Move the one entry to the site root.** Serve `/llms.txt` as the Agent home. Remove `/agent-service-docs.md` from navigation and as a primary link. If old links exist, keep that URL only as an HTTP 301 or 308 redirect to `/llms.txt`; do not serve two copies and do not require byte-identical bodies. Mention the move in the release entry so old readers can find the new home.

2. **Pick a new site version for the 0.2 release.** It must be `YYYY.MM.DD.N`; for example, a release on 25 December 2026 might be `2026.12.25.1`. The date is the calendar date written in `publishedAt` (in the offset it carries); N begins at 1 on that date and increases by one per release on the same date. A 0.1 value such as `2026.12.1` is not a valid 0.2 siteVersion and must not be reused.

3. **Replace the version block.** Put the four consecutive lines after `Base URL:` (or after the blockquote if there is no Base URL) and before the first H2:

   ```text
   Site version: 2026.12.25.1
   Updated: 2026-12-25T09:00:00+08:00
   Changelog: https://example.com/changelog.md
   Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec
   ```

   `Updated` is RFC 3339 with an offset. Add the literal `Spec:` line.

4. **Build one release ledger and render every view from it.** Start from the 0.1 entries; do not renumber or delete them. Move the record to `release-v2`: add `schemaVersion: "release-v2"` and the required entry fields; rename the entry date field to `publishedAt` and make it RFC 3339 with an offset; set `updatedAt` to the current release instant and add the current entry. One-time field mapping is allowed, but preserve each entry's version string, meaning, dates and links. The historical `2026.12.1` entry stays `2026.12.1`. If a 0.1 example's link was wrong (the old sample's `/agent-service-docs.txt` was), fix it in this one-time migration and record the correction; afterwards, corrections are new entries only. A correction to a published 0.2 entry is a new release, never an edit.

5. **Remove per-page versions; show the current one everywhere.** Any page-level date that acted as a version is replaced by the shared `siteVersion` (for example a visible `Site version: 2026.12.25.1` footer). A use case's `lastReviewed` remains a review date and is not a version. Every current view must show or expose the same value, including JSON and Atom (`<asds:siteVersion>`).

6. **Make file lists point to Markdown.** Every H2 file-list link must resolve to an Agent-readable Markdown document. Convert links that led to HTML, JSON, Atom or images. Publish HTML only as an optional human layer; add `rel="describedby"` (to `/llms.txt`) and `rel="alternate" type="text/markdown"` (to the page's Markdown view) as `<link>` elements or HTTP `Link:` headers.

7. **Update the documents to the 0.2 fields.** Use cases need all fourteen fields, actor labels on every step, explicit human decisions, success evidence and failure recovery. External references need the "not official / may expire" label, dated fields, limitations, lifecycle and `reviewAfter`. Declare each unit's content kind, and give every unit an effective access level; enforce non-public access on the server before sending content. For a public example, use Markdown link targets and the shared siteVersion.

8. **Add the operational requirements.** Name a public owner and review path, review stale claims, expose `ETag` and answer `If-None-Match`, and keep retired URLs reachable or redirect them to a successor.

9. **Update the licence and attribution for 0.2 material.** New specification text and documentation use CC BY 4.0; code, examples, scripts and JSON Schema use Apache-2.0. Keep the 0.1 notice and licence for copies of 0.1; do not describe the old MITNC licence as an open-source licence. A site reusing ASDS text should follow [NOTICE](NOTICE).

## What does not need to change

The inherited llms.txt v2.1 structure stays exactly as it was: H1, blockquote, optional `Base URL:`, detail blocks, H2 file lists with `[name](url)` links, relative URLs, `rel="describedby"` / `rel="alternate"` and Markdown versions beside HTML. Keep those; do not present them as ASDS features.

The use-case and external-reference ideas from 0.1 survive; 0.2 mainly makes their fields and labels checkable. The 0.1 advice not to claim future capabilities, to separate access level from content kind, and to read back evidence is retained.

## History and the old licence

- The 0.1 text stays visible in this repository's Git history and its changes are listed in [CHANGELOG.md](CHANGELOG.md). A 0.1 implementation is not automatically 0.2-conformant.
- The 0.1 edition was offered under the MIT + NO CLAUDE License (MITNC-1.0, `LicenseRef-MITNC-1.0`), a source-available licence that is not OSI-approved open source. Those terms apply to the 0.1 edition only. The text is preserved at [licenses/MITNC-1.0.txt](licenses/MITNC-1.0.txt).
- The 0.1 sample site version `2026.12.1` is retained as history in [examples/site/changelog.json](examples/site/changelog.json).
