# QZ-ccna-cyber-11-cia-security-deployments — report

File: `content/ccna-cyber/quizzes/11-cia-security-deployments.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 11-cia-security-deployments` → 0 problem(s), 0 warning(s) (run twice, before and after the candidate reread).

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.2.4 | 1 | single | Log file integrity checking (hash of archived logs) vs normalization, aggregation, correlation |
| 2 | 1.1.1 | 1 | single | In-transit modification = integrity; non-repudiation belongs to integrity |
| 3 | 1.2.2 | 2 | single | Off-network laptops: agent-based EDR vs agentless sensors at head office |
| 4 | 1.2.3 | 2 | single | Repacked (unique-hash) copies: signature limits vs behavioural detection (exhibit) |
| 5 | 1.2.6 | 2 | multi | PaaS shared responsibility: application code and data access stay with the customer |
| 6 | 1.2.1 | 3 | dragdrop | Email gateway / NAC / EDR / inline IPS, with WAF and host firewall as distractors |
| 7 | 1.2.5 | 3 | single | Inter-VM traffic on one host never reaches the physical SPAN/tap: virtual switch port mirroring (exhibit) |
| 8 | 1.1.1 | 3 | dragdrop | Controls to CIA property, traps: signature = integrity, encrypted backups = confidentiality |
| 9 | 1.2.5 | 3 | dragdrop | NIST SP 800-190 risk components (image, orchestrator, container, host OS; registry unused) |
| 10 | 1.2.4 | 3 | multi | Failed correlation: fw01 clock offset (NTP) + field not normalized (`client_addr` vs `src_ip`) (exhibit) |

All 7 chapter objectives covered. Mock-exam questions of 1.1.1 and 1.2.1–1.2.6 (41 files) were read first; the quiz avoids their decisions (no FIPS 199, DLP, FDE, double extortion, SYN flood, WAF/SQLi, IoT cameras, retrospective detection, fileless, SOAR phishing, correlation-capability, pipeline order, shared kernel, hypervisor escape, bucket/SaaS MFA, cloud deployment matching). Q8 (controls → property) is a different decision from the mock dragdrop `ccnacyber-1a-cia-match-incidents` (incidents → property).

Q10 arithmetic: fw01 stored 13:05:03 + 57 min 29 s = 14:02:32, 40 s after the EDR detection at 14:01:52 (inside the 5-minute window, and after the detection as the rule requires).

## Sources fetched (2026-12-08)

- NIST SP 800-92 (PDF, nvlpubs): log normalization (incl. times), event aggregation, rule-based correlation, log file integrity checking, inconsistent timestamps and NTP (footnote 24).
- NIST SP 800-83 Rev. 1 (PDF): signature-based controls cannot keep up with malware customized per victim.
- NIST SP 800-145 (PDF): PaaS and IaaS definitions (what the consumer controls).
- NIST SP 800-125B (PDF): inter-VM traffic on the same host is forwarded inside the virtual switch; §5.2 virtual switch port mirroring to a virtual or uplink port.
- NIST SP 800-190 (PDF): §3.1–3.5 risk titles (3.1.4 embedded clear text secrets, 3.3.4 mixing of workload sensitivity levels, 3.4.3 insecure container runtime configurations / privileged mode, 3.5.1 large attack surface).
- CSRC glossary: integrity, confidentiality, availability (44 U.S.C. 3542 definitions, cited via FIPS 200).
- Cisco: "What Is SIEM?" (collects, normalizes, correlates; SOAR integration), "EDR explained…" (signature matching vs behaviour, endpoint isolation), "NAC explained…", "What Is Network Security?".

## Doubts and unverified points

- The NAC page title is taken from the page headline as returned by the fetch tool ("NAC explained: Control who connects to your network [Guide] - Cisco"), following the pattern of the other Cisco learn-topic titles; the raw `<title>` tag was not visible.
- `https://www.cisco.com/site/us/en/learn/topics/security/what-is-soar.html` returns 404: no Cisco page defining SOAR (orchestration / automation / response) was found, so no question relies on a vendor definition of SOAR components.
- The Cisco EDR page does not say that EDR uses an agent or works off-network; Q3 relies on the chapter's agent-based table (deep host visibility, works off-network), which is standard but not verified on a fetched page.
- NIST PDFs are cited by their nvlpubs URLs (the documents themselves were fetched), titled "NIST SP <number>, <document title>"; the mock exam cites the csrc.nist.gov landing pages of SP 800-190 and SP 800-83 instead.

## Chapter remarks (not edited)

- The chapter places "running as root" among the risks of **containers** (SP 800-190 section). SP 800-190 files the lack of a "run as" user under **image configuration defects** (3.1.2) and privileged mode under **insecure container runtime configurations** (3.4.3). Not wrong for the exam, but Q9 uses "privileged mode" to stay on the unambiguous 3.4.3 wording.
- The chapter attributes the CIA definitions to FIPS 199; the CSRC glossary cites them from 44 U.S.C. 3542 via FIPS 200 (FIPS 199 uses the same statutory definitions). No error, only a citation nuance.
