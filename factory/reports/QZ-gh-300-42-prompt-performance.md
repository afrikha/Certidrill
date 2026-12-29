# QZ-gh-300-42-prompt-performance — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/42-prompt-performance.yaml`: 10 questions, 7 `single` and 3 `multi` (5, 8 and 10).
- 4.2.1: 01, 04, 06. 4.2.2: 03, 05, 08. 4.2.3: 02, 07, 09, 10.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The bank questions on 4.2.1 to 4.2.3 were read in full. For 4.1.x, and for the questions of other objectives that a word search returned (history, compaction, subagents), stems, options and answers were read. For the other quizzes, only the beginning of the stems was read, except five questions of 22 and 31 read in full.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 03 and `gh300-4b-eleventh-call-is-accepted`: there, feedback that names the right cause in the code. Here, an observation that Copilot can't see (error and command). A first version of 03, on a wrong expected value in a test, was replaced: `gh300-5b-order-placed-at-14-00` already tests this.
- 02 and `gh300-3b-exact-value-after-compaction`: there, why a value is wrong. Here, how to get a lost detail back. `gh300-4b-fourteen-serial-numbers` is about preventing the loss.
- 05 and `gh300-4b-five-symptoms-one-step`: there, the cases that a new wording solves. Here, the cases that nothing in the exchange solves. This is the closest pair.
- 06 and `gh300-4a-average-of-nothing`, `gh300-4b-five-lines-one-instruction-file`: here, both ideas are combined (result that varies, rule already in the instructions).
- 07 and `gh300-2a-compact-with-focus`: same command. There, the window is full. Here, an abandoned idea lies between two useful parts, and the choice is against the checkpoint, the new conversation and the fork.
- 08 and `gh300-4b-redis-in-one-conversation`: there, one cause. Here, two causes to separate in a table. `gh300-qz-31-08` also uses a table of trials, about models.
- 10 and `gh300-4b-contract-forgotten-again`: there, the choice of a new conversation. Here, what to put in its first message.

## Answers that may still be guessed without the stem
- 04 (failing tests) and 09 (document and constraints).

## Facts deduced rather than quoted
- 03, 06, 08: invented observations; the causes follow from the documented behavior. Nothing was run in an IDE or in Copilot CLI.
- 07: the VS Code page recommends `/compact` after "superseded approaches" and allows a focus. That the summary then gives less room to the abandoned idea is deduced, and the explanation asks for a check of the summary.
- 09: that a summary or a compaction carries the arguments over is deduced from the description of the summary.
- 10: ignores Copilot's memory features and `/resume`; the stem says that the work continues in a new conversation.
- 05: the content exclusion is given as the likely cause for one file ("such as"), and the stem says that the colleagues have a Business seat.

## Points that no question depends on
`/new` in VS Code, public code matching in chat, nested subagents, the figure of 80%, Copilot Fusion, side questions (`/btw`).

## Chapter 42: to complete (no error found that changes an answer)
- Side questions are missing: `/btw` (or `/ask`) in Copilot CLI answers without adding to the history, and VS Code has side chats, except in Local sessions.
- The chapter doesn't say that a rewind in Copilot CLI is permanent, or that `/fork` first keeps a copy. It isn't available for sessions that run remotely.
- Changing the model during a session invalidates the cache, so the whole context is processed again at full price. Useful next to the row on model choice.
- Copilot CLI saves tool output larger than 20 KiB to a file and gives the model a preview (default setting). Question 04 therefore takes place in VS Code.

## Bank
- No error found in the questions on 4.2.1 to 4.2.3.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B), code.visualstudio.com and one unit of a Microsoft Learn module, read with `curl`, not with WebFetch. No refusal. No knowledge check, sample question or practice test opened.
