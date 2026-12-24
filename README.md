# Agent Service Docs Spec · 0.1 draft

**A public draft specification for the service documentation a website presents to Agents.**

中文说明：[README.zh-CN.md](README.zh-CN.md)。

An Agent can be handed one URL. That page should explain what the service is, who can do what, where the person must decide, and what changed. This specification proposes:

- **one site-level Agent home**, published at `/agent-service-docs.md`, with `/llms.txt` kept as the compatibility name for the existing `llmstxt.org` convention;
- **use cases** shaped around a person's situation, not an API catalogue;
- **a visible site version + change records** so the reader knows which version it saw;
- **separate external references** for third-party experience that may expire;
- **access levels** (public / registered / organization / internal) that are enforced by the platform, separate from content type.

It is a companion convention, not an official extension of `llmstxt.org` and not a standard. This is a small draft; everyone is welcome to critique or adopt parts independently.

## Read

- **[SPEC.md](SPEC.md)** — the draft specification (Chinese).
- [GOVERNANCE.md](GOVERNANCE.md) — how this draft is maintained and changed.
- [CONTRIBUTING.md](CONTRIBUTING.md) — how to comment or send a change.
- [CHANGELOG.md](CHANGELOG.md) — version history.
- [examples/](examples/) — a site home, a use case, a release record, an external note and an access policy.

**Status:** working draft · 0.1 · 2026-12-24. No compatibility guarantee. Do not describe an implementation as certified; this project has no certification programme.

## Name and file

The draft is called **Agent Service Docs Spec** (**ASDS**) 0.1. The repository is [WeiXinTech/Agent_Service_Docs_Spec](https://github.com/WeiXinTech/Agent_Service_Docs_Spec). The publisher is WeiXinTech.

The top-level file this specification proposes is **`/agent-service-docs.md`** (the Agent home), with **`/llms.txt`** kept as a compatibility alias: one content source, same bytes, same version. The new name says what the file is for; the old name keeps existing Agents and tools working.

This is **not** the existing community project "Agent Docs Spec" (agentdocsspec.com). It also does not use `AGENTS.md` (repo-local instructions) or `agents.txt` / `agents.json` (an IETF capability-declaration draft).

## License

**[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)** · `SPDX-License-Identifier: LicenseRef-MITNC-1.0`.

This is a source-available licence derived from MIT; it is **not** OSI-approved open source (it excludes a specific party). It allows MIT-style use, modification and distribution for everyone except Anthropic, PBC and its affiliates. Read the full text in [LICENSE](LICENSE). It is based on the [MITNC-1.0 template](https://github.com/the-shop/mitnc); the copyright notice has been updated for this repository while the original notice is retained.

Copyright © 2026 重庆未心科技有限公司.

This is an initial public placeholder for discussion; feedback is welcome in the repository's Issues.
