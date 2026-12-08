# A-ccna-cyber — architect report (2026-12-08)

## Facts
- Exam facts and the official topics: `factory/reports/R-cisco-5.md` §5 and `factory/sources/cisco/200-201-v1.2.txt` (PDF dated 2025-07-02), used verbatim, not refetched.
- Two fetches for the profile's names and versions:
  - https://csrc.nist.gov/pubs/sp/800/61/r3/final: SP 800-61 Rev. 3, "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile", final 2025-04-03, supersedes Rev. 2 (2012-08-06).
  - https://www.first.org/cvss/v4-0/: CVSS v4.0 "Scope retired", "Temporal metric group renamed to Threat metric group", new Attack Requirements metric, User Interaction values Passive/Active.
- One fetch failed (a guessed cisco.com SecureX end-of-life URL, 404): Cisco security product names (Secure Endpoint, Secure Network Analytics, Secure Malware Analytics, Cisco XDR, SecureX retirement) were **not** verified, so the profile names none.

## Output
- `content/ccna-cyber/objectives.yaml`: 5 domains (concepts, monitoring, host, intrusion, policies), 49 groups (topics), 118 objectives (19 / 20 / 16 / 29 / 34).
  - 6 topics with more than six short term sub-items kept as one objective (topic text + ": " + items separated by "; "): 1.3 (9 terms), 1.6 (8 access control models), 1.7 (7 CVSS terms), 2.2 (7 technologies), 2.3 (8 technologies), 4.8 (10 protocol headers). Topics with exactly six sub-items (1.2, 2.4, 4.1, 4.7, 4.9) stay split.
  - 22 topics without sub-items are one objective each (text = topic text, line breaks joined; "cross-site" and "NIST.SP800-61" re-joined).
- `content/ccna-cyber/blueprint.yaml`: `200-201 CCNACBR v1.2`, 120 min, 95–105 questions (hypothesis), pass 80/100, all or nothing, typeMix and difficulty as the task, no case study or series, `maxPerObjective: 3` (ceil(105 × 0.25 / 20) + 1; concepts and host also give 3, intrusion and policies 2). Readiness/progression copied from `content/ccna/blueprint.yaml`; 10 new level titles (Alert watcher … Cybersecurity associate).
- `content/ccna-cyber/course/course.yaml` + `factory/plans/ccna-cyber.json`: 26 chapters (00 + 25), bankTotal 1103, every objective in exactly one chapter, each chapter's objectives from its module's domain; `00-getting-started` and `11-cia-security-deployments` free.
  - Merges (same section): 1.1 + 1.2 (11), 1.4 + 1.7 (13, risk and CVSS; out of topic order), 1.5 + 1.6 (14), 1.8–1.11 (15), 2.1 + 2.2 (21), 2.3 + 2.4 (22), 2.5–2.7 (23), 2.8 + 2.9 (24), 2.10 + 2.11 (25), 3.3 + 3.4 (33), 3.5 + 3.6 (34), 4.1 + 4.2 (41), 4.3–4.5 (42), 4.6 + 4.7 (43), 4.9 + 4.10 (45), 5.2 + 5.3 (52), 5.4 + 5.5 (53), 5.7–5.9 (55), 5.10 + 5.11 (56). No split.
- `factory/profiles/ccna-cyber.md` (445 words).
- Checks: `npx tsx factory/check-cert.ts ccna-cyber` → `referential OK: ccna-cyber v200-201 CCNACBR v1.2, 5 domains, 118 objectives`; 144 course problems = 26 missing chapter files + 118 objectives not yet covered (expected). `npm run -s content:validate -- --cert ccna-cyber`: the same 144 only; nothing on blueprint or objectives, no vendor warning.

## Doubts and deviations
- **PDF numbering error**: topic 3.6 (malware analysis reports) has its sub-items lettered "3.7.a–c"; there is no topic 3.7. Coded 3.6.1–3.6.3 (header comment says so).
- Merged objectives (1.3, 1.6, 1.7, 2.2, 2.3, 4.8) each cover 7–10 terms: question writers should get a count per objective above the average for these, or the terms will be thinly tested. 4.8 (ten protocol headers) is one objective, so one chapter (44): the most likely to hit the 2,200-word limit; writers should focus on intrusion-relevant fields in tables.
- **CVSS version**: 1.7 lists v3.x terms (Scope, Temporal metrics) that CVSS v4.0 (FIRST's current version) removed or renamed. Teach v3.1 as the exam's terms and name the version in stems.
- **NIST SP 800-61**: 5.2–5.5 use the Rev. 2 four-phase life cycle; Rev. 3 (April 2025) supersedes it with a CSF 2.0 profile. Teach the four phases as the exam's model, cite Rev. 2 as the source of the phases and mention Rev. 3.
- 5.5 "NIST IR categories (CMMC, NIST.SP800-61)": the meaning of CMMC here is unclear (the Cybersecurity Maturity Model Certification of the US DoD). Chapter 53 should state only what the CMMC documentation says and keep the mapping on SP 800-61 roles.
- 2.7 "generative AI" social engineering and 3.1 "predictive AI": no Cisco documentation identified yet; use vendor-neutral sources (NIST, MITRE).
- `maxPerObjective` 3 is the formula's minimum; the CCNA used 4 (larger domain share). Kept 3.

## Documentation hosts needed that `lib/vendors.ts` (cisco) does not list
- `csrc.nist.gov`, `nvlpubs.nist.gov` (SP 800-61 Rev. 2/Rev. 3, SP 800-86, SP 800-53 access control, CSF 2.0) — already listed for another vendor, not cisco.
- `www.first.org` (CVSS v3.1 specification and user guide).
- `attack.mitre.org` (tactics, evasion techniques) — listed for another vendor, not cisco.
- `owasp.org` (SQL injection, command injection, XSS) — listed for another vendor, not cisco.
- `www.wireshark.org` (Wireshark user guide: Export Objects, Follow TCP Stream, display filters), `www.tcpdump.org` (tcpdump man page).
- `www.snort.org` and `blog.talosintelligence.com` / `talosintelligence.com` (IDS rules, Cisco Talos threat intelligence).
- `learn.microsoft.com` paths beyond the current `docsPaths` for Windows host artefacts: Windows security auditing and event IDs (`/en-us/windows/security/`, `/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/`), Sysinternals (`/en-us/sysinternals/`), Windows registry (`/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users`).
- `docs.python.org` (`re` module, for regular-expression syntax, 4.10), listed in BRIEF-CISCO.
- Possibly `dodcio.defense.gov` (CMMC, 5.5) and `www.diamondmodel.org` or the Lockheed Martin Cyber Kill Chain page (`www.lockheedmartin.com`) for 5.10 — not checked.
