# Read the current review before changing anything

**Kind:** use-case · **Site version:** 2026.12.25.2

| Field | Value |
|---|---|
| `id` | `review-read-current` |
| `title` | Read the current review before changing anything |
| `status` | `reviewed` |
| `audience` | person leading a review; Agent preparing it |
| `phase` | in progress |
| `lastReviewed` | 2026-12-25 |

**Example:** fictional team and data. Not verified in a production environment.

## When to use

Use this when the person wants to know what is happening now, what is waiting, and whether a decision is needed. Use it for a first read of the weekly review, before anything is changed.

## When not to use

Do not use it to write a result, to change another person's item, or to answer a decision on the person's behalf. Use [Prepare a review with an Agent](prepare-review.md) for drafting, or [Answer a decision request](answer-decision.md) for a decision.

## Preconditions

- The person is signed in and has granted an Agent connection with read access to the selected workspace.
- The Agent knows the workspace and the item the person means. Do not ask for a password or a token.
- If the connection cannot read the workspace, stop and say so.

## Actors

- **H** — the person leading the review, who chooses and decides.
- **A** — the Agent preparing the review, who reads and reports the facts.

## Steps

1. **A — read the current guide.** Read the current [capabilities](../docs/capabilities.md) and the [workspace guide](../docs/workspace-guide.md). _Read back:_ the guide version and the access scope the connection has.
2. **A — locate the item.** Use the item the person named. Do not guess from a similar title. Read its current state and latest recorded activity. _Read back:_ the item id and its current state.
3. **A — report the facts.** State what is current, what is waiting, what is needed next, and where that fact was read. If the record is absent, say it is absent. _Read back:_ the source fields and any `docRevision` offered by the service.
4. **H — decide.** If there is a choice, put the options and reasons to the person, including what is not known. Do not choose or answer for them.

## Human decisions

The person decides what, if anything, to do next. The Agent must not submit a result, grant a new scope, or answer a decision request while acting for the person.

## Success evidence

The person can point to the item and state its current condition; the facts match a current read. No write was made.

## Failure recovery

- **Access denied:** explain which scope may be needed and ask the person to review the grant.
- **Version changed while reading:** read the item again; do not reconstruct from memory.
- **Unknown result:** read the current state before trying anything again.
- **Expired grant:** ask the person to sign in and grant access again; do not reuse an old token.

---

**Maintenance:** owner Example Site documentation team · review path <https://example.com/feedback> · [Site home](../llms.txt) · [Change log](../changelog.md)
