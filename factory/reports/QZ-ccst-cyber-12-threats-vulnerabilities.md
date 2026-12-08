# QZ-ccst-cyber-12-threats-vulnerabilities — report

File: `content/ccst-cyber/quizzes/12-threats-vulnerabilities.yaml`, 10 questions, en + fr, all on 1.2.1.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 12-threats-vulnerabilities` gives 0 problem(s), 0 warning(s), before and after the candidate reread.

## Contents

| # | Type | Diff. | Topic (decision) |
|---|---|---|---|
| 1 | single | 1 | logic bomb (trigger condition) |
| 2 | single | 1 | stolen laptop: full-disk encryption, not the sign-in password |
| 3 | single | 2 | bank-detail change from a real supplier mailbox: verify on the number on file |
| 4 | single | 2 | ransomware double extortion: backups restore availability, not confidentiality |
| 5 | multi | 2 | former employee: offboarding + least privilege |
| 6 | dragdrop | 3 | virus / worm / rootkit / keylogger (trap: worm vs macro virus) |
| 7 | ordering | 3 | Mirai-type camera re-infected after reboot: disconnect, reboot, change password, reconnect |
| 8 | multi | 3 | DNS amplification from a firewall log (spoofed source, amplification; resolvers are not bots) |
| 9 | single | 3 | APT timeline: credential theft on a compromised workstation, then lateral movement |
| 10 | single | 3 | ARP spoofing seen in the ARP cache (ruling out rogue DHCP, DNS spoofing, evil twin) |

The quiz does not reuse the 13 mock-exam questions on 1.2.1. Those test: APT and Trojan identification, IoT defaults with segmentation, vishing with an MFA code, the hotel certificate MITM, USB baiting, spear phishing or BEC classification, an unintentional insider, a botnet beacon, a worm log, the ransomware response order, a SYN flood or botnet, and matching social engineering attacks.

## Sources fetched

- CSRC glossary: logic bomb, and advanced persistent threat (the SP 800-39 definition).
- Microsoft Learn: "BitLocker device encryption". It covers a drive moved to another device.
- CISA: "Avoiding Social Engineering and Phishing Attacks" (verify through the company directly, not with the message's contact details), "Ransomware 101" (actors threaten to leak exfiltrated data), "Defining Insider Threats", "Heightened DDoS Threat Posed by Mirai and Other Botnets" (a reboot clears Mirai; keep the device disconnected and reconnect only after changing the password), "DNS Amplification Attacks" (spoofed source; misconfigured open resolvers, not compromised ones) and "Understanding Denial-of-Service Attacks".
- NIST SP 800-83r1: virus (including macro viruses and user interaction), worm, Trojan horse, rootkit, keystroke logger. SP 800-53r5: PS-4 and AC-6.
- MITRE ATT&CK: the ARP Cache Poisoning page. Its title contains the technique ID, but no answer depends on the ID.

## Doubts and choices

- Q7: CISA does not say in which order to change the password and reboot. The stem therefore says the web interface does not answer while the malware runs, which forces the reboot before the password change. The question covers the same IoT topic as the mock question `ccstcyber-1a-iot-cameras-mirai`, but tests a different decision (the order of the steps and why a reboot alone fails).
- Q8: the CISA pages do not say that an amplification flood saturates the link in front of the firewall, so no option depends on that.
- Q6: spyware is left out of the items, because a keylogger can be seen as a kind of spyware (that would be ambiguous). Fileless malware is not used either: no fetched page covers it.
- Exhibits in Q8–Q10 are generic tables (firewall log, timeline, IP settings and ARP cache). They do not reproduce the output of a real command.

## Chapter remarks (for FIX-ccst-cyber-course)

- The chapter says CISA and the FBI advise against paying a ransom. The "Ransomware 101" page I fetched does not say so. No quiz question depends on it, but the source should be checked; the #StopRansomware Guide is a likely candidate.
- OWASP IoT Top 10 (2018): owasp.org only links to a PDF on wiki.owasp.org, which is not an accepted host. The item order the chapter gives is still unverified (as already noted in C-ccst-cyber-1).
- The chapter's hardware keylogger row and its fileless malware row have no source on an accepted host among the pages fetched here.
