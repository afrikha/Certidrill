# QZ-ssca-13-public-cloud-requirements: end-of-chapter quiz

Quiz `content/ssca/quizzes/13-public-cloud-requirements.yaml`: 10 questions (1.3.1 = 2, 1.3.2 = 2, 1.3.3 = 1, 1.3.4 = 1, 1.4.1 = 2, 1.4.2 = 1, 1.4.3 = 1); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts ssca 13-public-cloud-requirements`: 0 problems, 0 warnings. The right answer is the longest option (ties included) in 2 of the 7 single questions.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- AWS: shared responsibility model; VPC user guide (custom network ACLs, network ACL rules, security groups, flow log examples); IAM user guide (policies and permissions, evaluation logic, best practices); Organizations (service control policies); CloudTrail (events, event history); GuardDuty; Security Hub; Config.
- Microsoft Learn: shared responsibility, activity log, resource logs, managed identities, Defender for Cloud (overview, compliance, benchmark), availability zones, public IP addresses.
- Google Cloud: VPC firewall rules, IAM deny policies, Cloud Audit Logs, retention periods of Cloud Logging.
- Cisco Multicloud Defense user guide (east-west and egress gateways): read, but no question uses it, because the mock exam already has one on the need for the gateways.

## Doubts

- Question 3: the page that defines zonal and zone-redundant resources (https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview) isn't accepted by `lib/vendors.ts`. The reference is the page on public IP addresses, which gives the same definitions for an address. Add `/en-us/azure/reliability/` to the accepted paths, then change the reference.
- Question 4: the service control policy page of the Organizations guide isn't accepted either; the IAM page says the same thing ("SCPs do not grant permissions").
- Question 6: the flow log and the rules are illustrative, with documented fields and reduced columns.
- Question 10: "10 days ago" for Google Cloud avoids any dependence on the retention period (400 days for the `_Required` bucket, https://docs.cloud.google.com/logging/quotas).
- Question 8 follows Microsoft's matrix, named in the stem; the matrix of another provider can differ.

## Not repeated from the mock exam

The `ssca-1a-` and `ssca-1b-` questions of these objectives were read first. Close subjects with another decision: `ssca-1b-sr-paas-draft-error` (one wrong line about the company's code; here, findings sorted over three models), `ssca-1a-aws-nacl-order` (order of AWS rules; here, stateless replies in question 6, and a priority between two limits on Google Cloud in question 9), `ssca-1b-vis-azure-activity-retention` (how to keep the log; here, what the defaults of three clouds contain).

## Chapter to complete / correct

- Chapter 13, section "Visibility and monitoring", sentence "At Google Cloud, they are also **sampled**, and inbound packets denied by a firewall rule don't appear in them": outdated, as `Q-ssca-1b` already reports. No question depends on it.
- Chapter 13, section "Native network controls", sentence "The ready-made **default** network, however, comes with rules that accept SSH and RDP from anywhere.": add that these rules have the priority 65534, so that a deny rule needs a lower number to act (question 9). Source: https://docs.cloud.google.com/firewall/docs/firewalls
- Chapter 13, section "Native network controls", sentence "The fix is an outbound rule for the client port range.": add the range 1024-65535, which covers the different types of clients (question 6). Source: https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html
