# QZ-clf-c02-24-security-resources

Quiz: `content/clf-c02/quizzes/24-security-resources.yaml` — 10 questions (7 single, 3 multi; positions 4, 7, 10 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 2.4.1 (Q2, Q8), 2.4.2 (Q3), 2.4.3 (Q1, Q7, Q9), 2.4.4 (Q5), 2.4.5 (Q4), 2.4.6 (Q6, Q10).

The 35 mock-exam questions of 2.4.x were read; the quiz tests other decisions: GuardDuty reports but does not block, security groups as the free stateful filter, the Artifact trap (AWS's reports, not your resources), publications vs account-assessment tools, SaaS vs AMI / CloudFormation products in Marketplace, Config history plus rules vs Trusted Advisor, Shield Advanced cost protection rolled out by Firewall Manager, Security Hub CSPM for CIS / FSBP standards, WAF on the ALB (not on instances) with rate-based and SQL injection rules, Macie / Inspector for Lambda / Detective.

Pages fetched (2026-12-05): What is GuardDuty, VPC security groups, Artifact FAQ, AWS Cloud Security (aws.amazon.com/security), What is AWS Marketplace, What Is AWS Config, Shield FAQs, Shield Advanced overview, Firewall Manager, AWS WAF chapter, WAF FAQs, WAF rule statements (no content useful), Introduction to Security Hub CSPM, What is Inspector, What is Macie.

## Chapter remarks (not edited)

- Security Hub vs Security Hub CSPM: the chapter says Security Hub (new) correlates findings of CSPM, Inspector, Macie and GuardDuty, and that CSPM checks standards. The only page fetched (`what-is-securityhub.html`) is now titled "Introduction to AWS Security Hub CSPM" and says CSPM itself receives GuardDuty / Inspector / Macie findings and correlates them. I could not confirm on a fetched page the scope and GA status of the "new" Security Hub, so the quiz avoids any question that separates the two; Q8 uses CSPM only for what its page states. Worth a check of the chapter's first bullet in "Security capabilities".
- AWS WAF protectable resources (fetched list): CloudFront, API Gateway REST API, ALB, ELB for Envoy proxy, AppSync, Cognito user pool, App Runner, Bedrock AgentCore Gateway, Verified Access, Amplify Hosting / Gen 3. The chapter's "and a few other services" is fine; EC2 is not in the list (consistent with the chapter).
- Firewall Manager now also covers network ACLs, Network Firewall and Route 53 Resolver DNS Firewall (Network Firewall is out of scope for CLF-C02). The chapter lists WAF, Shield Advanced and security groups only — not wrong, just partial.
- Shield FAQ: SRT 24x7 engagement is for Shield Advanced customers with Business or Enterprise support (the FAQ still names "Business"; the profile says plans are now Business Support+). The chapter's "access to the Shield Response Team" omits the Support plan condition.
- GuardDuty foundational sources match the chapter; GuardDuty now also has many protection plans (S3, EKS, RDS, Runtime, Lambda, malware) — not needed at CLF level.

## Unverified / doubts

- Q2: "security groups have only allow rules" is not stated on the fetched VPC page, so the quiz does not rely on it.
- Q5: the Marketplace page lists AMI, SaaS, CloudFormation templates, WAF rules, data products and "other formats" (containers are not named on that page); the chapter says "AMI, a container or a SaaS subscription". No conflict for the quiz.
- Q9: WAF geo match not confirmed on a fetched page, so the question uses SQL injection and rate-based rules (both on the WAF FAQ).
- Q10: Macie page does not name credit card numbers specifically (it says PII and financial information), so the stem says "personal and financial data". Detective's role is stated on the GuardDuty page ("root-cause investigation"); the Detective page itself was not fetched.
