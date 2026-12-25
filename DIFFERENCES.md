# ASDS 0.2 and llms.txt v2.1: the complete difference

**Baseline:** the llms.txt v2.1 proposal at <https://llmstxt.org/> (Markdown source <https://llmstxt.org/index.md>, last modified 28 November 2026).

**Extension:** Agent Service Docs Spec (ASDS) 0.2, a WeiXinTech specification.

**Compatibility invariant:** any site-root `/llms.txt` that conforms to ASDS 0.2 also conforms to llms.txt v2.1. ASDS adds requirements only. It does not change the format's syntax, it is not an official llmstxt.org standard or extension, and it has no priority rule over v2.1. If any ASDS requirement would break the invariant, that requirement is a defect and ASDS changes.

The authoritative normative text is [SPEC.md](SPEC.md). This file explains the delta; it does not add requirements.

## 1. Inherited unchanged from llms.txt v2.1

These are v2.1's, not ASDS inventions. SPEC.md §3.3 restates them so that the specification can be read alone.

| Area | What is inherited |
|---|---|
| File and coverage | A `llms.txt` Markdown file may be at a site root or subpath and covers the URLs under its path; the most specific file applies where more than one does. ASDS fixes the site root only for its one site-level entry. |
| Top-level order | Optional BOM, H1, blockquote, optional standalone `Base URL:` line, detail blocks, then H2 sections with optional summaries and Markdown "file lists" of `[name](url)` links (optionally followed by `: notes`). |
| Detail language | Paragraphs, lists, code blocks and H3+ subheadings may give more detail; H1 and H2 are reserved for the top-level structure. |
| Relative URLs | The optional `Base URL:` sets the base for relative links; a missing trailing `/` is appended by parsers. Without it, relative links resolve against the file's own URL. |
| Discovery mechanism | `rel="describedby"` points to the covering `llms.txt`; `rel="alternate" type="text/markdown"` points to a page's Markdown version. Either may be an HTML `<link>` or an HTTP `Link:` header. Markdown versions live beside HTML. |
| Reading model | Agents view or search the index, then follow only the links they need; links should lead to LLM-friendly content; the file stays small and detail sits behind links. |

## 2. Every ASDS 0.2 addition

"Tightened" turns an existing v2.1 recommendation or allowed practice into a requirement. "Added" has no counterpart in v2.1. All twenty-one items are in SPEC.md §3.4 as a closed list; no other ASDS requirement exists.

