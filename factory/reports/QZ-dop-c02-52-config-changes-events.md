# QZ-dop-c02-52-config-changes-events — report

File: `content/dop-c02/quizzes/52-config-changes-events.yaml` (10 questions; 5.2.1 ×2, 5.2.2 ×2, 5.2.3 ×2, 5.2.4 ×2, 5.2.5 ×2; positions 8–10 `multi`). Check: 0 problem(s), 0 warning(s).

## Chapter out of date or to review
- **Patch policies**: the Quick Setup patch policy page says the policy must be set up from the organization's **management account**; it can't be created from the delegated administrator account or a member account. The chapter doesn't say this (Q7 tests it).
- **SSM VPC endpoints**: the page notes that SSM Agent 3.3.40.0 and later use `ssmmessages` instead of `ec2messages` when available; the chapter lists the three endpoints without this nuance (fine for the exam, could be added).
- Instance refresh rollback: also not possible with an AMI alias from Parameter Store (page); the chapter mentions only `$Latest`/`$Default`.

## Doubts / unverified
- Q7 option b: "Host Management configuration only scans for missing patches" — from knowledge (Quick Setup Host Management page not fetched in this task; the mock `dopc02-5a-quick-setup-host-mgmt-org` uses it for daily scanning). The patch policy page doesn't explicitly say new accounts join automatically, so the stem doesn't require it.
- Q3: AppConfig predefined strategies page not fetched; the question uses only bake time + alarm rollback (verified) and doesn't name a predefined strategy.
- Q8: the claim that EC2 state-change events don't carry instance tags is from knowledge (consistent with the example events on the fetched pages).
- Q9: aggregator behavior (read-only, doesn't deploy rules) taken from the chapter; organization conformance pack facts verified.
- Q10: that Auto Scaling replaces instances failing ELB checks only when ELB health checks are turned on for the group is from knowledge (the grace period page doesn't state it).
