# Contributing

Thank you for reading ASDS. It is a 0.2 draft and the most useful contribution is usually a concrete problem: a rule that is unclear, a case it would wrongly forbid, or evidence from an implementation.

Read [GOVERNANCE.md](GOVERNANCE.md) for who decides and how a change becomes an edition. Small, specific feedback is more useful than a rewrite.

## Useful contributions

- **Implementation reports.** What did you try, on what site or tool, and where did the specification help or get in the way? Public links, screenshots or a short diff are welcome.
- **Ambiguity and contradiction.** Quote the two requirements or the phrase that can be read two ways.
- **A missing case or a rule that is too expensive** for a small site. Show the cost, not only the concern.
- **An external reference** with a public source, the environment and the date observed, clearly labelled "not official".
- **An example** that is small, real enough to check, and has no private data.
- **Checks or tooling** that make a requirement visible without adding a dependency.

## Issues

Open an issue for a question, a problem or a proposal. Use a short title and include:

1. the section or ASDS number;
2. what you expected, and what happened or could happen;
3. the smallest example you can;
4. whether this affects conformance, an optional practice, or only wording.

Issues are public. Do not include credentials, private links, customer data or internal screenshots. For a vulnerability in the examples or scripts, use the repository's private security reporting channel, or contact the publisher without posting the secret.

## Pull requests

- Keep the change focused. One topic per pull request.
- Quote the section and say who is affected.
- If you propose a new requirement, add it as a new ASDS number and update all of: the closed list in SPEC.md §3.4; the requirement itself; the checklist in §11; [DIFFERENCES.md](DIFFERENCES.md); [CHANGELOG.md](CHANGELOG.md); and an example or check that shows it. Do not reuse or renumber an ASDS number.
- If you remove or relax a requirement, say what a conforming site may now do that it could not before, and whether the change is editorial.
- For any change to the file format, include a compatibility analysis against llms.txt v2.1 (SPEC.md §3.2). A change that would break the invariant is not accepted.
- Do not claim that this project is an official llmstxt.org standard, that a reviewer has certified a site, or that the publisher endorses an implementation.
- Do not rewrite published history. Corrections to released text are new entries or new editions.

## Style

- Use `MUST`, `MUST NOT`, `SHOULD`, `SHOULD NOT` and `MAY` in the RFC 2119 / RFC 8174 sense, and only in normative text (SPEC.md §1.1).
- A requirement is a numbered item (ASDS-NN). Explanatory text should not quietly add an obligation. If it does, give it a number.
- Write plainly. Prefer a concrete subject and an active verb. Avoid "official", "best practice" and "seamless" unless the sentence can defend the word.
- Keep a claim checkable: say what is observed, by whom, on what date and in what environment.
- Keep inherited llms.txt v2.1 material marked as inherited (SPEC.md §3.3). Do not present it as a new ASDS idea.

## Editing examples

The example site lives in `examples/site/`. Its home is `examples/site/llms.txt`, and its links resolve inside that directory.

- Use the site-root `/llms.txt` as the entry, never the retired 0.1 path.
- Keep the inherited order: H1, blockquote, optional `Base URL:`, detail area, H2 file lists.
- Keep the four-line version block immediately after `Base URL:` and before the first H2.
- Every H2 file-list link must be Markdown. All current pages in the example show the same `siteVersion`.
- Update every affected example together: home, use cases, change log views, access metadata and the release ledger. The ledger is the source for the version.
- Run the check from the repository root:

```sh
node scripts/check-examples.mjs
```

The script needs Node.js 20 or later and has no dependencies. If you add an example, say in the pull request what requirement it demonstrates and why the check cannot see a failure there.

## Licence

By contributing you agree that your contribution is licensed under:

- **CC BY 4.0** for specification text and documentation; and
- the **Apache License 2.0** for code, examples, scripts and JSON Schema.

This is inbound = outbound; there is no CLA and no copyright assignment. Only contribute work you have the right to license this way. If you include third-party material, give its source and licence and make sure it is compatible. See [LICENSE](LICENSE), [LICENSE-CODE](LICENSE-CODE) and [NOTICE](NOTICE).

## Conduct

Be specific, factual and respectful. Challenge the proposal, not the person. Do not publish another person's private information. The publisher or an editor may moderate a thread that becomes abusive.
