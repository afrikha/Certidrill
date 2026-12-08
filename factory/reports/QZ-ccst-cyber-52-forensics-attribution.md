# QZ-ccst-cyber-52-forensics-attribution — report

File: `content/ccst-cyber/quizzes/52-forensics-attribution.yaml`, 10 questions en+fr. `npx tsx factory/check-quiz.ts ccst-cyber 52-forensics-attribution` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Coverage

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 5.2.1 | single | 1 | ATT&CK matrix columns = tactics (vs techniques, groups, kill chain phases) |
| 2 | 5.2.4 | single | 1 | After a verified image: examine the copy, seal the original |
| 3 | 5.2.3 | single | 2 | DHCP assignment log identifies which host had an internal IP at a past time |
| 4 | 5.2.1 | single | 2 | Diamond Model pivot direction: infrastructure → victims |
| 5 | 5.2.2 | single | 2 | Creating a backup account = Persistence tactic (attacker already admin) |
| 6 | 5.2.1 | dragdrop | 3 | Five events of a web-server intrusion → kill chain phases (DNS C2 vs exfiltration, web shell = installation) |
| 7 | 5.2.3 | multi (2 of 5) | 3 | Workstation wiped: only centrally kept proxy and firewall logs still show destinations |
| 8 | 5.2.4 | ordering (5 of 7) | 3 | Running PC: photograph, memory from trusted media, image via write blocker, compare hashes, examine image |
| 9 | 5.2.4 | single + exhibit | 3 | Drive mounted without write blocker before the first hash: matching hashes only cover later steps |
| 10 | 5.2.2 | single + exhibit | 3 | Attribution: shared procedures outweigh a shared (reassigned) IP, different hashes, or same sector |

Mock-exam questions of 5.2.1–5.2.4 (20 files in `questions/incident/`) were read first; none of their decisions is repeated (they test weaponization, C2 phase, delivery controls, ATT&CK for coverage, Diamond infrastructure label, tactic/technique matching, procedure label, TTP vs IOC, durable detection, Discovery, web-server access logs, email headers, badge records, power-off volatility, RFC 3227 order, custody form content and gap, write blocker, hash verification, first actions at a running PC).

Settled rules respected: no question depends on an ATT&CK technique ID, the number of tactics, the name "Defense Evasion" or "Stealth", PSI, CVSS/SP 800-61 version differences, password length, or detector classification. A technique ID appears only in the title of the Q5 reference page (attack.mitre.org's own title).

## Sources fetched (2026-12-08)

- attack.mitre.org/resources/faq/ (tactics = "why", techniques = "how", procedures = specific implementation; ATT&CK tactics unordered vs ordered kill chain phases).
- attack.mitre.org/techniques/T1136/ (Create Account: Tactic Persistence only; "to maintain access to victim systems").
- nvlpubs.nist.gov SP 800-86 PDF (write-blocker; hash of original before imaging, of the copy after, original hashed again; analysis on the copy only, original labeled and stored securely; DHCP logs map IP to MAC with timestamp; proxy logs valuable when all traffic is proxied; running services may write to a disk even with no user).
- rfc-editor.org RFC 3227 (don't shut down until collection is complete; don't trust programs on the system; antivirus/access-time point).
- lockheedmartin.com Cyber Kill Chain page (only states "seven steps"; the phase names are in an image, so phase content rests on the chapter, as in the mock questions).
- blog.talosintelligence.com compartmentalized threat modeling (Diamond Model four features, infrastructure-centered pivot from an IP to other domains, malware and victims).

## Doubts and points to check

- Q4: the Talos page describes infrastructure-centred pivoting (IP → domains → malware) and says it exposes "adversaries, capabilities, and victims"; the exact "infrastructure → other victims" example is the chapter's wording, not a quote from a fetched page.
- Q6: for a remote server exploit, delivery (the crafted request) and exploitation happen together; the event is worded as "the flaw is triggered and the server runs the attackers' code" to make exploitation the only defensible phase. Reviewer: check that no candidate can reasonably argue delivery.
- Q7: firewall logs show destination IP addresses, not service names; the question asks only for "destinations", so both proxy and firewall logs qualify.
- Q10: the Talos page warns that intrusions may involve several cooperating actors (compartmentalized kill chains); the question asks for the "most likely" same adversary and the stem states that the shared IP is a reassigned cloud address, to keep a single defensible answer. Attribution reasoning (procedures hard to change, IPs and hashes cheap) rests on the chapter's TTP section; no fetched page states it in those words.
- Chapter 52: no error found. It could cite SP 800-86's recommendation to hash the original again after imaging (used in Q9 explanation b), and that a DHCP log is what links an internal IP to a host at a past time (only listed as a source, Q3).
