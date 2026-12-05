# QZ-dop-c02-31-ha-requirements-spof — report

File: `content/dop-c02/quizzes/31-ha-requirements-spof.yaml` (10 questions; multi at positions 6 (choose two), 7 (choose two) and 8 (choose three); objectives 3.1.2, 3.1.4, 3.1.5, 3.1.6, 3.1.8 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 31-ha-requirements-spof` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

REL13-BP01 (RTO/RPO definitions); Amazon Compute Service Level Agreement (aws.amazon.com/compute/sla/); How Elastic Load Balancing works; Health checks for instances in an Auto Scaling group; Config rule autoscaling-multiple-az; Reliability Pillar "Availability"; REL04-BP02 loosely coupled dependencies; REL10-BP03 bulkhead architectures; Features of Amazon EFS; Network Load Balancers.

## Doubts and unverified facts

- Q2 references the SLA page on aws.amazon.com (not a FAQ page); the checker accepts it. Facts used: credits must be claimed in an AWS Support case by the end of the second billing cycle; credits don't entitle to a refund; the SLA is the sole and exclusive remedy.
- Q4: the fetched health-checks page lists ELB among the optional health check sources and says failing instances are replaced; it didn't show the sentence that EC2 status checks are the default type. Standard behavior, also in the chapter.
- Q4 distractor c: that the EC2 recover action responds to system status check failures (not application hangs) wasn't verified on a fetched page.
- Q5 distractors `autoscaling-group-elb-healthcheck-required` and `elb-cross-zone-load-balancing-enabled` are existing Config managed rules from memory; their pages weren't fetched.
- Q9: the NLB page gives the three `client_routing_policy` values with their percentages and the cross-zone default; it doesn't say that the affinity requires clients to use Route 53 Resolver (stated in the stem as the setup, so it doesn't decide the answer).

## Chapter remarks (not edited)

- "AWS SLAs" table: the EC2 rows match the SLA page (99.99 % Region-level with two or more AZs, 99.5 % instance-level). It could add that credits must be claimed through AWS Support by the end of the second billing cycle (the chapter says "within the claim window the SLA sets").
- Downtime table: the Reliability Pillar gives 99.95 % = 4 hours 22 minutes and 99.999 % = 5 minutes per year, consistent with the chapter's figures.
- Mock-exam questions of 3.1.2/3.1.4/3.1.5/3.1.6/3.1.8 read (26): none repeated; none found wrong.
