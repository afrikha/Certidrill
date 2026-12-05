# QZ-scs-c03-21-response-plan — report

File: `content/scs-c03/quizzes/21-response-plan.yaml` (10 questions; 2.1.1 ×3, 2.1.2 ×4, 2.1.3 ×1, 2.1.4 ×2). `check-quiz` → 0 problem(s), 0 warning(s). 2.1.3 has only one question because the bank already covers FIS/Resilience Hub decisions very densely.

## Verified (WebFetch, 2026-12-05)
- SRT access: Business or Enterprise Support, `drt.shield.amazonaws.com`, `AWSShieldDRTAccessPolicy`, up to 10 buckets, no KMS-encrypted buckets.
- Shield Advanced protects NLBs and EC2 instances through Elastic IP addresses; nothing is protected automatically.
- CloudWatch alarms can create OpsItems in ALARM state (service-linked role `AWSServiceRoleForCloudWatchAlarms_ActionSSM`).
- ARC zonal shift: opt-in, prescale, 1 minute to 3 days, extend/cancel.
- FIS stop conditions = CloudWatch alarms (`aws:cloudwatch:alarm`).
- AWS Security Incident Response scope (GuardDuty + Security Hub CSPM threat findings, 24/7 engineers, pre-authorized containment for EC2, S3, IAM principals).
- EBS snapshot sharing (createVolumePermission; customer managed key shared via key policy); StackSets automatic deployment; Security Hub CSPM automation rules only update finding fields.

## Doubts / not verified
- Q1 (plan / playbook / runbook layers) has no AWS page that states the split; its reference (OpsItems page) is only indirectly related. The AWS Security Incident Response Guide whitepaper URL tried redirected to its landing page.
- Q7: Incident Manager closure is taken from the chapter/profile (not re-fetched).
- Support plan names: AWS restructured support plans in 2025–2026; the SRT page still says "Business Support plan or Enterprise Support plan".

## Chapter issues (not edited)
- **Lambda maximum timeout**: the chapter says "Lambda function (15-minute maximum)". The Lambda page now states a maximum of **1,800 seconds (30 minutes)** (5,400 s for some Managed Instances invocations). The remediation table must be updated, and any mock question that relies on 15 minutes should be reviewed.
- EBS: the chapter (and ch. 22) says snapshots under the AWS managed key "cannot be shared: copy them with a customer managed key first". The EBS page now also allows **associating a customer managed key** with such a snapshot before sharing; the copy is no longer the only path.
