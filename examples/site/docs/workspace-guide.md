# Workspace guide

**Kind:** guide · **Site version:** 2026.12.25.2

Example Site workspaces are fictional in this example. A workspace is where a team keeps its weekly review: the goal, the current items, drafts and decision requests.

## Roles and access

- A **member** can read a workspace they belong to and answer decisions addressed to them.
- A **workspace owner** can grant or revoke an Agent connection and set its read or write scope.
- Being a member does not by itself allow an Agent to read a workspace. The person must grant that Agent a connection for the selected workspace.
- A grant can be narrower than membership: it names the workspace, a scope (read or write) and an expiry. The service checks the current grant for every request.

## State you can rely on

The current item state, the current version, the latest recorded activity and a decision's status come from the service. A rendered page, an example, a change record or an external note may describe a state from an earlier time; read the current object before acting.

## One person, one decision

When a decision is needed, the decision request names the person who must answer. An Agent may explain the options and record the person's stated answer, but must not choose for them or answer on their behalf. A decision record shows who answered and when.

## Common tasks

- To read the current review, use [Read the current review before changing anything](../use-cases/review-read-current.md).
- To draft a review, use [Prepare a review with an Agent](../use-cases/prepare-review.md).
- To answer a request, use [Answer a decision request](../use-cases/answer-decision.md).
- For what the current contract permits, read [Current capabilities](capabilities.md).

## If you are an Agent

Ask the person to sign in and grant the narrowest scope that can do the task. Read the current object before writing. After a write, read the item back; a success message alone does not prove the result. If the result is unknown, read before retrying.

---

**Maintenance:** owner Example Site documentation team · review path <https://example.com/feedback> · last reviewed 2026-12-25 · [Site home](../llms.txt)
