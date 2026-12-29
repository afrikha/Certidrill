# QZ-gh-300-25-chat-instructions — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/25-chat-instructions.yaml`: 10 questions, 8 `single` and 2 `multi` (6 and 10).
- 2.5.1: 02, 07, 09, 10. 2.5.2: 01, 04, 06. 2.5.3: 03, 05, 08.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 18 bank questions on 2.5.1 to 2.5.3 were read, and the stems and answers of about 40 others that mention instructions, chat keywords, limits or references.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 03 and `gh300-2c-weekly-migration-script`: same answer type (prompt file). There, a new request to save. Here, a procedure to take out of the instructions file. This is the closest pair. `gh300-2c-date-library-forgotten` is the opposite move.
- 06 and `gh300-2c-script-gets-limit-error`, `gh300-6b-limit-reached-in-mid-task`: there, a rate limit. Here, used-up credits, so waiting is wrong.
- 07 and `gh300-2c-deeper-api-folders`, `gh300-2c-rules-for-one-test-file`: here the subfolders must be left out, and the cloud agent is the one excluded.
- 10 and `gh300-2c-short-answers-for-me`: there, chat on GitHub.com. Here, Copilot CLI, so personal instructions on GitHub.com are wrong.

## Points that no question depends on
- Prompt files in VS Code (Local harness, removed by February 2027). 03 and 05 take place in Visual Studio. 08 gives a prompt file as a wrong option, for Copilot CLI and the cloud agent.
- Path-specific instructions in chat on GitHub.com, organization instructions in an IDE, the order of priority on GitHub.com, `@azure`, `@workspace`, Copilot Fusion.

## Doubts, and facts deduced rather than quoted
- 03, 05: prompt files in Visual Studio are supported without a label in the cheat sheet and the feature matrix, but "public preview" in the how-to page and the tutorial. The outline names prompt files. The stems don't say "preview".
- 04: that the empty list of references comes from the repository not being attached is deduced. The page says that you attach the repository to use its instructions, and that the file is then listed.
- 06: "more than ten requests" is only there to rule out a rate limit. That an employee can't change the plan of a company seat is deduced from the billing pages.
- 09: the VS Code page advises to remove or narrow the conflicting rule. The alternation between `axios` and `fetch` is an invented symptom.
- 10: `AGENTS.md` isn't listed for chat in Visual Studio, either on GitHub Docs or on Microsoft Learn. No page says explicitly that it's ignored.
- Nothing was run on GitHub, in an IDE or in Copilot CLI.

## Chapter 25: to correct or complete
- **Organization instructions in Visual Studio**: the table says "No", as GitHub Docs does. The Microsoft Learn page "Customize chat responses" (updated on 11 December 2026) says that Visual Studio applies them automatically, with an option to turn them off.
- **Organization instructions in VS Code**: the table says "No". The VS Code reference on custom instructions says that the Local harness reads them, with a setting that is on by default, and that support varies by harness.
- The callout "they don't reach local clients" and the key point "Organization instructions don't reach IDEs" are therefore too absolute.
- Visual Studio also has a personal file, `%USERPROFILE%/copilot-instructions.md`. JetBrains IDEs have a global file. Neither is mentioned.
- Worth adding: on GitHub.com, a repository's instructions are used once the repository is attached to the conversation (question 04). The chapter only says that `@` attaches a repository.
- `excludeAgent: "cloud-agent"` also hides the file from Copilot CLI.
- Budgets with a company seat: additional usage is on by default for Business and Enterprise.

## Bank
- `gh300-2c-rule-missing-in-editor`: the answer still solves the problem, but the situation (organization instruction without effect in VS Code) depends on the harness, for the reason above. Adding the type of session to the stem would make it safe.
- The questions on prompt files in VS Code already listed in `Q-gh-300-2c.md` have to be reviewed before February 2027.
- No other error found in the questions read.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B), code.visualstudio.com and learn.microsoft.com, read with `curl`, not with WebFetch. No refusal. No sample question or practice test opened.
