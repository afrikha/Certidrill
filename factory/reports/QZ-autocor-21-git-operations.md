# QZ-autocor-21-git-operations — end-of-chapter quiz, AUTOCOR chapter 21

`content/autocor/quizzes/21-git-operations.yaml`: 10 questions, `draft`, English only. `npx tsx factory/check-quiz.ts autocor 21-git-operations` → 0 problem(s), 0 warning(s).

Types: 1–5 single (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 ordering, 9 multi (two), 10 multi (three), all difficulty 3. Objectives: 2.1.1 (1, 3, 9), 2.1.2 (5, 8), 2.1.3 (4, 6), 2.1.4 (7), 2.1.5 (2, 10).

## Decisions tested, compared with the mock-exam batch 2a

- New: common ancestor section of `diff3` (3), splitting a commit (4), author after `cherry-pick -n` (5), `--ours` / `--theirs` swapped during a rebase (7), moving commits made on the wrong branch (8), repeated squash merges of one branch (9), squash commit recognised in a graph and `revert -m 2` (10).
- Closest pairs, to compare in review: 1 and `autocor-2a-no-ff-merge-commit` (opposite side: result of the default merge); 2 and `autocor-2a-revert-head-tilde` (2 asks for the files left, not which commit is reverted); 4 and `autocor-2a-reset-default-mixed` (4 applies the default mode to a split); 6 and `autocor-2a-match-reset-modes` (6 is a table of results over reset, revert and checkout); 7 and `autocor-2a-co-theirs-conflict` (merge there, rebase here); 10, last statement, and `autocor-2a-revert-remerge-feature`.

## Verified

- Pages of git-scm.com fetched on 2026-12-22: git-merge, git-cherry-pick, git-reset, git-checkout, git-revert, gitmergeconflicts, git-merge-base, git-rebase, git-branch. Titles are the live page titles.
- Questions 2 to 10 were reproduced with Git 2.43.0 in throwaway repositories outside the project, `git reset --hard` included (allowed there this time). Question 1 rests on the git-merge page only.
- Wrong options were run for questions 4, 6, 7, 8 and 10, and for `-s ours` in question 9. Question 5: only `-n -x` was run; options c and d follow from the documentation.
- Exhibits come from these runs. Omitted lines are announced in the title; commit subjects were chosen for the quiz.

## Doubts

- Question 7: the word "swapped" is the documentation's ("may appear swapped"). The chapter teaches it in an exam trap, without an example.
- Question 9: the chapter says that a squash commit has one parent and that stage 1 is the common ancestor; it does not say that repeated squash merges of one branch conflict again. The answer follows from these two facts and from the graph. A sentence in the chapter (delete the branch after a squash merge, or start a new one) would help.
- Question 10, `-m 2`: the chapter only shows `-m 1`; the answer follows from its definition of the mainline.

## Chapter and mock-exam questions

No error found in chapter 21. Of the 49 batch 2a questions, all stems were read, and nine questions in full (options and explanations): no error found.
