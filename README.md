# Agent Service Docs Spec (ASDS) · 0.2 draft

English | [中文](README.zh.md)

**ASDS 0.2 is WeiXinTech's independent specification for the public documentation a website presents to Agents. It is a compatible extension of [llms.txt v2.1](https://llmstxt.org/): any site-root `/llms.txt` that conforms to ASDS 0.2 also conforms to llms.txt v2.1. ASDS is not an official llmstxt.org standard or extension, and is not endorsed by that project.**

[Specification](SPEC.md) · [Full differences](DIFFERENCES.md) · [Migration from 0.1](MIGRATION.md) · [Governance](GOVERNANCE.md) · [Changelog](CHANGELOG.md) · [Examples](examples/site/llms.txt) · [Repository](https://github.com/WeiXinTech/Agent_Service_Docs_Spec)

## Differences from llms.txt v2.1 — the two-minute version

llms.txt v2.1 is the baseline. ASDS keeps its format, narrows some of its advice into requirements, and adds requirements for the surrounding site. It changes no llms.txt syntax and gives itself no priority over v2.1. **Tightened** makes an existing v2.1 recommendation mandatory; **Added** has no v2.1 counterpart.

| Type | Area | Difference |
|---|---|---|
| **Inherited** | File, format, order | H1 → blockquote → optional `Base URL:` → detail area → H2 file lists, each with `[name](url)` links. Relative URLs resolve against the base URL or the file's own URL. All inherited from llms.txt v2.1 and restated in [SPEC.md §3.3](SPEC.md#33-inherited-from-llmstxt-v21-not-asds-additions). |
| **Inherited** | Discovery mechanism | `rel="describedby"` and `rel="alternate" type="text/markdown"`, as HTML `<link>` or HTTP `Link:` header; Markdown versions beside HTML. The mechanism is v2.1's. |
| **Tightened** | Entry | The site-level entry is the site root `/llms.txt` only. The 0.1 entry is withdrawn; a 301/308 redirect is allowed. No dual byte-identical entries. (ASDS-01) |
| **Tightened** | Link targets | Every H2 file-list link must resolve to an Agent-readable Markdown document. HTML is an optional human layer. (ASDS-05) |
| **Tightened** | HTML discovery | When an HTML view exists, it must expose `describedby` to the root home and its own Markdown alternate. (ASDS-06) |
| **Added** | The home | HTTPS UTF-8 Markdown; a four-line version block (`Site version`, `Updated`, `Changelog`, `Spec`) after `Base URL:` and before the first H2; what the site is, who acts, 2–4 starting links; no future or internal claims. (ASDS-02–04) |
| **Added** | One version | `siteVersion` in `YYYY.MM.DD.N` form; RFC 3339 timestamps with offsets; every current public page and every HTML/Markdown/JSON/Atom view exposes the same siteVersion; optional `docRevision` content hash. (ASDS-07–09, 13) |
| **Added** | Release ledger | One ledger rendered into a Markdown change log and a `release-v2` JSON record; HTML/Atom, if published, come from the same ledger. Entries are append-only; corrections are new entries; history keeps 0.1's `2026.12.1`. (ASDS-10–12) |
| **Added** | Documents | Use cases: 14 fields, labelled actors, human decisions, success evidence, recovery, review date. External references: label, dated fields, lifecycle and `reviewAfter`. Content kind and access level; server-side enforcement for non-public content. (ASDS-14–17) |
| **Added** | Operations | `ETag` / `If-None-Match`, cache rules, a public owner and review path, and durable links after retirement. (ASDS-18–19) |
| **Added** | Claims | Conformance is self-attested, names the siteVersion and date, and makes no certification or official-endorsement claim. (ASDS-20) |

The full mapping, clause by clause, is in [DIFFERENCES.md](DIFFERENCES.md); the complete rules are in [SPEC.md](SPEC.md).

## Read

- **[SPEC.md](SPEC.md)** — the complete specification, in English. It is self-contained: definitions and normative language, scope and non-goals, relationship to llms.txt v2.1, layers and authority, the home, versioning, use cases, external references, content types and access, discovery/caching/maintenance, the checklist and the versioning policy.
- [DIFFERENCES.md](DIFFERENCES.md) — the complete delta against llms.txt v2.1.
- [MIGRATION.md](MIGRATION.md) — what a 0.1 implementation must change.
- [GOVERNANCE.md](GOVERNANCE.md) — who decides, how a proposal becomes an edition, and what compatibility is promised.
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to report a problem or send a change.
- [CHANGELOG.md](CHANGELOG.md) — the 0.2 edition and the preserved 0.1 record.
- [examples/](examples/README.md) — a miniature site with a `/llms.txt` home, three use cases, Markdown views, a release ledger and an external reference.
- [schemas/release-v2.schema.json](schemas/release-v2.schema.json) — JSON Schema for the release record.

## Examples and checks

The example site starts at [`examples/site/llms.txt`](examples/site/llms.txt); all of its relative links resolve. From the repository root:

```sh
node scripts/check-examples.mjs
```

The script uses Node.js 20+ and no dependencies. It checks the inherited order and the ASDS additions in the examples, version consistency across pages and views, the ledger fields and order, local Markdown links and the absence of the retired 0.1 entry. It is a repository example check, not a validator for a live site and not a certification tool. CI runs the same command via [`.github/workflows/check-examples.yml`](.github/workflows/check-examples.yml).

## Status, independence and conformance

- **0.2 draft**, 25 December 2026. Pre-1.0 editions may change; there is no durability promise for a draft.
- ASDS is published by WeiXinTech as an independent specification. It is not an official llmstxt.org standard or extension, and no affiliation or endorsement is claimed.
- Conformance is self-attested. There is no certification body. A claim must name the ASDS edition, the siteVersion checked and the date, and must not say "certified", "approved" or "official".
- The 0.1 designation is superseded. It is kept in the repository history and in [CHANGELOG.md](CHANGELOG.md). The 0.1 entry path is not a 0.2 entry; its old name, redirect and migration details are in [MIGRATION.md](MIGRATION.md).

## Name

ASDS is short for **Agent Service Docs Spec**, version 0.2, published by WeiXinTech. It is not the community project "Agent Docs Spec" (agentdocsspec.com). It does not use `AGENTS.md` (repository-local coding instructions) or `agents.txt` / `agents.json` (an IETF capability-declaration draft).

## License

Specification text and documentation are licensed under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE)** (`CC-BY-4.0`). Code, example files, scripts and JSON Schema — `examples/`, `scripts/` and `schemas/` — are licensed under the **[Apache License 2.0](LICENSE-CODE)** (`Apache-2.0`). See [NOTICE](NOTICE) for attribution.

The 0.1 edition was published under the MIT + NO CLAUDE License (MITNC-1.0, `LicenseRef-MITNC-1.0`). That is a source-available licence, not an OSI-approved open-source licence; it applied to 0.1 only and does not apply to 0.2. Its text is kept for the historical record at [licenses/MITNC-1.0.txt](licenses/MITNC-1.0.txt).

Copyright © 2026 重庆未心科技有限公司 (WeiXinTech).

Feedback, implementation notes and proposals are welcome in the repository's Issues and pull requests; see [CONTRIBUTING.md](CONTRIBUTING.md).
