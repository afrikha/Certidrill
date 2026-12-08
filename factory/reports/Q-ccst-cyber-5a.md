# Q-ccst-cyber-5a — questions, CCST Cybersecurity (100-160), domain `incident`, prefix `ccstcyber-5a-`

## Result

- 39 standalone questions in `content/ccst-cyber/questions/incident/ccstcyber-5a-*.yaml`, English and French, all `status: draft`.
- Objectives: 5.1.1 = 7, 5.1.2 = 6, 5.1.3 = 6, 5.2.1 = 5, 5.2.2 = 5, 5.2.3 = 5, 5.2.4 = 5.
- Types: single 28, multi 7 ("Choose two."), dragdrop 3 (matching; two with `reuse: true`, one with `reuse: false`), ordering 1. No scoring NOTE.
- Difficulty: 13 easy / 20 medium / 6 hard. Correct single answers: a 7, b 7, c 7, d 7. 12 questions have an exhibit (log entries, flow records, a proxy and DHCP log, an access log, an IDS alert, SIEM alerts and settings, process creation events, a threat report excerpt, a chain of custody form).
- `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-5a-` → 39 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-5a-` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-08)

- NIST SP 800-61 Rev. 2 (official PDF text already downloaded by another agent in the shared scratchpad; URL checked with a ranged GET): sources of precursors and indicators (IDPS, SIEM, logs, network flows, people), validation of IDPS alerts, false positives, profiling and normal behavior, log retention policy, event correlation, clock synchronization, escalation process ("perhaps 15 minutes" given as an example only; no answer depends on the number), evidence log contents and chain of custody forms.
- NIST SP 800-86 (same, cached official text): volatile data definition, documenting the screen before touching the system, bit stream imaging, write blockers, message digests of original and copy.
- RFC 3227 (cached text; .html page checked): order of volatility, things to avoid (no shutdown before collection, do not trust the system's programs, do not run programs that change access times), chain of custody contents.
- Lockheed Martin "Gaining the Advantage" paper (cached text) and the Cyber Kill Chain page (curl; WebFetch got 403): phases, weaponization not visible to defenders, delivery methods (email, USB, social media, watering hole), C2 as "the defender's last best chance".
- MITRE ATT&CK FAQ (WebFetch): tactics = why, techniques = how, procedures = specific implementation, procedure examples. Discovery tactic page TA0007 (WebFetch). Used only as references; no answer depends on the number of tactics, the name "Defense Evasion" or a technique ID (the TA0007 ID appears only in the reference title).
- Cisco "What Is SIEM?" page (WebFetch): collection, normalization, correlation, retention, compliance reports, integration with SOAR playbooks. The Cisco "what-is-soar" page does not exist (404).
- Talos blog on compartmentalized threat modeling (WebFetch): Diamond Model features and pivoting.
- OWASP Path Traversal (community.owasp.org, WebFetch), tcpdump man page (WebFetch), RFC 8446 and RFC 5321 §4.4 trace information (curl).

## Doubts and choices

- **SOAR reference**: no fetched page defines SOAR on its own; the SOAR questions cite the Cisco SIEM page (which describes SOAR integration with playbooks). The orchestration/automation/case-management wording follows course chapter 51.
- **Generic exhibits**: the firewall key=value line, flow table, proxy log, DHCP lease log, IDS alert, SIEM alert and SIEM settings are labeled "simplified" or "summary" and imitate no real product's output. The Linux `sshd` line, the Windows 4625 field names, the Apache-style access log lines and the Windows commands in `ccstcyber-5a-ttp-discovery-goal` (`whoami /groups`, `ipconfig /all`, `net group "Domain Admins" /domain`, `net view`) are real formats and commands, written from knowledge and not fetched today.
- `ccstcyber-5a-ids-alert-validate` uses an unnamed "Linux web server product" so as not to cite a real vulnerability.
- `ccstcyber-5a-write-blocker`: the "USB data blocker" distractor (a charge-only adapter) is from general knowledge, not a fetched page.
- `ccstcyber-5a-artifact-badge-records` cites RFC 3227 (physical configuration, people involved), a weak reference for badge records; no better accepted page was found.
- Overlap with the existing bank was checked: failures-then-success, password spraying, event 1102/4732, impossible travel, beaconing in firewall logs, DNS/ICMP tunnels, the clock/NTP multi and the switched-network capture are already covered in domains 1–4, so this batch tests other decisions (SIEM/SOAR roles, normalization, missing log source, retention, flows vs captures, DHCP/proxy correlation, path traversal in an access log, encrypted capture limits, alert verdicts, escalation, prioritization, IDS validation, models, TTP levels, artifacts and custody). Batch 5b (5.3, 5.4) was written in parallel; no NIST lifecycle phase or precursor/indicator question was written here to avoid overlap.
- French: no ccst-cyber glossary yet; terms follow chapters 51 and 52 (« chaîne de possession », « bloqueur d'écriture », « armement », « livraison », « commande et contrôle », « actions sur les objectifs », « faux positif / faux négatif », « procéder à l'escalade / transmettre »). ATT&CK tactic and technique names stay in English, as in chapter 52.