| ID | Type | What v2.1 has | What ASDS 0.2 requires |
|---|---|---|---|
| **ASDS-01** | Tightened | `llms.txt` may be at the root or any subpath. | The one site-level entry is the site root `/llms.txt`. The 0.1 entry is withdrawn; only a 301/308 redirect may remain. No competing site-level home, no two byte-identical entries. |
| **ASDS-02** | Added | The file is Markdown; no transport or media-type rule. | HTTPS, public, status 200, UTF-8 Markdown body; `text/markdown` preferred, `text/plain` acceptable. |
| **ASDS-03** | Added | Detail blocks are allowed after the optional Base URL. | Four consecutive lines after Base URL and before the first H2: `Site version: YYYY.MM.DD.N`, `Updated: RFC3339`, `Changelog: absolute URL`, `Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec`. |
| **ASDS-04** | Added | H1 is required; blockquote "short summary" described. | The blockquote is required for an ASDS home. The detail area must state what/who the site is for, how a person starts, who does what and where a person decides, 2–4 starting links to Markdown, and where runtime facts come from. It must not claim unreleased capability, publish internal plans or gated facts, or become an API dump. |
| **ASDS-05** | Tightened | Links "should point to LLM-friendly content, such as the markdown versions". | Every link in an H2 file list must resolve to an Agent-readable Markdown document (UTF-8, HTTPS, 200, no HTML wrapper). No HTML, JSON, Atom, image or other non-Markdown file-list target. HTML is an optional human layer. |
| **ASDS-06** | Tightened | `describedby` and `alternate` + `type="text/markdown"` are recommended link relations. | When the site publishes HTML views, every such page must expose `describedby` to the root home and the `alternate` Markdown link. The relations are inherited; the requirement to use them is ASDS. |
| **ASDS-07** | Added | No site version model. | `siteVersion` matches `YYYY.MM.DD.N`; date part is the calendar date written in `publishedAt` with its own offset; N starts at 1 on that date and increments by one for each release on that date; no reuse; a changed current public documentation set gets a new siteVersion. |
| **ASDS-08** | Added | None. | `Updated`, `updatedAt` and `publishedAt` are RFC 3339 date-times with explicit offsets, not dates; the current values denote one instant. |
| **ASDS-09** | Added | None. | Every current public page and every published view carries the same current siteVersion: visible text `Site version:` on Markdown/HTML, a field in JSON, `<asds:siteVersion>` on Atom. No per-page date version. `lastReviewed` and `docRevision` are not versions. |
| **ASDS-10** | Added | None. | One release ledger is the single source; at least a Markdown change log and JSON record must exist at stable URLs. HTML/Atom, if published, are rendered from it, same entries/order/version. No second hand-edited history. |
| **ASDS-11** | Added | None. | Release record is `release-v2` JSON: `schemaVersion`, `siteVersion`, `updatedAt`, newest-first `entries[]`. Entry fields: `version`, `publishedAt`, `title`, `summary`, `audiences`, `changes[]` (`type`, `text`, optional `href`), `breaking`, `migration`. Breaking requires a non-empty migration note. |
| **ASDS-12** | Added | None. | Entries and versions are append-only: no edit, deletion, reorder or renumbering. Corrections are new entries with a new siteVersion. 0.1 values such as `2026.12.1` are preserved as history and are not valid new siteVersions. |
| **ASDS-13** | Added | None. | `docRevision` is optional; when used it is `sha256:` plus 64 lowercase hex digits of the exact UTF-8 bytes of its representation. Not a version; different views may differ. |
| **ASDS-14** | Added | None. | Use cases state `id`, `title`, `status`, `audience`, `phase`, `whenToUse`, `whenNotToUse`, `preconditions`, `actors` (H/A on every step), `steps`, `humanDecisions`, `successEvidence`, `failureRecovery`, `lastReviewed`; label fictional examples; claim `verified` only after an actual read-back; mark stale after relevant change. |
| **ASDS-15** | Added | None. | External references: "Third-party reference · not official · may expire · not a compatibility promise" label; service/surface/environment/date/source/tried/observed/limitations/reviewAfter/status; a lifecycle; stale at reviewAfter; no support claim from one observation; kept out of the runtime contract. |
| **ASDS-16** | Added | None. | Every documentation unit declares one content kind: `guide`, `reference`, `use-case`, `change-record`, `external-reference` (or a declared addition); do not misuse a reserved word; do not conflate kind with access. |
| **ASDS-17** | Added | None. | Every unit has an effective access level (`public`, `registered`, `organization`, `internal` or structured extension); non-public content is enforced server-side before sending; not in public indexes/caches; missing/unknown denied in enforcement; access labels are not protection for secrets. |
| **ASDS-18** | Added | None. | Home, ledger and public Markdown views expose `ETag` and answer `If-None-Match` with 304; public content may be shared-cached, restricted content is private/no-store; cache must not bypass access checks. |
| **ASDS-19** | Added | None. | Public owner and review path named; regular review; stale content marked/updated; retired URLs stay reachable, redirect, or 410 with a successor; capability facts come from the service. |
| **ASDS-20** | Added | None. | A conformance claim requires satisfying ASDS-01–21 and v2.1; it names the edition, siteVersion and date; it is self-attested, not certified or official; partial adoption is stated as partial. |
| **ASDS-21** | Added | No guidance on how a change entry is written. | A release record is written for a reader deciding what to do next: name the affected subject and what the reader can now do, understand or rely on; link the affected public document; an editorial-only release says so rather than implying a capability change; `summary` does not restate the whole `changes[]` list; a changed path, field, permission, name or behaviour says what the reader must do differently. |

## 3. What ASDS does not add

- No new `/llms.txt` syntax, heading level, link form or ordering rule. The version block is ordinary detail text in v2.1's detail area.
- No second required site-level entry, no byte-identical alias rule, and no required name other than `/llms.txt`. The 0.1 path is mentioned only as migration.
- No requirement to publish use cases, external references, an HTML layer or an Atom feed. If a site chooses those forms, the corresponding requirements apply. The home must still say when no use case is published.
- No claim of official status, no certification programme and no priority over llms.txt v2.1.
- No requirement on API design, authentication, business data, ranking or crawling permission.

The 0.2 spec's own history — what changed from 0.1 — is in [CHANGELOG.md](CHANGELOG.md) and [MIGRATION.md](MIGRATION.md), not in this comparison.
