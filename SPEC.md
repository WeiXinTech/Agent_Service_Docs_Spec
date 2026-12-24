# Agent Service Docs Spec (ASDS) · 0.1 draft

**Status:** Working Draft · 2026-12-24  
**Publisher:** WeiXinTech  
**Canonical text:** this file

> **A small, open proposal for the public documentation a website presents to Agents.**
> It proposes one site-level Agent home named `/agent-service-docs.md`, with `/llms.txt` kept as the compatibility name under the existing `llmstxt.org` convention. It adds portable conventions for use cases, change records, external references and access levels.

This is a draft, not a standard. It is not an official extension of `llmstxt.org`, and nothing here asks that project to adopt it. Sites may implement any part independently; do not call an implementation "certified" unless the publisher says so.

---

## 1. Why this exists

A person can hand an Agent one URL. That first page should tell the Agent what the site is, who it helps, what a person can do and what the Agent can do on that person's behalf. After that, the Agent needs to find only the instructions relevant to the situation in front of it.

Plain `llms.txt` gives a useful, lightweight convention for an index. It does not, by itself, answer the next questions: what is a use case, how do I know who must make a decision, which version did I read, and what changes when an external service changes its behaviour?

This proposal adds a minimal vocabulary for those questions while keeping the first layer small.

**Scope.** Public, agent-facing documentation of a product or website. It does not define APIs, authorisation protocols, business data, internal planning or operational security.

**A few words used below.** *Site* is a product's public web surface. *Agent* is a program acting for a person, with the person's consent. *Agent home* is the site's single Agent-facing entry document (named below). *Runtime contract* is the API, schema, permission check and response that decide what actually happens.

## 2. Layer model and authority

| Layer | What it is | Examples |
|---|---|---|
| **L0 · Agent home** | One short, readable page at the site root. Tells the Agent what this is and where to go next. | `/agent-service-docs.md`, with `/llms.txt` as an alias |
| **L1 · Public docs** | Current user-facing explanations and routes. | guides, use cases, current capabilities, change records, external references |
| **L2 · Runtime** | The service's current schema, permissions, state and response. | capabilities, tool schemas, permission checks, read-back |

**Authority**, highest first:

1. the current service response and read-back for this request;
2. the current runtime contract (schemas, permission rules, guide version);
3. current public docs and change records;
4. use cases and external references;
5. summaries in the Agent home.

A document never grants a permission and never proves that an action succeeded. When docs disagree with the current contract, report the difference and follow the contract.

## 3. One Agent home, with a better name

This specification gives the site-level Agent home its own name:

```text
https://<site>/agent-service-docs.md
```

`/llms.txt` remains at the same host root as the **compatibility name** for the existing `llmstxt.org` convention. The two paths are two names for **one** home, not two documents:

- A conforming site **MUST** make both paths resolve on the same public host and MUST serve the same content, version, date and byte representation from them (HTTP 200 with identical bytes and the same `ETag`; a temporary 302/308 to the other name is allowed while introducing it). Build them from one source; do not maintain two texts.
- New links, onboarding and human instructions **SHOULD** use `/agent-service-docs.md`. Keep `/llms.txt` for existing Agents, tools and conventions; this is a compatible addition, not an abrupt rename. Do not drop the old name in 0.1.
- Do not publish parallel site-level homes under product paths, and do not call a topic collection `llms-full.txt`. Detailed topic docs belong at their ordinary documentation paths. If old index URLs exist, redirect them to the single home.
- When the host changes (for example from a staging host to a production host), keep both paths and update the canonical host. Do not keep two site homes in active use.
- The name avoids two collisions: `agents.txt` / `agents.json` are used by an IETF draft for capability declarations (not documentation), and `AGENTS.md` is widely used for repository-local coding instructions. The existing community project "Agent Docs Spec" is a different specification; this project is Agent Service Docs Spec.
- The page **MUST** carry an H1, a blockquote identifying the site, `Base URL:`, and a small version block:

  ```text
  Site version: 2026.12.1
  Updated: 2026-12-24
  Changelog: https://<site>/changelog
  ```

  `Site version` is the publication version of the site's public content, not an API compatibility version. `Updated` is an ISO date. `Changelog` is a URL.

