# QZ-saa-c03-23-high-availability

File: `content/saa-c03/quizzes/23-high-availability.yaml` (10 questions; 8 single, 2 multi at positions 7 and 10). Check: `npx tsx factory/check-quiz.ts saa-c03 23-high-availability` → **2 problem(s)**, 0 warning(s): objectives 2.2.8 and 2.2.20 not tested.

## Blocker: 12 objectives for 10 questions
The chapter's section markers list 12 objectives and each question has one objective, so full coverage is impossible with 10 questions. Left out 2.2.8 (load balancing concepts; also 2.1.9, tested in quiz 21) and 2.2.20 (purpose-built services; also 2.1.23, tested in quiz 22, and close to q1 on 2.2.2). Same decision needed as for chapter 22.

## Verified (pages fetched 2026-12-05)
- Subnets without explicit association use the main route table; one route table per subnet.
- ALB TargetResponseTime supports percentile statistics.
- RDS Proxy must be in the database's VPC and can't be publicly accessible.
- Instance refresh auto rollback: requires a desired configuration and specific numbered launch template versions (not `$Latest`/`$Default`); alarm without auto rollback fails without rolling back.
- Stack policies: Update:Modify/Replace/Delete/*, deny by default once set, apply only to updates, temporary override.
- X-Ray annotations indexed, metadata not indexed; default sampling.
- EC2 automatic recovery stays in the same Availability Zone.
- REL05-BP01 graceful degradation (recommendations example, circuit breaker).
- EBS Multi-Attach: io1/io2, same AZ (EBS overview page).

## Not verified on a fetched page
- DeletionPolicy behaviour on replacement (q8 explanation: it doesn't refuse the update); EFS Regional file systems store data across multiple AZs (q10, from the chapter).
- Chapter claim that the X-Ray SDKs and daemon are in maintenance mode since February 25, 2026: not on the X-Ray concepts page; not used in the quiz. Note that AWS Distro for OpenTelemetry is on the exam's out-of-scope list.

## Notes
- No error found in the chapter against the pages fetched.
