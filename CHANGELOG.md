# Changelog

This file records editions of the ASDS **specification**. It is not a site's release ledger: a site's `siteVersion` and `release-v2` record are different things (SPEC.md §6 and §12).

## 0.2 — 2026-12-25 (draft)

A breaking draft revision. 0.2 supersedes 0.1 and is not backward-compatible with it in the 0.1 entry rules, version block, version format or licence. See [MIGRATION.md](MIGRATION.md) for the steps and [DIFFERENCES.md](DIFFERENCES.md) for the delta against llms.txt v2.1.

### Positioning and entry

- Stated the relationship at the top: ASDS 0.2 is WeiXinTech's independent specification and a **compatible extension** of llms.txt v2.1. Any site-root `/llms.txt` conforming to ASDS 0.2 also conforms to llms.txt v2.1. There is no precedence rule: a conflict is a defect in ASDS.
- Made the site-root `/llms.txt` the only 0.2 compliance entry. Withdrew the 0.1 primary name; a site may keep it only as a 301/308 redirect. Removed the requirement that two entries serve identical bytes. The old name and the migration steps are in [MIGRATION.md](MIGRATION.md).
- Added the literal `Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec` line to the home's version block.
- Restated the v2.1 structure (H1, blockquote, optional Base URL, detail area, H2 file lists, relative URLs and link relations) as **inherited**, not as ASDS inventions.

### Versioning and change records

- `siteVersion` is now `YYYY.MM.DD.N`, where the date is the calendar date written in `publishedAt` (with its own offset) and `N` is the same-day sequence starting at 1. Several releases on one day are allowed.
- `Updated`, `updatedAt` and `publishedAt` are RFC 3339 date-times with an explicit offset; the current values must denote one instant.
- Every current public page and every HTML, Markdown, JSON and Atom view carries the same siteVersion. A page may not keep its own date-based version; `lastReviewed` and `docRevision` are not versions.
- Added the optional `docRevision` SHA-256 content hash.
- Defined one release ledger as the source of all views, and `release-v2` fields (`publishedAt` replaces the 0.1 example's date-only `releasedAt`; `updatedAt` is RFC 3339).
- Made history append-only: no edits, deletions, reordering or renumbering. Corrections are new entries. The historical 0.1 sample value `2026.12.1` is kept and is not a valid 0.2 siteVersion.
- Added ASDS-21 (change-record clarity): a release record is written for a reader deciding what to do next — state what a reader can now do, understand or rely on; an editorial-only release says so; `summary` does not restate the whole `changes[]` list.

### Agent-first documents and access

- Every H2 file-list link must point to an Agent-readable Markdown document; HTML is an optional human layer with `rel="alternate" type="text/markdown"` and `rel="describedby"` back to the root home.
- Kept and tightened the use-case model: fourteen required fields, labelled human/Agent steps, human decisions, success evidence, failure recovery and `lastReviewed`.
- Kept and tightened external references: a clear label, dated fields, limitations, lifecycle and `reviewAfter`.
- Kept content kind (now a required declaration) separate from access level; non-public content is enforced server-side before sending.
- Added explicit caching, ownership, review and link-durability requirements.
- Replaced the vague conformance list with a 21-item self-check tied to ASDS-01–ASDS-21 and a self-attested claim rule.

### Repository and licence

- **Licence:** unchanged from 0.1. The repository remains under the MIT + NO CLAUDE License (MITNC-1.0; `LicenseRef-MITNC-1.0`); no split documentation/code licences were introduced.
- Rewrote [README.md](README.md) and [README.zh.md](README.zh.md), adding the two-minute difference table at the top; added [DIFFERENCES.md](DIFFERENCES.md), [MIGRATION.md](MIGRATION.md) and a machine-readable release-record schema.
- Corrected the README's claim that SPEC.md was in Chinese; the specification text is English and the Chinese README is an overview.
- Rebuilt the examples as a small local site: every example uses `/llms.txt`, the version block follows `Base URL:`, file lists point at Markdown, and the shared siteVersion is `2026.12.25.2` in every page and view. Added Markdown and Atom change-log views.
- Corrected the example ledger's broken `/agent-service-docs.txt` link.
- Added a zero-dependency `node scripts/check-examples.mjs` check for the examples and repository landmarks.
- Added [GOVERNANCE.md](GOVERNANCE.md) and [CONTRIBUTING.md](CONTRIBUTING.md) at public-standard scope: proposals, review, release, compatibility boundary, licensing and the llms.txt v2.1 invariant.

The 0.1 entry below is kept as written. Its old entry path and version rules are superseded by 0.2; the MIT + NO CLAUDE licence is unchanged.

## 0.1 — 2026-12-24

First public draft (unpublished at the time of writing).

- One site-level Agent home at `/agent-service-docs.md`, with `/llms.txt` kept as a compatibility alias; one content source for both.
- Content-first home instead of an API directory.
- Use case minimum structure: situation, actors, human decision points, success evidence, recovery, state and review date.
- One `siteVersion`, a structured release record, and HTML/Markdown/JSON/Atom change views.
- External references as a separate, time-bound content type.
- Content type separated from access level; baseline levels `public`, `registered`, `organization`, `internal`.
- Conformance checklist (self-attested; no certification).
- Licensed under the MIT + NO CLAUDE License (MITNC-1.0; `LicenseRef-MITNC-1.0`).

This is a draft. There are no backwards-compatibility promises.
