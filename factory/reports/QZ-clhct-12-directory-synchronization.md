# QZ-clhct-12-directory-synchronization — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/12-directory-synchronization.yaml`: 10 questions, all 1.2.1 (single 6, multi 2, dragdrop 1, ordering 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: d, a, b, c, a, b. The correct option is the longest one in 1 of 6, plus a tie between first names.

Decisions tested: effect of a dry run, source for `uid`, container and filter together, recovery after a wrong filter, null values of Entra ID, `userName` and assignment for five people, order of a custom SCIM application, five events in the life of a user, deletions caused by a wrong base DN, scope of the wizard with a nested group. Compared with the 26 questions `clhct-1a-dir-*` and the 2.1.1 and 2.1.2 questions `clhct-2a-*`.

## Pages read

`https://help.webex.com/en-us/article/`: `zqvufbb`, `3211gv`, `heauzeb`, `ndl247o`, with `curl` (200).

## Doubts

- Question 4: the recovery ("dry run", then "full synchronization") and the 7 days are on the page. The stem gives the 7 days, because the function can be turned off.
- Question 6: "users are provisioned into Control Hub as new users instead of matching existing users" is written for the user principal name. The question applies the same sentence to an address in `mail` that differs from Webex.
- Question 7: the page describes the assignment of users before the token. The question puts the pilot user after the connection test, because nothing is provisioned before it, and the stem limits a mistake to one user. The two orders lead to the same sequence for the other steps.
- Question 9: the exhibit says "failed", as the section on the connector policy ("the synchronization fails").
- Question 10: the page doesn't say what becomes of a connector user outside the scope, except that the wizard can't manage this user. The question uses only this sentence. The dry-run report would show **Deactivate** for them, which the question doesn't mention.
- Not used: interval of the incremental runs, group objects outside the wizard, name of the status of a user who hasn't signed in, life of the token.

## Chapter to complete / correct

- `12-directory-synchronization`, table of `life-cycle`, "The user becomes inactive": already noted in the pipeline ("The user is deactivated"). The connector guide itself says "The user becomes Inactive" (`https://help.webex.com/en-us/article/zqvufbb`), and question 8 uses the word "inactive" as this page does.
- Nothing else.
