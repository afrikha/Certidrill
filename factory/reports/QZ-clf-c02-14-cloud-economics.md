# QZ-clf-c02-14-cloud-economics — report

File: `content/clf-c02/quizzes/14-cloud-economics.yaml` (10 questions, 7 single, 3 multi at positions 7, 8, 10). Check: `npx tsx factory/check-quiz.ts clf-c02 14-cloud-economics` → 0 problem(s), 0 warning(s); `content:validate --quizzes` → 0 problem(s).

Objectives: 1.4.1 (q1), 1.4.2 (q10), 1.4.3 (q6), 1.4.4 (q2), 1.4.5 (q3, q7), 1.4.6 (q9), 1.4.7 (q4, q8), 1.4.8 (q5).

## Pages fetched (2026-12-05)

Six advantages of cloud computing (whitepaper); Amazon EC2 Dedicated Host pricing and billing; What is AWS License Manager?; AWS Systems Manager Patch Manager; What are Savings Plans?; Savings Plans FAQ; Metrics analyzed by AWS Compute Optimizer; EC2 instance metrics (Compute Optimizer); What is CloudFormation?

## Doubts and unverified facts

- q6: neither Savings Plans page says in one sentence that an unused hourly commitment is still billed. The FAQ says the commitment is charged monthly (No Upfront) or in one payment (All Upfront), and that usage beyond it is billed On-Demand. The explanation relies on these two statements.
- q7: the License Manager overview says hard limits "help stop non-compliant server usage before it happens". It does not say outright that a launch is blocked, so the stem says "stopped" and the explanation keeps AWS's wording.
- q9: the Compute Optimizer page says memory is analyzed when the CloudWatch agent is installed. It does not describe what a recommendation looks like without memory data. The explanation says the recommendation then relies on the other metrics, which is how the page implies it works.
- q5: the chapter's claim that AWS "has lowered its prices many times" is not on any page fetched here, so the quiz doesn't test it.

## Chapter and mock exam

- I found nothing out of date in the chapter against the pages I fetched.
- The 1.4.x mock bank is crowded (more than 35 questions). The quiz avoids its decisions: rightsize before you commit, Dedicated Hosts alone, License Manager alone, and costs that disappear after a move. The quiz tests other things instead: Dedicated Hosts plus License Manager, costs that remain after BYOL, missing memory metrics in Compute Optimizer, and a Savings Plan as a fixed cost.
