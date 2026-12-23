# QZ-clcor-58-cloud-users — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/58-cloud-users.yaml`: 10 questions: 5.8.1 (02, 03, 07, 08, 09), 5.8.2 (01, 05, 06), 5.8.3 (04, 10). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option in the `single` questions.

## Sources read (2026-12-23)

- `help.webex.com`: `zqvufbb` (Directory Connector: requirements, dry run, full and incremental synchronization, recovery of deleted users, several domains), `3211gv` and `d3p9vfb` (Entra ID, SCIM 2.0), `nj34yk2` (ways to add users), `fs78p5`, `x7l1qbb`, `760wbi` (roles).
- RFC 7644 (sections 3.4.2, 3.12, table of status codes).
- No www.cisco.com page was needed.

## Doubts and choices

- **Dry run** (07): the exhibit is a simplified summary, not a screen of the product. The question asks for the number of users "whatever their state", because the state of a new account depends on SSO and on the domains.
- **Seven days** (09): given in the stem.
- **SCIM exchange** (05): written from the RFC. The stem speaks of "an identity provider" and doesn't say that the exchange is a Webex trace.
- **Expired token** (06): the target gives the `401`, which RFC 7644 defines as a refused authorization. The limited life of the token is on `3211gv` (365 days, not quoted).
- **Order for two domains** (08): the guide allows other choices for the mismatched users. The stem says that employees of domain B already use Webex and that domain A is finished first.
- **Read-only role and custom role** (10): listed on `fs78p5` under "Known issues". If Cisco lifts this limit, option e must be reviewed.
- Closest mock-exam questions: `clcor-5e-dc-delete-threshold` (09 has a synchronization that already ran and asks for the recovery), `clcor-5f-rbac-from-support-to-location` and `clcor-5f-rbac-group-role-missing` (10 judges six proposals at once), `clcor-5f-rbac-rotating-team` (04 mixes a role from a group and a direct one).

## Access

No refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

Nothing wrong was found. Optional addition:

- **58-cloud-users**, section `connector-configuration`, "**Retain** them until all domains are synchronized.": add the documented order (dry run and full synchronization of the first domain, then dry run and full synchronization of the second one, then the automatic mode). Source: https://help.webex.com/en-us/article/zqvufbb
