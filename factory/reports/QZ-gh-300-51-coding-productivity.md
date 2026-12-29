# QZ-gh-300-51-coding-productivity — end-of-chapter quiz (2026-12-28)

## Content
- `content/gh-300/quizzes/51-coding-productivity.yaml`: 10 questions, 6 `single` and 4 `multi` (5, 7, 9 and 10).
- 5.1.1: 01, 10. 5.1.2: 02, 07. 5.1.3: 05, 06. 5.1.4: 04, 09. 5.1.5: 03, 08.
- Difficulty: 1, 1, 2, 2, 2, then 3 from 06 to 10. `check-quiz.ts`: 0 problem, 0 warning.
- The stems, options and keys of the 40 bank questions on 5.1.1 to 5.1.5 were read. For the other objectives and quizzes, only the questions returned by a word search (next edit, index, version, conflict...) were read with their options.
- The options were reread without the stems by the author only, not by an independent reviewer.

## Closest bank questions (different decision)
- 06 and `gh300-5a-reminders-sent-twice`: both ask for the next question to Copilot. There, who calls a function. Here, the trail leaves the repository. This is the closest pair.
- 10 and `gh300-5a-test-file-in-the-diff`: there, a harmless import path. Here, it's one of the wrong options, among other changes and results.
- 09 and `gh300-5a-total-changes-at-each-run`: there, add a seed. Here, what a seed doesn't control.
- 04 and `gh300-5a-order-that-breaks-the-rule`: there, find a wrong date. Here, link two scripts.
- 07 and `gh300-5a-why-47-seconds`, `gh300-5a-one-wrong-sentence`: here, which gaps the attached files can fill.
- 03 and `gh300-5a-last-run-of-a-ruby-script`: there, repair for one run. Here, translate without the usual preparation, because the evidence exists.
- 05 and `gh300-3a-purpose-of-the-index`: there, what the index is for. Here, when another tool is better.

## Answers that may still be guessed without the stem
- 04 (link between the scripts), 05 (the two needs without an exact text) and 08 (same correction in the new file).

## Facts deduced rather than quoted
- 03: GitHub Docs call the translation of a standalone file straightforward. That 12 pairs of files replace tests first is our deduction from the stem.
- 08: GitHub's rewrite tutorial gives the rule (carry a change of the old code into the new code). The chapter doesn't contain it; it follows from "same inputs, same outputs".
- 10: that a test which starts to pass also shows a change in behavior is our deduction from "a refactoring keeps the behavior".
- 04, 09: the source says only that Copilot generates realistic sample data. The rest is general knowledge of databases and of Python.
- 05: that chat may leave out occurrences in a complete list is our judgement. `git blame` is general knowledge.
- 06, 07, 08: invented code, answers and repositories. Nothing was run in an IDE or on GitHub.

## Code
- 09: the generator was run with two different dates; only `id` and `trial_end` differ. 07: the `KeyError` was confirmed with an equivalent dictionary, without the JSON file.

## Points that no question depends on
Preview features (questions from the page of a repository, prompt files), order of the filters, retention, personal data filter, edit mode.

## Chapter 51: to complete (no error found that changes an answer)
- Section on legacy code: add what to do when `main` changes the old code during a rewrite (see 08).
- Section on refactoring: add that a test which failed before and passes afterwards also shows a change in behavior (see 10).
- Section on sample data: a fixed seed doesn't cover the current date or identifiers from `uuid4()` (see 09).

## Bank
- No error found in the questions on 5.1.1 to 5.1.5.

## Sources
docs.github.com (Markdown through the API of BRIEF-2027B), one code.visualstudio.com guide and one unit of a Microsoft Learn module, read with `curl`, not with WebFetch. No refusal. No knowledge check, sample question or practice test opened.
