# Q-ccna-cyber-3b — questions 3.3.1–3.3.5, 3.4.1 (CCNA Cybersecurity, English only)

## Output
- 51 files `content/ccna-cyber/questions/host/ccnacyber-3b-*.yaml`, all `status: draft`, `{ en }` only.
- Per objective: 3.3.1 = 8, 3.3.2 = 8, 3.3.3 = 8, 3.3.4 = 8, 3.3.5 = 7, 3.4.1 = 12.
- Types: single 36, multi 9 (one "Choose three."), dragdrop 4, ordering 2. Difficulty: 15 easy, 25 medium, 11 hard. 18 questions with a `text` exhibit.
- Correct positions (single): a 8, b 10, c 9, d 9. `shuffle: false` on the four questions whose options are row/entry labels.
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-3b-` → 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-3b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08) and used as references
- NIST SP 800-61 Rev. 2 PDF (nvlpubs; now carries the withdrawal notice, superseded by Rev. 3 on 2025-04-03): precursor vs indicator definitions and examples, incident prioritization (functional/information impact, recoverability), §3.3.2 evidence log fields (identifying info, name/title/phone of handlers, time and date **including time zone**, storage locations; signatures on each transfer), §3.3.3 stay focused on containment rather than identifying attacking hosts, "identify all affected hosts" for eradication. Every question citing it names "Rev. 2"; no answer depends on a Rev. 2/Rev. 3 difference.
- NIST SP 800-86 PDF: custody practice (log every person, copy and analyze only the copy, verify integrity of original and copy, preserve when in doubt), logical backup vs bit-stream image (deleted files, slack space), write-blockers, message digests (one bit changes the digest), graceful shutdown can remove memory-resident malware, more confidence in original than normalized sources, IDS/SEM alerts to be validated, preserve original logs plus centralized and interpreted copies, attacker identification limits (spoofing, dynamic addresses, NAT, anonymizers; do not probe the attacker's address; contact owners via management/legal), remote access servers log origin, user and assigned address.
- NIST SP 800-150 PDF: indicator definition and examples (C2 IP, domain, URL, file hash, email subject line), TTP definition (behaviour, order of operations), threat actors range, PII: hashes largely free of PII, redact non-relevant PII before sharing, information should be timely.
- csrc.nist.gov glossary: "chain of custody", "indicator", "asset".
- attack.mitre.org: Groups page (activity clusters, overlapping definitions), T1003.001 LSASS Memory (abnormal process opening lsass.exe with 0x1F0FFF), T1490 Inhibit System Recovery (vssadmin delete shadows, bcdedit recoveryenabled no, ransomware).
- learn.microsoft.com Sysmon page: event IDs 1, 10 (ProcessAccess detects tools reading lsass.exe memory), 22; ProcessGuid; Hashes field.

## Doubts and choices (for review)
- **IOA** has no NIST or Cisco definition on the fetched pages (a Cisco threat-hunting page does not mention IOC/IOA). IOA questions follow the course chapter (behaviour and intent of an attack in progress, tool-independent) and cite the NIST "indicator" glossary, SP 800-150 and ATT&CK/Sysmon for the behaviours.
- **Best evidence** has no definition on an accepted host; questions follow chapter 33 (original item in original state) and SP 800-86 (originals preserved, analysis on verified copies, original sources over normalized ones). `be-badge-fact` uses the chapter's rule that the type depends on the fact being proved (best evidence of the badge event, indirect for the person) — it touches 3.4.3, written by batch 3c; check for overlap.
- `ioc-precursor-indicator` (3.3.3) uses the SP 800-61 Rev. 2 precursor/indicator pair (examples paraphrased from Rev. 2); it may also fit domain 5 questions — check for duplicates there.
- `ioc-feed-match` relies on DNS names being case-insensitive (RFC 4343, not fetched).
- `coc-time-zone`: London UTC+0 and New York UTC-5 on 2026-11-18 (UK and US DST ended Oct 25 and Nov 1, 2026), from knowledge.
- Exhibits are generic formats, not a product's exact output: EDR timelines, SIEM summaries, DHCP line (ISC-style "DHCPACK on … to … via …"), badge and custody records. Sysmon field names used (UtcTime, ProcessGuid, Image, User, ParentImage, Hashes, QueryName, SourceImage, TargetImage, GrantedAccess) are real; extracts omit fields, invent none. Hashes are random values.
- Existing bank overlap avoided: nation-state and hacktivist identification (1a), NAT→DHCP→auth attribution orderings (1c, 2b) are not repeated; 3.3.2 uses insider, cybercrime, opportunistic, infrastructure vs actor, TTPs, confidence, clue categories, containment priority.
- No question depends on PSI, on the number of ATT&CK tactics or on a tactic name; no CVSS content.
