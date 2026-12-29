# QZ-gh-900-21-repository-files-templates — quiz report

Date: 2026-12-28. 10 questions, English only: 8 single, 2 multi (positions 7 and 10). Objectives: 2.1.1 = 2, 2.1.2 = 3, 2.1.3 = 3, 2.1.4 = 2. Difficulty: 1, 1, 1, 2, 2, then 3 for positions 6 to 10. The check reports 0 problems and 0 warnings.

## Close to mock-exam questions, different decision

- 04 has nearly the same answer as `gh900-2a-delete-default` (choose the default branch), but the need is the base proposed for pull requests, not a deletion.
- 05: `gh900-2a-default-files-license` gives the `.github` repository in its stem; here it is the answer.
- 06 repairs a wrong order of lines; `gh900-2a-codeowners-last-match` only reads a file.
- 08 follows the same fact as `gh900-2a-template-result` (no later changes received), but asks what to do about it.

## Facts beyond the chapter

- 03: the roles of `SUPPORT.md` and `CODE_OF_CONDUCT.md`, used in wrong options, come from docs.github.com, not from chapter 21.
- 05: the `.github` repository must be public (chapter and documentation agree).
- 10: default files don't appear in the list of files of the repositories that use them. The documentation says so; the chapter doesn't.

## Doubts

- 08: the documentation says that pull requests and merges between a template and its copy aren't possible. Git can force a merge of unrelated histories on the command line; no option proposes it.
- Avoided, because the documentation contradicts itself: deleting a branch that has an open pull request. In 07, the pull request is merged.

## Chapter and mock exam

No error found in chapter 21 or in the mock-exam questions of the four objectives. The page on the security policy has a new address, used here; the tab is now named "Security and quality", where the chapter says "the security tab".

All pages in `references` were opened on docs.github.com. No site refused access.
