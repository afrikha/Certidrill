# QZ-saa-c03-24-disaster-recovery

Quiz: `content/saa-c03/quizzes/24-disaster-recovery.yaml` (10 questions, objectives 2.2.1, 2.2.4, 2.2.6 x2, 2.2.10, 2.2.11 x2, 2.2.14, 2.2.17, 2.2.18). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Route 53 routing policies, DR whitepaper (disaster recovery options), DynamoDB PITR, RDS read replica promotion, EC2 On-Demand Capacity Reservations, ECR private image replication, Secrets Manager multi-Region secrets, S3 data protection (durability), S3 storage classes, ARC routing control.

## Doubts and unverified details
- Q10 (ARC): the routing control page confirms on/off switches, Route 53 failover records with routing control health checks, a five-Region cluster data plane and safety rules. The specific safety rule "at least one routing control On" (assertion rule) is from general ARC knowledge, not from the fetched page. The page has no notice about new-customer availability of routing control.
- Q7: "Regional Reserved Instances and Savings Plans need a one- or three-year term" is general knowledge; the fetched Capacity Reservations page confirms that Savings Plans reserve no capacity and that Capacity Reservations have no term commitment, but does not state that Regional RIs reserve no capacity in so many words (only lists no capacity benefit).
- Q4: the statement that a stream enabled now captures only future changes is general knowledge (not on the fetched PITR page).

## Chapter and mock exam
- No error found in the chapter for the facts used. Not re-verified: Aurora Global Database "up to 10 secondary Regions", EFS replication RPO of 15 minutes, quota request templates "up to 10 quota increases".
- Overlaps avoided: the mock bank already uses Route 53 latency/geolocation/failover + Evaluate Target Health, warm standby, active-active global tables, DR-Region vCPU quota, KMS multi-Region keys, EFS Regional vs One Zone vs io2 Multi-Attach, Vault Lock, S3 RTC/Batch Replication. The quiz tests other decisions.
