# QZ-clf-c02-35-network-services — report

Quiz: `content/clf-c02/quizzes/35-network-services.yaml` (10 questions, 7 single + 3 multi; positions 8–10 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 3.5.1 (Q1), 3.5.2 (Q3, Q6), 3.5.3 (Q4, Q7, Q10), 3.5.4 (Q2, Q9), 3.5.5 (Q5, Q8).
Avoided mock decisions: no NAT gateway, IGW route, single-AZ subnet, latency-only / failover-only / weighted policy, Transit Gateway hub, PrivateLink, Client VPN, DX+VPN or Inspector-alone answers. New decisions: API Gateway, geolocation, Elastic IP, default rules of a new security group, VPN as DX backup, VPC peering vs Transit Gateway, stateless NACL return traffic, DX statements, latency + health checks, NACL + Inspector + Flow Logs.

## Facts not shown on the pages fetched (used from general AWS knowledge, believed current)

- A new (custom) security group has no inbound rule and one allow-all outbound rule; security groups have allow rules only (Q4, Q7, Q10). The fetched security-group page confirms "stateful" only.
- The final `*` deny rule of a network ACL and the need for an outbound rule to the clients' ephemeral ports (Q7): the NACL page confirms stateless and ascending evaluation, not the ports.
- Transit Gateway has its own charges (Q6 distractor explanation): pricing page not fetched.
- Route 53 leaves unhealthy latency records out of answers (Q9): the health-check page fetched describes routing away from unhealthy resources in general, not per routing policy.
- VPC Flow Logs record accepted and rejected traffic (Q10): the fetched overview page does not show the record format section.

## Chapter remarks (not edited)

- 3.5.4 table lists 5 routing policies; the current Route 53 page lists 8 (adds geoproximity, IP-based, multivalue answer). Not wrong, but incomplete.
- 3.5.5: the chapter says Direct Connect is "not encrypted by default"; neither the Direct Connect "What is" page nor the FAQ states this explicitly (the FAQ documents MACsec on 10/100/400 Gbps dedicated connections only). Not used as a correct answer here.
- The chapter's "reduced data transfer cost" for Direct Connect: the FAQ only says private connections "can reduce costs".

No mock-exam question found wrong for these objectives.
