# QZ-ssca-51-visibility-tools-telemetry: end-of-chapter quiz

Quiz `content/ssca/quizzes/51-visibility-tools-telemetry.yaml`: 10 questions (5.1.1 = 4, 5.2.1 = 6); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts ssca 51-visibility-tools-telemetry`: 0 problems, 0 warnings. The right answer is the longest option (tie) in 1 of the 7 single questions.

## Sources (read 2026-12-22)

- www.cisco.com, WebFetch, extracts and not raw text: Secure Workload 4.0 SaaS "Network Flows-Traffic Visibility" and "Manage Policy Lifecycle" (read in three parts, up to the policy analysis results), "View Security Dashboard" (on-premises), Network Visibility Module chapter of Secure Client 5.1.
- curl with its own User-Agent: AWS flow log records and limitations; Cilium Hubble and Layer 3 policies; Tetragon overview and enforcement; ThousandEyes tests; Secure Access help 119342 and 172983.
- One rule not respected, twice: the WebFetch calls on "View Security Dashboard" and on the Network Visibility Module chapter were each sent in the same message as shell commands (local files only). No two www.cisco.com pages were read in one message, and curl was never used on this host.
- No access refused. No instruction addressed to an AI was seen in the text read.

## Doubts

- Questions 1, 6, 7, 9 and 10 rest on extracts of www.cisco.com pages: reread them on the page.
- Question 5: "scan or inventory tool" is a general reading method (chapter 51), not a sentence of the AWS page, which only defines the fields.
- Question 9: the statements on the ThousandEyes endpoint agent and on the Multicloud Defense gateways, both wrong options, come from the course, not from a page read for this quiz.
- Question 10: the page says that software agents are a source of flow data for their host. "The agent of one end is enough" follows from this and isn't a quoted sentence.
- Exhibits are reduced extracts written for the questions. The columns "Usual volume" (7) and "Source of flow data" (10) are help for the reader, not product fields.

## Not repeated from the mock exam

`SKIPDATA` (1b), the score of 0 (3d), the reversed direction of NetFlow (3d), process outside the baseline (5a) and the user above the threshold (5a) were left out. Close subjects with another decision: question 8 and `ssca-5a-behavior-threshold` (another analytics; here, the type of failure decides); question 6 and `ssca-1b-ebpf-tool-match`; question 9 and `ssca-5a-one-policy-pods-servers` and `ssca-5a-laptop-direct-traffic` (here, both needs and a constraint on the path).

## Chapter to complete / correct

- Chapter 51, section "Reading flows for a baseline", "the alert on **failed private resource access attempts** compares each user of client-based zero trust access with their own past.": add that it covers authentication failures and access rule denials only, not DNS resolution, profile configuration, device posture or protocol mismatch failures (question 8), and that repeated alerts for a user are suppressed for 60 minutes. https://securitydocs.cisco.com/docs/csa/olh/172983.dita
- Chapter 51, section "What each telemetry can prove", "Records grouped in an interval of up to 10 minutes by default": add that a maximum of 1 minute can be selected at creation, that Nitro-based instances always use 1 minute or less, and that an existing flow log can't be modified (question 3). https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html and https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
- Chapter 51, section "Requirement to tool", "Measure what a new policy would block, before enforcement | Secure Workload, live policy analysis": add the policy experiment, which applies a version of the policies to past flows (question 6). https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-saas-v40/m-segmentation.html
