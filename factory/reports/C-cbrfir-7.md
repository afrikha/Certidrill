# C-cbrfir-7 — course chapters 44, 51, 52, 53 (2026-12-22)

Files: `content/cbrfir/course/chapters/{44-file-triage-binaries,51-incident-response-playbooks,52-malware-report-endpoint-scans,53-stix-taxii}.en.md`.
Check: 0 problems in the four chapters (`check-cert` and `content:validate`).
Length: about 1,970, 1,970, 2,150 and 1,600 words, not counting code blocks and table pipes.

## Sources read
- 44: NIST SP 800-86 §4.3.2; man7 pages for file, strings, objdump, readelf, od; Microsoft Learn "PE Format"; ATT&CK Software Packing.
- 51: NIST SP 800-61 Rev. 3 and Rev. 2 (withdrawn April 2025); OASIS CACAO Security Playbooks 2.0; Secure Endpoint User Guide (automated actions).
- 52: Secure Endpoint User Guide (docs.amp.cisco.com); Endpoint IOC Attributes; Orbital help; Secure Access Investigate page; Management Center 10.0 file and malware events; Secure Malware Analytics privacy page; NIST SP 800-83 Rev. 1.
- 53: STIX 2.1 and TAXII 2.1 (OASIS Standards); FIRST TLP 2.0; Management Center 10.0 threat intelligence director page.

## Exhibits
- 44: real output on harmless programs compiled or packed for the chapter (binutils 2.42, file 5.45, UPX 4.22). Some lines are cut, spacing is tightened, and part of the `objdump` banner is left out. The Python script was run; only 5 of its output lines are shown. The magic number of old Office files was only tested with `file` on a dummy file, not read in a Microsoft page.
- 52: the report, the File Trajectory and the Orbital result are **arrangements** of documented section and field names with invented values, not a copy of a screen. The Orbital query is given by its Catalog name because the column names were not checked. "35 devices did not answer" is an invented situation.
- 51: the ransomware playbook is invented and deliberately faulty. The CACAO step uses documented properties; its ids are invented.
- 53: objects built from the property tables and parsed as JSON, not run through a STIX validator. The TAXII exchange follows the specification's examples, shortened (`[ ... ]`).

## Doubts and limits
- **Threat score scale (5.3), main doubt.** No page read gives a numeric range or verdict bands for the Secure Malware Analytics score. Only severity and confidence are documented as 0–100. The chapter says "up to 100", inferred from the Management Center bands (1–25, 26–50, 51–75, 76–100), which it attributes to the firewall. Don't write a question on a verdict threshold.
- **Playbook elements (5.2).** No NIST text read gives a mandatory list. The table combines SP 800-61 with CACAO and usual practice, and the chapter says so. A question must show the gap in the stem.
- CACAO 2.0 is a Committee Specification, not an OASIS Standard. The CISA playbooks were not read (403): the chapter only says that Rev. 3 points to them.
- Which steps to automate (51), the recommended order after a malicious file (52) and the feed decisions (53) are judgment consistent with the sources, not quotes.
- STIX 2.1 predefines white, green, amber and red only; TLP 2.0 has CLEAR and AMBER+STRICT. Give the version in a question.
- Threat intelligence director: STIX 1.x is what the 10.0 page lists; check it again before writing a question on 2.1.

## For the question writers
- Safe facts: `-d` against `-D`; `strings` minimum 4; escalation (resources, time frame) against elevation (management level); detection cache 1 hour unknown or malicious, 7 days clean; Simple Custom Detection (quarantine) against Blocked Applications (execution); `added_after` is server time; 202 is not stored.
- Suggested `references` in `course.yaml` (not my file): the sources above.
