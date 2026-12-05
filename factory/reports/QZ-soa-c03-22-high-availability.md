# QZ-soa-c03-22-high-availability — report

File: `content/soa-c03/quizzes/22-high-availability.yaml` (10 questions; 2.2.1 ×6, 2.2.2 ×4; multi at positions 6 and 8). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- How Route 53 determines whether a health check is healthy, ALB target group health checks, Edit target group attributes (ALB), Zonal autoshift in ARC, Multi-AZ DB instance deployments, Failing over a Multi-AZ DB instance, High availability for Amazon Aurora.

## Doubts / unverified
- Q6: private endpoint health checks are confirmed on the fetched page (health check source in the VPC); the procedure to create a health check source was not fetched.
- Q7: the ALB page gives no explicit guidance against health check paths that query a shared database; the answer rests on the chapter's exam trap and the documented fail-open/replacement behavior.
- Q10: Aurora also weighs "other factors" in target selection (fetched page); the question relies on the documented tier-then-size rule.
- NLB cross-zone load balancing (off by default) was not verified: the fetched page returned no content, so no question uses it.

## Chapter remarks
- NAT gateway row: the chapter says a NAT gateway is zonal (one per AZ). The mock question `soac03-2b-regional-nat-gateway` uses a regional NAT gateway in automatic mode; if that feature is current, the chapter row is out of date (not verified here).
- RDS Multi-AZ failover facts (60–120 s, DNS change, JVM TTL ≤ 60 s, triggers) match the fetched page. Route 53 private endpoint checks, 18 %, 4 s/2 s, 5,120 bytes and the insufficient-data setting match.
- Zonal autoshift: practice runs are still required (fetched page), as the chapter says.
- No mock-exam question found wrong.
