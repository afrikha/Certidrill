# QZ-gh-300-61-privacy-safeguards — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/61-privacy-safeguards.yaml`: 10 questions, 6 `single` and 4 `multi` (5, 6, 7 and 10).
- 6.1.1: 01, 10. 6.1.2: 04, 07. 6.1.3: 05. 6.2.1: 02, 09. 6.2.2: 06. 6.2.3: 03, 08.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 68 bank questions on 6.1.1 to 6.2.3 were read (stems, options and answers, not the explanations), and those of other objectives and quizzes that a search on exclusions, public code, training, licenses and web search returned.
- Options reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 02 and `gh300-6b-where-the-source-is-listed`: same need, other IDE and other answer.
- 04 and `gh300-qz-21-10`: there, the effects of both mechanisms on two files. Here, the choice between them.
- 05 and `gh300-6a-match-refused-by-legal`: there, the legal team has answered. Here, it needs the facts.
- 06 and `gh300-6b-first-certificate-not-verified`, `gh300-6b-proxy-that-the-browser-accepts`: the certificate is part of both answers. Here, three `curl` results have to be interpreted, and the proxy is missing too. This is the closest pair.
- 09 and `gh300-6b-sources-judged-by-the-legal-team`: both lead to **Allow**. Here, three of the four options do, and the decision is on what completes it.
- 10 and `gh300-6a-four-people-in-orders`, `gh300-2a-xcode-chat-gap`: known rules, applied together to six cases.

## Facts deduced rather than quoted
- 03: that comparing two audit log entries gives the deleted path. The page only says that an entry shows the settings after the change.
- 04: that `github.copilot.enable` doesn't keep a file away from chat. The page presents it as a setting to enable or disable Copilot by language; it doesn't mention chat.
- 05: that the legal team needs both sets of terms. The page only warns against a license incompatible with that of the project.
- 06: invented `curl` results. The causes follow from the pages on network errors and settings.
- 08: that a rule naming a symbolic link has no effect. The page says that exclusions don't apply to symbolic links.
- 09: that an exclusion doesn't filter generated code by origin.
- 10: that `/rates/*` leaves out subfolders, from the commented examples (`/scripts/*` and `/scripts/**`).
- Nothing was run on GitHub or in an editor.

## Points that no question depends on
IP indemnity, retention periods, public code in chat in Visual Studio, JetBrains IDEs and Eclipse, Block outside the IDEs, REST endpoints for exclusions (preview), effect of a repository rule on individual plans, repositories on remote file systems (the page doesn't define them).

## Chapter 61 and bank
- No error found in the chapter or in the bank questions read, for the points checked.
- The chapter could say that Copilot also reads the proxy from environment variables (`HTTPS_PROXY` first) when the editor has none.

## May change
List of tools that support exclusions (Xcode chat in 10), names of the logs, default of web search.

## Sources
docs.github.com only, read as Markdown with `curl` (API of BRIEF-2027B), not with WebFetch. No refusal. No sample question or practice test opened.

Four older addresses (content exclusion, network settings, configuration in the IDE, matching code) now redirect. The quiz cites the new ones; some bank questions still cite the old ones, which work.
