# Agent Service Docs Spec (ASDS) · 0.2 draft

- **Status:** Working draft · 25 December 2026
- **Publisher:** WeiXinTech
- **Canonical text:** `SPEC.md` in this repository
- **Repository:** <https://github.com/WeiXinTech/Agent_Service_Docs_Spec>
- **Specification version:** 0.2 (draft)

> ASDS 0.2 is WeiXinTech's independent specification for the public documentation a website presents to Agents. It is a compatible extension of [llms.txt v2.1](https://llmstxt.org/): **any site-root `/llms.txt` that conforms to ASDS 0.2 also conforms to llms.txt v2.1.** ASDS adds requirements; it does not replace, amend, or compete with llms.txt v2.1. It is not an official llmstxt.org standard or extension, and is not endorsed by that project.

This is a public draft, not an approved standard. It is maintained in the open at [WeiXinTech/Agent_Service_Docs_Spec](https://github.com/WeiXinTech/Agent_Service_Docs_Spec). The canonical text of the specification is this file. [DIFFERENCES.md](DIFFERENCES.md) lists the delta against llms.txt v2.1, [CHANGELOG.md](CHANGELOG.md) records changes to this document, and [MIGRATION.md](MIGRATION.md) describes the 0.1 → 0.2 transition.

**Contents**

1. Definitions and normative language
2. Scope and non-goals
3. Relationship to llms.txt v2.1
4. Layers and authority
5. The site-root `/llms.txt`
6. Site version and change records
7. Use cases
8. External reference notes
9. Content type and access level
10. Discovery, caching and maintenance
11. Conformance and self-check
12. Versioning this specification
13. Licensing, attribution and marks
14. What changed in 0.2, and migration from 0.1

---

## 1. Definitions and normative language

### 1.1 Normative language

`MUST`, `MUST NOT`, `SHOULD`, `SHOULD NOT` and `MAY` are used as defined in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174).

The requirements of ASDS 0.2 are the numbered items **ASDS-01 to ASDS-21**, together with the requirements of llms.txt v2.1 that apply to the file. Each numbered item and its sub-items form one requirement. Text marked **Inherited** restates llms.txt v2.1 and adds nothing; examples, notes and checklists restate the numbered requirements and add nothing to them. If explanatory text appears to create an obligation that is not in a numbered item, the numbered item controls.

A statement is an **ASDS addition** only if it appears as ASDS-01 to ASDS-21. Section 3.4 lists all of them. ASDS 0.2 adds no other requirement.

### 1.2 Terms

| Term | Meaning in this specification |
|---|---|
| **Site** | A publicly reachable web origin that publishes an Agent home. One site has one site-level Agent home. |
| **Person** | The human an Agent acts for. A person may grant access, make choices, consent, and read the result. |
| **Agent** | A program acting for a person with that person's consent. |
| **Agent home** | The site-level entry document at the site root, `/llms.txt`. In ASDS 0.2 this is the one and only ASDS entry. |
| **Public documentation** | Documentation that anyone can read without signing in. ASDS 0.2 is scoped to public documentation; it also defines access metadata for restricted documentation. |
| **Documentation unit** | A distinct public document presented as part of the site's Agent-facing documentation, together with its representations. |
| **View** | One representation of the same content: HTML, Markdown, JSON or Atom. Two views of one document **MUST NOT** disagree about the content. |
| **Runtime contract** | The service's actual API, schema, permission check and response that decide what happens. |
| **Use case** | A situation-shaped guide following ASDS-14. |
| **External reference** | A dated, time-bound note about third-party behaviour following ASDS-15. |
| **siteVersion** | The identifier of one release of the site's whole public documentation set, in the form `YYYY.MM.DD.N` (ASDS-07). |
| **docRevision** | An optional content hash that identifies the exact bytes of one representation (ASDS-13). |
| **Release ledger** | The single structured record of the site's public releases (ASDS-10 and ASDS-11). |
| **H**, **A** | Actor labels in a use case: **H** = a person must act or decide; **A** = an Agent can act, with the person's authorisation. |

"ASDS" alone means ASDS 0.2. "llms.txt v2.1" means the proposal published at <https://llmstxt.org/> (Markdown source: <https://llmstxt.org/index.md>, last modified 28 November 2026); it is a separate project, not part of this repository.

### 1.3 Conformance

A site **conforms to ASDS 0.2** when its site-root `/llms.txt`, its linked public documentation and the surrounding site satisfy every `MUST` in ASDS-01–ASDS-21 and the applicable requirements of llms.txt v2.1. A `SHOULD` may be departed from only for a reason the site can state; departures do not by themselves invalidate a conformance claim, but a pattern of departures means the site is not following the specification.

Conformance is self-attested. There is no certification body (ASDS-20).

## 2. Scope and non-goals

### 2.1 In scope

- the site-level Agent home at the site root, `/llms.txt`;
- the public documents linked from it, and their Markdown, HTML, JSON and Atom views;
- the site's version identity, its release ledger and change records;
- use cases, external reference notes and public content-type metadata;
- discovery from HTML to Markdown and to the Agent home;
- access-aware publication, caching, review and link maintenance;
- the vocabulary and testable requirements that let a site check itself.

### 2.2 Out of scope

ASDS 0.2 does **not** define or certify:

- API protocols, request or response schemas, authentication, authorisation or consent protocols;
- business data, internal working documents, internal plans, architecture or operational security;
- the design, layout or visual system of a website;
- a ranking signal, a search-engine submission system, or a replacement for `robots.txt` or `sitemap.xml`;
- a licence for crawling, training or other processing of the site's content;
- any claim that a listed capability exists. The runtime contract is the source for that.

### 2.3 What a document cannot do

Documentation is not enforcement. A document never grants a permission, never proves that an action succeeded, and never overrides a current service response. When documentation and the current runtime contract disagree, the reader reports the difference and follows the contract, then the site corrects the documentation in a new release.

## 3. Relationship to llms.txt v2.1