### 3.1 What the first page says

In plain, readable prose, the first screen **MUST** let an Agent:

- say what the site/product is and who it serves;
- explain how a person starts (and whether they need to sign in or ask for access);
- describe what the person and an Agent each do, including where a decision or consent must come from the person;
- name 2–4 short starting situations or requests, with links to the full use cases;
- see the reading direction to current capabilities and runtime facts;
- read the current site version, date and change-log link.

Then a small file list may name the main next stops (for example: getting started, use cases, current capabilities, change log, contact). It **MUST NOT** turn into a mirror of the full API reference. Field tables, endpoint inventories, long policy text and internal plans stay in their proper places.

The page **MUST NOT** claim a future capability as available. It **MUST NOT** include internal plans, unreleased features, internal architecture or private operational data. Facts that only some signed-in users may see do not belong in a public index.

The Agent home is a default entry, not a promise that every agent will fetch it. Add standard link discovery (`rel="describedby"` on HTML pages) and ordinary crawlable documentation. Search engines follow their own crawling rules; this file is not a ranking signal.

### 3.2 Size and format

An Agent home **SHOULD** be readable in one or two screens (about 3,000–6,000 Unicode characters for a Chinese-language page). Serve `/agent-service-docs.md` as `text/markdown; charset=utf-8`, with `ETag` / `If-None-Match`. The `/llms.txt` alias may be served as `text/plain; charset=utf-8`; both bodies **MUST** be the same UTF-8 bytes. The URL **SHOULD** remain stable; changes are recorded in the change log, not hidden in a new filename.

The page uses the `llmstxt.org` v2.1 shape where applicable: H1, blockquote, optional details, and a final H2 link list. The `Site version` block above is this specification's own convention.

## 4. Use cases

A use case is a short, situation-shaped guide. It is not an endpoint reference and not a product brochure. It answers: *"In this situation, where do I start, who does what, when does a person need to decide, and what do I look for to know what actually happened?"*

Each published use case **MUST** have:

| Field | Meaning |
|---|---|
| `id` | Stable identifier; a title change does not change it. |
| `title` | A short, recognisable situation. |
| `status` | e.g. `draft`, `reviewed`, `verified`, `stale`, `retired`; define the values you use. |
| `audience`, `phase` | Who it is for and when it applies. Use a small, stable vocabulary. |
| `whenToUse` / `whenNotToUse` | The boundary of the situation. |
| `preconditions` | Account, role, consent, scope or other prerequisites. |
| `actors` | Each step **MUST** say whether a person (H) or an Agent (A) acts; use "both" only when both really act. |
| `steps` | The path, in order, with the action and what to read back. |
| `humanDecisions` | Where a person must choose, consent or respond; what an Agent must not decide for them. |
| `successEvidence` | The object, version or read-back that proves the result. Do not accept a submission receipt as proof. |
| `failureRecovery` | What to do on denial, conflict, unknown result or expiration. |
| `lastReviewed` | Date of the latest material review. |

Additional practice:

- A use case **MUST** say when it is a fictional or illustrative example.
- Do not call a use case *verified* unless it was actually exercised and read back in a stated environment. Record what was verified in a version-independent way; an unverified example is labelled as such.
- Docs are pages, not frozen truth. When the runtime guide, schema, permission model or main UI path changes, affected use cases become stale until reviewed.
- Keep public and internal views distinct. A public use case needs the person's path, decision points and evidence. Internal test notes, internal operation names, architecture or evaluation data do not belong in the public version. Both views can share an id.
- Publish from one source to HTML and to a machine-readable Markdown/JSON view, with the same body and content hash. A sample JSON index may include id, title, status, audience, phase, lastReviewed, url. Do not fork prose between formats.

