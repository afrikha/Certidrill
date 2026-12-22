# C-ssca-1 — COURSE, SSCA (300-740 v2.0), English only

Files: `content/ssca/course/chapters/00-getting-started.en.md` (no objective), `11-zero-trust-frameworks.en.md` (1.1.1), `12-cloud-attack-mitigations.en.md` (1.2.1), `13-public-cloud-requirements.en.md` (1.3.1 to 1.3.4, 1.4.1 to 1.4.3). 1,894, 2,190, 2,187 and 2,195 words (`wc -w`). `check-cert`: 0 problems in these chapters.

## Sources (read 2026-12-22)

`course.yaml` was not edited: the references are for the orchestrator to copy.

**00**: `factory/reports/R-cisco-22.md`, `factory/reports/A-ssca.md`, `factory/profiles/ssca.md`; https://duo.com/docs/authentication-methods-security-guide (push methods); Secure Workload guide 4.0, "Manage Policy Lifecycle in Secure Workload", section "Policy analysis results: understand the basics" (Permitted, Escaped, Rejected).

**11**
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf ; https://csrc.nist.gov/pubs/sp/800/207/a/final (abstract only)
- https://learn.microsoft.com/en-us/security/zero-trust/cisa-zero-trust-maturity-model-intro and the pages `-identity`, `-devices`, `-networks`, `-apps`, `-data`

**12**
- https://attack.mitre.org/matrices/enterprise/cloud/ ; the pages of the techniques and mitigations named in the chapter ; https://attack.mitre.org/resources/updates/updates-april-2026/
- https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html ; https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html

**13**
- AWS: https://aws.amazon.com/compliance/shared-responsibility-model/ ; docs.aws.amazon.com: `vpc/latest/userguide/` (`vpc-security-groups`, `security-group-rules`, `vpc-network-acls`, `nacl-basics`, `flow-logs`, `flow-log-records`, `flow-logs-records-examples`), `IAM/latest/UserGuide/` (`best-practices`, `reference_policies_evaluation-logic`), `organizations/latest/userguide/orgs_manage_policies_scps`, `awscloudtrail/latest/userguide/cloudtrail-events`, `config/latest/developerguide/WhatIsConfig`, `securityhub/latest/userguide/what-is-securityhub`, `guardduty/latest/ug/what-is-guardduty`
- Microsoft Learn: `azure/security/fundamentals/shared-responsibility`, `azure/virtual-network/network-security-groups-overview`, `.../network-security-group-how-it-works`, `azure/role-based-access-control/overview`, `azure/defender-for-cloud/defender-for-cloud-introduction`, `.../concept-regulatory-compliance-standards`, `azure/azure-monitor/platform/activity-log`, `azure/reliability/availability-zones-overview`, `azure/network-watcher/vnet-flow-logs-overview`
- Google Cloud: `architecture/framework/security/shared-responsibility-shared-fate`, `firewall/docs/firewalls`, `vpc/docs/vpc`, `vpc/docs/flow-logs`, `iam/docs/overview`, `iam/docs/deny-overview`, `logging/docs/audit`, `security-command-center/docs/security-command-center-overview`, `docs/geography-and-regions` (docs.cloud.google.com)
- Cisco Multicloud Defense: https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html and the user guide on https://docs.manage.security.cisco.com/multicloud/ (`c-ingress`, `c-egress`, `c-east-west`, `c-distributed`, `c-centralized-hub`)

## Doubts (no question should depend on them)

1. **CISA model read second-hand.** The stage definitions come from Microsoft Learn's copy of the model, because the pipeline notes say that www.cisa.gov refuses automated access. I did not try that site. Those pages give no Traditional text per function, so the chapter's table starts at Initial.
2. **Wording cues for the stages** ("begins to", "most", "continuous") are a reading aid drawn from that table, not a CISA rule.
3. **"Multi-cloud defense" (1.3.b)**: Cisco doesn't say whether it means the product Cisco Multicloud Defense. Chapter 13 covers both. Its AI Guardrail and L7 DoS features are left out (deprecated).
4. **Specialist certification name**: "Security Secure Cloud Access" on the Learning Network, "Secure Cloud Access" on the exam page. Chapter 00 only says "in secure cloud access".
5. **Secure Access facts in chapter 00** (default internet and private rules, DLP rule types, AI Access against AI Defense, client-based against browser-based ZTA) come from the reviewed SCOR chapters and `A-ssca`, and were not read again on a Cisco page. Compare with chapters 34, 43, 44 and 49.
6. **Names that move**: AWS Security Hub CSPM and Security Hub are now two services; Security Command Center tiers are changing (tiers not named).
7. **ATT&CK version**: tactics as of v19/v20 (Stealth, Defense Impairment). Cisco's topics don't state a version; a question should not depend on the old or the new tactic name alone.
8. **"Best choice" table of chapter 12**: the mitigations are ATT&CK's; choosing one over another is editorial.
9. **SP 800-207A**: only the abstract page was read.

## Deviations

- The first group of AWS, Microsoft, Google and docs.manage.security.cisco.com pages was downloaded with `curl` and a browser-like User-Agent ("Mozilla/5.0"). No site had refused access; the later downloads used curl's own.
- `www.cisco.com`: WebFetch only, one call per message. The Secure Workload guide took three calls because it is served in parts. WebFetch returns extracts, some paraphrased.
- The flow log exhibit of chapter 13 is illustrative: documented fields, documentation addresses, reduced columns.
- No page contained an instruction addressed to an AI, as far as the text read shows.
- Not covered for lack of space: managed identity types, AWS IAM Access Analyzer, Google Cloud hierarchical firewall policies and organization policies, Azure service tags.
