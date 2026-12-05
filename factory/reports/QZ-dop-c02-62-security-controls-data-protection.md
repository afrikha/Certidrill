# QZ-dop-c02-62-security-controls-data-protection — report

File: `content/dop-c02/quizzes/62-security-controls-data-protection.yaml` (10 questions, 6.2.1–6.2.7 covered; positions 8–9 `multi`). `npx tsx factory/check-quiz.ts dop-c02 62-security-controls-data-protection` → 0 problem(s), 0 warning(s).

## Pages fetched (all references come from these)
WAF protectable resources; API Gateway Regional custom domain; ALB security policies; KMS cross-account key use; Macie allow lists; GuardDuty with Organizations; GuardDuty findings with EventBridge; CloudFront HTTPS to custom origin; KMS encryption context; Firewall Manager prerequisites, Organizations (all features) and AWS Config pages.

## Facts not verified on a fetched page
- q07: the GuardDuty finding type for SSH brute force is not named in the question (only "SSH brute force attack"); "GuardDuty threat lists generate findings, never block" is general knowledge consistent with the chapter.
- q08: ACM certificates being Regional (ALB in eu-west-1 needs an eu-west-1 certificate) comes from the chapter, not from the CloudFront page.
- q09: "Shield Advanced subscription is needed only for Shield policies" is general knowledge; the prerequisites page lists RAM sharing as a prerequisite for Network Firewall and DNS Firewall policies only.
- q10: "ReEncrypt needs the original encryption context" is general KMS knowledge; the encryption context page confirms that the same context is required to decrypt.

## Chapter / mock-exam remarks
- Chapter 62 (WAF row of the network table): the WAF page now lists more protectable resources (App Runner service, Verified Access instance, Amplify, Elastic Load Balancing for Envoy proxy, Bedrock AgentCore Gateway). The chapter list is not wrong, only partial.
- Chapter 62 (encryption in transit): worth adding that ALB HTTPS listeners created with the API, AWS CLI or CloudFormation default to `ELBSecurityPolicy-2016-08` (TLS 1.0–1.2), while the console default is `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09`, and that ALBs do not support custom security policies (q03 relies on this).
- Chapter 62 (Firewall Manager prerequisites): correct; the AWS Config requirement is "each member account, including the administrator account, and each Region with resources to protect, continuous recording".
- No mock-exam question found wrong.