Suggested landing places: `/use-cases` (human HTML), `/use-cases.json` (index), `/use-cases/<id>.md` (Markdown). These names are recommendations, not a wire protocol.

## 5. Change records and one site version

Public content should be able to say what changed and when.

- Use one **`siteVersion`** for the site's public content, preferably a calendar version such as `2026.12.1`. All public surfaces that show it **MUST** agree.
- Publish a single structured release record. Render at least:
  - a human HTML change log;
  - Markdown;
  - JSON with `schemaVersion`, `siteVersion`, `updatedAt`, `entries[]`;
  - an Atom feed (recommended).
- Each entry **MUST** include: version, release date, title, summary, affected audiences (human / agent), list of changes, and whether anything is breaking. A breaking change **MUST** include a migration or replacement note.
- Do not rewrite old entries. Publish a correction as a new entry. New entries appear first.
- The Agent home's version block, change-log JSON and current page **MUST** agree. Link to the full history rather than pasting all of it into the home.
- Public change records are for changes users can perceive or act on. Do not use them for internal work logs, roadmap promises or unreleased features.
- `siteVersion` is not `writebackGuide.version`, a schema digest, a CLI version or a specification version. Do not collapse them.

Example release record (minimum fields):

```json
{
  "schemaVersion": "release-v1",
  "siteVersion": "2026.12.1",
  "updatedAt": "2026-12-24T00:00:00Z",
  "entries": [
    {
      "version": "2026.12.1",
      "releasedAt": "2026-12-24",
      "title": "Agent home and use cases",
      "summary": "A single agent home and the first use cases.",
      "audiences": ["human", "agent"],
      "changes": [
        {"type": "added", "text": "Published the Agent home.", "href": "/agent-service-docs.md"}
      ],
      "breaking": false,
      "migration": null
    }
  ]
}
```

## 6. External reference notes

Some of the most useful help is about *other people's* software: which client, which mode, which operating system, as observed on a particular day. That is valuable and should not be mixed with product guarantees.

- **Separate content type.** Mark these as `external-reference`. They are not current capabilities, do not go into the runtime contract, and are not "supported integrations". A public Agent home should normally contain at most a clearly labelled link to the index of external notes, not their conclusions.
- **Point, don't promise.** Write "observed in version X on date Y in environment Z", never "supports" or "officially compatible".
- **Required fields:** service name, service surface (e.g. desktop-local / cloud / browser), environment/version if known, observed date, source, what was tried, what was observed, limitations, a review-after date, and status.
- **Labels and status.** Display "third-party reference / not official / may expire / not a compatibility promise". Use a simple lifecycle such as `observed` → `reproduced` → `stale` → `retired`. At `reviewAfter`, an unreviewed note becomes stale; the page remains available with a warning and a pointer to a replacement where one exists.
- **Do not use single observations for product claims.** One successful attempt is not a supported configuration. If facts are missing (for example date or client version), keep the note internal and do not publish a conclusion.
- **Maintenance.** Recheck when the third party changes, when the path into your product changes, and on the review-after date. Keep a source or link for readers and do not expose internal testing details.

## 7. Content type and access level

"External reference" and "internal" are not peers. One describes **what kind** of document it is; the other describes **who may read it**.

Every documentation unit **SHOULD** carry:

```text
kind:    guide | reference | use-case | change-record | external-reference
access:  public | registered | organization | internal   (plus optional policy fields)
```

### 7.1 Access levels

| Level | Who may read | Notes |
|---|---|---|
| `public` | Anyone, without signing in. | Safe for public search and caches. |
| `registered` | Any authenticated user of the platform. | Not staff; not necessarily a member of any organisation. Use for docs that only make sense when signed in. |
| `organization` | Members of a named organisation with the required role. | Reuse the platform's real membership and role checks. Being in the same organisation is not always enough. |
| `internal` | The operator's staff or authorised contributors. | Private wiki/repo; not publicly crawlable. |
| future policy | e.g. a role, an object, or an allowlist. | Use structured extra fields such as `roles` or `scopes`; do not give an old level a new meaning. |

