# QZ-gh-900-22-files-insights-upkeep — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 2.1.5 = 3 (1, 8, 10), 2.1.6 = 3 (2, 4, 7), 2.1.7 = 2 (3, 6), 2.1.8 = 2 (5, 9). `check-quiz.ts`: 0 problem(s), 0 warning(s). All pages were read on docs.github.com; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 3: removing a star leaves the watch unchanged. The pages describe the two settings separately; none says so in one sentence.
- Question 4: the Traffic page asks for "push access"; that the Write role gives it and the Read role doesn't is general knowledge of the roles.
- Question 5: in an archived repository, a clone and the download of a release file still work. The page says that releases and code become read-only.
- Question 6: a choice made in Feature preview follows the account to another computer. The page only says that a feature is enabled "for your personal account".
- Question 8: the push is refused as a whole. The page says that files over 100 MiB are blocked and that a new commit doesn't solve the problem for an unpushed file.

## Points for review

- Contradiction in the documentation: the page on releases limits each file to under 2 GiB, the page on large files to the Git LFS maximum of the plan (2 to 5 GB). Question 10 uses a 400 MiB video, so it doesn't depend on it.
- Chapter 22 doesn't say that some Contributors, Commits and Code frequency data exist only for repositories with fewer than 10,000 commits. Question 7 says "a small public project" for this reason. One line in the chapter would help.
- Chapter 22 says that on a protected branch you choose a new branch when you commit on the website. The pages on files say that you can't edit or upload files in the protected branch on GitHub, and suggest GitHub Desktop. No question depends on it.
- Nearest mock-exam questions, with a different decision: `gh900-2b-preview-own-account` (6), `gh900-2b-archived-actions` (5), `gh900-1a-password-in-history` (8), `gh900-2b-missing-contributor` (7), `gh900-2a-template-lfs` and `gh900-2b-lfs-facts` (10), `gh900-2a-codeowners-purpose` (9).
- No error found in the mock-exam questions of these objectives. No question depends on a doubt listed in the `C-gh-900-*` reports.
