# QZ-ccst-it-11-help-desk-process: report

File: `content/ccst-it/quizzes/11-help-desk-process.yaml`, 10 questions in English and French, `npx tsx factory/check-quiz.ts ccst-it 11-help-desk-process` gives 0 problem(s) and 0 warning(s).

## Layout

| Pos. | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 1.3.8 | single | 1 | next step after the user confirms the fix: document the change, result and cause, then resolve |
| 2 | 1.3.3 | single | 1 | divide and conquer: `ping` the default gateway to split the path |
| 3 | 1.3.1 | single | 2 | problem statement based on the symptom, not on the user's diagnosis ("faulty dock") |
| 4 | 1.3.2 | single | 2 | reproduce an intermittent error with the user to capture the exact message |
| 5 | 1.2.1 | single | 2 | work note that keeps the user's report apart from what was found, with no blame |
| 6 | 1.3.5 | single | 3 | an unplanned impact appears during the change (data loss warning): stop, revise the plan, then continue |
| 7 | 1.2.2 | multi (3 of 6) | 3 | self-service knowledge base article: searchable symptom, plain steps within user rights, how to check it worked |
| 8 | 1.1.1 | dragdrop (reuse) | 3 | functional vs hierarchical escalation vs keep working |
| 9 | 1.3.7 | ordering (5 of 7) | 3 | repeat the process: undo the failed change, gather, new hypothesis, change, observe |
| 10 | 1.3.4 | multi (2 of 5), exhibit | 3 | check an AI assistant's plan: only one change at a time, and resolve only after the users confirm |

Positions 6 to 10 use multi, dragdrop and ordering.

## Deviations and doubts

- **Objective 1.3.6 has no question of its own.** The chapter has 11 objectives, but the checker requires 10 questions on 10 different objectives (`the 10 questions must test 10 different ones`), so all 11 cannot each be tagged. 1.3.6 (observe the results) is still tested in two places: the `observe` action of question 9, and option e (the correct one) of question 10.
- **Mock-exam overlap.** The bank already has 82 questions on these 11 objectives and covers most help-desk decisions. I chose decisions it does not test:
  - functional vs hierarchical escalation (no bank question uses these words);
  - divide and conquer;
  - an unplanned impact found while making the change;
  - a knowledge base article written for users;
  - checking an AI assistant's plan;
  - a repeat-process ordering made of real actions.

  Some ideas are close to bank questions and the overlap is partial:
  - question 8, situation t3 (keep working within the time limit) is the opposite case of `ccstit-1a-time-limit-escalate`;
  - question 10, option e is a near relative of distractor c in `ccstit-1b-observe-print-multi`.
- **Arguable item, question 8, t4.** A user who disputes a P4 priority after it was explained to her and asks for someone with authority is mapped to hierarchical escalation. This follows the chapter's definition (hierarchical means to management) and the profile's rule that the courteous, user-centred answer wins. A reviewer may want to confirm it.

## Sources

I fetched two pages. Both are already cited by the bank:

- "Troubleshooting Overview" (www.cisco.com, tr1901). Its general problem-solving model:
  - define the problem, gather facts, consider possibilities, create an action plan that changes only one variable, implement, observe the results, then iterate from the action plan;
  - "for every problem solved", document the problems and their solutions;
  - it does not explicitly say to undo a failed change. It says to document changes so that they are easier to back out.

  The undo-then-gather order in question 9 therefore rests on course chapter 11, not on this page.
- "Service Level Management: Best Practices White Paper - Cisco":
  - severity levels defined by business impact;
  - response and resolution targets per severity;
  - an escalation matrix that notifies managers over time.

  It does not use the words "functional" or "hierarchical". That distinction in question 8 comes from chapter 11.
- No accepted host covers help-desk practice as such: knowledge base article content, or why a problem statement must not be the user's diagnosis. Questions 3, 5, 7 and 8 rest on course chapter 11 and on the documentation principles of the Troubleshooting Overview.
- No product commands or outputs are used. The only command is `ping` to the default gateway, which the chapter itself uses. The exhibit in question 10 is an invented assistant answer, not tool output.

## Chapter and bank

I found no error in chapter 11 for the points this quiz uses.

The chapter's eight steps follow the exam topics' wording. Cisco's Troubleshooting Overview lists a slightly different model ("consider possibilities", "analyze results", iterate back to the action plan), and the chapter does not mention this. It does not affect the exam, because ordering questions use the blueprint list.