- **Reuse the platform's identity.** Do not create a second account system or a parallel docs-only allowlist. A signed-in user is `registered`; an organisation member is not thereby a member of every team or owner of every object.
- **Enforce before sending content.** For anything except `public`, the server **MUST** check the current session and permission and return only what is allowed. Hiding content with CSS/JavaScript is not access control. Do not put a gated body into a public HTML/JSON asset.
- **Discoverability follows access.** Do not put a gated page in a public sitemap, public search index or the public Agent home summary. Use no-index and private cache rules where appropriate. `registered` content is not a substitute for object-level permission: a reader may read a guide but still must not be able to read another person's data.
- **Defaults are strict.** A missing or unknown access value is denied in enforcement code. The set may grow; consumers should ignore unknown optional fields but not guess at a new level. The four baseline levels are a starting vocabulary, not a ceiling.
- **Content separation.** `public` docs must not quote internal fields, unreleased features or internal links. Public and internal renderings may share a content id/version, but the internal fields are never serialised into a public build.

### 7.2 Access is not a promise to hide a secret

Do not use a doc-level label as the only protection for credentials, personal data or business objects. The service's existing authorisation still governs every API and data read. A documentation access label describes a reader audience; it is not a new security boundary for the product.

## 8. Discovery, caching and maintenance

- Link HTML pages to the site home with `<link rel="describedby" href="/agent-service-docs.md">` and optionally an HTTP `Link` header. Keep an existing `<link rel="describedby" href="/llms.txt">` if present, or list both; Markdown alternates may use `rel="alternate" type="text/markdown"`.
- Keep `robots.txt` and `sitemap.xml` at the appropriate host root. Put public docs in the sitemap; do not put gated/internal pages there. The Agent home is not a replacement for sitemap or structured data.
- Use `ETag` / `If-None-Match` on the home, change records and Markdown views. Short shared cache for public content; private/no-store for authenticated content.
- Give every content family a named owner and a source of truth. The source for capabilities and contracts is the service itself, not a hand-copied page. When a service, policy, major UI path or third-party behaviour changes, mark affected docs for review.
- Review public links and stale claims at least monthly. Corrections are new change entries. Retired URLs should remain reachable or redirect to a replacement.
- Before publishing: validate the single home, the version block, links, the public/internal boundary, status and dates, the JSON/Atom views and access enforcement.

## 9. Minimal conformance checklist

A site that claims "Agent Service Docs Spec 0.1 conformance" **MUST** be able to show:

- [ ] the site-level Agent home at the public host root, served over HTTPS, with both `/agent-service-docs.md` and `/llms.txt` resolving to the same content;
- [ ] H1, blockquote, `Base URL`, `Site version`, `Updated`, `Changelog`;
- [ ] direct content about the product, human/Agent roles and 2–4 use-case links;
- [ ] no full API dump, no internal plan and no unreleased capability claim in the home;
- [ ] at least one situation-shaped use case (or an explicit statement that none exists yet);
- [ ] a versioned public change record whose current version matches the home;
- [ ] external references, if any, labelled and separate from current capabilities;
- [ ] each doc has a kind and an access level; non-public docs are enforced server-side;
- [ ] a public maintenance owner and review path;
- [ ] no claim, logo or wording that this is an official `llmstxt.org` standard.

This checklist is self-attested. There is no certification body. A future version may add machine-readable schemas and test fixtures.

## 10. Versioning this specification

- This is **0.1 draft**. Anything may change; do not base compatibility promises on it.
- Drafts live in the repository; material changes get a `CHANGELOG.md` entry. A new edition may make a previously optional practice required.
- Feedback is welcome as issues or pull requests. This specification does not assert consensus beyond its publishers.
- This specification, its examples and any schemas are offered under the **MIT + NO CLAUDE License (MITNC-1.0)** (`LicenseRef-MITNC-1.0`). See [LICENSE](LICENSE). It is a source-available licence, not OSI-approved open source.
