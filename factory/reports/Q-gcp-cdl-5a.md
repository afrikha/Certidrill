# Q-gcp-cdl-5a — questions GCP-CDL, domain `security`, objectives 5.1.1–5.1.5 (EN + FR)

Files: `content/gcp-cdl/questions/security/gcpcdl-5a-*.yaml` — 40 questions (8 per objective 5.1.1 to 5.1.5).
Types: single 32, multi 8 (5 options, choose 2, "Choose two." / « Choisissez deux réponses. », no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
Difficulty: 17 easy / 17 medium / 6 hard. Correct positions of singles: a 8, b 8, c 8, d 8; multi pairs varied.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-5a-` → `40 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-5a-` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-01, WebFetch)

- What Is Cloud Security? (cloud.google.com/learn): cloud "no more or less secure" than on premises; resources reachable over the internet, dynamic workloads outpace legacy tools; centralized visibility; misconfiguration among leading causes of breaches; threats listed (phishing, malware, DDoS…).
- Shared responsibilities and shared fate (Architecture Center): split by IaaS/PaaS/SaaS; customer always owns access policies and data; shared fate = blueprints, secure defaults, Risk Protection Program, Assured Workloads.
- Google security overview (whitepaper): CIA wording, "redundancy of everything", independent audits (ISO 27001/17/18/701, SOC 2/3).
- Google infrastructure security design overview: physical security, Titan, automated fleet patching, storage device sanitization/destruction, multi-tier DoS protection.
- Trust Center: independent verification, PCI DSS, ISO, SOC listed.
- Cloud Armor overview (always-on L3/L4 DDoS protection behind load balancers), Cryptomining detection best practices (leaked service account keys, cost impact), Mitigate ransomware attacks (definition, phishing entry point, backups), Software supply chain security, Model Armor product page (prompt injection, jailbreak, sensitive data leakage).
- What is Zero Trust?, Use IAM securely (avoid basic roles, least privilege), Privileged Access Manager overview, Sensitive Data Protection overview (Cloud DLP now part of SDP), Manage Google Cloud security baseline constraints (secure-by-default org policies), Overview of backup vaults (enforced retention, immutable), VPC firewall rules, Security posture overview, Data validation and change detection with checksums (Cloud Storage).
- Default encryption at rest (AES-256, no customer action, DEK/KEK, stolen devices unreadable), Encryption in transit (TLS to GFE, encryption inside Google's network), Confidential Computing overview (data in use, TEE, secure collaboration, protection from cloud operators), CMEK (rotation, disable/destroy keys, key access logging).
- Course chapter `51-security-concepts.{en,fr}.md` (terms and French wording follow it).

## Doubts

1. **CIA triad / control / compliance (5.1.3)**: no Google page defines "control" and "compliance" as principles of a security model; definitions follow the course chapter. The whitepaper only uses the "confidentiality, integrity, or availability" phrase in its incident-management section.
2. **Privileged Access Manager** (`term-privileged-access`): the overview page doesn't label the core service Preview; several add-ons (multi-level/multi-party approvals, grant scheduling…) are Preview. The question only relies on time-bound grants, justification, an approval and audit logs; a single approval is assumed to be GA — check before publishing.
3. **Security Command Center tiers**: `threat-cryptomining-bill` mentions SCC threat detection without a tier; detection requires Premium (Enterprise is deprecated, shutting down 2027-05-21). The security posture reference page is a Premium/Enterprise feature page, used only for the definition of posture.
4. **Third-party systems** (`threat-third-party-contractor`): Google's references cover software supply chain risk, not vendor remote access; the reference is the Software supply chain security page plus the ransomware page (supply-chain entry points).
5. **Overlap with the 5b batch (written in parallel)**: 5b asks for products where this batch asks for the threat or the term (cryptomining → SCC in 5b vs threat identification here; misconfiguration; Model Armor; SDP; posture term). `term-pairings-multi` has "security posture" as one correct pairing, close to `gcpcdl-5b-secops-posture-term`. A first `enc-in-use-confidential` (product choice: Confidential Computing for data in memory) duplicated `gcpcdl-5b-aistack-infra-gpu` and was replaced by `enc-state-training-memory` (identify the data state).
6. **Overlap with domain 1**: shared-responsibility basics (customer owns data/access, IaaS OS patching, PaaS scope) are already tested in `gcpcdl-1a-*`/`1c-*`; 5.1.2 questions test other decisions (on-prem owns all layers, shared fate, internet-reachable resources, dynamic workloads, physical tasks shifted, DDoS scale, infrastructure patching, "neither inherently more secure").
7. **French**: terms follow the chapter (« hameçonnage », « minage de cryptomonnaie », « ransomware », « zéro confiance », « moindre privilège », « stratégie de sécurité (posture) », « cyberrésilience », « destin partagé (shared fate) », « en cours d'utilisation »). « anonymisation » used for SDP de-identification and « coffre de sauvegarde » for backup vault (not checked on Google's fr pages). « règles d'administration » for organization policies.
