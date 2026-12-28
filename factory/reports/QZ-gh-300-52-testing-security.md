# QZ-gh-300-52-testing-security — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/52-testing-security.yaml`: 10 questions, 7 `single` and 3 `multi` (5, 9 and 10).
- 5.2.1: 01, 06. 5.2.2: 04, 08. 5.2.3: 02, 05, 07, 10. 5.2.4: 03, 09.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The 28 bank questions on 5.2.x were read (stems, options, answers), and those of other objectives and quizzes that a word search returned (tests, mocks, scans, speed).
- Options reread without the stems by the author only. **No independent options-only test was run.**

## Closest questions (different decision)
- 07 and `gh300-5b-check-deleted-on-purpose`: in both, a test passes for the wrong reason. There, find the cause (a missing argument). Here, repair the test of a security correction.
- 10 and `gh300-qz-11-10`: both have a table of evidence. There, what the evidence proves. Here, which checks a second commit has made out of date.
- 06 and `gh300-5b-three-failures-after-midnight`: resetting shared data is a wrong option there and the principle of the right answer here.
- 08 and `gh300-1b-coverage-without-assertions`: there, a line never runs. Here, each line runs and a combination is missing.
- 05 and `gh300-5b-five-rules-one-function`, `gh300-5b-comment-shown-as-text`: here, judge corrections that are already written.
- 03 and `gh300-5b-below-two-seconds`: both end with "don't take the second proposal", for another reason (real volume, target already reached).
- 02: Dependabot security updates, which is only a wrong option in `gh300-1a-vulnerable-version`. A first idea (alert for an old package) was dropped: `gh300-1b-new-advisory-for-old-package` tests it.

## May still be guessed without the stem
- 06 (one mock for each test) and 05 (only the table decides, but a reader with security knowledge doesn't need the scenario).

## Deduced, not stated word for word on a page
- 03 and 09: invented measurements. GitHub Docs describes the kinds of optimization, not the choice by volume or by share of the total time. That is general practice, as in chapter 52.
- 05: corrections 1, 2 and 5 are general secure coding. The page on vulnerabilities names parameterized queries, input validation and `textContent`; the page on leaked secrets covers correction 3.
- 07: the page advises to rerun a test case for the vulnerability; that the test must fail with the old version comes from chapter 52.
- 10: that a scan and an approval of commit 1 don't cover commit 2 is reasoning, not a quotation. The dependency risk (unsupported or invented packages) is in the application card.

## Checked by running
- 04 (after the deletion of line 4), 06 (whole file and second test alone), 07 (both versions, file absent or next to the folder, `../` and `..%2F`, with Flask) and 08 (four tests and four options). Not run: the shop corrections of 05 and any GitHub feature.

## Points that no question depends on
The doubts of the `C-gh-300-*` reports, the limits of agentic autofix, previews (AI-detected secrets, reachability analysis), licenses and prices.

## Chapter 52: to complete (no error found that changes an answer)
- Agentic autofix: "an organization must enable it" is incomplete. For an eligible public repository of a personal account, its administrator enables it. Its validation can't confirm alerts from custom queries, `security-extended` or third-party tools (already noted in `Q-gh-300-5b.md`).
- Copilot cloud agent: the check of new dependencies covers malware advisories and vulnerabilities rated High or Critical, not all of them. These checks can also be turned off.
- Shared mocks (question 06) aren't in the chapter, which only shows a new mock in each test. One sentence would help.
- `/optimize` in Visual Studio was not checked again.

## Bank
- No error found in the questions on 5.2.1 to 5.2.4.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B) and one page of code.visualstudio.com, read with `curl`, not with WebFetch. No refusal. No sample question or practice test opened.
