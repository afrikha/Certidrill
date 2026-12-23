# QZ-sdsi-26-serverless — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/26-serverless.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), all on 2.2.3. Check: 0 problem, 0 warning. Single answers: c a d b c a; the right option is the longest in 2 of 6.

## Sources

Read with curl and searched by keyword: AWS Lambda pages (permissions, execution role, resource-based policies, access for other services, virtual network, inbound endpoints, environment variables), Amazon S3 permissions, IAM best practices; Securing Azure Functions; OWASP Logging Cheat Sheet. No `www.cisco.com` page was needed. No refusal. The AWS and Microsoft pages carry a pointer to a version for AI tools, ignored.

## Doubts

- 02: the event path (storage service to function) is described in the option and the explanation.
- 06: that a function returns data to its caller, which passes it on, is a fact of the exhibit and the stem, not a documented incident.
- 08: the default network path is given in the stem. It is the documented behavior of AWS Lambda.
- 09: a log identifier for each interaction is recommended by OWASP. The absence of agents and of a network connection is in the stem.
- No question on function limits, reuse of environments, Azure plans or Secure Workload.

## Chapter to complete / correct

- Chapter 26, no sentence found wrong. The points of `Q-sdsi-2c.md` stay open (account in the permission of a bucket, public subnet without internet access, public access beside a private endpoint).
- To complete, chapter 26, section `event-sources`, line "Another function": say that the right to call a function gives the caller the data that this function returns, so it counts as a right on that data. Source for the permission: https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html
