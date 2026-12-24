# Governance · 0.1 draft

- **Publisher:** WeiXinTech (未心科技). This draft is maintained by its editors.
- **Status:** working draft, not a standard and not a certification body.
- **Specification:** [SPEC.md](SPEC.md). Version **0.1 draft**, 2026-12-24.
- **Editors:** WeiXinTech. Authors and reviewers are recorded in pull requests.

## How changes happen

1. Open an issue for a problem, an interpolation or a missing case. Link to a concrete implementation when possible.
2. A material change gets a pull request with: the exact section, reason, examples, and effect on existing adopters.
3. At least one editor and one reviewer from a different role review. Unresolved objections are recorded in the pull request; this project does not claim a formal consensus process.
4. Merge and add an entry to [CHANGELOG.md](CHANGELOG.md). Remove or rename sections only in a new draft/minor edition with a note.
5. Corrections to an already published draft get a new changelog entry rather than a silent rewrite of history.

Editors try to review the draft quarterly. There is no promise of a release date.

## Scope

The specification covers public documentation for Agents: a site-level Agent home (`agent-service-docs.md`, with `/llms.txt` as its compatibility name), use cases, change records, external references, and access-aware documentation. It does not define authentication protocols, API schemas, business data, internal documentation or operations.

## Relationship to other projects

`llms.txt` is a format proposed at <https://llmstxt.org>. This project uses it at the first layer but is independent: it is not an official extension, endorsement or upstream proposal. It does not ask adopters to change that format.

## Licence and marks

The specification, examples and schemas are offered under the **MIT + NO CLAUDE License (MITNC-1.0)**; see [LICENSE](LICENSE). It is source-available, not OSI-approved open source. The names and trade marks of WeiXinTech and of implementing sites remain their own. "Agent Service Docs Spec 0.1" describes conformance to this draft; no certificate or endorsement is issued.
