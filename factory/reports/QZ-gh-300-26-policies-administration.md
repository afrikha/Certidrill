# QZ-gh-300-26-policies-administration — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/26-policies-administration.yaml`: 10 questions, 7 `single` and 3 `multi` (6, 8 and 10).
- 2.6.1: 01, 05, 07, 10. 2.6.2: 03, 06. 2.6.3: 02, 08. 2.6.4: 04, 09.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 24 bank questions on 2.6.1 to 2.6.4 were read, and the bank questions of other objectives on seats, the audit log and public code that a search returned.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 02 and `gh300-2c-exclusion-removed-by-whom`: same format (choose a search), other need and other answer.
- 04 and `gh300-2c-token-for-the-seat-script`: there, the scope. Here, the scope is right and the role is missing.
- 08 and `gh300-2c-person-behind-the-agent`, `gh300-2c-still-active-after-delete`: the quiz uses both rules to interpret a log.
- 09 and `gh300-2c-one-seat-cannot-be-removed`: there, the person leaves the team. Here, that would remove the access to the repositories, so the assignment of the team is removed. This is the closest pair.
- 10 and `gh300-2c-two-policies-one-developer`, `gh300-2c-seats-from-two-enterprises`, `gh300-6b-freelancer-in-a-client-repository`: same rules, applied to four people at once.

## Facts deduced rather than quoted
- 04: the REST page says that only organization owners can assign seats. That the request is refused for a member with the right scope is deduced; the stem gives no status code.
- 05: "enable" describes the choice between enabled and disabled in **Policies for enterprise-assigned users**. The exact control on the page wasn't seen.
- 06: the surfaces table marks **Editor preview features** as not supported for the GitHub Copilot app. The chapter's table has no column for the app, but says that the policy covers editors.
- 07: removing one of two seats leaves only the other organization's policies. Deduced from the rule that a policy follows the license.
- 09: the `POST` after the `DELETE` keeps `dev-kim` without interruption because the seat is only pending cancellation. The page says that existing seats are "refreshed", without describing this sequence.
- 10: that Copilot CLI works for Dan in A's repositories is deduced from "policies only apply to users on your Copilot plan".
- Nothing was run on GitHub.

## Points that no question depends on
Status codes `403`, the preview that streams prompts to the audit log, **Copilot access** plan, model access by enterprise teams (preview), web search in cloud sessions on GitHub Actions, public code matching in the cloud. The REST seat endpoints (04, 09) are in public preview, but the exam outline names them.

## Chapter 26: to complete
- Reviews without a license: the how-to page now calls the option **Allow reviews without a Copilot license**, and extends it to outside contributors, members on Copilot Free and bots. The conflict and concept pages keep the longer name, for organization members only. The quiz uses the longer name.
- **Copilot code review** policy: the documentation limits it to reviews on GitHub.com and GitHub Mobile.
- Surfaces table: a column for the GitHub Copilot app is missing (it has the same values as Copilot CLI for the policies listed).
- "Unassigned" and "revoked" seats: `license-changes` says that access ends at once for a revoked seat, the how-to page uses "revoke" for the end of the cycle. The quiz says "unassigned" or "remove".

## Bank
No error found in the mock-exam questions read.

## Sources
docs.github.com only, read as Markdown with `curl` (API of BRIEF-2027B), not with WebFetch. No refusal. No sample question or practice test opened.
