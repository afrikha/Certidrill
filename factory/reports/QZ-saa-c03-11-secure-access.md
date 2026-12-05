# QZ-saa-c03-11-secure-access

File: `content/saa-c03/quizzes/11-secure-access.yaml` (10 questions). `check-quiz` reports 0 problem(s) and 0 warning(s).

## Coverage
- The chapter has 11 objectives and the quiz has 10 questions, so **1.1.1 is not tagged**. The coordinator's updated rule allows this. Cross-account and multi-account access is still tested in substance by q7 (ECR cross-account pull) and q10 (organization data perimeter).
- Positions 6–10 have two `multi` questions (q7 choose two, q9 choose three).

## Facts checked on fetched pages
- Role chaining: limited to 1 hour, and an AssumeRole call with DurationSeconds over one hour fails, whatever the roles' maximum session duration is (IAM roles page).
- GetSessionToken is for IAM users that call it with long-term credentials (Request temporary security credentials page).
- Using an instance profile role's credentials to assume another role counts as role chaining. The IAM page does not name EC2 explicitly; this comes from its general definition, "using a role to assume a second role".
- RCPs apply only to resources in member accounts and do not affect resources outside the organization. aws:ResourceOrgID is the organization of the requested resource.
- The ECR cross-account pull needs a repository policy plus an IAM policy for ecr:GetAuthorizationToken. Images are pulled by the task execution role (ECS page).

## Doubts and chapter remarks
- In the chapter, the line "An Allow statement accepts conditions but only `"Resource": "*"`" may be out of date. As far as I remember, AWS Organizations announced in 2025 support for the full IAM policy language in SCPs (conditions and resource ARNs in Allow statements). This was **not verified** because the SCP syntax page was not fetched. Please check it before the chapter is published.
- The chapter's root-user section says "delete existing ones" about root access keys. The fetched root best-practices page says "do not create" and recommends `aws login` instead. It does not explicitly say to delete existing root keys in a standalone account. The guidance is consistent in spirit.
- q10: a production data perimeter would add exceptions for AWS-owned resources. The explanation says so, and the condition-keys page recommends these exemptions.
- No mock-exam question was found to be wrong.
