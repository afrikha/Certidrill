# QZ-clhct-52-control-hub-hybrid-migration — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/52-control-hub-hybrid-migration.yaml`: 10 questions, all 5.1.2 (single 7, multi 1, ordering 1, dragdrop 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: b, c, d, a, b, c, d. The correct option is the longest in 1 of 7 (question 10, four options of equal length).

Decisions tested: component that carries the calls, source of the data about Unified CM calls, scope of the first synchronization, group missing in the assignment list, who takes the port order, sites that stay on premises, order of a batch, condition of each task, load of the Local Gateway when the PSTN moved first, choice of a complete plan. Compared with the 25 questions of 5.1.2: none has the same decision and answer. The groups that move together aren't tested here, because the bank already asks for the smallest batch twice (`clhct-5a-mig-features-that-link-batches`, `clhct-4b-mig-shared-line-batch`).

## Pages read

`https://help.webex.com/en-us/article/`: `nw9po3o`, `nqojzwt`, `q0pgpb`, `mtvlkdb`, `nqijxlv`, `x3f0tm`, `n0xb944`, `jv0u1db`, with `curl` (200).

## Doubts

- Question 5: the page says that orders and ports are made with the provider for Cloud Connected PSTN, and in Control Hub for Cisco Calling Plans. Another page says that integrated providers deliver their numbers directly in Control Hub, so the stem says that this provider isn't integrated.
- Question 6: the page lists reasons to consider keeping the call control on premises, "may ultimately decide". The stem therefore gives the rule: a site moves if nothing prevents it.
- Question 8: the validation of the provider before the port is the order of the steps in `mtvlkdb`; the page doesn't call it a condition.
- Question 10, plan 2: `n0xb944` says that premises users can't use the cloud PSTN; `x3f0tm` opens it to the numbers of a route list. The plans show which object is used, so both pages agree.
- The licences for route lists are named in the stem of question 10 only to remove them from the decision.

## Chapter to complete / correct

Nothing wrong found in `52-control-hub-hybrid-migration`. Optional additions:

- section `automatic-licence`: the group itself must be synchronized to Webex before the assignment can use it (`https://help.webex.com/en-us/article/q0pgpb`).
- section `project-order`, after "Start with a small group.": filter the synchronization by a dedicated directory group, then add the departments to it (same page).
- section `numbers`, table "When do the numbers move?": a third way exists, a port location by location as the users move (`https://help.webex.com/en-us/article/nqojzwt`).
