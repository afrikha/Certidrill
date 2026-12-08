# C-ccna-cyber-7 — course chapters 55, 56 (CCNA Cybersecurity, English only)

## Result
- Written: `content/ccna-cyber/course/chapters/55-profiling-protected-data.en.md` (sections: network-throughput-duration 5.7.1–5.7.2, network-ports-assets 5.7.3–5.7.4, server-ports-accounts 5.8.1–5.8.2, server-processes-tasks-apps 5.8.3–5.8.5, pii-phi 5.9.1/5.9.3, psi-intellectual-property 5.9.2/5.9.4, key-points) and `56-intrusion-models-soc-metrics.en.md` (cyber-kill-chain, kill-chain-classification, diamond-model, diamond-pivoting 5.10.1; soc-time-metrics, metrics-scope-analysis 5.11.1; key-points).
- `npx tsx factory/check-cert.ts ccna-cyber 55-profiling-protected-data 56-intrusion-models-soc-metrics`: referential OK, 0 course problems for these chapters; `content:validate --course --chapters`: 0 problem(s).
- Prose length (markup and code stripped, table text included): about 2,200 (ch. 55) and 2,090 (ch. 56) words.
- CVSS: not used. SP 800-61: Rev. 2 phases taught as the exam's model; Rev. 3 (April 2025, CSF 2.0) named as current context in one Exam tip of ch. 56.

## Sources fetched (2026-12-08)
- NIST SP 800-61 Rev. 2 (nvlpubs PDF, text extracted): profiling definition (§3.2.4 "Profile Networks and Systems"), initial analysis to determine scope (§3.2.4), metrics in §3.4.2 (time per incident: elapsed time to discovery, initial impact assessment, each stage; number of incidents handled "not necessarily better"; difference between initial and final impact assessment).
- NIST CSRC glossary: PII (SP 800-122 / GAO wording; "linked or linkable" wording from SP 800-79-2 etc.), PHI (SP 800-188 / SP 800-66r2 citing HIPAA: exclusions FERPA education records, employment records held as employer).
- man7.org `ss(8)` (-t -u -l -n -p -a); Microsoft Learn `schtasks query`, `query user`, `tasklist` (/v, /svc), `Get-NetTCPConnection` (-State Listen), `winget list` (lists apps installed by other means too).
- Blocked (403): lockheedmartin.com Cyber Kill Chain page, hhs.gov HIPAA pages, Packt CyberOps book page.

## Doubts and points for review
1. **PSI expansion (main doubt).** The exam topics write only "PSI". No Cisco or standards page found that expands it (two searches). The chapter teaches "personal security information" (passwords, PINs, security answers, card verification data, keys) and mentions the alternative reading "protected sensitive information" (umbrella term). Question writers: describe the data in the stem; avoid items whose answer depends on the acronym's expansion alone.
2. **Kill Chain and Diamond Model from memory** (primary pages not reachable: Lockheed 403; the Diamond Model paper is on DTIC, not an accepted host): seven phase names, courses of action (detect, deny, disrupt, degrade, deceive, destroy), core features, Type 1/Type 2 infrastructure, meta-features, socio-political and technology axes, activity threads/groups. High confidence, standard content.
3. **SOC time metrics.** No standard defines "time to control"; the chapter defines T0–T4 points (control = eradication and recovery done, no remaining adversary access) and measures respond/contain/control from detection. States that organizations define start/stop points. Exam items should test ordering and the scope relationship, not exact formulas.
4. Not fetched (kept, high confidence): `ps -ef`, `who`, `last -n`, `crontab -l`, `systemctl list-timers`/`list-units`, `dpkg -l`, `rpm -qa`, `Get-Process`, `Get-ScheduledTask`, `netstat -ano`; IANA dynamic port range 49152–65535; HIPAA covered entity types and "oral" form; PCI DSS ban on storing sensitive authentication data after authorization; NetFlow active timeout splitting long flows (no value stated).
5. Exhibits (flow summary, IDS alert, phishing event, incident timeline) are labelled generic formats; no vendor log format or Snort SID is reproduced.
