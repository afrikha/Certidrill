# QZ-saa-c03-43-cost-compute-purchasing

File: `content/saa-c03/quizzes/43-cost-compute-purchasing.yaml` (10 questions). `check-quiz` reports 0 problem(s) and 0 warning(s).

## Coverage
- 4.2.4 (q1, q7, q10), 4.2.2 (q2), 4.2.5 (q3), 4.2.6 (q4), 4.2.12 (q5), 4.2.13 (q6), 4.2.1 (q8), 4.2.3 (q9).
- Positions 6–10 have two `multi` questions (q7, q9).
- Decisions kept apart from the mock exam: Capacity Reservation without a commitment (q1), Cost Anomaly Detection (q2), Lambda@Edge rather than CloudFront Functions (q3; the mock has CloudFront Functions as the answer), Local Zones (q4), Lambda on arm64 (q5), the 7-day RDS stop limit (q6), Capacity Reservation plus Compute Savings Plan across a family change (q7), turning off discount sharing (q8), Region chosen on price for a non-production workload (q9), and the Spot allocation strategy with an On-Demand base (q10).

## Facts checked on fetched pages
- Capacity Reservations: an immediate reservation has no term, there is no billing discount, and they can be combined with Savings Plans or regional RIs. Savings Plans reserve no capacity.
- Savings Plans types: an EC2 Instance Savings Plan covers one family in one Region (up to 72 %); a Compute Savings Plan covers any family, Region, Fargate and Lambda (up to 66 %).
- CloudFront Functions vs Lambda@Edge comparison (body access, libraries, network access).
- Local Zones (low latency to population centres, extension of a parent Region, virtual workstations as a use case); Lambda arm64 price performance; Cost Anomaly Detection (ML, seasonality, email or SNS).
- RDS stop: maximum 7 consecutive days, then RDS starts the instance automatically; storage stays billed.
- Discount sharing is turned off per account from the management account. An account with sharing off neither shares nor receives discounts.
- Well-Architected COST07-BP02 (Region prices differ; cheaper Regions for non-critical dev/test when no rule prevents it). Spot best practices and Auto Scaling allocation strategies (`price-capacity-optimized` recommended, `lowest-price` has the highest interruption risk).

## Unverified or doubtful
- q10: the meaning of On-Demand base capacity and On-Demand percentage above base was not found on the fetched mixed-instances page. It is standard Auto Scaling behaviour and matches the chapter.
- q6: the RDS page doesn't formally recommend snapshot-and-delete for long breaks; it mentions it as the slower alternative to stopping. Instance Scheduler is not an option, to avoid two valid answers.
- q7 assumes that m8g (Graviton) instances are offered in the same Availability Zone. This was not checked, but the stem states it as a plan.

## Chapter remarks
- Chapter, "Edge and hybrid compute" trap: "CloudFront Functions cannot call the network". The current comparison page says CloudFront Functions can make **one network call per invocation to an origin configured on the same distribution**. Calls to any other destination still need Lambda@Edge. The trap should be reworded ("cannot call external APIs or other services").
- Chapter, compute services table: "Maximum timeout of 30 minutes on the current Lambda quotas page (older pages and the FAQ still say 15 minutes…)". Not verified here, because the Lambda quotas page was not fetched. Please check it: if the limit is still 15 minutes, the chapter is wrong.
- The Database Savings Plans row (up to 35 %, the services listed) matches the Savings Plans types page.
- No mock-exam question was found to be wrong.
