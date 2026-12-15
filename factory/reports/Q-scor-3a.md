# Q-scor-3a — SCOR questions, domain cloud, 3.1.1 and 3.2.1 (2026-12-15)

## Result

- 48 questions in `content/scor/questions/cloud/`, prefix `scor-3a-`: 3.1.1 = 24 (ids `scor-3a-sr-*`), 3.2.1 = 24 (ids `scor-3a-cap-*`, `scor-3a-fw-*`, `scor-3a-pol-*`).
- Types: single 35, multi 8 (four per objective), dragdrop 3, ordering 2. Difficulty: 6 easy / 12 medium / 6 hard for each objective. 16 questions have exhibits.
- `CERT=scor npx tsx factory/validate.ts --prefix scor-3a-` → 48 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-3a-` → 0 problem(s), 0 warning(s).

## Scope choices

- 3.2.1 "deployment models" is read as the deployment of the security controls (agent, API/agentless, inline gateway, SaaS controller), because Q-scor-3b covers the NIST public/private/hybrid/community models (3.3.1). Only one 3.2.1 question (`fw-nist-definitions`) cites SP 800-145, as the framework to choose for definitions. CASB appears only as a distractor or as one target of a matching item (3.3.1 is Q-scor-3b's).
- Multicloud Defense and Secure Workload appear only for policy management (centralized SaaS controller, policy as code with Terraform, tag-based and label-based policies, inline vs API controls), not for product architecture (3.4.1, Q-scor-3b).
- Exhibits are policy tables, findings lists, tickets, notes and one S3 bucket policy (copied from the layout of the AWS "Setting permissions for website access" example). There is no command-output exhibit.

## Sources fetched (2026-12-15)

Cisco "What Is cloud security?" (shared responsibility table and FAQ), "What Is CSPM?", "What is cloud workload protection?", the CNAPP brief on cisco.com (Moor Insights & Strategy paper), the Multicloud Defense white paper, and the Secure Workload Quick Start Guide. Also NIST SP 800-145 (CSRC page and the PDF text), NIST CSWP 29 (CSF 2.0, PDF text), the CSA CCM page, CIS AWS Benchmarks and the CIS Benchmarks list, and the AWS pages "Security in IAM and AWS STS", "Configuration and vulnerability analysis in AWS IAM", "Security in Amazon S3" and "Setting permissions for website access". I also read the AWS shared responsibility page (aws.amazon.com) and the Microsoft Learn shared responsibility page to check facts, but did not cite them (see below).

## Doubts and deviations

- **Shared-responsibility references.** The two pages that give the full split are not on accepted hosts for the cisco entry: aws.amazon.com/compliance/shared-responsibility-model/, and learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility (that path is outside the allowed `learn.microsoft.com` paths). The 3.1.1 questions therefore cite only the Cisco cloud security page, NIST SP 800-145, the CSA CCM page and AWS IAM/S3 pages, and each answer was kept to what those pages state. Because of this, no question tests the AWS "inherited / shared / customer-specific controls" terms, Microsoft's "Shared" cells (network controls in PaaS, client devices in SaaS) or the endpoint responsibility. If a later batch needs these, the orchestrator could add those two paths to `lib/vendors.ts`.
- `sr-managed-db-shift`: that a provider patches the guest OS and database engine of a managed database service rests on NIST's PaaS definition (the consumer does not control operating systems) and on AWS's IAM statement ("AWS handles basic security tasks like guest operating system and database patching"). The explanation names IAM as the example; no managed database page was fetched.
- CNAPP reference: the only Cisco-hosted CNAPP definition found is a 2023 Moor Insights & Strategy brief (PDF metadata title "Secure cloud-native apps across the lifecycle"; the visible heading is used as the reference title). Its CIEM definition is unusual, so CIEM is not used in any question. Cisco Cloud Application Security, the Cisco CNAPP product, is retired (C-scor-4) and is not named.
- Multicloud Defense tag-based policy: the user-guide pages on address and policy objects answered 404, so the facts come from the white paper ("continuous discovery in near real time to detect and apply tag-based policies"; Terraform to instantiate security into DevOps; centralized control plane; inline gateways). A search summary of the guide says the tag-based workflow is not supported for OCI; the only tag question (`pol-tag-autoscale`) uses AWS.
- CSA CCM page: the yes/no CAIQ, "defines the security roles between CSPs and customers", 207 control objectives and 17 domains, and STAR Level 1 self-assessment are on the page. The exhibit in `fw-caiq-questionnaire` is marked as an illustration and quotes no real CAIQ item.
- CSF 2.0: the Tier descriptions in `fw-csf-tier-assessment` come from Table 2 (notional illustration, Appendix B). The answer options keep a fixed order (`shuffle: false`).
- The page titles of the Cisco "learn" pages are taken from WebFetch (curl gets "Access Denied"). For CIS, the page title is "CIS Benchmarks®"; the reference uses "CIS Benchmarks".
