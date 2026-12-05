# QZ-clf-c02-32-global-infrastructure

File: `content/clf-c02/quizzes/32-global-infrastructure.yaml` (10 questions; check-quiz: 0 problem(s), 0 warning(s)).

Pages fetched (2026-12-05): EC2 "Regions and Zones"; "AWS Regions and Availability Zones" (global-infrastructure guide); "Global services" (AWS Fault Isolation Boundaries whitepaper); "Disaster recovery options in the cloud" (DR whitepaper); "Resilience in AWS Lambda"; Route 53 "Choosing a routing policy".

## Unverified facts (from the chapter, not seen on a fetched page)
- q7: cluster placement groups keep instances inside one Availability Zone (well established, not fetched).
- q8: DynamoDB stores data across multiple AZs of the Region (chapter statement; DynamoDB page not fetched in this task).
- q6: network ACLs and security groups do not inspect HTTP content (standard VPC behaviour, not fetched).
- q9: French names of the DR strategies (« veilleuse », « veille active », « actif/actif multisite ») are not checked on docs.aws.amazon.com/fr_fr; the English name is given in parentheses.

## Chapter remarks
- The four factors for choosing a Region (compliance, latency, service availability, pricing) are not stated on any docs page fetched; the global-infrastructure Regions page no longer covers Region selection. No quiz question relies on them.
- The chapter lists IAM, Route 53 and CloudFront as global: consistent with the Global services whitepaper page, which also lists Organizations and states that their control planes sit in a single Region (us-east-1) while data planes are distributed. Could be worth a line.
- Route 53 now also lists an AZ-affinity routing policy (routing-policy page); not in the chapter, not needed for CLF-C02.
- No mock-exam question found wrong.
