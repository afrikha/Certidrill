# C-ccna-cyber-6 — course chapters 51, 52, 53, 54 (CCNA Cybersecurity, English only)

## Result
- Written: `content/ccna-cyber/course/chapters/51-management-concepts.en.md`, `52-incident-response-plan.en.md`, `53-nist-phases-stakeholders.en.md`, `54-forensics-sp800-86.en.md`.
- Objectives in section markers: 5.1.1–5.1.5 (ch. 51); 5.2.1, 5.3.1 (ch. 52); 5.4.1–5.4.4, 5.5.1–5.5.4 (ch. 53); 5.6.1–5.6.4 (ch. 54).
- `npx tsx factory/check-cert.ts ccna-cyber 51-… 52-… 53-… 54-…`: referential OK, 0 course problems for these chapters. `npm run content:validate -- --cert ccna-cyber --course --chapters …`: 0 problem(s).
- Prose length (markup stripped, rough): about 2,200 / 2,180 / 2,090 / 1,870 words.
- Settled version rule applied: SP 800-61 Rev. 2 elements and four phases taught as the exam states them; Rev. 3 (April 2025, CSF 2.0 functions) as a context section in ch. 52 with NIST's own phase-to-function table. No CVSS version-dependent content (ch. 51 refers to chapter 13 for CVSS).

## Sources (downloaded once each through the proxy, 2026-12-08; read in full where used)
- NIST SP 800-61 Rev. 2 (nvlpubs): event/incident definitions, policy elements (2.3.1), the eight plan elements (2.3.2), procedures, outside parties, team and staffing models, dependencies within organizations (2.4.4), services, preparation lists, attack vectors, precursors/indicators, sources table, analysis recommendations, issue-tracking fields, prioritization tables 3-2/3-3/3-4, notification list, containment criteria, evidence log items, eradication/recovery actions, lessons learned questions, metrics, evidence retention, checklist table 3-5.
- NIST SP 800-61 Rev. 3 (nvlpubs): CSF 2.0 functions and Table 1 mapping of the Rev. 2 phases.
- NIST SP 800-86 (nvlpubs): forensic process, acquisition plan factors, chain of custody, logical backup vs bit stream imaging, write-blockers, message digest sequence, volatile data types and tools, the 7-item volatile OS data order (5.2.1.3), shutdown methods, scene handling.
- RFC 3227 (rfc-editor.org): order of volatility, things to avoid (deadman switch), chain of custody items.
- NIST SP 800-40 Rev. 4 (nvlpubs): patch management definition, four risk responses, vulnerability management life cycle, prepare/deploy steps, the four maintenance scenarios, asset characteristics.
- NIST SP 800-128 (nvlpubs): CM, CI, baseline, CCB, security impact analysis, four SecCM phases.
- NIST SP 800-124 Rev. 2 (nvlpubs): EMM/UEM, MDM, MAM, MTD, EMM capabilities, full vs enterprise wipe, remote wipe limits, COPE/BYOD guides.
- NIST SP 800-171 Rev. 2 (nvlpubs): 3.6.1–3.6.3 and their discussions (stakeholders, role-based user response, test methods).
- NIST CSF 2.0 (nvlpubs CSWP 29): ID.AM category and outcomes.

## Doubts and points for review
1. **CMMC (5.5).** Only SP 800-171 Rev. 2 §3.6 was fetched. "CMMC Level 2 Incident Response practices come from SP 800-171 Rev. 2" is stated from memory (CMMC program pages are on dodcio.defense.gov, not an accepted host). No CMMC rule dates, levels or assessment details are given. The objective's wording "NIST IR categories (CMMC, NIST.SP800-61)" remains ambiguous; the chapter maps stakeholders to the four SP 800-61 phases and the three 3.6 requirements to phases.
2. **Stakeholder × phase table (ch. 53)** is a synthesis: SP 800-61 Rev. 2 lists the groups (2.4.4) and their roles in different sections, but has no such table. Cells were kept to what the guide says; blank cells are explained in an Exam tip. Question writers should test clear cases only (legal reviews plans / advises on evidence, public affairs and the media, HR and employee involvement, information assurance and firewall rules, physical security and facility access, BCP and business impact assessments, system owner notified and subjective assessment).
3. **Two volatility orders** (RFC 3227 for all evidence; SP 800-86 for volatile OS data, network connections before memory). Exam-prep material often mixes them; items must name the source of the order they test.
4. **Not fetched, kept as high-confidence context:** US-CERT functions now part of CISA (ch. 52 outside-parties table); NIST's announced retirement of SHA-1 and SHA-256 as current practice (ch. 54); CISA Known Exploited Vulnerabilities catalog (ch. 51, one example); authenticated vs unauthenticated scan and penetration-test definitions (ch. 51, general terms).
5. **SP 800-86 source error avoided:** it says MD5 and SHA-1 both produce 128-bit digests (SHA-1 is 160-bit); the chapter gives no digest lengths.
6. SP 800-128 names "National Checklist Program" and "DISA STIGs" as common secure configurations; CIS Benchmarks not cited (no accepted source fetched).
7. Commands in ch. 54 are only the tool names SP 800-86 itself cites (`netstat`, `w`, `ps`, `lsof`, `ifconfig`, `ipconfig`, `date`), without options. The hash record in ch. 54 is an illustrative text exhibit (truncated digests), not tool output.
8. `course.yaml` `references` for these chapters are empty (not this task's file). Suggested: SP 800-61 Rev. 2, SP 800-86, RFC 3227, SP 800-40 Rev. 4, SP 800-128, SP 800-124 Rev. 2, SP 800-171 Rev. 2 (csrc.nist.gov / nvlpubs.nist.gov / www.rfc-editor.org, all accepted hosts).
