# QZ-clf-c02-21-shared-responsibility — report

File: `content/clf-c02/quizzes/21-shared-responsibility.yaml` (10 questions, 8 single, 2 multi at positions 6 and 8, q8 is "Choose three"). Check: `npx tsx factory/check-quiz.ts clf-c02 21-shared-responsibility` → 0 problem(s), 0 warning(s); `content:validate --quizzes` → 0 problem(s).

Objectives: 2.1.1 (q1), 2.1.2 (q4), 2.1.3 (q3, q8), 2.1.4 (q2, q7), 2.1.5 (q5, q9), 2.1.6 (q6, q10).

## Pages fetched (2026-12-05)

Shared Responsibility Model (aws.amazon.com/compliance); Security in AWS Lambda; Understanding how Lambda manages runtime updates; What is AWS Artifact?

## Doubts and unverified facts

- q7 (Dedicated Hosts, hypervisor patched by AWS): my fetch of the shared responsibility page didn't quote the sentence about the host operating system and virtualization layer, though the chapter uses it. The answer follows the model (AWS patches the infrastructure; dedicated tenancy doesn't change that). No page says explicitly that Dedicated Hosts are included.
- q5 (Lambda libraries): the Lambda pages say runtime updates patch the managed runtime and recommend that you package your dependencies. No fetched page says in one sentence that the customer patches the libraries it packages. The answer follows from the shared patch-management control ("customers patch their guest OS and applications").
- q10 uses `shuffle: false` (combination options). The correct option is in position d.

## Chapter and mock exam

- I found nothing wrong in the chapter against the shared responsibility page.
- The mock bank already covers almost every basic decision (48 questions). The quiz avoids those and tests other angles: leaked access keys, components of the diagram, Lambda dependencies, the EC2+MySQL to Lambda+RDS migration (what remains), Dedicated Hosts and the hypervisor, the Artifact report vs the training control, and a combined OS-patching and IAM matrix across EC2, RDS and Lambda.