### 3.1 An independent, compatible extension

ASDS 0.2 is published by WeiXinTech as its own specification. It is a **compatible extension** of llms.txt v2.1: it writes down additional requirements for a subset of sites that choose to adopt them, and it uses the structure that llms.txt v2.1 already allows.

It is **not** an official llmstxt.org standard, an official extension, an endorsement by the llms.txt project, or a proposal seeking that project's adoption. No affiliation is claimed. The `/llms.txt` name and the baseline format belong to their project.

### 3.2 The compatibility invariant

**Any site-root `/llms.txt` that conforms to ASDS 0.2 also conforms to llms.txt v2.1.**

This holds because ASDS 0.2 uses only the file name, sections, order, link grammar and link relations of v2.1. Where ASDS asks for text inside the file, that text sits in v2.1's detail area or in its link-list entries; the rest of the ASDS requirements concern the surrounding site, linked documents or HTTP responses and do not change how the file is parsed or what it means.

There is no priority rule between the two documents. **If any ASDS requirement would make an ASDS-conforming `/llms.txt` fail llms.txt v2.1, that requirement is a defect in ASDS and will be changed.** ASDS never resolves a conflict in its own favour, and a site implementing ASDS **MUST NOT** use ASDS to justify a deviation from v2.1.

### 3.3 Inherited from llms.txt v2.1 (not ASDS additions)

The following are **Inherited** from llms.txt v2.1. They are written out so this document can be read on its own, but their authority is the baseline text.

- A file named `llms.txt` may sit at a site root or at a subpath; it covers the URLs under its path. Where more than one file applies, readers use the most specific one. (ASDS-01 fixes the site root for the one ASDS entry.)
- The file may start with an optional byte-order mark. An H1 with the name of the project or site is required.
- A blockquote with a short summary follows. (ASDS-04 requires the summary for an ASDS home.)
- An optional standalone `Base URL: https://.../` line may follow the blockquote. Parsers append a trailing `/` if it is missing; relative links resolve against that base URL, or against the URL the file was fetched from when no base URL is given.
- Zero or more Markdown blocks then give detail: paragraphs, lists, code blocks, and H3 or deeper subheadings. H1 and H2 are reserved for the top-level structure. (This is the **detail area**. ASDS-03 places its version block here.)
- Zero or more H2 sections follow, each with an optional short summary paragraph and a **file list**: a Markdown list whose items contain a required hyperlink `[name](url)` — relative to the base URL or the file's own URL, or absolute — followed optionally by `:` and notes. (ASDS-05 tightens what those links may target.)
- Standard link relations let clients find the relevant files: `rel="alternate" type="text/markdown"` points to the Markdown version of a page, and `rel="describedby"` points to the `llms.txt` file that covers it. They may be given as HTML `<link>` elements or as an HTTP `Link:` response header. (ASDS-06 requires them when an HTML view exists.)
- Markdown versions of pages live alongside HTML (for example by appending `.md` or replacing `.html` with `.md`). Agents view or search the index and follow the links they need; the detail stays behind the links.

