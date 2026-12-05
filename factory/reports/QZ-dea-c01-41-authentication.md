# QZ-dea-c01-41-authentication — report

File: `content/dea-c01/quizzes/41-authentication.yaml` (10 questions, 8 single + 2 multi at positions 9 and 10). Objectives: 4.1.1 (Q1), 4.1.2 (Q2), 4.1.3 (Q4, Q8), 4.1.4 (Q3, Q9), 4.1.5 (Q5, Q10), 4.1.6 (Q6), 4.1.7 (Q7). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
Control traffic to your AWS resources using security groups; IAM user groups; Using an IAM role in the AWS CLI; Sign-in credentials authentication with AWS Secrets Manager (MSK, overview only); Set up SASL/SCRAM authentication for an Amazon MSK cluster; Controlling access from VPC endpoints with bucket policies; What is MSK Serverless?; Domain units and authorization policies in Amazon SageMaker Unified Studio; How API Gateway resource policies affect authorization workflow; Configuring IAM policies for using access points; Managing Amazon Redshift admin passwords using AWS Secrets Manager.

## Mock-exam overlap avoided
The 35 mock questions of 4.1.x already cover the Glue self-referencing rule, Firehose CIDR, EMR block public access, endpoint policies (Kinesis, S3 + enhanced VPC routing), access point delegation and ARNs, the CloudFormation service role, iam:PassRole, Lambda Kinesis execution role, API Gateway credentials role, MSK SCRAM migration, SMUS owners, domain units, profiles and on-demand blueprints. The quiz tests other decisions: stateful responses, groups as principals, CLI `credential_source`, MSK SCRAM secret naming and key, `aws:SourceVpce` deny in the bucket policy, MSK Serverless (IAM only), the SMUS glossary creation policy (granted to projects), Redshift managed-secret rotation stopped by a paused cluster, cross-account API Gateway IAM authorization, access point VPC origin + SCP.

## Chapter remarks (not edited)
- Section "Creating and rotating credentials": the chapter says "If the cluster is paused when rotation runs, rotation fails and stops until you call `RotateSecret`" — confirmed. The Redshift page adds the same behavior for a serverless namespace without an associated workgroup; worth one sentence.
- Section "Managed and unmanaged services": the chapter does not mention that MSK Serverless supports only IAM access control (no Kafka ACLs); Q6 relies on the fetched MSK page, and the chapter's table lists "MSK IAM access control", which is consistent. Suggest adding "MSK Serverless: IAM access control only".
- Section "Domains, domain units and projects": consistent with the fetched page (policy lists for users/groups and for projects).
- MSK SCRAM: the fetched setup page also says to give the CLI `--kms-key-id` as a key ID or ARN, not an alias; the chapter could add it.

## Doubts / unverified
- Q5 and Q10 distractor explanations about S3 Block Public Access (does not restrict authenticated IAM principals; internet-origin access point still usable by authorized principals) are from general knowledge, not from a fetched page.
- Q9: the fetched page states the both-sides rule for cross-account IAM callers; the need to redeploy a REST API after changing its resource policy is deliberately not mentioned.
- Q1 option a: "network ACLs are stateless" comes from the chapter; the fetched security group page only links to the comparison.
- No mock-exam question of 4.1.x found wrong or out of date against the pages fetched.
