# QZ-scs-c03-31-edge-security — report

File: `content/scs-c03/quizzes/31-edge-security.yaml` (10 questions; 3.1.1 ×3, 3.1.2 ×3, 3.1.3 ×3, 3.1.4 ×1). `check-quiz` → 0 problem(s), 0 warning(s). 3.1.4 has one question because the bank already covers WAF logging, Marketplace rule groups, Firewall Manager and Security Lake subscribers.

## Verified (WebFetch, 2026-12-05)
- S3 CORS (first matching rule; ACLs and policies still apply).
- AWS managed rule groups list (Anonymous IP list, ATP, ACFP, SQL database, Admin protection, Bot Control, IP reputation).
- CloudFront VPC origins: ALB, NLB, EC2; internet gateway required; `CloudFront-VPCOrigins-Service-SG` more restrictive than the prefix list; **NLBs with TLS listeners not supported**; NLB needs a security group; no Lambda@Edge origin triggers; inbound NACLs not evaluated.
- Rate-based aggregation: count all requires a scope-down; every custom key component must be present for a request to be counted.
- JA3/JA4: CloudFront and ALB only; fallback behavior required; string/regex/size statements only.
- Security Lake custom sources: Parquet, OCSF 1.3 or earlier, one event class per source, `region=/accountId=/eventDay=` (UTC), 50 sources.

## Doubts / not verified
- Q8: that a web ACL can't be associated with the AWS-managed distribution of an edge-optimized API is general knowledge, not re-fetched.
- Rate-based evaluation windows (60–600 s) and minimum limit (10) and the `aws-waf-logs-` prefix were not confirmed: the fetched pages did not contain them, so no question depends on them.

## Chapter issues (not edited)
- VPC origins: the chapter omits the restrictions above (TLS-listener NLBs unsupported, NLB security group needed, IGW required, inbound NACLs not evaluated, no Lambda@Edge origin triggers) — useful exam traps.
- The managed rule groups page also lists API Security and AI Security groups that the chapter doesn't mention (status/pricing not verified).
