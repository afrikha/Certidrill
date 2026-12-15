# Q-scor-5a — questions report (2026-12-15)

48 standalone questions in `content/scor/questions/endpoint/`, prefix `scor-5a-`, English only.

| Objective | Count | single | multi | dragdrop | ordering | Difficulty 1/2/3 |
| --- | --- | --- | --- | --- | --- | --- |
| 5.1.1 | 24 | 17 | 4 | 2 | 1 | 6 / 12 / 6 |
| 5.2.1 | 24 | 18 | 4 | 1 | 1 | 6 / 12 / 6 |

Exhibits in 12 questions. They are analyst or administrator summaries (timelines, device records, requirement lists, an ISE rule summary, an inventory comparison, an AI assistant recommendation), all labelled as summaries. None of them copies a command-output layout. Correct answers: a 9, b 7, c 9, d 10.

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-5a-` gives 48 files, 0 problems. `npm run -s content:validate -- --cert scor --prefix scor-5a-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15)

- Cisco pages: "EDR explained: Detect & contain endpoint threats [vs. EPP]", "Endpoint security: EPP + EDR to stop device threats [Overview]", "What Is XDR?", and the Secure Endpoint product page.
- Secure Endpoint User Guide (docs.amp.cisco.com PDF, © 2026, read in full text). It covers isolation, Exploit Prevention, Malicious Activity Protection, ETHOS/SPERO/TETRA, File and Device Trajectory, Prevalence, retrospective detections, the iOS connector (Clarity) and Android network telemetry.
- ISE 3.3 admin guide, Secure Access chapter, MDM interoperability section. It gives the use cases, the flow, polling (default 240, range 15–1440, 0 disables), the 5-minute availability check, dictionary attributes, remote actions, GUID handling, Query Multiple MDM/UEM Integrations and the configuration order.
- Meraki Systems Manager pages: Quick-Start; Security Policies; Selective Wipe and Device Quarantine; MDM Commands; Lost Mode; Android Enrollment; Apple ADE; Enrolling Devices; Software Inventory; Endpoint Management Enrollment (Sentry); Configuring Sentry Policies.
- NIST CSF 2.0 (NIST.CSWP.29, ID.AM, ID.RA, PR.PS, DE.CM), the NIST CSRC glossary entry for indicator of compromise, and MITRE ATT&CK T1059.

## Doubts and choices

- **CIS Controls host not accepted.** Chapter 51 teaches CIS Controls 1 and 2 (www.cisecurity.org/controls/...). `lib/vendors.ts` limits www.cisecurity.org to `/benchmark/` and `/cis-benchmarks`, so `content:validate` warns on those URLs. I replaced the CIS question with an equivalent NIST CSF 2.0 Asset Management (ID.AM) question. To test CIS Controls, the orchestrator could allow `/controls/` on www.cisecurity.org. CIS safeguard texts (1.1–1.5) were not found on the fetched pages and are not used.
- **Enrollment URL.** Chapter 51 names m.meraki.com for manual enrollment. The current Meraki "Enrolling Devices" page uses enroll.meraki.com with the network ID. No question names the URL. FIX-course ch51: check this wording.
- **Enrollment automation table.** Chapter 51's "fully automated / partially automated / manual" table was not found on the fetched Meraki pages, so no question relies on those labels.
- **ISE rule evaluation.** The jailbreak-rule question states in its stem that rules are evaluated from the top and the first match applies. It does not depend on an unstated default.
- **ISE dictionary notation.** The rule exhibit writes attributes as `MDM:DeviceCompliantStatus` and so on, with the values from the 3.3 attribute table. This is a summary, not a GUI layout.
- **Overlap with scor-5c (5.5/5.6).** Seven 5.1.1 questions use Secure Endpoint features as EPP or EDR examples: retrospection, isolation, Exploit Prevention, Malicious Activity Protection, Prevalence, File Trajectory and USB device control. They ask which layer or capability applies, or what the outcome is, and not how to configure it. A reviewer should check them against the scor-5c questions for repeated decisions.
- **Indicator of compromise.** The answer follows the NIST definition: observables that suggest an attack is imminent or underway, or that a compromise may already have occurred. It does not say "proof of compromise".
- **Contested pipeline facts avoided.** No question uses RADIUS ports, SGT ranges, DLP counts, Trust Monitor, the zero-trust product mapping or the ETD Read-mode EML download.
