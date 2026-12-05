# QZ-scs-c03-33-network-controls — report

File: `content/scs-c03/quizzes/33-network-controls.yaml` (10 questions; `check-quiz` 0 problem(s), 0 warning(s)).

## Coverage

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 3.3.1 | single | 1 | Network ACL evaluation order (lowest number, first match) |
| 2 | 3.3.2 | single | 1 | Configure both Site-to-Site VPN tunnels (different AZs) |
| 3 | 3.3.4 | single | 2 | VPC BPA bidirectional + egress-only exclusion |
| 4 | 3.3.3 | single | 2 | Verified Access: one identity provider, several device trust providers |
| 5 | 3.3.5 | single | 2 | VPC Flow Logs (ACCEPT, dstport) as usage evidence before removing a rule |
| 6 | 3.3.1 | single | 3 | Security group references across a transit gateway: inbound only |
| 7 | 3.3.2 | dragdrop | 3 | MACsec vs private IP VPN vs Site-to-Site VPN vs Client VPN |
| 8 | 3.3.4 | multi | 3 | EKS: VPC CNI network policy + security groups for Pods |
| 9 | 3.3.5 | ordering | 3 | Network Access Analyzer workflow (scope, analyze, review, fix and re-run) |
| 10 | 3.3.3 | multi (3) | 3 | On-premises to KMS: interface endpoint, Resolver inbound endpoint, `aws:SourceVpce` |

Mock-exam decisions avoided: NACL rule order and ephemeral ports, Network Firewall defaults and routing, MACsec cipher/mode/hosted, private IP VPN single, VPN certificates/crypto/PSK, BPA ingress-only + exclusion, TGW route tables and appliance mode, SG reference with inspection VPC, NAA bastion/firewall-bypass/BPA scopes, Inspector reachability, Firewall Manager audits, Verified Access policies/logs/RDP/RAM/KMS, S3 interface endpoint from on premises.

## Verified (pages fetched 2026-12-05)

Security group rules (new group defaults; inbound references in same VPC, peering or transit gateway; outbound only same VPC or peering); network ACLs (stateless, order, one ACL per subnet); Site-to-Site VPN tunnels (two, different AZs, failover); VPC BPA (modes, exclusions, egress-only exclusion only with bidirectional mode); Verified Access device trust providers (CrowdStrike, Jamf, JumpCloud; one or several per instance); flow log records (default fields, ACCEPT/REJECT); MACsec (dedicated 10/100/400 Gbps, not hosted, Secrets Manager, modes); private IP VPN (transit VIF, Direct Connect gateway, transit gateway CIDR, no public IP); EKS network policies (VPC CNI 1.21+, EC2 Linux nodes only, not Fargate; complementary with security groups for Pods); Network Access Analyzer getting started; PrivateLink access to AWS services (private DNS, Resolver not usable from outside the VPC, Resolver endpoints for on premises).

## Not fetched / doubts

- Q4: the chapter states "one user-identity trust provider per instance"; not confirmed on the fetched pages (the question does not rely on it).
- Q7: AWS Client VPN not fetched (well-established). The private IP VPN page does not list the transit VIF as a separate prerequisite row, but says the feature runs over a transit VIF.
- Q10: inbound vs outbound Resolver endpoint direction and "no gateway endpoint for KMS" are well-established but not on the fetched page; `aws:SourceIp` vs `aws:SourceVpce` for VPC endpoint traffic comes from the S3 presigned-URL page (general network-condition guidance).
- Q6: the transit gateway "security group referencing" option is stated as enabled in the stem; the VPC page does not mention that setting.

## Chapter remarks (not edited)

- Traffic controls: the chapter describes Network Firewall "Next Generation" and "Classic" policies; not checked (no question uses it). Worth verifying, since it is not a term I could confirm.
- Security groups: the chapter's statement on references across peering and transit gateway matches the current page.
- Default/custom network ACL behaviour (custom denies all) is on a sub-page not fetched; unchanged in the quiz.
