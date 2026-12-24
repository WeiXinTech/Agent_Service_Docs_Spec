# Prepare a review with an Agent

**Kind:** use-case · **Site version:** 2026.12.25.2

| Field | Value |
|---|---|
| `id` | `prepare-review` |
| `title` | Prepare a review with an Agent |
| `status` | `reviewed` |
| `audience` | team lead preparing a weekly review; Agent |
| `phase` | before the review meeting |
| `lastReviewed` | 2026-12-25 |

**Example:** fictional team and data. Not verified in a production environment.

## When to use

Use this when the person wants to collect the current facts for a weekly review and have an Agent draft a short outline: what changed, what is waiting, and where a decision is needed.

## When not to use

Do not use it to publish a final result without the person, to change another person's work, or to answer a decision request. Use [Read the current review before changing anything](review-read-current.md) when the person only wants to read.

## Preconditions

- The person is signed in and has granted an Agent connection with read access to the selected workspace.
- The connection may draft in the person's own draft area, or the person is present to copy the draft. The Agent must check this before writing.
- The review period and the workspace are named by the person.

## Actors

- **H** — the person leads the review, grants access, and decides what to publish.
- **A** — the Agent reads, drafts and reads back the saved draft.

## Steps

1. **A — read the current guide.** Read [current capabilities](../docs/capabilities.md) and the [workspace guide](../docs/workspace-guide.md). If the connection cannot read the workspace, stop and say so. _Read back:_ the current guide and the granted scope.
2. **A — collect the facts.** Read the items in the review period. For each point, record the item id, its current state and where it was read. _Read back:_ the list of source items and their states.
3. **A — draft the outline.** Write the sections "what changed", "what is waiting" and "where a decision is needed". Mark anything not read as unknown. _Read back:_ the draft text; do not call it saved until the service returns an id.
4. **H — choose.** Show the draft to the person. The person decides whether to change it, publish it, or stop. Do not publish on their behalf without their instruction.
5. **A — save only on instruction.** If the person asks the Agent to save, write to the permitted destination and read the saved object back. _Read back:_ the saved item id, its current version and the fields that were stored.

## Human decisions

- Whether the draft is accurate enough to use.
- Whether to publish it, share it with other people, or discard it.
- Any change of scope, access or recipient.
- The answer to a decision request; the Agent must not answer for the person.

## Success evidence

A saved review (or an intentionally unsaved draft) that the person has reviewed. For a saved review, the Agent read back the item id, the current version, and the sections that were written; they match what the person approved. A submission receipt alone is not success evidence.

## Failure recovery

- **Access denied:** explain which scope may be needed and ask the person to review the grant.
- **Conflict or a changed version:** re-read the item and show the difference; do not overwrite blindly.
- **Write result unknown:** read the item back before retrying; do not submit the same write twice.
- **Expired grant:** ask the person to sign in and grant access again.

---

**Maintenance:** owner Example Site documentation team · review path <https://example.com/feedback> · [Site home](../llms.txt) · [Change log](../changelog.md)
