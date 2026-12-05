# QZ-soa-c03-21-scaling — report

File: `content/soa-c03/quizzes/21-scaling.yaml` (10 questions; 2.1.1 ×4, 2.1.2 ×3, 2.1.3 ×3; multi at positions 6 and 8). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- Warm pools (EC2 Auto Scaling), How predictive scaling works, ElastiCache caching strategies, CloudFront expiration, DAX consistency models, Lambda provisioned concurrency, RDS read replicas, DynamoDB throughput capacity, How Aurora serverless works.

## Doubts / unverified
- Q7 (on-demand for unannounced bursts): the stem avoids peak sizes because on-demand tables can throttle when traffic jumps far above the previous peak; that limit was not fetched.
- Q3 relies on "read replicas don't reduce write load" (fetched); the chapter's "automatic backups must be on to create a read replica" and "up to 15 replicas" are not stated on the fetched overview page (they are on engine-specific pages, not fetched).
- Q8 cites the "Caching strategies for Memcached" page (the strategies are engine-independent; the question doesn't name an engine).

## Chapter remarks
- DAX: the chapter says the item cache TTL is 5 minutes by default; the fetched consistency page doesn't state a default (only a 10-minute example). Not verified.
- Aurora Serverless v2: the chapter says the maximum is 256 ACUs (384 for some PostgreSQL versions). The fetched page says platform version 4 supports 384 ACUs for both Aurora MySQL (3.14.0+/8.4.10+) and Aurora PostgreSQL (14.23+ ... 18.4+), in some Regions only; the chapter's "for some Aurora PostgreSQL versions" is incomplete.
- Predictive scaling and warm pool facts of the chapter match the fetched pages.
- No mock-exam question found wrong.
