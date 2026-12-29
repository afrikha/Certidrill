# QZ-gh-300-41-prompt-crafting — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/41-prompt-crafting.yaml`: 10 questions, 8 `single` and 2 `multi` (6 and 10).
- 4.1.1: 01, 05, 08. 4.1.2: 03, 06, 09. 4.1.3: 02, 10. 4.1.4: 04, 07.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 40 bank questions on 4.1.1 to 4.1.4 and the 28 on 4.2.1 to 4.2.3 were read, with the correct answers and the start of the stems (first 330 characters) of quizzes 21, 25 and 31.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 02 and `gh300-4a-four-rules-no-example`: same kind of question. There, no example (zero-shot). Here, one example and three requirements (one-shot).
- 04 and `gh300-4a-which-version-of-the-function`: there, a proposed version against the file. Here, three functions with the same name.
- 06 and `gh300-4a-file-and-issue-in-the-cli`: there, the symbols of the CLI. Here, which action guarantees the content, across surfaces.
- 07 and `gh300-4a-sort-and-remove-the-old-ones`: there, find the ambiguous words. Here, use measurements to choose the meaning and the target.
- 10 and `gh300-4a-invoice-without-a-country`: there, one missing case. Here, the pair of examples that excludes other rules.

## Deduced or invented, not quoted from a page
- 03: GitHub Docs link open files to inline suggestions. That an attachment in chat doesn't feed inline suggestions is deduced.
- 05: that sample rows help a diagnosis is our advice. The page only says that example input data can be supplied.
- 06: "certain" is the deciding word. Chat or an agent may still find the file in options a, c and e. For c, the page says that Copilot refers to relevant sections of an indexed repository.
- 09: the page says that the agent creates a branch from the selected base branch. The effect on B and C follows from how Git works.
- 04, 07: the behavior of the agent is invented but plausible. 07: the durations are invented.
- 10: the results were checked by calculation: only the pair `4 -> 0` and `16 -> 2` excludes the three roundings.
- The five parts of a prompt are the wording of our objective. One-shot and few-shot come from Microsoft Learn only.
- Nothing was run in an IDE, on GitHub.com or in Copilot CLI.

## Points that no question depends on
- VS Code participants, `#codebase`, `/new`, prompt files, the "four S".

## Chapter 41 and bank
- No error found in the chapter or in the questions read.
- Worth adding to the chapter: in VS Code, custom instructions don't apply to inline suggestions as you type (used to rule out an option of 03). The base branch of a cloud agent task is mentioned in a table only; 09 relies on it.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B, and WebFetch), learn.microsoft.com and code.visualstudio.com. No refusal. No sample question, knowledge check or practice test opened.
