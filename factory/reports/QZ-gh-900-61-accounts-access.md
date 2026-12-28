# QZ-gh-900-61-accounts-access — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 6.1.1 = 2 (1, 8), 6.1.2 = 1 (2, and part of 8), 6.1.3 = 2 (3, 7), 6.1.4 = 3 (4, 6, 9), 6.1.9 = 2 (5, 10). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 1: neither an identity document nor an organization owner can restore the account. The pages list the accepted factors and say that Support can't restore access without them.
- Question 4: a role received through a team survives a lower base permission. The page says that a higher role overrides the base permission.
- Question 8: an SSH key isn't a second factor at sign-in. The pages name it only as a verification factor for account recovery.
- Question 10: `mobile` loses Read on `app` when its parent changes. The page says that the team leaves its previous parent and that inherited access follows the parent; it doesn't describe the loss in one sentence.

## Points for review

- Question 2 doesn't say that a passkey needs another method first: GitHub announces a change on this point (see `Q-gh-900-6a.md`).
- No question depends on the default base permission, the recovery delay or the Moderate role. The tasks of question 7 (assign issues, request reviews) belong to Triage in the current table.
- Rule 19: the options were reread without the stems by the writer only. Most exposed, in the writer's opinion: question 1.
- Chapter 61, "Preparing recovery": the row "No code left, but you know the password" is right but incomplete. The recovery page also describes a request without the password, started from the password reset.
- Chapter 61, "Settings and teams": it doesn't say that new organizations disallow the forking of private repositories by default. Question 5 describes an organization where forking is possible, so it doesn't depend on this.
- No error found in the mock-exam questions of these objectives.

## Nearest mock-exam questions, with a different decision

`gh900-6a-no-codes-verification-factor` (1: no factor at all, so no recovery), `gh900-6a-passkey-with-2fa-active` (2: choice of the method, not its effect), `gh900-6a-role-more-than-write` (3: limit of Maintain, not of Write), `gh900-6a-base-permission-raised` (4: lowered to none, with an internal repository), `gh900-6b-private-turned-public` (5: other setting), `gh900-6a-vulnerability-follow-up` (6: a second role is needed), `gh900-6a-recovery-codes-facts` and `gh900-6a-security-key-not-passkey` (8: five situations compared), `gh900-6a-restrict-payroll-repository` (9: base permission against visibility, team and role), `gh900-6b-mention-child-team` and `gh900-6b-child-team-write` (10: effect of a change of parent).
