# C-ccna-cyber-1 — course chapters 00, 11, 12, 13 (CCNA Cybersecurity, English only)

## Output
- `content/ccna-cyber/course/chapters/00-getting-started.en.md` (about 1,180 words): format (from R-cisco-5 §5, not refetched), reading questions, confusing pairs, framework versions (CVSS v3.1 / SP 800-61 Rev. 2 as the exam's model, v4.0 / Rev. 3 as context), study plan.
- `11-cia-security-deployments.en.md` (about 2,090 words): 1.1.1, 1.2.1–1.2.6.
- `12-security-terms.en.md` (about 1,780 words): 1.3.1 (nine terms, seven sections).
- `13-risk-cvss.en.md` (about 2,070 words): 1.4.1–1.4.4, 1.7.1.
- Check: `npx tsx factory/check-cert.ts ccna-cyber 00-getting-started 11-cia-security-deployments 12-security-terms 13-risk-cvss` → 0 problems for these chapters; `npm run -s content:validate -- --cert ccna-cyber --course --chapters …` → 0 problem(s).

## Sources fetched (2026-12-08)
- FIRST CVSS v3.1 specification and user guide (www.first.org/cvss/v3.1/...): metric values, Scope, Temporal multipliers ≤ 1, Environmental (Security Requirements, Not Defined = Medium; Modified Base), severity scale, vector string, "severity, not risk", document parsers scored AV:L.
- FIRST CVSS v4.0 page: Scope retired (vulnerable/subsequent system impacts), Threat group, UI Passive/Active, Attack Requirements, CVSS-B/BT/BE/BTE.
- NIST CSRC glossary: risk, risk response (accept, avoid, mitigate, share, transfer), vulnerability, threat intelligence (SP 800-150). SP 800-190 landing page (abstract only).
- Cisco: "What is threat hunting", "What is SIEM" topic pages. OWASP Threat Modeling Cheat Sheet (definition, four questions, STRIDE, design phase).
- CVSS example scores (9.8, 10.0, 7.8, 6.1, 7.5, temporal 8.8) computed with the v3.1 formulas in a scratch script; 9.8/10.0/7.8/6.1/7.5 also match well-known published vectors.

## Doubts (not verified on a fetched page; written from established knowledge, flag for review)
- SP 800-190 risk categories (image, registry, orchestrator, container, host OS) and countermeasures: the landing page gives only the abstract; the categories come from the document body, not refetched.
- DevSecOps: the NIST glossary entry has no definition (only sources SP 800-204C etc.); the chapter describes it in vendor-neutral terms (shift left, SAST/DAST/SCA in CI/CD) without a quoted source.
- Threat-intelligence levels (strategic/operational/tactical/technical), STIX/TAXII, TLP labels, pyramid of pain, threat-actor taxonomy, runbook vs playbook nuance, sliding window anomaly detection, CASB/CSPM/CWPP/SASE and the shared-responsibility table: standard industry terms, no single official source fetched. Cisco's threat-hunting page does not use "hypothesis"; the chapter calls hunting hypothesis-driven (common usage).
- Quantitative risk formulas (SLE = AV × EF, ALE = SLE × ARO) are common practice, not from a NIST page fetched.
- OWASP maps STRIDE Repudiation to "Accounting"; the chapter writes "Non-repudiation (accountability)".
- No Cisco security product names used (Secure Endpoint, Secure Network Analytics, XDR…), as in the architect's report: names unverified. Snort and Cisco Talos only.
- Chapter 00 states the rename date (2026-02-03) and "exam content unchanged" from R-cisco-5 (Cisco Live PSOCRT-1026: "No changes to existing exams / training").
