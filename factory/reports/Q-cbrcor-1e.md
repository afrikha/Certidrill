# Q-cbrcor-1e: questions, CBRCOR domain `fundamentals` (2026-12-22)

37 questions, prefix `cbrcor-1e-`: 1.9.1 = 15 (`env-`), 1.10.1 = 22 (`ops-`). Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard. Exhibits in 15. Correct letters of the single questions: a 6, b 7, c 7, d 7. The correct answer is the longest option in 5 of 27 single questions, and tied for the longest in 3 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-1e-` gives 0 problem.

## Sources read

- NIST SP 800-145 (whole definition), SP 800-144 (4.4, 4.9), SP 800-146 (4.2 to 4.4, 4.7), SP 800-201 (section 2), SP 800-210 (sections 1 to 3).
- AWS: Security Incident Response Guide (PDF), the page "Contain" of the Security Incident Response service, flow log records and limitations, security group connection tracking, CloudTrail events and data events, revocation of role sessions, temporary credentials, Auto Scaling processes, EBS snapshots.
- Microsoft Learn: shared responsibility, App Service logs, activity log.
- No page of www.cisco.com was needed. No site refused access.

## Paths to add to `lib/vendors.ts`

`content:validate` gives warnings (not problems) because the host is accepted but not the path:

- `docs.aws.amazon.com`: `/pdfs/whitepapers/latest/aws-security-incident-response-guide/` (order of evidence collection on an instance) and `/autoscaling/` (replacement of an unhealthy instance).
- `learn.microsoft.com`: `/en-us/azure/security/fundamentals/` (responsibility matrix) and `/en-us/azure/app-service/`.

The former HTML pages of the AWS guide (`source-containment.html`, `collect-relevant-artifacts.html`) now redirect to the start page of the service guide, so only the PDF can be cited.

## Choices and doubts

- `ops-instance-sequence` names the AWS guide and puts disk and memory in one step, because other guides collect memory first. The reduction of the role's permissions is left out: the pipeline notes forbid an ordering question on that step.
- "Multicloud" is not a NIST model. No correct answer depends on the word.
- SP 800-144 dates from 2011. Its statement that PaaS providers do not give event logs is not tested: the exhibits show which logs exist.
- `ops-managed-db-exposure`, `ops-log-retention`, `env-billing-anomaly`: the tables are worksheets composed for the question, not the output of a product. The 90 days of retention are the value of the Azure activity log.
- `ops-new-access-key`, `ops-temp-credentials`: AWS documents the revocation of role sessions in the console. For an IAM user, the guide uses a policy based on the issue time of the token, and the question follows it.
- `ops-new-access-key`: the session name of the role is a neutral value (`session-1`), since no accepted page defines the name used for an EC2 role.
- Close to other batches, with a different decision: `cbrcor-1a-tl-revoke-sessions` and `cbrcor-1d-wf-open-session` (mailbox session after a password change), `cbrcor-1b-pe-cloud-contain` (role and key of one identity).

## Chapter to complete / correct

Compared with `15-cloud-operations` as it stood on 2026-12-22: no contradiction found. Points tested and missing or incomplete:

- Section `respond`: after "it only blocks new ones." add "A network ACL that blocks the traffic in either direction breaks existing connections, but it applies to the whole subnet." (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html; `ops-subnet-containment`)
- Section `read-cloud-logs`: add "Control plane logs do not show everything: by default, a CloudTrail trail records management events but not data events, such as the reading of an object in a bucket." (https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-events.html; `ops-data-events`)
- Section `read-cloud-logs`: after "is not proof that nothing happened." add "`NODATA`, by contrast, means that the interface had no traffic in the interval." (https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html; `ops-flow-skipdata`)
- Section `choose-and-prepare` or `visibility`: add "Default retention can be short: the Azure activity log keeps events for 90 days, so export the control plane log if you need more." (https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log; `ops-log-retention`)
- Section `deployment-models`: add "An outsourced private cloud has two security perimeters, the provider's and yours, and the link between them must be protected too." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-146.pdf, section 4.3; `env-outsourced-link`)
- Section `deployment-models`: add "An isolated virtual network at a public provider is still public cloud." (deduced from https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf; `env-isolated-network`)
