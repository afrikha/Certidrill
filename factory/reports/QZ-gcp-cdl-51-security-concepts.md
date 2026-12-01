# QZ-gcp-cdl-51-security-concepts — report

File: `content/gcp-cdl/quizzes/51-security-concepts.yaml` (10 questions, en + fr). `npx tsx factory/check-quiz.ts gcp-cdl 51-security-concepts` → 0 problem(s), 0 warning(s).

Objectives: 5.1.1 (q2, q6), 5.1.2 (q5, q9), 5.1.3 (q3), 5.1.4 (q1, q7), 5.1.5 (q8), 5.1.6 (q10), 5.1.7 (q4). Multi at 8, 9, 10.

## Facts checked (docs fetched 2026-12-01)
- Default encryption at rest (AES-256, no customer action); encryption in transit (TLS to the GFE, default encryption inside Google's network); Confidential Computing (data encrypted in memory in a hardware TEE).
- CMEK: key control, rotation, location; disabling a key makes data inaccessible.
- Shared responsibilities and shared fate: customers always remain responsible for access policies and data; in SaaS Google owns the bulk of responsibilities.
- Google SecOps overview: ingestion, normalization, correlation, detection (SIEM side); playbooks and case management (SOAR side).
- SAIF risks: data poisoning vs prompt injection (direct or hidden in content the model reads) vs sensitive data disclosure.
- Zero trust (cloud.google.com/learn): no implicit trust inside the network; least privilege is one of its principles.
- IAM overview (fine-grained authorization; roles = collections of permissions); Cloud Audit Logs overview ("who did what, where, and when").

## Doubts / unverified
- q2 (virus): no Google Cloud page defining a virus was found; the reference is the Google Ads Help page "Protect yourself from malware" (a virus "can copy itself and infect a computer"). Replace it if a Google Cloud page appears.
- q1 (firewall): the Cloud NGFW overview mentions IP ranges, ports and protocols, not "source and destination" in those words.
- q6: the stem rules out indirect prompt injection explicitly (no external content read at answer time), since SAIF defines prompt injection as including instructions hidden in content the model reads.

## Chapter issues (51-security-concepts.en/.fr)
- Responsibility table, column "PaaS or serverless (Cloud Run)", row "Operating system and runtime: Google": imprecise for Cloud Run. Google runs the infrastructure, but when the customer supplies its own container image, the image's OS packages and runtime are the customer's to patch; Google patches only the buildpack base images used by source deployments (automatic base image updates for services; jobs and worker pools must be redeployed). Suggest "Google (host); the customer for its own container image". q5 avoids the point by asking about the operating systems of the host servers.
- Encryption in transit: "Google encrypts traffic inside its network by default" is right, but traffic to VMs through external IP addresses leaves Google's network and must be encrypted by the customer (possible exam nuance, optional).
- Default encryption at rest: a few Persistent Disks created before 2015 still use AES-128 (negligible for CDL).
