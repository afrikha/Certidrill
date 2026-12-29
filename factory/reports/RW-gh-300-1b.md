# RW-gh-300-1b — rewrite of the scenario questions (2026-12-28)

## What changed
- 44 of the 48 questions rewritten (32 single, 12 multi): stem facts, options, explanations. Ids, objectives, types and `status: draft` kept.
- 4 questions with plain terms kept: `lock-file-changes` and `new-advisory-for-old-package` (one weak option replaced in each), `rules-for-outside-contributors`, `secrets-in-old-branches`.
- **Several keys changed because the situation changed.** The previous check of the keys doesn't cover the rewritten questions. Some ids no longer describe the situation exactly (`command-wider-than-needed`, `coverage-without-assertions`, `chat-found-no-vulnerability`).
- Usual "wise" sentence as a wrong option (17): `author-cannot-explain`, `chat-found-no-vulnerability`, `command-wider-than-needed`, `coverage-without-assertions`, `faster-or-not`, `first-step-after-generation`, `first-task-to-delegate`, `mocked-services-disagree`, `package-without-license`, `polished-code-fast-review`, `pr-text-false-claim`, `production-data-cleanup`, `silent-rounding-choice`, `suggested-fix-not-proven`, `swallowed-exception`, `twelve-services-one-library`, `regular-expression-check`.
- Key positions a/b/c/d: 9 each. Difficulty 5 / 27 / 16 (before: 13 / 26 / 9).
- No blind review was run: only the author reread the options without the stems.

## Second answer still close
- `fewer-tests-than-before`: the date parsing code also needs a review; the stem asks whether the summary can be relied on.
- `no-comments-from-review`: a second full review is defensible for a careful team; the last commit changes one function only.
- `production-data-cleanup`: some teams would want a second person for any irreversible action; the stem gives a finished review, an identical copy, an approved list and a deadline.
- `bypassed-data-layer`: the key is the human review, the usual wise answer; the stem excludes the three tools.

## Answers that may still be guessed without the stem
- `regular-expression-check`, `start-from-home-directory`, `workflow-file-changed-by-agent`, `secrets-in-old-branches`.

## Doubts for the human reviewer
- Judgement of the author, supported by the cited pages in principle only: `how-much-to-delegate` (the two criteria and the table), `twelve-services-one-library`, `polished-code-fast-review`, `useful-team-rules`, `true-about-generated-code` (the team rules are invented).
- `package-without-license`: that the MIT notice must stay with the copies is general knowledge, not on the cited pages.
- `payments-need-expert-approval`: assumes that nobody uses an administrator's right to bypass the protection.
- `limits-that-hold`: `--deny-tool='write'` doesn't cover shell commands that write files; the stem says "editing tools" for this reason.
- Code: the expected values of `coverage-without-assertions` and the dates and amounts of `warranty-rule-not-scanned` and `silent-rounding-choice` were calculated with a script. The other examples were only read.
