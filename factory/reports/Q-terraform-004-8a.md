# Q-terraform-004-8a — report (2026-12-28)

34 questions, English only, domain `hcp`: 8.1.1 = 17, 8.1.2 = 17. Types: single 26 (4 of them true/false), multi 8. Difficulty: 10 easy, 17 medium, 7 hard.

## Run with Terraform 1.12.2 (no credential, no HCP Terraform account)
- `fmt -check` and `validate` on the `cloud` blocks shown in the questions.
- `init` with a `cloud` block, without a token: stops at the missing token. `-migrate-state`, `-reconfigure`, `-force-copy` and `-backend-config` are rejected as invalid options.
- `name` with `tags` (list and map): `validate` succeeds, `init` fails. `prefix` is refused at `init`.
- `backend` and `cloud` together, with a variable in `organization`: `init` reports both errors.
- Empty `cloud` block: `init` asks for an organization and a workspace; with `TF_CLOUD_ORGANIZATION` and `TF_WORKSPACE` it goes on to the token.
- Precedence of the configuration over the environment: observed with `hostname` and `TF_CLOUD_HOSTNAME`. For `organization` (the case in the question), documentation only.
- Local state, then a `cloud` block added: `plan` asks for `init`.
- `terraform login` up to its confirmation (then canceled): token file and plain text storage are announced. `terraform logout` without a stored token.

## Not run (documentation only)
- Everything that needs an account: remote, local and agent runs, queue, confirmation, auto-apply, version control, API, import with a remote workspace, copy of the state, creation of a workspace by `init`, workspace selection by tags, tokens of a team or an organization, revocation, `TF_TOKEN_...` with a real server.

## Doubts
- `TFE_TOKEN` (distractor of `token-in-a-pipeline`): read by the `tfe` provider, from general knowledge, not checked on a page.
- `workspace-does-not-exist`, `choose-the-destination`: the migration guide wants a workspace that has never had a run; the tutorial only says "no state". The question respects both.
- `shell-credentials-not-found` and `import-without-credentials` rest on the same idea (the shell and the workspace don't share credentials), seen from opposite sides.
- The cloud-docs pages aren't versioned. WebFetch returns summaries, not the raw text.

## Sites
- No page refused WebFetch. `cli/v1.12.x/cloud/migrating` answers 404 and `language/v1.12.x/terraform/cloud` 500: not used. One `curl` loop meant to read the titles of 18 pages returned no title; not tried again, the titles come from WebFetch.

## Deviations
- None.
