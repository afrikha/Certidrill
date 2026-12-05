# QZ-soa-c03-51-vpc-connectivity

File: `content/soa-c03/quizzes/51-vpc-connectivity.yaml` (10 questions, 5.1.1-5.1.4 covered; multi at 8 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (all references point to them)
ECR interface VPC endpoints; VPC peering basics; create interface endpoint (PrivateLink); NACL rules; NACL overview; custom NACLs; DNS Firewall overview; Network Firewall VPC configuration; gateway endpoints; NAT gateways; regional NAT gateways.

## Chapter issues (51-vpc-connectivity.en.md)
- Regional NAT gateway facts (no public subnet, one route for all AZs, automatic expansion up to 60 minutes, 32 IPs per AZ, no private NAT) confirmed.
- Gateway endpoints now support IPv6 and dualstack prefix lists (IPv6-only or dual-stack subnets); the chapter doesn't mention it. Not wrong, just incomplete.
- Network Firewall: its VPC configuration page lists "inspection of AmazonProvidedDNS traffic" and VPC peering as unsupported; consistent with the chapter's DNS Firewall paragraph.

## Unverified facts
- Q3: a VPC created with the CLI/API has DNS hostnames off by default, and creating an endpoint with private DNS then fails (memory; the fetched page only says both attributes must be enabled).
- Q4: the deciding fact (prefix lists are Regional, other-Region S3 traffic doesn't use the endpoint) is on the gateway endpoints page; the claim that no path exists relies on the stated "no NAT gateway".
- Q6 option c: flow logs don't record traffic to the Amazon DNS server (from the chapter, not fetched).
- Q10 option b: S3 interface endpoint hourly + per-GB pricing (general PrivateLink pricing, not fetched).
- Cross-AZ data transfer charges were not verified on a fetched page, so no question relies on them.

## Mock-exam overlap
Read all 5.1.x mock questions; avoided NAT return-path NACL, gateway endpoint route table, peering return route / edge / DNS / SG, WAF count, DNS Firewall fail-closed and SSM endpoints decisions. No mock-exam question found wrong in this pass (not reviewed in depth).
