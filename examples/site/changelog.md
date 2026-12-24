# Example Site change log

**Kind:** change-record · **Site version:** 2026.12.25.2

**Updated:** 2026-12-25T09:30:00+08:00

Machine-readable ledger: <https://example.com/changelog.json> · Atom: <https://example.com/changelog.atom> · [Site home](llms.txt)

This page is rendered from the release ledger. The ledger is authoritative for entry fields and order; this view exists for people and Agents that read Markdown.

## 2026.12.25.2 — 2026-12-25

**Clarify the read-only success evidence.** The read-only use case now names the exact fields to read back.

- Audiences: human, agent
- Breaking: no
- Changes: `fixed` — [Clarified the success evidence for the read-only use case](use-cases/review-read-current.md).

## 2026.12.25.1 — 2026-12-25

**Adopt ASDS 0.2 on the Agent documentation.** The Agent home is now the site-root `/llms.txt`, every page shares one site version, and file lists lead to Markdown documents.

- Audiences: human, agent
- Breaking: yes — the former Agent home URL now redirects with HTTP 301 to `/llms.txt`. Update bookmarks and use the Markdown links from the new home.
- Changes:
  - `changed` — [Moved the site-level Agent home to the site root and retired the 0.1 entry path](llms.txt).
  - `changed` — [Replaced per-page dates with one site-wide siteVersion and its version block](llms.txt).
  - `changed` — [Changed documentation and file-list links to Markdown views](use-cases/prepare-review.md).

## 2026.12.1 — 2026-12-24

**Agent home and first use cases.** A single site home, three use cases and a public change log.

- Audiences: human, agent
- Breaking: no
- Changes: `added` — [Published the Agent home and the first use cases](use-cases/review-read-current.md); `added` — [published a public change log](changelog.md).

> The version `2026.12.1` is the 0.1 site version, kept exactly as published. It is history, not a valid 0.2 siteVersion.
