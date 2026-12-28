# QZ-gh-300-24-reviews-spaces — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/24-reviews-spaces.yaml`: 10 questions, 6 `single` and 4 `multi` (6, 8, 9 and 10).
- 2.4.1: 01, 04, 08, 10. 2.4.2: 03, 07. 2.4.3: 05, 06. 2.4.4: 02, 09.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 24 bank questions on 2.4.1 to 2.4.4 were read, and the stems and answers of ten other bank questions that mention code review.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 04 and `gh300-2b-files-left-out-of-review`: there, name the files left out. Here, decide what to do about one, with another type of file.
- 06 and `gh300-2b-file-missing-in-summary`, `gh300-2b-summary-after-new-commits`: same two rules (400 lines, no refresh), applied together to two summaries. This is the closest pair.
- 08 and `gh300-2b-new-commits-not-reviewed`: there, how to get a new review. Here, which pull requests start one.
- 09 and `gh300-2b-space-in-the-editor`, `gh300-2b-public-space-visitor`: setup and access are given. The quiz asks which types of source remain in an IDE.

## Points that no question depends on
**Fix with Copilot**, Copilot approvals, review effort order, chat participants, subagents, Copilot Free and the cloud agent, Spark.

## Doubts, and facts deduced rather than quoted
- 07: the function was run with Node.js and a simulated `fetch` (503: four calls, `null`; 404 and network failure: one call, error). The explanation attributed to Copilot is invented.
- 08: that a draft isn't reviewed when the draft option is off is deduced from the list of triggers.
- 09: "viewers can only see sources that they have access to" stands in the section on spaces of a personal account, hence the owner in the stem. That it also applies through the MCP server is deduced.
- 10: the third result also needs a scan that supports npm, which the documentation confirms.
- Spark (2.4.4) isn't tested in the quiz. The bank has a question on it.
- Nothing was run on GitHub, in VS Code or through the MCP server.

## Chapter 24: to correct or complete
- **Copilot code review** policy: the documentation says that it applies to reviews on GitHub.com and GitHub Mobile. The chapter doesn't limit it.
- **Fix with Copilot**: passing suggestions to the cloud agent is still marked as a public preview on one page. The chapter gives no label.
- Personal automatic reviews: not available to managed user accounts. Not mentioned.
- `/review` also works in the chat of the IDEs, in agent mode. The table only gives it for Copilot CLI.
- Individual files in a space: one page says that the full content is considered for every question, the application card says that only a portion of a space's content is processed. The chapter gives the first. `gh300-2b-rule-sheet-sometimes-missed` depends on it.

## Bank
No error found in the mock-exam questions read.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B) and blog.github.com, read with `curl`, not with WebFetch. code.visualstudio.com was opened, but isn't cited. No refusal. No sample question or practice test opened.
