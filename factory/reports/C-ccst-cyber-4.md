# C-ccst-cyber-4 — course, CCST Cybersecurity (100-160), chapters 42, 43, 51, 52

## Files written

- `content/ccst-cyber/course/chapters/42-risk-management.{en,fr}.md` — 4.3.1–4.3.7 (6 sections + key points)
- `content/ccst-cyber/course/chapters/43-disaster-recovery.{en,fr}.md` — 4.4.1–4.4.4 (4 sections + key points)
- `content/ccst-cyber/course/chapters/51-security-monitoring.{en,fr}.md` — 5.1.1–5.1.3 (3 sections + key points)
- `content/ccst-cyber/course/chapters/52-forensics-attribution.{en,fr}.md` — 5.2.1–5.2.4 (6 sections + key points)

## Checks

- `npx tsx factory/check-cert.ts ccst-cyber 42-risk-management 43-disaster-recovery 51-security-monitoring 52-forensics-attribution` → referential OK, 0 course problems for these chapters.
- `npm run -s content:validate -- --cert ccst-cyber --course --chapters …` → 0 problem(s).
- English prose length (markup removed): 42 ≈ 1,535 words, 43 ≈ 1,229, 51 ≈ 1,159, 52 ≈ 1,512. Above the brief's 600–1,200 "fundamentals" range for 42 and 52 (7 and 4 objectives, the second with three models), in line with the other CCST Cybersecurity chapters already written (1,150–2,400).

## Sources read (2026-12-08)

- NIST SP 800-30 Rev. 1 (nvlpubs.nist.gov): vulnerability definition, risk = function of likelihood and impact, qualitative / quantitative / semi-quantitative assessments, threat / asset-impact / vulnerability-oriented analysis, the four risk-management components (frame, assess, respond, monitor), risk responses "acceptance, avoidance, mitigation, sharing, or transfer", Table I-2 five-level scale.
- NIST SP 800-34 Rev. 1 (nvlpubs.nist.gov): BCP, COOP, cyber incident response plan, DRP, ISCP, OEP definitions; MTD, RTO (shorter than MTD), RPO; cold / warm / hot / mobile / mirrored sites and Table 3-3; full / incremental / differential backups; tabletop and functional exercises; alternate site away from the same hazard; preventive controls list.
- attack.mitre.org/tactics/enterprise/ (v20.1 shown in the page): 15 Enterprise tactics with IDs and one-line descriptions, including **Stealth (TA0005)** and **Defense Impairment (TA0112)** instead of Defense Evasion.
- Lockheed Martin, "Gaining the Advantage" (Cyber Kill Chain PDF, linked from the allowed kill chain page): the seven phases and defender actions, "the defender's last best chance" for C2.
- RFC 3227 (order of volatility, things to avoid), NIST SP 800-86 (four phases, write blocker, hash, chain of custody), NIST SP 800-61 Rev. 2 (Table 3-1 sources, impact categories Tables 3-2 to 3-4, escalation example of 15 minutes, evidence log items §3.3.2): read from texts already downloaded in the session scratch area by another agent (same official PDFs), not refetched.

## Written from general knowledge (not fetched; standard, but flagged)

- SLE / ARO / ALE formulas (not in NIST SP 800-30); the four-level risk matrix in chapter 42 is illustrative (the exam names the four levels; no official CCST matrix exists).
- US government classification levels (Top Secret, Secret, Confidential, Unclassified), commercial scheme (Restricted, Confidential, Internal, Public), FIPS 199 low/moderate/high.
- The four assessment areas of 4.3.7 (information security, change management, computer operations, information assurance) are explained from their usual meaning; no Cisco or NIST page defines them as a set.
- 3-2-1 backup rule (presented as "a widely used rule", not attributed); "replication is not a backup".
- Syslog severities 0–7 (RFC 5424, not refetched); Windows event IDs 4624, 4625, 4740, 4720, 4732, 1102; OpenSSH `Failed password` / `Accepted password` log line format; tcpdump DNS query output format (lengths computed: 12-byte header + 24-byte QNAME + 4 = 40).
- Diamond Model core features and meta-features (the paper's host is not in `lib/vendors.ts`); TTP definitions as in NIST SP 800-150 (not refetched); ATT&CK technique IDs T1566, T1566.001, T1059.001, T1110, T1486.
- Splunk acquisition by Cisco in 2024 (one sentence in chapter 51).

## Doubts for review

- **ATT&CK tactic change**: the current Enterprise matrix has 15 tactics (Stealth + Defense Impairment); the 2023 CCST blueprint and most prep material use 14 with Defense Evasion. Chapter 52 teaches the current list and names the old one. Question writers: do not make "Defense Evasion" vs "Stealth" the deciding element, or accept both. The version that introduced the split (v19, April 2026) comes from another agent's report, not from a page I read.
- 4.3.5 levels "low, medium, high, extremely high" differ from NIST's five levels; the chapter teaches the exam's four and mentions NIST's five.
- 4.4.4: NIST SP 800-34 calls smoke/water detectors "preventive controls" in a broad sense; the chapter classifies them as detective (exam logic) and says so in a trap callout.
- 5.4 / SP 800-61: these chapters only cite Rev. 2 for impact categories, escalation and evidence log; Rev. 3 is not mentioned here (it is in chapter 53).
- French choices: « chaîne de possession » (as in objectives.yaml), « armement » for Weaponization, « appétence au risque », « site froid / tiède / chaud / miroir », « exercice sur table », « bloqueur d'écriture », « empreinte (hash) »; ATT&CK tactic names and the US classification labels kept in English.
- `course.yaml` references for these chapters are empty (not my file). Suggested: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf, https://attack.mitre.org/tactics/enterprise/, https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html, https://www.rfc-editor.org/rfc/rfc3227.
