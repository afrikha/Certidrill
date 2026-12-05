# QZ-scs-c03-61-multi-account — report

File: `content/scs-c03/quizzes/61-multi-account.yaml` (10 questions, EN only). Check: `npx tsx factory/check-quiz.ts scs-c03 61-multi-account` → 0 problem(s), 0 warning(s).

Objectives: 6.1.1 (Q1, Q7), 6.1.2 (Q5, Q8), 6.1.3 (Q3, Q6), 6.1.4 (Q4, Q10), 6.1.5 (Q2, Q9). Positions 6–10: dragdrop, multi ×2, single ×2.

## Verified (pages fetched 2026-12-05)
- SCPs: member accounts only, include member root user, not management account, not service-linked roles, not outside principals; grant nothing.
- RCPs: apply to any caller incl. outside principals; not management account; not SLRs; not AWS managed KMS keys.
- Root MFA: required for all account types, 14 days; passkeys / FIDO security keys recommended.
- Privileged tasks: sts:AssumeRoot from management or IAM delegated admin, five task policies, sts:TaskPolicyArn condition key, Regional STS endpoint.
- Control Tower: preventive/detective/proactive; proactive = CloudFormation hooks (preCreate/preUpdate), no effect on console/API/other IaC.
- Security Hub CSPM: designation through Organizations APIs does not reflect in Security Hub CSPM; per Region, same account in all Regions; remove current admin before designating a new one; central configuration sets it in linked Regions.
- GuardDuty: Regional delegated admin, same account in all Regions, auto-enable NEW/ALL.

## Doubts / not verified
- Q8: "editing a Control Tower managed SCP creates drift" comes from the chapter; the drift page was not fetched. The ec2:Encrypted condition key on volume creation was not re-fetched (well established).
- Q2: the statement that SMS is not an available MFA type for root was not on the fetched page (AWS removed SMS MFA years ago).
- Q4: the docs page title is "Integrating Security Hub CSPM with AWS Organizations"; it covers Security Hub CSPM only. The chapter's claims about the new Security Hub (management account cannot be its administrator; a CSPM delegated admin automatically becomes the Security Hub one) were not verified and are not used in the quiz.

## Chapter / mock-exam issues
- The chapter states up to eight MFA devices per user; the fetched root MFA page does not state the number (not used).
- No error found in the chapter or mock questions within what was verified.
