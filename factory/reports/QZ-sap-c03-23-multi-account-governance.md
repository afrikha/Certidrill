# QZ-sap-c03-23-multi-account-governance — report

Quiz: `content/sap-c03/quizzes/23-multi-account-governance.yaml` (10 questions; 2.3.1 ×1, 2.3.2 ×2, 2.3.3 ×2, 2.3.4 ×3, 2.3.5 ×1, 2.3.6 ×1; positions 6 and 7 are `multi`). `npx tsx factory/check-quiz.ts sap-c03 23-multi-account-governance`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
Organizations SCPs, SCP evaluation, SCP examples (intro only, no Region example), RAM shareable resources, RAM sharing your resources, CloudTrail organization trail, CloudTrail Lake, Security Hub CSPM EventBridge event types, Control Tower enrolling existing accounts, What is Amazon Inspector.

## Facts not verified on a fetched page
- q8: the Region-deny SCP pattern (Deny with NotAction for global services, `aws:RequestedRegion`, `ArnNotLike` on `aws:PrincipalArn`); the SCP examples page did not contain it in the fetched part. Standard AWS pattern, kept.
- q6: Athena queries on CloudTrail logs in S3 (CloudTrail/Athena page not fetched).
- q9: EventBridge target Systems Manager Run Command with `AWS-RunPatchBaseline`; Security Hub automation rules only update finding fields; Inspector finding event filter on fix availability (field name not cited in the option).
- q7: VPC peering has no edge-to-edge routing to a peer's NAT gateway (VPC peering page not fetched). NAT gateways are absent from the RAM shareable list (fetched), so "not shareable" is inferred from that list.
- q1: Control Tower creates its own Config recording on enrollment (inferred from "must not have existing AWS Config resources").

## Chapter remarks (not edited)
- RAM: security groups are now shareable within the organization (`ec2:SecurityGroup`, organization-only); the chapter's VPC sharing row says participants manage their own security groups, which is still true, but the shareable-resource table could add security groups.
- RAM invitation expiry: the RAM page says most types expire after 12 hours and gives Aurora DB clusters and EC2 Capacity Reservations as 7-day examples; the chapter lists subnets, transit gateways, prefix lists and Resolver rules as 7 days. Not re-checked type by type; worth verifying.
- SCP quotas (10 per target since May 2026, 10,240 characters): not on the fetched SCP page (it links the limits page); not used in the quiz.
- CloudTrail Lake: the page says it is "no longer open to new customers starting May 31, 2026" and names no alternative; the chapter's "AWS recommends CloudWatch for new designs" is not on that page (it points to an availability-change page not fetched).

## Mock-exam questions
No error found in the 2.3.x mock questions read.
