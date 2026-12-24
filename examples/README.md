# ASDS 0.2 examples

`site/` is a miniature, fictional website that implements ASDS 0.2. The file `site/llms.txt` is the Agent home that a real site serves at its root `/llms.txt`. Relative links resolve inside `site/`, so the example can be read as a whole. The `example.com` host and the links that use it are illustrative and do not resolve.

Example Site, its team, its records and the observed desktop app are fictional. Nothing here is a claim about a real product.

## Files

| File | Shows |
|---|---|
| [`site/llms.txt`](site/llms.txt) | The 0.2 Agent home: H1, blockquote, Base URL, four-line version block in the detail area, then H2 file lists of Markdown links. |
| [`site/use-cases/review-read-current.md`](site/use-cases/review-read-current.md) | A complete use case using the ASDS-14 fields (read-only path). |
| [`site/use-cases/prepare-review.md`](site/use-cases/prepare-review.md) | A use case with a write, a human decision and read-back. |
| [`site/use-cases/answer-decision.md`](site/use-cases/answer-decision.md) | A use case where the person, not the Agent, decides. |
| [`site/docs/capabilities.md`](site/docs/capabilities.md) | A public capability summary that points at the authoritative runtime contract. |
| [`site/docs/workspace-guide.md`](site/docs/workspace-guide.md) | A guide covering roles, grants and state. |
| [`site/changelog.json`](site/changelog.json) | The `release-v2` ledger: two releases on one calendar date, a correction entry, a breaking change with migration, and the preserved 0.1 version `2026.12.1`. |
| [`site/changelog.md`](site/changelog.md) | The Markdown change log rendered from the same ledger. |
| [`site/changelog.atom`](site/changelog.atom) | The Atom view, with `<asds:siteVersion>` in the ASDS namespace. |
| [`site/guides/third-party/desktop-local-computer.md`](site/guides/third-party/desktop-local-computer.md) | An external reference: labelled, dated, limited and time-bound. |
| [`access-policy.yaml`](access-policy.yaml) | Content `kind` and access metadata, including restricted and organisation-scoped units. It is metadata, not an access-control system. |

The current `siteVersion` is **`2026.12.25.2`** throughout. The ledger keeps the earlier same-day release `2026.12.25.1` and the historical 0.1 value `2026.12.1`; no old version is renumbered.

## Validate

From the repository root, with Node.js 20 or later and no dependencies:

```sh
node scripts/check-examples.mjs
```

The script checks the inherited llms.txt v2.1 order, the ASDS version block, the siteVersion format and its date (from the timestamp’s own offset), the equality of the version across pages and views, the ledger fields and order, Markdown file-list targets, local relative links, and the absence of the retired 0.1 entry path from the examples. It is a repository example check, not a certification tool or a complete validator for a real site.

## License

Everything in this directory is licensed under the Apache License 2.0; see [../LICENSE-CODE](../LICENSE-CODE). The specification text is CC BY 4.0; see [../LICENSE](../LICENSE).
