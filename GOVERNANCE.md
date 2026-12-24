# Governance

- **Publisher:** WeiXinTech (重庆未心科技有限公司)
- **Current edition:** ASDS 0.2, working draft, 25 December 2026
- **Canonical specification:** [SPEC.md](SPEC.md)

ASDS is an independent public specification published by WeiXinTech. This document says who decides, how a proposal becomes an edition, and what compatibility is and is not promised. It is not a claim to be a standards body, and the project does not claim consensus beyond its contributors and publisher.

## 1. What is governed

This document covers the ASDS specification, its explanatory documents and its repository. It does not govern any implementing site, any third-party product, or the llms.txt project. A site that adopts ASDS decides its own version, content and release process; the project does not certify it.

## 2. Roles

- **Publisher — WeiXinTech.** Holds the specification name and publication channel, appoints the editors, and is the final decision-maker if editors disagree or no editor is available. It may decline a proposal.
- **Editors.** Triage issues, guide discussion, review and merge pull requests, maintain the specification and examples, and publish editions. The publisher records the maintainer entry and contact route in [MAINTAINERS.md](MAINTAINERS.md); contributor history records individual contributions.
- **Contributors.** Anyone who reports a problem, implements a site, tests an idea, or sends a pull request.
- **Implementers and readers.** Sites and people who use ASDS. Their implementation reports and questions are the main evidence of whether a requirement is clear and affordable.

The project is small and does not pretend to a formal membership or voting system. Decisions are made in public issues and pull requests, by the editors and the publisher, with reasons recorded.

## 3. Proposals and discussion

1. **Open an issue** for a problem, an ambiguity, a missing case or an implementation report. Link to a public implementation or example when possible.
2. **Describe the problem before the wording.** What fails, for whom, in what situation? What happens today under the specification? Is this a defect, a missing rule or an optional improvement?
3. **Discuss in public.** The editors label the issue and may ask for evidence. A material change **SHOULD** remain open for comment for at least 14 days. A shorter period is allowed for an obvious typo or an urgent correction, and the reason is recorded.
4. **A material change uses a pull request** with: the exact sections affected; the reason; the smallest example; an impact analysis against llms.txt v2.1 (SPEC.md §3); who is affected; and the effect on existing implementers.
5. **Decide and record.** The pull request records the decision and any unresolved objection. The project does not claim formal consensus. Rejected proposals stay in the issue history with the reason.
6. **Publish.** Accepted changes are listed in [CHANGELOG.md](CHANGELOG.md), and the edition is committed. A change that adds or changes a requirement also updates the numbered list in SPEC.md §3.4, [DIFFERENCES.md](DIFFERENCES.md), the self-check and the examples.

Anyone may challenge the compatibility invariant in a proposal; the editors must address it explicitly. A requirement that would make an ASDS-conforming file fail llms.txt v2.1 is rejected or reworked, because the invariant is a condition of publication (SPEC.md §3.2).

## 4. Review and merging

- At least one editor who did not write the change reviews it before merge. Where there is only one editor, that editor records why a second review was not available; the publisher may review instead.
- A material change needs a public pull request and a CHANGELOG entry. A purely typographic fix may be merged directly and listed in the CHANGELOG.
- Checks in `scripts/check-examples.mjs` should pass for changes to the examples. A requirement should come with a check or a stated manual test where the repository can do so.
- The editors **SHOULD** review the specification, links and open issues at least twice a year. There is no promise of a release date or a fixed cadence.
- Decisions are public. Security reports that need privacy follow section 7.

## 5. Editions and compatibility

### 5.1 Edition numbers

ASDS has a separate version from every site's `siteVersion` and from the `release-v2` record shape. They must not be conflated.

- **Before 1.0:** editions are drafts. They may add, change or remove requirements in any release. There is no compatibility promise; a site should pin the edition it checked.
- **From 1.0:** a **major** edition may add requirements or change or remove existing ones. A **minor** edition may clarify existing requirements and add optional fields or mechanisms, but must not make a site that conforms to the previous minor edition non-conformant. A **patch** edition is editorial and changes no requirement.
- A site conforms to a named edition. Conformance to an earlier edition does not imply conformance to a later one.

### 5.2 What is promised

- **The llms.txt compatibility invariant is permanent for an edition.** Each edition names the llms.txt baseline it extends, and every `/llms.txt` conforming to that edition conforms to that baseline. A conflict is an ASDS defect. ASDS never claims priority over llms.txt v2.1.
- **Published text is not silently rewritten.** A published edition remains citable. Substantive corrections are new editions with CHANGELOG entries; typographic fixes are listed too. The repository and its history are the archive.
- **No certification.** Conformance is self-attested (SPEC.md §11). The publisher may publish examples and accept implementation reports, but issues no certificate and endorses no site.
- **No forward promise for drafts.** 0.2 is a draft; anything may change before 1.0.

### 5.3 Adoption of a new llms.txt baseline

If llmstxt.org publishes a newer baseline, an ASDS edition may adopt it only after public review. Until a new ASDS edition says otherwise, an edition stays tied to the baseline it names. ASDS does not follow "latest" automatically.

## 6. Licence, contribution and marks

- Contributions to specification text and documentation are accepted under **CC BY 4.0**. Contributions to code, examples, scripts and JSON Schema are accepted under the **Apache License 2.0**. This is inbound = outbound; there is no CLA and no copyright assignment.
- By submitting a contribution you confirm you have the right to license it on those terms. Do not contribute material you cannot license that way, or third-party text without its licence and attribution.
- [NOTICE](NOTICE) records attribution. Reuse should credit "Agent Service Docs Spec (ASDS) 0.2, WeiXinTech", link the repository and licence, and indicate changes.
- The 0.1 edition was published under MIT + NO CLAUDE (MITNC-1.0); that licence applies to 0.1 only. The text is kept at [licenses/MITNC-1.0.txt](licenses/MITNC-1.0.txt).
- The name ASDS and the names of WeiXinTech and implementing sites remain their owners'. The `llms.txt` name and format belong to their project. No use of a name should imply certification, endorsement or official status.

## 7. Corrections, privacy and conduct

- A typo or broken link can be fixed by pull request and is listed in the CHANGELOG. A correction that changes what a reader would understand as the rule is a new edition, not a silent edit.
- Do not put secrets, customer data or private links in an issue or example. For a vulnerability in the examples or scripts, use the private reporting route in [MAINTAINERS.md](MAINTAINERS.md) without including the secret in a public issue.
- Discussion should be specific, factual and respectful. Challenge the proposal, not the person. A publisher or editor may moderate a thread that becomes abusive or discloses private information.

## 8. Changing this document

Changes to governance follow the same public issue and pull-request process. A change to the compatibility promise or the licence policy needs the publisher's explicit agreement, recorded in the pull request.
