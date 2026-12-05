# QZ-aif-c01-52-ai-governance — report

File: `content/aif-c01/quizzes/52-ai-governance.yaml` (10 questions; 5.2.1 ×3, 5.2.2 ×3, 5.2.3 ×4).
Check: `npx tsx factory/check-quiz.ts aif-c01 52-ai-governance` → 0 problem(s), 0 warning(s).
Formats 6–10: multi (choose three), dragdrop, dragdrop, multi, single.

## Pages fetched (2026-12-05) and used as references
Config WhatIsConfig; Responsible AI (aws.amazon.com/ai/responsible-ai/); Bedrock monitoring-runtime-metrics; Bedrock cross-region-inference; Generative AI Security Scoping Matrix; Artifact what-is and managing-agreements; S3 object-lock; Well-Architected Responsible AI Lens (landing page).

## Doubts / unverified
- Q10: Amazon Bedrock's HIPAA eligibility is taken from the chapter, not re-verified. Organization-wide BAA acceptance and automatic coverage of future member accounts are confirmed on the Artifact page. The "HIPAA operational best practices" Config conformance pack (distractor) was not re-fetched.
- Q3: ModelInvocationLogsS3DeliveryFailure is listed on the Bedrock metrics page; alarms on it are standard CloudWatch behaviour, not stated on that page.
- Q7: the S3 Lifecycle expiration item was not checked on a fetched page (well-known feature); the Object Lock facts are all from the fetched page.
- Q9: based on the Responsible AI Lens landing page (consult legal counsel; responsible AI specialists set policies; "do not use this guidance as a compliance or assurance checklist").

## Chapter / mock-exam issues
- Scoping Matrix page: the page title is still "Securing Generative AI: The Generative AI Security Scoping Matrix", but the on-page heading now reads "AI Security Scoping Matrix" — a possible rename to watch (the exam guide uses the generative name).
- Matrix page: guidance on reviews is "continually assess and update your controls" and ongoing threat modeling; it says nothing on team training or transparency (the chapter attributes those to general governance processes, not to the matrix — fine).
- The URL https://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/security-perspective-compliance-and-assurance-of-aiml-systems.html now serves the Machine Learning Lens content (no governance text). Mock questions referencing it should get a new reference: `aifc01-5b-gp-acceptable-use-training`, `aifc01-5b-gp-multi-policy-content` (and outside 5.2: `aifc01-3b-risk-poisoning`, `aifc01-3b-risk-match-attacks`, `aifc01-3b-risk-agent-least-privilege`).
- Cross-Region inference: confirmed that CloudTrail logs the requests in the source Region with `additionalEventData.inferenceRegion` (chapter correct). The page does not state that data at rest stays in the source Region.
- Config page does not itself say Config identifies who made a change (that is CloudTrail); chapter is consistent.
