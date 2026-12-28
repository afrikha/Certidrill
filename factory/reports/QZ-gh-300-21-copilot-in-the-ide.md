# QZ-gh-300-21-copilot-in-the-ide — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/21-copilot-in-the-ide.yaml`: 10 questions, 7 `single` and 3 `multi` (7, 8 and 10).
- 2.1.1: 02, 03, 08. 2.1.2: 01, 06, 07. 2.1.3: 04, 09. 2.1.4: 05, 10.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10.
- `check-quiz.ts`: 0 problem, 0 warning. The bank questions on 2.1.1 to 2.1.4 were read before writing, and again after the rewriting of 18 `gh300-2a-*` files (22:23). The ones on 6.2.1 to 6.2.3 and some of 2.3.1 were read too.

## Closest bank questions (different decision)
- 01 and `gh300-2a-several-proposals`: same feature family. The bank asks for all the proposals together (separate tab), the quiz for one at a time at the cursor.
- 06 and `gh300-2a-accept-first-line`: the bank tests the existence of the command. The quiz combines two partial acceptances after reading the code.
- 08 and `gh300-6a-java-still-completed`: both use the restart of a JetBrains IDE. In the quiz it's one action out of three, and the wildcard decides.
- 09 and `gh300-2a-plan-before-edit`: the second of the three jobs in 09 also leads to Plan.
- 10 and `gh300-2a-excluded-effects`: the quiz adds the language setting, which can't lift an exclusion.

## Doubts
- 03: `chat.disableAIFeatures` is documented by VS Code only, not by docs.github.com. That the sign-in stays in place isn't written word for word: the page describes only hidden features and a disabled extension.
- 04: the Copilot feature matrix is marked as public preview. The features tested aren't previews.
- 06: that accepting the next word stops exactly after `quantity` follows from the documented command. It wasn't tried in VS Code.
- 07: suggestions vary. The stem therefore asks for the actions to take, and the explanation promises no exact result.
- 10: that colleagues aren't affected is deduced from "user settings", stated in the stem.
- No question uses the points listed as doubtful in `C-gh-300-*.md`, in particular the Editor preview features policy for next edit suggestions.

## Chapter 21: to correct or complete
- "How do you recognize it? The Copilot icon has a diagonal line": true for an excluded file, but the configuration page says that in Visual Studio the same line also means that Copilot is disabled. The tooltip makes the difference. No question depends on it.
- Section on switching off: `chat.disableAIFeatures` can be set for a user or for a workspace (VS Code FAQ). The chapter doesn't say so.
- No factual error found in the chapter or in the bank questions read.

## Sources
- docs.github.com, code.visualstudio.com and one learn.microsoft.com page (Visual Studio versions). No refusal. No sample question or practice test opened.
