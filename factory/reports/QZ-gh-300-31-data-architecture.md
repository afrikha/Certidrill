# QZ-gh-300-31-data-architecture — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/31-data-architecture.yaml`: 10 questions, 7 `single` and 3 `multi` (6, 8 and 10).
- 3.1.1: 03, 07. 3.1.2: 06, 10. 3.1.3: 02, 09. 3.1.4: 04. 3.2.1: 01. 3.2.2: 05, 08.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The bank questions on 3.1.1 to 3.2.2 were read (stems and answers), and those of other objectives that a search returned.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 01 and `gh300-3b-right-after-the-trigger`: other step, other answer.
- 03 and `gh300-3a-who-has-to-opt-out`, `gh300-6a-no-training-option-displayed`: here, the same account changes plan.
- 05 and `gh300-1a-rare-language`, `gh300-3b-library-newer-than-the-models`: here, an old habit in the training data, not a rare language or a recent version.
- 06 and `gh300-3a-firewall-addresses`, `gh300-3a-mcp-tool-call-sender`: there, what to allow and who sends. Here, which actions fail. This is the closest pair.
- 07 and `gh300-3a-retention-before-enabling-model`, `gh300-3a-cli-session-policy-unset`: the quiz combines both rules with the one on training.
- 09 and `gh300-3a-code-after-the-cursor`, `gh300-3a-tabs-of-the-previous-task`: here, code in comments is the bad example.

## Facts deduced rather than quoted
- 03: no page describes the move from a company seat to an individual plan on one account. Deduced from the rule that training depends on the plan.
- 05, 08, 09: invented observations. The causes follow from the documented behavior; nothing was run.
- 06: that the editor contacts a remote MCP server directly is not stated on the two reference pages (it is in the bank question named above, with its own source). That the exclusion rules come from an allowed address is deduced: the client asks "the GitHub server".
- 07: "no exemption" stands for the approval for zero data retention that some Business and Enterprise customers can get.

## Contradiction found in the documentation (no question depends on it)
- **Own key and GitHub's API.** The page "Bring your own key" says that the client sends the requests directly to the provider. The Copilot Chat application card says that responses "still pass through GitHub's API" whatever the provider. VS Code Docs supports the direct route. Questions 06 and 10 use Copilot CLI, which only the first page describes.

## Chapter 31: to complete
- Custom models added by an organization or an enterprise are in **public preview**. The chapter doesn't say so. No question uses them.
- The chapter says that user keys go straight to the provider: right for the concept page, but see the contradiction above.
- "The model doesn't run in the editor": GitHub now also offers a small model that runs on a Windows computer (Copilot CLI, Copilot app, VS Code). The chapter is right for cloud-hosted models; a sentence on the exception would help.
- Inline suggestions: the page on hosting also gives the host for Copilot Free and Copilot Student (Fireworks AI). The chapter gives Business and Enterprise only.
- Custom instructions: the chapter could say that VS Code doesn't apply them to inline suggestions as you type (question 09, explanation d).

## Bank
- `gh300-3a-own-key-in-agent-mode`: still right. Its two references are the two pages that contradict each other on the route, but the answer doesn't depend on it.
- No error found in the other questions read.

## Points that no question depends on
Order of the filters inside one stage, the figure of 150 characters, the filter for personal data, retention periods, public code matching in chat outside inline suggestions.

## Sources
docs.github.com, read as Markdown with `curl` (API of BRIEF-2027B); code.visualstudio.com with WebFetch and `curl`; one unit of a Microsoft Learn module, without its knowledge check. No refusal. No sample question or practice test opened.
