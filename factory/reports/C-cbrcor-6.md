# C-cbrcor-6 — course chapters 33 to 36 (2026-12-22)

Files: `content/cbrcor/course/chapters/{33-malware-samples-dynamic-analysis,34-malware-static-reverse-engineering,35-attack-sequences-iocs-ioas,36-endpoint-investigations}.en.md`. `check-cert` and `content:validate` (`--course --chapters`): 0 problems. Length: 1,790 to 2,050 words without code and table bars, up to 2,290 with code.

## Sources read
- 33, 34: NIST SP 800-83 Rev. 1 (§4.2–4.3), SP 800-86, SP 800-150; Wireshark User's Guide (Export Objects), `tshark` and `tcpdump` manual pages; Secure Malware Analytics Appliance Administrator Guide 2.19 (Planning, through a WebFetch summary); ATT&CK Virtualization/Sandbox Evasion and its three sub-techniques, Environmental Keying, Debugger Evasion, Software Packing; Microsoft PE Format; STIX 2.1 §4.12 and `malware-result-ov`; FIRST TLP 2.0.
- 35: Secure Network Analytics "Analytics: Detections, Alerts, and Observations 7.5.0" and "Security Events and Alarm Categories 7.5.3" (PDF text); Secure Cloud Analytics data sheet (five dimensions); Cisco Security Analytics white paper (c11-740605); Cisco "What are indicators of compromise"; Cisco XDR incident detail; Splunk `predict`; SP 800-150.
- 36: SP 800-61 Rev. 3, 800-83 Rev. 1, 800-86 (§5.2), 800-101 Rev. 1, 800-124 Rev. 2, IR 8228; event 4688; Secure Endpoint User Guide (endpoint isolation); Intune wipe, retire and MTD pages; ATT&CK Mobile (Access Notifications, Abuse Accessibility Features, Phishing).

## Exhibits
- Real output, shortened: the `tshark` export, `file`, `rabin2`, `strings`, radare2 instructions and UPX sections come from a harmless program and a generated capture (radare2 5.5.0, tshark 4.2.2, UPX 4.2.2). The hash is that of this harmless file. The YARA rule compiles and gives the result described (matches the original, not the packed copy).
- `0x6b36ec7f` = 1,798,761,599 = 2026-12-31 23:59:59 UTC, checked.
- Arrangements with invented values: the sandbox report (33), the SNA observation table and the forecast table (35), the camera flows and the phone alert (36), the summary (34). Column names of `predict` are shortened, and the chapter says so.
- The STIX object was built from the property table, not run through a validator.

## Doubts, and what not to ask
- **IOC / IOA (main doubt)**: the definition comes from the Cisco page only; NIST uses the single word "indicator". The classification table and the lifetime row are my synthesis. A question must rest on a clear case (hash or domain against a behavior in progress), not on "account created by the attacker".
- **Order of the analysis steps**: Cisco lists reverse engineering (3.3.b) before dynamic analysis (3.3.c); no standard read fixes an order. The order from cheap to expensive is usual practice. An ordering question must give the constraint that decides.
- **Preserve or contain first**: depends on the damage in progress; the stem must say so. The order of volatile data is that of SP 800-86 (network connections first), not of RFC 3227.
- **History days** (1, 7, 36) are those of version 7.5.0; do not ask for the numbers. That guide still names SecureX, and Secure Cloud Analytics is being absorbed by XDR: ask about the five dimensions without the product name.
- **Threat score**: 24 in the exhibit is invented; no question on a threshold.
- The pattern-to-stage table (35), the IoT order and the situation tables (36) are judgment consistent with the sources, not quotations.
- The Kill Chain page of lockheedmartin.com refused WebFetch (403): the Kill Chain is not used in chapter 35, which relies on ATT&CK.
- `www.cisco.com`: one WebFetch per message. PDFs that WebFetch could not read were converted to text from the copies it saved.
- `references` in `course.yaml` are still empty for the four chapters (not my file).
