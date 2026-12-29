# QZ-gh-900-51-projects — quiz report

Date: 2026-12-28. 10 questions (7 `single`, 3 `multi`): 5.1.1 = 2 (1, 6), 5.1.2 = 2 (2, 8), 5.1.3 = 2 (3, 7), 5.1.4 = 2 (4, 10), 5.1.5 = 1 (5), 5.1.6 = 1 (9). `check-quiz.ts`: 0 problem(s), 0 warning(s). Pages read on docs.github.com through the Markdown address (`/api/article/body`) with `curl`, not WebFetch; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 5: the replies follow the account to another organization, and the successor doesn't receive them. The page says that they are tied to the personal account and usable across repositories and organizations.
- Question 6: the value of a dragged card applies without saving the view. The page says that the value of the column is applied to the item, and that only changes to a view need saving; it doesn't combine the two.
- Question 7: an issue that loses a label leaves the filtered view and stays in the project. Deduced from the filter, the synchronization and the independence of labels between repositories.
- Question 8: an outside collaborator isn't covered by the base role. The page says that the base permission applies to everyone in the organization, and that outside collaborators are invited individually.
- Question 9: a restored issue that still matches the filter could be archived again ("could" in the explanation), and the filter accepts four months. The page gives examples in days, weeks and months (`@today-1m`), without a maximum. The page on insights says that archived items aren't tracked, not that restored ones are counted again.
- Question 10: a comment on a closed issue restarts the two weeks. The page lists comments and labels among the updates.

## Points for review

- Chapter 51 says "closed and not updated recently" without saying what an update is (comment, label, assignee, milestone, field of the project...). One sentence would help for question 10.
- Chapter 51 says that a base role "can apply to all members"; it could add that outside collaborators need an invitation (question 8).
- Question 4: a default value on the single select field Status could give the same result as the workflow. It isn't among the options, and the stem asks for a built-in workflow.
- Not used: one milestone per item (not stated on the pages read, see `C-gh-900-2`), issue statuses and their synchronization with Status (off by default), issue fields, issue forms, number of auto-add workflows by plan.
- No error found in the chapter or in the mock-exam questions of these objectives.

## Nearest mock-exam questions, with a different decision

`gh900-5a-view-not-shared` and `gh900-5a-board-drag-priority` (6: value of the item against setting of the view), `gh900-5a-saved-reply-colleague` (5: change of organization and successor), `gh900-5a-public-project-private-items` (8: private project, base role, five people), `gh900-5a-chart-missing-done` (9: remedy, not cause), `gh900-5a-auto-archive-older-items` and `gh900-5a-close-from-board` (10: both conditions applied to five dated cases).
