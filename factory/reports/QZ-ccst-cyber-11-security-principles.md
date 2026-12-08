# QZ-ccst-cyber-11-security-principles — report

File: `content/ccst-cyber/quizzes/11-security-principles.yaml`, 10 questions (`ccstcyber-qz-11-01` to `-10`), English and French, all objective 1.1.1, `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 11-security-principles` → 0 problem(s), 0 warning(s) (run twice, before and after the candidate reread).

## Layout

| # | Type | Diff. | Element of 1.1.1 tested |
|---|---|---|---|
| 1 | single | 1 | attack vector (infected USB drive) vs vulnerability, risk, threat actor |
| 2 | single | 1 | CIA: hash comparison → integrity |
| 3 | single | 2 | reasons for attacks: DDoS with a payment demand → financial gain (extortion) |
| 4 | single | 2 | hardening: least privilege (standard account) vs administrator + other controls |
| 5 | single | 2 | code of ethics: who can authorize a scan (owner, written, scope) |
| 6 | multi (2 of 5) | 3 | same vulnerability, different risk (exposure + impact); exploit ≠ threat; patching does not remove the threat |
| 7 | dragdrop (6 items → 4) | 3 | attacker types: state-sponsored, cybercriminals (leak site for money), negligent insider, hacktivist (leak for a cause) |
| 8 | single + exhibit | 3 | attack surface from the internet: WAN remote management vs firmware, hidden SSID, WPA3 |
| 9 | single + exhibit | 3 | defense in depth: independent corrective layer (offline tested backup) vs RAID 1, better AV, second IDS |
| 10 | multi (3 of 6) + exhibit | 3 | synthesis: vector, CIA (confidentiality still lost after restore), motivation, threat persists |

No ordering item: 6–10 use multi and dragdrop (task minimum met). The 13 mock-exam questions of 1.1.1 (`ccstcyber-1a-*`) were read; none of their decisions is reused (they test gray hat, hacktivist defacement, script kiddie, MITM integrity, availability ticket, control-type matching, vuln/threat/exploit/risk matching, MFA + encryption for defense in depth, assessment scope, vendor-flaw disclosure, removing Telnet/FTP, impact reduction by encryption, zero-day mitigation).

## Sources fetched (2026-12-08)

CSRC glossary pages: attack surface, integrity, least privilege, risk, threat, advanced persistent threat, Rules of Engagement (ROE). CISA: #StopRansomware Guide (offline encrypted tested backups; double extortion), Home Network Security ("Disable remote management"; recommends WPA3; says nothing about hiding the SSID), Understanding Denial-of-Service Attacks. Cisco: What Is a Cyberattack? (cybercriminals motivated by profit through extortion or sale of stolen data; nation-state long-term espionage; hacktivists' leaks; insiders' malice or negligence).

## Doubts and unverified points

- `https://csrc.nist.gov/glossary/term/attack_vector` returns 404: Q1 cites the attack-surface page instead (the vector as an entry point of the surface). No fetched page defines "attack vector".
- Q3: no fetched page links DDoS specifically with extortion (the CISA DoS page names only distraction as a motive); the answer rests on the chapter's "financial gain" and Cisco's "profit through extortion".
- Q7: cyberterrorist (a distractor only) is taught by the chapter but not described by any fetched page.
- Q9: RAID 1 as a distractor relies on general knowledge (a mirror replicates the encryption); the chapter only says "redundancy" protects availability.
- Q2: NIST's integrity definition includes non-repudiation and authenticity, so "non-repudiation" was deliberately not used as a distractor.

## Chapter remarks (for FIX course, not edited)

- Chapter 11 ("Code of ethics") gives the four ISC2 canons from memory; no page was fetched for them and no quiz question depends on them.
- The chapter teaches no source for "attack vector" (see the 404 above); a CSRC or CISA page that defines it would help the course references.
- Ransomware is taught as hitting availability and confidentiality; NIST defines integrity as guarding against improper modification or destruction, so a strict reader could add integrity for encrypted files. The quiz avoids any answer that depends on that point (Q10 asks about confidentiality and "only availability", never integrity).
