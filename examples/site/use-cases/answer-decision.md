# Answer a decision request

**Kind:** use-case · **Site version:** 2026.12.25.2

| Field | Value |
|---|---|
| `id` | `answer-decision` |
| `title` | Answer a decision request |
| `status` | `reviewed` |
| `audience` | person asked to answer a decision; Agent helping them understand it |
| `phase` | a decision request is waiting |
| `lastReviewed` | 2026-12-25 |

**Example:** fictional team and data. Not verified in a production environment.

## When to use

Use this when a decision request is open, the person is the one asked to answer it, and they want an Agent to show the options, gather the facts and record the person's own answer.

## When not to use

Do not use it to choose on the person's behalf, to answer for someone else, to edit an earlier decision, or to bypass the person's consent. Use [Read the current review before changing anything](review-read-current.md) if the person only wants to understand the current state.

## Preconditions

- The person is signed in, can see the decision request, and is the person the request addresses.
- The Agent has permission to read the request and, if the person wants to record an answer, to write that answer.
- The request has not expired and the person has not already answered it.

## Actors

- **H** — the person who is asked to decide and whose answer is recorded.
- **A** — the Agent, which explains the request, shows options and records the person's stated answer.

## Steps

1. **A — read the request.** Read the question, the options, the deadline, the requester and the current state. _Read back:_ the request id, its version and whether it is still open.
2. **A — show the options.** State each option and its stated consequences. Mark anything unknown. Do not reduce the options to a recommendation unless the person asks for one.
3. **H — decide.** The person chooses an option and may add a comment. The Agent must not choose, infer a choice from silence, or fill in a default.
4. **A — record exactly what the person said.** If the person asks the Agent to submit, write only their stated answer and comment. _Read back:_ the saved decision, its author and its version.
5. **A — confirm the result.** Tell the person what was recorded and where they can read it. If the service is unavailable, say the outcome is unknown.

## Human decisions

The choice itself belongs to the person, as does any comment, the option to abstain, and whether to answer at all. The Agent must not decide, answer on silence, change the wording to something the person did not approve, or record an answer for another person.

## Success evidence

A read-back of the decision record: the request id, the chosen option (or abstention), the person's comment, the author and the record's current version. A toast, a submission receipt or the Agent's own message is not proof.

## Failure recovery

- **Access denied:** explain which scope may be needed and ask the person to review it.
- **The request changed or was already answered:** re-read it and show the current state; do not overwrite.
- **Write result unknown:** read the request again before retrying; never submit a second answer blindly.
- **Request expired:** tell the person; do not attempt to reopen it without a new request.

---

**Maintenance:** owner Example Site documentation team · review path <https://example.com/feedback> · [Site home](../llms.txt) · [Change log](../changelog.md)
