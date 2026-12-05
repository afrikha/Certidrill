# QZ-sap-c03-54-operational-automation — report

File: `content/sap-c03/quizzes/54-operational-automation.yaml` (10 questions; 5.4.1 ×1, 5.4.2 ×2, 5.4.3 ×2, 5.4.4 ×3, 5.4.5 ×2; multi at positions 6, 7, 8). Check: 0 problem(s), 0 warning(s).

The 35 mock-exam questions of 5.4.x were read; the quiz tests other decisions (ELB health check type, one-time scheduled action, Kinesis mapping with S3 on-failure destination, Capacity Reservations, reserved concurrency as bulkhead, multi-account Automation location-level rate control, single-layer retries + idempotency, Lambda provisioned concurrency scheduling + target tracking, CloudWatch-action recovery for metal instances, organization patch policy from the management account).

## Chapter issues (against docs.aws.amazon.com, fetched 2026-12-05)

- **Patch policies and delegated administrator.** The chapter says a patch policy "covers an organization, chosen OUs or accounts" but not who can create it. The Quick Setup page states that organization-wide policies must be created from the **management account**, not from a delegated administrator or member account. This conflicts with the chapter's general advice to run multi-account operations from a delegated administrator; worth adding (Q10 tests it).
- **Stream on-failure destinations.** The chapter's table lists SQS, SNS, S3 or Kafka for stream mappings without saying that SNS, SQS and Kafka receive only metadata, while S3 receives the full invocation record (Lambda page). The chapter also lists S3 among async destinations "with the full invocation record" — consistent.
- **EC2 automatic recovery.** The chapter doesn't distinguish simplified automatic recovery (default, excludes metal instances and instances with instance store at launch) from CloudWatch action based recovery; Q9 relies on the EC2 page for this.
- **SDK retry behavior.** The SDK reference page now says the standard-mode behavior described (retry quota 500 tokens, base delays 50 ms / 1,000 ms, DynamoDB default 4 attempts) is opt-in through `AWS_NEW_RETRIES_2026=true`. The chapter's "default 3 attempts, full jitter, retry quota" is broadly right but should note DynamoDB's 4 attempts and the opt-in flag.
- **Lambda naming.** Lambda pages now say "Event Function" (and mention Web Functions and MicroVMs); page titles were copied as they are.

## Doubts / not verified

- Q1: the Auto Scaling health-check page doesn't state explicitly that an application crash goes unnoticed with EC2 checks only (it follows from the page; the chapter's exam trap says so).
- Q7: the fetched SDK page doesn't cover multi-layer retry amplification or idempotency keys (general practice, stated in the chapter).
- Q4: billing of unused Capacity Reservations is not stated on the fetched page (not used in the answer).
- Q10: whether a Quick Setup patch policy targeting OUs reaches accounts created later automatically was not verified; the stem doesn't require it.
