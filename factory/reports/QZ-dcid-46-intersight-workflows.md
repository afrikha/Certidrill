# QZ-dcid-46-intersight-workflows: end-of-chapter quiz, DCID, chapter 46

File: `content/dcid/quizzes/46-intersight-workflows.yaml`, 10 questions, all on 4.3.1. `npx tsx factory/check-quiz.ts dcid 46-intersight-workflows`: 0 problem, 0 warning.

- Types: 7 single, 1 ordering, 1 multi, 1 dragdrop.
- Right answers of the `single` questions: a 2, b 2, c 2, d 1. The right answer is the longest option in 2 of 7.
- Calculation redone: 20 + 19 = 39 servers (9).

## Sources read on 2026-12-23

- Intersight Help Center (Playwright, because it needs JavaScript): getting started (overview of the automation), workflow designer, task designer, managing workflows, scheduling, rollback.
- No www.cisco.com page was needed for this chapter.

## Doubts

- Question 6: the dependencies and the rollback of each task are invented and given in the exhibit. The rule "a task that can't be undone runs last" is in the stem; it is design advice of the chapter.
- Question 9: the page says that a parallel loop completes when all its instances reach a final state, and that the loop fails if one of them fails. That a failed loop ends the run is given in the stem.
- Question 10: combines the roles of three tools. The playbook that drives Nexus Dashboard is given in the stem, so the answer doesn't rest on the authentication accepted by a custom HTTP task. The difference reported after a direct change is also in the stem.
- Question 5: splitting the workflow is the solution of the chapter. The page documents only the need for all the privileges.
- No question depends on the doubts of C-dcid-8 (number of passes that really run together, rollback of a sub-workflow in a failed loop, differences between the pages on roles).
- Nearest mock-exam questions: `dcid-4c-wf-resume-next-morning` (7: two levels of retry), `dcid-4c-wf-who-can-run` (5: design when a privilege can't be given), `dcid-4c-wf-what-remains` (3: correction instead of result), `dcid-4c-wf-suitable-project` (10: tools combined).

## Chapter to complete / correct

- `46-intersight-workflows`, section `building-blocks`, table "Serial or parallel loop?", row "May contain | One or more tasks | **One** task or **one** sub-workflow": add that a serial loop accepts neither a sub-workflow, nor a nested loop, nor forks, but accepts a condition. Source: https://intersight.com/help/saas/orchestration/workflow_designer
- Same table, row "Failure": add that the other passes of a parallel loop continue until they reach a final state. Same source.
- Same chapter, section `failure-design`, sentence "**A rollback can stop.** If the rollback of one task fails, the next ones aren't started.": the help page also describes an option *Abort rollback, if rollback for a task fails*, which suggests that the stop is a choice, while its note states the stop without a condition. The page isn't consistent: soften the sentence. No quiz question depends on it; check `dcid-4c-wf-mu-rollback-stops`, which does. Source: https://intersight.com/help/saas/orchestration/run_automation_workflows/workflow_rollbacK
- Same chapter, section `start-and-rights`, sentence "A workflow in a shared organization can be used by the others.": confirmed by the section on shared organizations, but the description of *Execute* on the same page says that the organization must match the one where a user-created workflow was created. To clarify; `dcid-4c-wf-two-subsidiaries` rests on the first statement. Source: https://intersight.com/help/saas/orchestration/workflow_designer

## Access

- No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
