# C-cbrcor-1 — course chapters 00, 11, 12, 13 (2026-12-22)

Files: `content/cbrcor/course/chapters/00-getting-started.en.md`, `11-playbooks.en.md`, `12-compliance-cyber-insurance.en.md`, `13-risk-analysis.en.md`. `check-cert.ts`: 0 problem for the four chapters.

## Length

- `11-playbooks` is above the 2,200-word target (about 2,400 words without table marks and code): three objectives, three scenarios. The others are within it.

## Sources read

- Playbooks: NIST SP 800-61 Rev. 3 (section 2.3), CISA Federal Incident and Vulnerability Response Playbooks (2021), CACAO 2.0, Cisco XDR incident response page, Splunk ES 8.6 response plans, Splunk SOAR prompt block. Playbook vs runbook: AWS Well-Architected (Concepts, OPS05-BP02). No NIST or Cisco definition of "runbook" found: a question must describe the document, not rely on the word alone.
- Scenarios: CISA/FBI/MS-ISAC DDoS guide (March 2024), ATT&CK TA0004, T1098, T1491 (.001, .002), T1498, T1499, Windows events 4672 and 4732, sudoers(5) log format. `sha256sum -c` output format checked by running the command.
- Compliance: PCI SSC standards page, NIST SP 800-53 Rev. 5 and FISMA page, FedRAMP, AICPA SOC 1 and SOC 3 pages, NIST SP 800-66 Rev. 2 (HIPAA entities).
- Insurance and risk: Cisco "What is cyber insurance", SP 800-30 Rev. 1, SP 800-39, SP 800-40 Rev. 4, NIST IR 8286.

## Sources that could not be read, and what was used instead

- `www.hhs.gov/hipaa/` answered 403: HIPAA entities taken from NIST SP 800-66 Rev. 2.
- `eur-lex.europa.eu` returned an empty page to WebFetch: GDPR facts read on `learn.microsoft.com/en-us/compliance/regulatory/gdpr` and consistent with the existing CCST Cybersecurity chapter 53.
- SOX, ISO/IEC 27001 and SOC Type 1 / Type 2: read on `learn.microsoft.com/en-us/compliance/regulatory/` (sec.gov and iso.org not readable, AICPA pages don't define the types).
- First-party and third-party coverage: Federal Trade Commission page on cyber insurance (`www.ftc.gov`).
- `learn.microsoft.com/en-us/compliance/`, `www.ftc.gov` and `docs.aws.amazon.com/wellarchitected/` are **not accepted** by `lib/vendors.ts` for Cisco. No chapter links to them, but the question writers of 1.1, 1.4 and 1.5 will need references: add them, or use the accepted pages above.

## Doubts

- Insurers refusing to pay or renew when the declared controls don't exist is general knowledge, written as "may"; no accepted source page. Do not test exact contract rules.
- Quantitative risk: ALE and SLE are named by NIST IR 8286A; "asset value × exposure factor" was not found in a readable current source and is left out.
- NIST IR 8286 Rev. 1 (December 2025) supersedes the 2020 version: chapter 13 follows Rev. 1. The "if X occurs, then Y happens" wording is only in the 2020 version.
- MTTD, MTTA, MTTC and MTTR are only introduced in `00`; chapter 14 defines them.