These are restatements, not redefinitions. Read [llms.txt v2.1](https://llmstxt.org/) for its authoritative wording.

### 3.4 The complete list of ASDS 0.2 additions

**This table is exhaustive.** ASDS 0.2 adds the requirements below and no others. "Tightened" turns an existing v2.1 recommendation or allowed practice into a requirement. "Added" has no counterpart in v2.1.

| ID | Requirement | Kind |
|---|---|---|
| ASDS-01 | One site-level entry, at the site root `/llms.txt`; the 0.1 path is withdrawn | Tightened |
| ASDS-02 | HTTPS, status 200, UTF-8 Markdown response | Added |
| ASDS-03 | The four-line version block after Base URL and before the first H2 | Added |
| ASDS-04 | What the home must say — and must not claim | Added |
| ASDS-05 | File-list links resolve to Agent-readable Markdown | Tightened |
| ASDS-06 | HTML views expose `describedby` and the Markdown alternate | Tightened |
| ASDS-07 | `siteVersion` format, date and same-day sequence | Added |
| ASDS-08 | RFC 3339 timestamps with an offset; equality with the ledger | Added |
| ASDS-09 | One current `siteVersion` on every public page and view | Added |
| ASDS-10 | One release ledger; required views; no second hand-edited history | Added |
| ASDS-11 | Release record fields and breaking-change migration | Added |
| ASDS-12 | Append-only history; corrections are new entries | Added |
| ASDS-13 | Optional `docRevision` content hash | Added |
| ASDS-14 | Use case minimum structure and verification rules | Added |
| ASDS-15 | External reference notes as a separate, time-bound kind | Added |
| ASDS-16 | Declared content type from a small vocabulary | Added |
| ASDS-17 | Access levels, enforced server-side before content is sent | Added |
| ASDS-18 | Caching and conditional requests | Added |
| ASDS-19 | Maintenance, ownership and link durability | Added |
| ASDS-20 | Self-attested conformance claims; no certification | Added |
| ASDS-21 | Change records are written for the reader: what they can now do or understand; editorial-only releases say so | Added |

[DIFFERENCES.md](DIFFERENCES.md) gives the same mapping with fuller notes on the baseline.

### 3.5 A future baseline

ASDS 0.2 is written against llms.txt v2.1. If that project publishes another version, ASDS 0.2 does not change by itself. A future ASDS edition may adopt a newer baseline after public review. Until such an edition exists, "conforms to ASDS 0.2" means "conforms to ASDS 0.2 and llms.txt v2.1".

## 4. Layers and authority

| Layer | What it is | Examples |
|---|---|---|
| **L0 · Agent home** | One short, readable entry at the site root. Says what this is and where to go next. | `/llms.txt` |
| **L1 · Public documentation** | Current user-facing explanations and routes, all at the same `siteVersion`. | guides, use cases, capabilities pages, change records, external references |
| **L2 · Runtime** | The service's current schema, permissions, state and actual response. | capabilities responses, tool schemas, permission checks, read-back |

**Authority, highest first:**

1. the current service response and the read-back for this request;
2. the current runtime contract (schemas, permission rules, the runtime guide and its version);
3. current public documentation and change records;
4. use cases and external references;
5. summaries in the Agent home.

A lower layer never overrules a higher one. A document does not prove that an action succeeded; only a read-back from the service does. A public page states the limits it actually knows; a use case or example never becomes a guarantee about a third party.

`siteVersion` is a property of the documentation layer, not a claim that the runtime is unchanged. A release record may describe a documentation change; it does not version the API, the CLI, a schema or this specification.

## 5. The site-root `/llms.txt`

### 5.1 One entry (ASDS-01)

A site that implements ASDS 0.2 **MUST** publish its site-level Agent home at the site root:

```text
https://<site>/llms.txt
```

The path `/llms.txt` at the site root is the only ASDS 0.2 compliance entry. This is a tightening of llms.txt v2.1, which also allows files at subpaths. A site **MAY** publish additional llms.txt files at subpaths for its own use; they are governed by v2.1 and are not ASDS entries.

The 0.1 entry path is withdrawn from this specification; [MIGRATION.md](MIGRATION.md) records that old name and the optional redirect. A site **MAY** keep that URL only as one HTTP 301 or 308 redirect to `/llms.txt`; it **MUST NOT** serve it as a second Agent home and **MUST NOT** treat it as an alternative conformance entry. A site **MUST NOT** publish another site-level home that competes with the root `/llms.txt`, and **MUST NOT** require two entries to carry the same bytes.

### 5.2 The response (ASDS-02)

The home **MUST** be publicly readable over HTTPS: no sign-in, and status 200 on a normal request. Its body **MUST** be UTF-8 Markdown. `text/markdown; charset=utf-8` is the preferred media type; `text/plain; charset=utf-8` is also acceptable when the body is Markdown. A response that is an HTML page, an image, a PDF or a redirect chain to another site **MUST NOT** be used as the ASDS entry.

### 5.3 Order of the file (inherited)

The home follows the llms.txt v2.1 order. No ASDS addition changes it:

```text
optional BOM
H1 title
blockquote summary
Base URL: https://example.com/      (optional, but required by this example)
detail area (paragraphs, lists, code, H3+ subheadings)
H2 section
- [name](url): optional note
H2 section
- [name](url): optional note
...
```

An ASDS home **MUST** include the blockquote summary (ASDS-04), **MUST** include the version block in the detail area (ASDS-03), and **MUST NOT** put an H1 or H2 inside the detail area. A `Base URL:` line, when present, **MUST** come before the version block.

### 5.4 The version block (ASDS-03)

After the blockquote and, if present, the `Base URL:` line, and before the first H2 section, the home **MUST** contain the following four lines, consecutive and in this order:

```text
Site version: 2026.12.25.2
Updated: 2026-12-25T09:30:00+08:00
Changelog: https://example.com/changelog.md
Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec
```

- `Site version` carries the current site-wide `siteVersion` (ASDS-07).
- `Updated` carries the release timestamp as an RFC 3339 date-time with an explicit offset (ASDS-08).
- `Changelog` is an absolute URL to the Markdown change log.
- `Spec` is the literal repository URL shown above. Adding it is how a reader can find the exact rules claimed.

These are ordinary text lines in the detail area of llms.txt v2.1, not a new block type or syntax. The labels are case-sensitive as written. A site **MUST NOT** place the version block after the first H2 or inside a file list.

### 5.5 What the home must say (ASDS-04)

In the detail area, before the first H2 section, the home **MUST** let a reader answer:

- what the site or product is, and who it serves;
- how a person starts, and whether signing in or asking for access is needed;
- what a person and an Agent each do, including where a decision or consent must come from the person;
- two to four short starting situations or requests, each linked to a public Markdown document that covers it (a use case where the site publishes one); if the site publishes no use case yet, the home **MUST** say so instead of inventing links;
- where current capabilities and runtime facts come from, and that the runtime contract is authoritative.

The home **MUST** include the v2.1 blockquote summary. It **MUST NOT**:

- present an unreleased capability as available;
- include internal plans, internal architecture, private operational details or internal links;
- include facts that only signed-in users may see;
- become a mirror of the API reference: field tables, endpoint inventories and long policy text belong in linked documents.

The home is a summary, not a contract. It **SHOULD** remain a short overview; for a Chinese-language page, roughly 3,000–6,000 Unicode characters is a working target, not a hard cap. That guidance does not override the content requirements above.

### 5.6 File lists and Markdown targets (ASDS-05)

Every link in an H2 file list **MUST** resolve (following at most one permanent or temporary same-site redirect) to an **Agent-readable Markdown document**: a UTF-8 Markdown body served over HTTPS with status 200 and no HTML wrapper. An H2 file list **MUST NOT** link to an HTML page, JSON, Atom, an image or another non-Markdown resource.

This tightens the v2.1 advice that links "should point to LLM-friendly content, such as markdown versions". Links in the detail area that point to documentation **SHOULD** also be Markdown. Inline links from detail prose to a human action page — sign in, grant access, open a settings screen — **MAY** be ordinary HTML links; they are not part of a file list.

The linked document is the detail. The home lists it by name with a short note; it does not paste its contents.

### 5.7 The HTML human layer (ASDS-06)

An HTML view of a page is optional. When a site publishes one, that page **MUST** expose, in its HTML `<head>` or in an HTTP `Link:` response header:

```html
<link rel="describedby" href="/llms.txt">
<link rel="alternate" type="text/markdown" href="/docs/workspace-guide.md">
```

or the equivalent header:

```text
Link: </llms.txt>; rel="describedby", </docs/workspace-guide.md>; rel="alternate"; type="text/markdown"
```

- `describedby` **MUST** point to the site-root home, not to a retired 0.1 path.
- `alternate` with `type="text/markdown"` **MUST** point to that page's Markdown view.

The relation names, the `type` parameter and support for both `<link>` and HTTP headers are inherited from llms.txt v2.1. What ASDS adds is the requirement to use them whenever an HTML layer exists. A site **MUST NOT** use a link relation or a hidden HTML element as access control (ASDS-17); linked Markdown **MUST** satisfy the same access rule as its HTML view.

### 5.8 A worked home

The complete, valid example used in this repository is [`examples/site/llms.txt`](examples/site/llms.txt). Its opening follows; the full file continues with the H2 file lists.

```markdown
# Example Site

> Example Site is a small workspace where a team prepares its weekly review. A person sets goals, grants access and makes decisions; an Agent can read facts and draft results when the person asks.

Base URL: https://example.com/

Site version: 2026.12.25.2
Updated: 2026-12-25T09:30:00+08:00
Changelog: https://example.com/changelog.md
Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec

### What this is

Example Site is a small workspace for a team's weekly review. A person sets a goal, gives access and makes decisions. An Agent, with that person's authorisation, reads facts and writes progress or a proposed result. The service does not run the Agent and does not make decisions for a person.

### Start here

- **First time:** [Prepare a review with an Agent](use-cases/prepare-review.md)
- **Just looking:** [Read the current review before changing anything](use-cases/review-read-current.md)
- **A decision is needed:** [Answer a decision request](use-cases/answer-decision.md)

## Use cases

- [Read the current review before changing anything](use-cases/review-read-current.md): A read-only path for a person and an Agent.
```

The three starting situations above satisfy ASDS-04; the H2 file lists in the full example satisfy ASDS-05.

## 6. Site version and change records

### 6.1 `siteVersion` (ASDS-07)

`siteVersion` **MUST** match:

```text
YYYY.MM.DD.N
```

- `YYYY`, `MM` and `DD` are the calendar date written in the release's `publishedAt` value, in the UTC offset that value itself carries, written with four, two and two digits. The date **MUST** be a real calendar date. A timestamp and its version date **MUST** use the same offset: `2026-12-25T05:30:00+08:00` has date part `2026.12.25`.
- `N` is a positive decimal integer with no leading zero: `1`, `2`, `3`, …
- On the first release for a calendar date in its `publishedAt` offset, `N` is `1`; each further release for that same date increases `N` by exactly one. The same siteVersion **MUST NOT** be reused.
- A release that changes the current public documentation set **MUST** get a new siteVersion and a new ledger entry (ASDS-10). One siteVersion identifies one snapshot of the whole public documentation set.

Valid: `2026.12.25.1`, `2026.12.25.2`, `2027.01.03.1`.

Not valid for a new release: `2026.12.1`, `2026.12.25`, `2026.12.25.0`, `2026.12.25.01`, `v2026.12.25.1`.

Use the calendar date in the offset written in `publishedAt`, not a separately converted date. For example, `2026-12-25T09:30:00+08:00` has date part `2026.12.25`; the same instant written as `2026-12-25T01:30:00Z` is also 25 December and may use the same form. If an instant is written as `2026-12-24T21:30:00Z`, its date part is `2026.12.24`; a timestamp and its version date **MUST** use the same offset.

`siteVersion` is not an API compatibility version, a schema digest, a CLI version, this specification's version, or a per-document version. A site **MUST NOT** apply this format to those other things, and a site **MUST NOT** give a page its own date-based version.

The 0.1 site version `2026.12.1` may appear only as a historical entry (ASDS-12). It is not a valid 0.2 siteVersion.

### 6.2 Timestamps (ASDS-08)

`Updated` in the home, `updatedAt` at the top of the release ledger, and `publishedAt` on a release entry **MUST** be RFC 3339 date-times with an explicit numeric UTC offset (`Z` or `±HH:MM`). A date-only value such as `2026-12-25` **MUST NOT** be used for these fields. Fractional seconds are allowed.

The home's `Updated`, the ledger's `updatedAt`, and the `publishedAt` of the entry named by the ledger's current `siteVersion` **MUST** denote the same instant. Example: `2026-12-25T09:30:00+08:00`.

`lastReviewed` (a use case) and `reviewAfter` (an external reference) are dates for editorial review, not versions or release timestamps. They are not governed by this format.

### 6.3 One version on every current page and view (ASDS-09)

The current `siteVersion` is the same across the whole site. Every current public documentation page, in every representation the site publishes, **MUST** expose the same value as the release ledger:

| Representation | How the current siteVersion is exposed |
|---|---|
| Markdown | visible text `Site version: <value>` in the page (for example in a footer) |
| HTML | the same visible text; for the home, the ASDS-03 version block suffices |
| JSON | a `siteVersion` field at the top of the object |
| Atom | `<asds:siteVersion>` at feed level, in the `asds` namespace defined below |

The Atom namespace is `https://github.com/WeiXinTech/Agent_Service_Docs_Spec/ns/0.2`:

```xml
<feed xmlns="http://www.w3.org/2005/Atom"
      xmlns:asds="https://github.com/WeiXinTech/Agent_Service_Docs_Spec/ns/0.2">
  <asds:siteVersion>2026.12.25.2</asds:siteVersion>
  ...
</feed>
```

A current public page **MUST NOT** carry its own date-based page version. `lastReviewed` and `docRevision` are not versions: the first is a review date, the second a content hash. If a page or view shows a `siteVersion`, it **MUST** equal the current one; a site **MUST NOT** publish two current pages or two views that disagree.

### 6.4 One release ledger, many views (ASDS-10)

A site **MUST** keep one release ledger as the single source for its version history, and render every change view from it. At least these two public views **MUST** exist at stable URLs:

- a **Markdown change log**, which the `Changelog:` line of the home points to;
- a **JSON release record** in the `release-v2` shape of ASDS-11.

If the site also publishes the change record as HTML and/or as an Atom feed, those views **MUST** be rendered from the same ledger, with the same entries in the same order and the same `siteVersion`. A site **MUST NOT** maintain a second, hand-edited change history elsewhere. A change entry appears in the ledger first; every view is a rendering of it.

The releases are listed newest first. The ledger's top-level `siteVersion` is the current one and **MUST** equal the home's `Site version`.

Because an H2 file list may link only to Markdown (ASDS-05), the home **SHOULD** name the JSON record and any Atom feed in its detail area, and the Markdown change log **SHOULD** link to them.

### 6.5 Release record fields (ASDS-11)

The JSON release record **MUST** be valid JSON with this shape:

```json
{
  "schemaVersion": "release-v2",
  "siteVersion": "2026.12.25.2",
  "updatedAt": "2026-12-25T09:30:00+08:00",
  "entries": [
    {
      "version": "2026.12.25.2",
      "publishedAt": "2026-12-25T09:30:00+08:00",
      "title": "Clarify the evidence for the read-only path",
      "summary": "The read-only use case now names the exact field to read back.",
      "audiences": ["human", "agent"],
      "changes": [
        {
          "type": "fixed",
          "text": "Clarified the success evidence for the read-only use case.",
          "href": "https://example.com/use-cases/review-read-current.md"
        }
      ],
      "breaking": false,
      "migration": null
    }
  ]
}
```

| Field | Requirement |
|---|---|
| `schemaVersion` | The literal `release-v2`. |
| `siteVersion` | The current siteVersion (ASDS-07). |
| `updatedAt` | RFC 3339 with offset; equals the current entry's `publishedAt`. |
| `entries` | Non-empty array, newest first. |
| `version` | The entry's siteVersion. Entries first published under 0.1 keep their original string (ASDS-12). |
| `publishedAt` | RFC 3339 with offset; the release instant. |
| `title` | A short, readable release title. |
| `summary` | A one- or two-sentence summary of the release. |
| `audiences` | Non-empty array of `human` and/or `agent`. |
| `changes` | Non-empty array of change objects. |
| `changes[].type` | One of `added`, `changed`, `fixed`, `removed`, `deprecated`. |
| `changes[].text` | What changed, in plain language. |
| `changes[].href` | Optional URL of the affected public document. |
| `breaking` | Boolean. True means a previously documented path, field, name or behaviour no longer works as documented. |
| `migration` | `null` when `breaking` is false; a non-empty migration or replacement note when `breaking` is true. |

A breaking change **MUST** carry a migration or replacement note. An entry **MUST NOT** be an internal work log, a roadmap promise or a description of an unreleased feature. Additional fields **MAY** be present; readers **MUST** ignore fields they do not understand.

The ledger **MUST** include every published siteVersion and is the source of truth for version history. Every other view's `siteVersion` (including a JSON field or the Atom element in §6.3) **MUST** equal the ledger's current value.

#### 6.5.1 Reader-facing change records (ASDS-21)

A release record is written for a reader deciding what to do next, not as a record of the work done.

- Each `changes[].text` **SHOULD** name the affected subject and what a reader can now do, understand or rely on. When a public document is affected, the change object **SHOULD** link to it in `href`.
- A release that only edits wording, layout, indexes or other editorial matter still needs its ledger entry. Its text **SHOULD** say that it is editorial and **SHOULD NOT** imply a change in capability or behaviour.
- `summary` **SHOULD** give the one or two sentences a reader needs first. It **SHOULD NOT** restate the whole `changes[]` list.
- When a public path, field, permission, name or behaviour changes, the entry **SHOULD** state what a reader has to do differently. A breaking change **MUST** put the replacement in `migration` (see §6.5).

### 6.6 Append-only history and corrections (ASDS-12)

Published entries and editions are history. A site **MUST NOT** edit, delete, reorder, renumber or silently rewrite them. A correction **MUST** be a new entry with a new siteVersion and a new `publishedAt`, appended as the newest release; the earlier entry stays as written. The new entry **SHOULD** name the version or entry it corrects.

Version strings already used **MUST** be preserved, including pre-0.2 values such as `2026.12.1`. They are not valid 0.2 siteVersion values (ASDS-07) and **MUST NOT** be reused for a new release. A one-time move of a 0.1 ledger to `release-v2` **MAY** map fields and add the new required fields, but it **MUST** preserve each entry's version string, meaning, dates and links. Once an entry has been published under ASDS 0.2, it is not rewritten.

A correction to a published release, however small, is a new entry; a typo fix does not reopen an old entry.

### 6.7 `docRevision` (ASDS-13)

A site **MAY** add `docRevision` to a document or representation to identify exact content bytes. When present it **MUST** have the form `sha256:` followed by 64 lowercase hexadecimal digits, and be the SHA-256 digest of the exact UTF-8 bytes of the representation it labels. The digest is computed over bytes without the `docRevision` field itself: for a Markdown footer, remove the whole line that carries the value before hashing; for a JSON field, remove that field; for an HTTP response, prefer the `ETag` or another response header.

```text
docRevision: sha256:<64 lowercase hex digits>
```

A Markdown document may show it in a footer, a JSON record may carry a field of the same name, and an HTTP response may expose the same content hash. `docRevision` is not a version: it does not replace siteVersion, does not substitute for a release entry, and changes whenever its exact bytes change. Two views of the same content may have different revisions because their bytes differ. If showing a self-referential value would make the hash unstable, expose it in an HTTP header or a separate metadata field rather than in the hashed body.

## 7. Use cases (ASDS-14)

A use case is a short, situation-shaped guide. It is not an endpoint reference and not a product brochure. It answers: *In this situation, where do I start, who does what, when must a person decide, and what do I read back to know what actually happened?*

A page presented as a use case **MUST** state all of the following. The field names are a vocabulary; the presentation may be a table, a headed section or structured metadata, but a reader **MUST** be able to identify each field.

| Field | Requirement |
|---|---|
| `id` | A stable identifier. A title change does not change it. |
| `title` | A short, recognisable situation. |
| `status` | E.g. `draft`, `reviewed`, `verified`, `stale`, `retired`; the site defines the values it uses. |
| `audience` | Who the use case is for, in a short, stable label. |
| `phase` | When in the person's work it applies, in a short, stable label. |
| `whenToUse` | The situation in which to use it. |
| `whenNotToUse` | The boundary: what this use case is not for. |
| `preconditions` | Account, role, consent, scope or other prerequisites. |
| `actors` | Who acts. Every step **MUST** state whether a person (**H**) or an Agent (**A**) acts; use "both" only when both really act. |
| `steps` | The path in order: the action and what to read back. |
| `humanDecisions` | Where a person must choose, consent or respond; what an Agent must not decide for them. |
| `successEvidence` | The object, version or read-back that proves the result. A submission receipt is not proof. |
| `failureRecovery` | What to do on denial, conflict, an unknown result or an expired grant. |
| `lastReviewed` | The date of the latest material review. |

In addition:

- A use case **MUST** say when it is a fictional or illustrative example.
- A use case **MUST NOT** be called `verified` unless it was actually exercised and read back in a stated environment. State what was verified in a version-independent way; label an unverified example as such.
- When the runtime guide, schema, permission model or main UI path changes, affected use cases **MUST** become stale until reviewed.
- Public and internal views **MUST** stay distinct. Internal test notes, internal operation names, architecture or evaluation data do not belong in the public view. Both views may share an `id`.
- When one use case is published in several formats, the views **SHOULD** be generated from one source and guide the reader the same way. Do not fork the prose.

Suggested (not required) locations: `/use-cases/<id>.md` for the Markdown document, `/use-cases/` for an index, and a JSON index with `id`, `title`, `status`, `audience`, `phase`, `lastReviewed` and `url`. Names are guidance, not a protocol.

A complete example is [`examples/site/use-cases/review-read-current.md`](examples/site/use-cases/review-read-current.md).

### 7.1 A compact example record

```markdown
# Read the current review before changing anything

- **id:** `review-read-current`
- **status:** `reviewed`
- **audience:** person leading a review; Agent preparing it
- **phase:** in progress
- **lastReviewed:** 2026-12-25

**Example:** fictional team and data.

## When to use

Use this when the person wants to know what is happening now, what is waiting,
and whether a decision is needed. Do not use it to write a result or to decide
for the person.

## Steps

1. **A — read the current guide.** ...
2. **A — locate the item.** ...
3. **H — decides.** If there is a choice, put the options and reasons to the
   person. Do not choose or answer for them.

## Success evidence

The person can point to the item and state its current condition; the facts
match a current read. No write was made.

## If something goes wrong

If access is denied, explain the scope that may be needed and ask the person
to review it. If the result is unknown, read the current item before trying
again.
```

The repository example reports all fourteen fields explicitly, including `whenNotToUse`, `preconditions`, `actors`, `humanDecisions`, `successEvidence` and `failureRecovery`.

## 8. External reference notes (ASDS-15)

Some of the most useful help is about *other people's* software: which client, which mode, which operating system, as observed on a particular day. That is valuable, and it is not a product guarantee.

A page presented as an external reference **MUST**:

- display the label **"Third-party reference · not official · may expire · not a compatibility promise"**, or an unambiguous equivalent in its own language;
- state: the service name; the service surface (for example desktop app, cloud, browser); environment and version if known; the observed date; the source; what was tried; what was observed; its limitations; a `reviewAfter` date; and its `status`;
- use a simple lifecycle — for example `observed` → `reproduced` → `stale` → `retired` — and define any values it uses;
- become `stale` at `reviewAfter` if it has not been reviewed, remain available with a warning, and point to a replacement where one exists;
- describe what was observed, not what is "supported": write "observed in version X on date Y in environment Z", never "supports" or "officially compatible";
- be kept out of the runtime contract and out of "supported integrations". An external reference is not a current capability.

A single observation **MUST NOT** be presented as a supported configuration. If the date, environment or source is unknown, do not publish a conclusion. Recheck the note when the third party changes, when the path into the product changes, and at `reviewAfter`. Keep the source for readers and do not expose internal test details.

A public Agent home **SHOULD** link at most a clearly labelled external-reference index, not the conclusions of individual notes. The index is Markdown and states the "not official" label.

A complete example is [`examples/site/guides/third-party/desktop-local-computer.md`](examples/site/guides/third-party/desktop-local-computer.md).

## 9. Content type and access level

"External reference" and "internal" are not peers. One says **what kind** of document this is; the other says **who may read it**.

### 9.1 Content type (ASDS-16)

Every documentation unit **MUST** declare its content kind, one of:

| Kind | What it is |
|---|---|
| `guide` | Task-oriented explanation or instructions. |
| `reference` | A lookup for a concept, field or API surface. |
| `use-case` | A situation-shaped guide meeting ASDS-14. |
| `change-record` | A change log or release record (ASDS-10 and ASDS-11). |
| `external-reference` | A dated note about third-party behaviour meeting ASDS-15. |

A site **MAY** define additional kinds, but **MUST NOT** use one of these words for a document that does not meet that kind's requirements. The kind **MUST** be stated in public metadata — in the document's header, in a metadata file, or in an index — and used consistently in indexes and feeds. A site **MUST NOT** use an access level (ASDS-17) as though it were a content kind.

The repository example [`examples/access-policy.yaml`](examples/access-policy.yaml) shows one way to declare kind and access without inventing a new access-control mechanism.

### 9.2 Access levels (ASDS-17)

Every documentation unit **MUST** have an effective access level. The baseline levels are:

| Level | Who may read | Notes |
|---|---|---|
| `public` | Anyone, without signing in. | Safe for public search and caches. |
| `registered` | Any authenticated user of the platform. | Not staff by default; not necessarily a member of any organisation. |
| `organization` | Members of a named organisation with the required role. | Reuse the platform's real membership and role checks. Membership alone is not always enough. |
| `internal` | The operator's staff or authorised contributors. | Private, not publicly crawlable. |
| extension | A role, object, or allow-list declared with structured fields. | Add e.g. `roles` or `scopes`; do not give an old level a new meaning. |

Requirements:

- The access level describes a reader audience; it is not a new security boundary for the product. The service's existing authentication and object-level permission checks still govern every read. A docs label **MUST NOT** be the only protection for credentials, personal data or business objects.
- For anything other than `public`, the server **MUST** check the current session and permission and send only what is allowed. Hiding content with CSS or JavaScript is not access control. A gated body **MUST NOT** be embedded in a public HTML, JSON or Markdown asset.
- Discovery follows access. A non-public page **MUST NOT** appear in the public sitemap, a public search index, or the public Agent home summary. Use no-index and private cache rules where appropriate.
- `registered` does not replace object-level permission: a reader may read a guide and still not read another person's data.
- A missing or unknown access value **MUST** be denied by enforcement code. A consumer **MUST NOT** treat an unknown level as public. The set of levels **MAY** grow with structured extension fields.
- Public and internal renderings may share a content id or version, but internal fields **MUST NOT** be serialised into a public build. A public document **MUST NOT** quote internal fields, unreleased features or internal links.

## 10. Discovery, caching and maintenance

### 10.1 Link discovery (ASDS-06, repeated for the implementation view)

For every HTML public documentation page, both relations **MUST** be present (in HTML and/or HTTP); the site-root `/llms.txt` **MUST** also be reachable from ordinary navigation. A `rel="describedby"` header is also useful on non-HTML resources, as llms.txt v2.1 notes. `robots.txt` and `sitemap.xml` **MUST** remain at the appropriate host root; public documentation **SHOULD** be in the sitemap, and gated or internal pages **MUST NOT** be. The Agent home is not a replacement for a sitemap or structured data, and the presence of `/llms.txt` is not a ranking signal.

Example header, on an HTML page and, where supported, on its Markdown view:

```text
Link: </llms.txt>; rel="describedby",
      </docs/workspace-guide.md>; rel="alternate"; type="text/markdown"
```

### 10.2 Caching and conditional requests (ASDS-18)

- The Agent home, the JSON release ledger and every public Markdown view **MUST** expose an `ETag`, and **MUST** answer a matching `If-None-Match` with `304 Not Modified` without a body. `Last-Modified` / `If-Modified-Since` **MAY** supplement this.
- Public content **MAY** use a short shared cache. Authenticated or restricted content **MUST** use `Cache-Control: private` or `no-store` and **MUST NOT** be stored in a shared cache.
- A conditional request **MUST** go through the same access check as a normal request; a 304 **MUST NOT** reveal that a restricted resource exists to someone who cannot read it.
- After a release, current responses **MUST** expose the new siteVersion; stale caches **MUST** be invalidated or revalidated (for example with the changed ETag).

### 10.3 Maintenance, ownership and link durability (ASDS-19)

- A site **MUST** name a public owner (a person or team) and a review path (issue tracker, email or feedback link) for its Agent-facing documentation, and make both reachable from the documentation.
- A site **SHOULD** review links, version claims and stale statements at least monthly, and record the date of the last review.
- When a service, policy, main UI path, permission model or third-party behaviour changes, affected documents **MUST** be updated or marked stale.
- A previously public documentation URL **MUST NOT** return a bare 404. It **MUST** remain reachable, redirect (301/308) to its successor, or return `410 Gone` with a link to the successor. A site **MUST NOT** leave an adopter following a dead link with no replacement.
- The source of truth for capabilities and contracts is the service, not a hand-copied page. Record which source a page was derived from when that helps the reader.
- Before publishing, validate the single home, its version block, links, the public/internal boundary, status and dates, the JSON/Atom views, and access enforcement. The checklist in section 11 is the minimum.

## 11. Conformance and self-check

### 11.1 Claims (ASDS-20)

A site **MAY** claim "Conforms to Agent Service Docs Spec 0.2" only if it satisfies ASDS-01–ASDS-21 and the applicable requirements of llms.txt v2.1. A conformance statement **MUST** name the `siteVersion` it was checked against and the date of the check. A claim covers that siteVersion; later releases renew or revise it.

Conformance is self-attested. There is no certification body and the publisher does not operate a certification programme. A site **MUST NOT** call its implementation "certified", "approved" or "official", or imply endorsement by llmstxt.org or WeiXinTech. A site that implements only part of ASDS **MUST** say it is partial and **MUST NOT** claim conformance.

### 11.2 Self-check

A site claiming conformance **MUST** be able to answer yes to each item below. The parenthetical ASDS number is the requirement being checked; the checklist adds nothing new.

**Entry and format**

- [ ] ASDS-01 — the one site-level entry is at the site root `/llms.txt`; no competing site-level home; any 0.1 path is only a redirect.
- [ ] ASDS-02 — the home is public over HTTPS, returns 200, and its UTF-8 body is Markdown.
- [ ] ASDS-03 — after the Base URL and before the first H2 there are the four consecutive lines `Site version`, `Updated`, `Changelog`, `Spec`, with the literal Spec URL.
- [ ] ASDS-04 — the blockquote and the required first-page content are present; no unreleased capability, internal plan, internal link or gated fact is claimed.
- [ ] ASDS-05 — every H2 file-list link resolves to an Agent-readable Markdown document; no HTML, JSON, Atom or image.
- [ ] ASDS-06 — every HTML view links `rel="describedby"` to the root home and `rel="alternate" type="text/markdown"` to its Markdown view.

**Version and history**

- [ ] ASDS-07 — the current `siteVersion` matches `YYYY.MM.DD.N`, its date is the calendar date written in `publishedAt`'s own offset, `N` is the next number for that date, and it has not been reused.
- [ ] ASDS-08 — `Updated`, `updatedAt` and `publishedAt` are RFC 3339 with offsets and denote the same instant for the current release.
- [ ] ASDS-09 — every current public page and every published view exposes the same `siteVersion`; no page has its own date-based version.
- [ ] ASDS-10 — the Markdown change log and JSON ledger exist at stable public URLs and are rendered from one ledger; HTML and Atom views, if any, use the same entries and version.
- [ ] ASDS-11 — the ledger is valid `release-v2` JSON with the required fields; entry order is newest first; breaking changes carry migration notes.
- [ ] ASDS-12 — no published entry or version has been rewritten, deleted or renumbered; corrections are new entries; legacy `2026.12.1` is preserved in history.
- [ ] ASDS-13 — if `docRevision` is used, it is `sha256:` plus 64 lowercase hex digits of the exact UTF-8 bytes; it is not presented as a version.

**Documents and access**

- [ ] ASDS-14 — every use case states the required fields, actor labels, decision points, success evidence, recovery and `lastReviewed`; fictional examples are labelled; "verified" is not claimed without a read-back.
- [ ] ASDS-15 — every external reference carries the "not official / may expire" label and all required fields, lifecycle, limitations and `reviewAfter`.
- [ ] ASDS-16 — every documentation unit declares a content kind from the vocabulary (or a declared addition), consistently.
- [ ] ASDS-17 — every unit has an effective access level; non-public content is enforced server-side before sending and is absent from public indexes and caches; unknown levels are denied.
- [ ] ASDS-18 — the home, ledger and Markdown views expose `ETag` and honour `If-None-Match`; restricted content is not shared-cached.
- [ ] ASDS-19 — a public owner and review path are named; review is current; retired URLs remain reachable or redirect; stale claims are reviewed or marked.
- [ ] ASDS-20 — the claim names this version, the siteVersion and the date; it is self-attested and makes no certification or official-endorsement claim.
- [ ] ASDS-21 — change entries say what a reader can do, understand or rely on (or plainly say the release is editorial only); `summary` does not restate the full `changes[]` list.

The repository's zero-dependency script `node scripts/check-examples.mjs` checks the examples in this repository, not a site's conformance. It is a starting point, not a certification tool.

## 12. Versioning this specification

- This document is **0.2 draft**. Before 1.0, editions may change in any way, and there is no compatibility promise for a draft. Do not base a durable compatibility promise on 0.2 alone.
- From 1.0, this project intends to follow a compatibility-aware sequence: a **major** edition may add, change or remove requirements; a **minor** edition may clarify existing requirements and add optional fields or mechanisms that do not make a previously conforming site non-conformant; a **patch** edition is editorial and changes no requirement. A site conforms to a named edition, not to "ASDS" in the abstract.
- Any edition **MUST** preserve the compatibility invariant of section 3: an ASDS-conforming `/llms.txt` conforms to the llms.txt version named by that edition. A change to that baseline is a new edition subject to review.
- A published edition is not silently rewritten. Its text remains in the repository's history. A substantive correction is a new edition with a [CHANGELOG.md](CHANGELOG.md) entry; purely typographic fixes may be committed in place and are still listed. `CHANGELOG.md` is the record of editions; Git history is the archive.
- The specification's version (`0.2`), the release record schema (`release-v2`), a site's `siteVersion` and a page's `docRevision` are four different things and **MUST NOT** be conflated.
- Proposals, review and the decision process are described in [GOVERNANCE.md](GOVERNANCE.md); how to contribute is in [CONTRIBUTING.md](CONTRIBUTING.md).

## 13. Licensing, attribution and marks

- All material in this repository — the specification text, documentation, code, examples, scripts and JSON Schema — is licensed under the **MIT + NO CLAUDE License (MITNC-1.0; SPDX identifier `LicenseRef-MITNC-1.0`)**; see [LICENSE](LICENSE). This is the same licence used by the 0.1 edition.
- The licence is source-available, not an OSI-approved open-source licence. Its copyright and permission notice and its NO CLAUDE exclusion apply to reuse and redistribution.
- When reusing the text, credit "Agent Service Docs Spec (ASDS) 0.2, WeiXinTech", link to <https://github.com/WeiXinTech/Agent_Service_Docs_Spec>, link [LICENSE](LICENSE), and indicate changes. Do not describe MITNC-1.0 as an open-source licence.
- The names and marks of WeiXinTech and of implementing sites remain their own. llms.txt and llmstxt.org are the names of a separate project; this repository claims no ownership of them and grants no rights in them. No certification, endorsement or official status is implied by the name ASDS or by a claim of conformance.
- Copyright © 2026 重庆未心科技有限公司 (WeiXinTech).

## 14. What changed in 0.2, and migration from 0.1

ASDS 0.2 is a breaking draft revision. The full list is in [CHANGELOG.md](CHANGELOG.md); the step-by-step guide is in [MIGRATION.md](MIGRATION.md). The main changes:

- **Entry.** `/llms.txt` at the site root is the only 0.2 entry. The 0.1 primary name `/agent-service-docs.md` is withdrawn; a site may keep it only as a redirect. The requirement to publish two byte-identical entries is gone.
- **Relationship.** The text now states the compatibility invariant up front: every ASDS 0.2 `/llms.txt` also conforms to llms.txt v2.1. It is not an official extension and never wins a conflict.
- **Version block.** It gains the `Spec:` line, follows the `Base URL:`, and uses a new siteVersion and RFC 3339 `Updated`.
- **Version rules.** `siteVersion` is `YYYY.MM.DD.N`, shared by every current public page and every HTML/Markdown/JSON/Atom view. One release ledger drives all views; entries are append-only; `docRevision` identifies exact bytes. The 0.1 example value `2026.12.1` stays in history and is not rewritten.
- **Agent-first links.** File-list links go to Markdown, not HTML. HTML is an optional human layer that points back to Markdown and to the home. The inherited llms.txt v2.1 mechanisms and order are unchanged.
- **Use cases, external references, access and maintenance.** The 0.1 concepts are kept with tighter, checkable fields and rules.
- **Licence.** No change: the repository remains under the MIT + NO CLAUDE License (MITNC-1.0), as in 0.1.

A 0.1 implementation is not automatically 0.2-conformant; [MIGRATION.md](MIGRATION.md) describes the one-time transition.
