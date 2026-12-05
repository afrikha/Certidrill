# QZ-dva-c03-41-root-cause

Quiz: `content/dva-c03/quizzes/41-root-cause.yaml` (10 questions; objectives 4.1.1 x3, 4.1.2 x2, 4.1.3 x2, 4.1.4 x2, 4.1.5 x1; multi at positions 6, 8, 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Lambda resource-based policies (S3 service principal); Lambda X-Ray segments (AWS::Lambda vs AWS::Lambda::Function, Initialization/Invocation/Overhead subsegments); Logs Insights charges on uncompressed data scanned "regardless of query language"; Athena ALB logs page (index page only); CodeDeploy troubleshooting (all events Skipped + HEALTH_CONSTRAINTS, agent not installed/running, `systemctl status codedeploy-agent`); CloudWatch investigations (signed-in user's permissions, 1 group, 2 concurrent, 150 enhanced/month); API Gateway gateway responses (MISSING_AUTHENTICATION_TOKEN 403 includes unsupported method/resource; THROTTLED 429; INTEGRATION_TIMEOUT 504); DynamoDB table + `index/*` ARNs; ECS load balancer health check troubleshooting; ALB health check defaults.

## Doubts / not verified
- Q5: the "Methods to create an investigation" page could not be read (returned front matter only). That an investigation can be started from a Logs Insights query rests on the main investigations page ("resources associated with the alarm, metrics, or Logs Insights query") and on the chapter.
- Q6: that a missing Lambda invoke permission gives a 5xx (not 403) is not stated on the fetched page; it is only used in a distractor explanation.
- Q8: that a saved query does not cache results is not stated on a fetched page (distractor explanation).

## Chapter issues
- Section 4.1.5 table: "AWS DevOps Agent" — the AWS user guide page now titles it "AWS Ops Agent (formerly DevOps Agent)". The GA date (March 31, 2026) was not confirmed on that page. Chapter 43 has the same name.
- CodeDeploy section: the troubleshooting page now shows `systemctl status codedeploy-agent` for Amazon Linux/RHEL/Ubuntu; worth adding to the chapter.
- The chapter does not mention that an all-Skipped deployment (HEALTH_CONSTRAINTS) usually means the agent is not installed/running; consider adding it.
- No mock-exam question found wrong.
