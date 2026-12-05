# QZ-saa-c03-12-secure-workloads

File: `content/saa-c03/quizzes/12-secure-workloads.yaml` (10 questions, all 10 objectives covered). `check-quiz` reports 0 problem(s) and 0 warning(s). Positions 6–10 have two `multi` questions (q7, q9).

## Facts checked on fetched pages
- Security groups are stateful (q1). Shield Standard is automatic and has no additional charge (q2).
- IMDSv2 is session-oriented, and PUT requests that carry X-Forwarded-For are rejected (q3). The SSRF protection is described in an AWS blog that the page links to, not in the page itself.
- Regional NAT gateway (q4): no public subnet needed, automatic expansion across AZs, one NAT ID for all zones. **Its GA status is not stated on the page.** It is documented in the main VPC user guide with no preview label, so I treated it as GA. Please confirm.
- An interface endpoint's security group must allow inbound HTTPS (q5 and q7).
- Session Manager endpoints (q7): ssm, ssmmessages, and ec2messages. ec2messages is no longer used by SSM Agent 3.3.40.0 and later. The options avoid listing the endpoints exhaustively.
- CloudFront VPC origins (q8): internal ALB or NLB, or EC2 instances in private subnets. **GA status is not stated on the page.** It has no preview label and lists supported Regions.
- WAF-protectable resources (q9): the NLB is not in the list, but the page doesn't explicitly exclude it. Global Accelerator supports ALB endpoints and gives static IPs.
- Transit gateway route priority (q10): static routes come before Direct Connect gateway routes, which come before VPN-propagated routes. The VPN backup route only appears when Direct Connect stops advertising.

## Chapter remarks
- The chapter's WAF list (CloudFront, ALB, API Gateway REST, AppSync, Cognito, App Runner, Verified Access, Amplify) is consistent with the current page. The page now also lists "Elastic Load Balancing for Envoy proxy" and "Amazon Bedrock AgentCore Gateway". These could be added to the chapter.
- The chapter's table doesn't mention that static VPN routes on a transit gateway take priority over Direct Connect. It is worth an Exam trap callout.
- No mock-exam question was found to be wrong.
