# Current capabilities

**Kind:** reference · **Site version:** 2026.12.25.2

This page is a public summary of what Example Site can do now. It is not the contract. The service's current tool schemas, permission checks and responses are authoritative; where this page and a current response disagree, follow the response. The runtime contract is exposed by the service at <https://example.com/api/capabilities> (fictional example) and may change between site releases.

## What a person can do

- create a workspace and set a weekly review goal;
- invite members and grant a specific Agent connection read or write access to a workspace;
- review a draft, publish it, or discard it;
- answer a decision request;
- revoke a connection or a grant at any time.

## What an Agent can do with the person's grant

| Capability | What it does | What it needs | What to read back |
|---|---|---|---|
| Read items | Read the current review items and their recorded activity. | A read grant for the workspace. | The item id, state and source field. |
| Draft a review | Create a draft in the person's draft area. | A draft/write grant for the workspace. | The saved draft id and version. |
| Save an approved review | Save the review the person approved. | A write grant and the person's instruction. | The saved item id and its current version. |
| Show a decision request | Show the question, options, requester and deadline. | Read access to the request. | The request id and version. |
| Record a person's answer | Record the option and comment the person stated. | A write grant and the person's explicit instruction. | The decision record, its author and version. |

## What is not available now

- running an Agent, or choosing for a person;
- reading a workspace without a grant from the person;
- changing or answering another person's decision;
- automatic retries that repeat a write;
- any third-party integration as a supported feature. See the [external references index](https://example.com/guides/third-party) for dated observations, which are not capabilities.

## Limits

A write result can be unknown if the connection drops. Read the item back before retrying. Access is checked by the service for every request; a documentation label or a link never grants access.

**Maintenance:** owner Example Site documentation team · review path <https://example.com/feedback> · last reviewed 2026-12-25 · [Site home](../llms.txt)
