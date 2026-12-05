# QZ-saa-c03-48-connectivity-costs — report

Quiz: `content/saa-c03/quizzes/48-connectivity-costs.yaml` (10 questions, 8 single + 2 multi at positions 7 and 9). `npx tsx factory/check-quiz.ts saa-c03 48-connectivity-costs` → 0 problem(s), 0 warning(s).

## Objectives covered

4.4.6 (q1, q8), 4.4.2 (q2, q9), 4.4.1 (q3), 4.4.5 (q4), 4.4.9 (q5, q10), 4.4.14 (q6), 4.4.12 (q7). Mock-exam decisions avoided: tag activation, consolidated billing RI sharing, Budgets forecast email, CUR + Athena, VPN vs DX for low traffic, Private IP VPN over DX, TGW hub, three-VPC full mesh, VPN backup for DX, DX for heavy egress, flow logs + Athena, cluster placement group, Large Bandwidth Tunnel, hosted 2 Gbps.

## Pages fetched (2026-12-05)

activating-tags, budgets-controls (Configuring budget actions), manage-ad (Cost Anomaly Detection), consolidated-billing, resiliency_toolkit, lags, direct-connect-gateways-intro, vpc-peering-basics, privatelink-share-your-services, what-is-privatelink, clientvpn what-is, gateway-endpoints, nat-gateway-pricing.

## Doubts and unverified facts

- q8 (PrivateLink with overlapping consumer CIDRs): the fetched pages say the interface endpoint takes IP addresses from the consumer's own subnets and the consumer reaches only the service, but neither page states "overlapping CIDRs are supported" in those words. The conclusion follows from the mechanism and is standard AWS guidance; a reviewer may want a page that says it explicitly.
- q8 distractor b relies on "a transit gateway can't route between attachments with overlapping CIDRs" (stated in the chapter; not re-fetched).
- q6 distractor d uses the 1.25 Gbps per standard tunnel figure (chapter; mock question 4.4.14 uses the same figure).
- Fetched budget-actions page also mentions a new action type for AI budgets (block new Amazon Bedrock requests); the chapter's list of budget actions (IAM policy, SCP, EC2/RDS instances) is not wrong for network use, but is no longer exhaustive.

## Chapter issues (48-connectivity-costs.en.md)

- "only the management account of an organization (or a standalone account) can activate them": the fetched page "Activating user-defined cost allocation tags" does not state this restriction. Not contradicted, but not confirmed by that page; worth checking against the cost allocation tags overview page.
- Activation timing: the chapter says tags "can take up to 24 hours to appear" after activation. The page says up to 24 hours for a new key to appear on the Cost allocation tags page after it is applied, then up to another 24 hours to activate. Suggest stating both delays.
- Cost Anomaly Detection: the page adds that a new service needs 10 days of history and a new monitor can take 24 hours; the chapter's "needs history" is consistent.
- Direct Connect gateway: the chapter says it can associate with transit gateways or virtual private gateways; the page also lists AWS Cloud WAN core networks. Minor omission.

No mock-exam question found wrong.
