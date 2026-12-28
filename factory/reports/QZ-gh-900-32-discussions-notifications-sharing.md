# QZ-gh-900-32-discussions-notifications-sharing — quiz report

Date: 2026-12-28. 10 questions (8 `single`, 2 `multi`): 3.1.3 = 4 (1, 4, 7, 9), 3.1.7 = 3 (3, 5, 6), 3.1.8 = 3 (2, 8, 10). `check-quiz.ts`: 0 problem(s), 0 warning(s). All pages were read on docs.github.com; no site refused access.

## Facts deduced, not stated word for word on a page

- Question 1: an ordinary reader can't pin a discussion. The page describes pinning as a task of discussion management, without naming a role.
- Question 3: a notification marked **Done** comes back with the next comment. The page says only that Done removes it from the inbox and that Unsubscribe is the option that ends the subscription.
- Question 4: closing a discussion doesn't prevent comments. The pages give this effect to the lock alone and present closing as a status.
- Question 8: when a private repository becomes public, its discussions become readable by everyone. The page says that anyone with access to the repository can take part. The page on visibility changes doesn't mention discussions.
- Question 9: a private source repository closes the organization discussions to people without access. The page says that the permission to participate is based on the source repository. The chapter says only that discussions "are held in a source repository"; one sentence on roles and access would help.

## Contradictions in the documentation, not used

- Who can lock a discussion: Triage on "Moderating discussions", Write in the table of repository roles. Question 4 uses an administrator.
- Who can create a category: Maintain or Admin on "Managing categories for discussions", Write in the table of roles. No question.
- Conditions to use the inbox (Email and On GitHub): no question.

## Points for review

- The table of repository roles shows that people with the Read role can edit the wikis of public repositories. The chapter and the pages on wikis say that write access is needed by default. No question depends on it. The mock-exam question `gh900-3b-wiki-open-to-everyone` follows the pages on wikis: its option b is wrong by default according to them.
- The chapter doesn't say that a lock leaves the people with write access able to comment, nor that a discussion can't be moved to or from the polls category.
- Nearest mock-exam questions, with a different decision: `gh900-3b-unsubscribed-then-mentioned` (3), `gh900-3b-notified-by-default` (5), `gh900-3b-watch-releases-only` (6), `gh900-3a-disc-who-marks-answer` and `gh900-3a-disc-answer-category` (7), `gh900-3b-pages-from-private-repo` (8, 10), `gh900-3a-disc-organization` (9).
