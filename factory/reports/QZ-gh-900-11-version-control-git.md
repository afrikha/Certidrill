# QZ-gh-900-11-version-control-git — quiz report

Date: 2026-12-28. 10 questions (8 `single`, 2 `multi`), two per objective from 1.1.1 to 1.1.5. `check-quiz.ts`: 0 problem(s), 0 warning(s).

## Facts not stated word for word on a page

No Git command was run (task rule): these points come from general knowledge of Git and the pages cited.

- Question 10: identical changes on both sides, and a deletion on both sides, merge without a conflict. The merge-conflicts page only says that conflicts come from *different* changes to the same line, or an edit against a deletion. The "changed, then changed back" case is stated in the merge-strategies documentation.
- Question 8: the recovery is deduced from "every developer has a full copy" (About Git) and from what a push sends.
- Question 6, option d: merging a branch that contains only commits already in `main` changes nothing.

## Points for review

- Three questions go slightly beyond the words of the chapter: 6 (a commit can be reversed by a new commit; the chapter only says "undone without touching the rest"), 9 (resolving a conflict on GitHub merges the base branch into the head branch) and 10 (Git compares final states). Their explanations give the missing step. One sentence on each in the chapter would help.
- Nearest mock-exam questions, with a different decision: `gh900-1a-server-disk-lost` (question 8), `gh900-1a-edit-versus-delete` and `gh900-1a-same-line` (10), `gh900-1a-train-no-network` (7), `gh900-3a-pr-revert` (6).
- No question depends on a doubt listed in the `C-gh-900-*` reports. No error found in the chapter or in the mock-exam questions of these objectives.
