# QZ-sap-c03-21-identity-security — report

Quiz: `content/sap-c03/quizzes/21-identity-security.yaml` (10 questions; 2.1.1 ×2, 2.1.2 ×2, 2.1.3 ×3, 2.1.4 ×2, 2.1.5 ×1; positions 7 and 9 are `multi`). `npx tsx factory/check-quiz.ts sap-c03 21-identity-security`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
EKS Pod Identity, EKS service accounts comparison, EKS Fargate, IAM policies and permissions, IAM permissions boundaries, IAM Access Analyzer (overview and findings), VPC endpoint policies, IAM global condition keys (first 100 KB only), Identity Center SCIM provisioning, Identity Center attributes for access control, Cognito identity pools, IAM Roles Anywhere introduction.

## Facts not verified on a fetched page (judged well established, kept)
- q5: an organization external access analyzer can be created in the IAM Access Analyzer delegated administrator account (the fetched page did not say where).
- q6: the Fargate pod execution role is used by the Fargate infrastructure (image pulls, logging), not handed to application containers (page not fetched).
- q10: `aws:ResourceOrgID` description (the condition keys page was cut before that key); its use in VPC endpoint policies comes from the chapter's data perimeter table.
- q7: RCPs cannot grant access (chapter and SCP/RCP docs; the RCP page itself was not fetched).
- q3: `dynamodb:LeadingKeys` in a session policy (standard DynamoDB fine-grained access key, not fetched).

## Chapter remarks (not edited)
- External access analyzers are Regional (one analyzer per Region with resources; unused access analyzers are not); the chapter does not say so, and q5 relies on it. Worth one sentence in the data-perimeter section.
- The Access Analyzer resource list in the chapter omits S3 directory buckets, RDS DB snapshots and DB cluster snapshots, and DynamoDB streams (listed on the current page).
- The Pod Identity page states "Each Kubernetes service account ... can be associated with one IAM role from the same AWS account as the cluster ... For cross-account access, delegate access to the role using IAM roles"; the chapter's "target role" row is consistent with the newer target-role feature but this page did not describe it.
- Permissions boundaries page nuance: if a resource-based policy names a role ARN (not a session), an explicit allow in the boundary is required; the chapter's trap ("does not limit a resource-based policy that names the user or role session") is correct but could mention the role-ARN case.

## Mock-exam questions
No error found in the 2.1.x mock questions read. Note: `sapc03-2b-scp-boundary-delegation` (2.3.4) enforces boundary delegation with an SCP; quiz q9 deliberately restricts the question to the developers' identity policy and rejects a different SCP (attaching the boundary itself as an SCP), so the two do not contradict each other.
