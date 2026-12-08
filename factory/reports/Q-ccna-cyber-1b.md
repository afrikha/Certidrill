# Q-ccna-cyber-1b — questions CCNA Cybersecurity, domain `concepts`, objectives 1.4.1–1.6.1

60 files `content/ccna-cyber/questions/concepts/ccnacyber-1b-*.yaml`, all `draft`, English only. Validators: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-1b-` → `60 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-1b-` → `0 problem(s), 0 warning(s)`.

- Per objective: 1.4.1 = 5, 1.4.2 = 5, 1.4.3 = 5, 1.4.4 = 5, 1.5.1 = 20, 1.6.1 = 20.
- Types: single 44, multi 10 (8 "Choose two.", 2 "Choose three."), dragdrop 4, ordering 2. No NOTE sentence (all or nothing).
- Difficulty: 18 easy, 30 medium, 12 hard.
- Exhibits: 18 of 60 (risk scale and scoring sheets, risk register, advisory and inventory, `sshd_config` grep, web access log, correlated security events, path diagram, VPN/firewall/file server events, `ls -l`/`id` output, MAC labels, ABAC policy, VPN authorization log, AAA requirements).
- Single answer positions: a 9, b 11, c 13, d 11 (shuffled at display anyway).

## Sources fetched (2026-12-08)

CSRC glossary: threat, vulnerability, risk, risk assessment, defense-in-depth, discretionary access control (DAC), mandatory access control (MAC), role-based access control (RBAC), attribute-based access control (ABAC), least privilege, Separation of Duty (SOD), zero-day attack, multi-factor authentication. NIST SP 800-30 Rev. 1 (PDF, read in full text: risk assessment steps and tasks, threat source types, capability/intent/targeting, Table I-2), NIST SP 800-39 (PDF: risk responses), SP 800-162 landing page, FIRST CVSS v3.1 specification, CISA KEV catalog page, RFC 8907, RFC 2865, Cisco "Configure IP Access Lists" (time-based ACLs, NTP), man7 `sshd_config(5)`.

Not usable: CSRC glossary has no "exploit" nor "nondiscretionary access control" page (404); NIST IR 8286A (ALE) is withdrawn and gives no SLE × ARO formula, so no ALE/SLE arithmetic question was written (the course chapter 13 teaches it without a fetched source).

## Not verified on a fetched page (stable knowledge, review)

- IEEE 802.1X as port-based authentication before the switch forwards traffic (ccnacyber-1b-did-open-port, correct answer; no IEEE page fetched).
- SMB over NetBIOS on TCP 139 (distractor in ccnacyber-1b-did-perimeter-internal); Modbus on TCP 502 (exhibit of ccnacyber-1b-did-legacy-unpatchable).
- SNMPv3 and syslog do not provide CLI authentication or command authorization (distractors in ccnacyber-1b-aaa-tacacs-choice).
- Time ranges activate without a reload (distractor explanation in ccnacyber-1b-ac-time-clock-ntp; the Cisco page only says they follow the router clock and work best with NTP).
- Time of day as an ABAC environment condition (ccnacyber-1b-ac-abac-environment): the SP 800-162 landing page and glossary name "environment conditions" but the fetched text gives no example; time is the standard example in the SP 800-162 body, which was not fetched.

## Deviations and doubts

- Nondiscretionary access control: NIST SP 800-53 Rev. 5 calls MAC a type of nondiscretionary control, while course material usually presents RBAC as its typical form. ccnacyber-1b-ac-nondiscretionary only tests "central authority decides, owners cannot change it" versus discretionary, so it does not depend on that disagreement; no question asks whether RBAC or MAC "is" nondiscretionary.
- CVSS: only ccnacyber-1b-risk-weighting-asset first mentioned CVSS; it overlapped ccnacyber-1c-cvss-severity-not-risk (same decision, Base score is not risk), so it was rewritten as a weighted risk-scoring calculation with no CVSS. No question in this batch depends on a CVSS or SP 800-61 version difference. No question uses PSI, the number of ATT&CK tactics or "Defense Evasion".
- Defense-in-depth layer names (physical, perimeter, internal network, host, application, data) follow the course chapter; NIST defines the strategy but not a fixed list of layers. Questions use only unambiguous layer assignments.
- ccnacyber-1b-risk-assess-steps orders the four SP 800-30 steps; the document says tasks inside the "conduct" step can be iterated or reordered, so the ordering item does not order those tasks.
- Fictional advisory (EX-SA-2026-031, "ExampleWeb") and scanner/engine names ("Engine X") are scenario props, not real products.
- References for 1.5.1 lean on the CSRC defense-in-depth glossary page (18 of 20 questions); no Cisco page on defense in depth was fetched.
