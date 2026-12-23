# C-cbrfir-5 — course report (2026-12-22)

Chapters written (English only): `33-post-incident-actions` (3.4.1), `34-mitigation-by-tool` (3.5.1), `35-zero-day-response` (3.6.1), `36-threat-intelligence-actor-profile` (3.7.1, 3.9.1, 3.10.1). `check-cert`: 0 problems; `content:validate --course --chapters`: 0 problems. About 2,010 / 2,160 / 2,080 / 2,070 words without table bars and markers.

33 continues the case of chapter 11 (`svc-backup`, FS02, same times).

## Sources read

- NIST (PDF text): SP 800-61 Rev. 2 (§3.3.1, §3.4), SP 800-61 Rev. 3 (ID.IM, RS.AN, RS.MI, RC.RP), SP 800-40 Rev. 4, SP 800-150.
- FIRST: EPSS (FAQ, Using EPSS, How it works, live API reply), TLP 2.0, CTI SIG pages on source evaluation and on uncertainty.
- CISA (WebFetch): KEV page and catalog, BOD 26-04 and its implementation guidance.
- OASIS STIX 2.1 (Indicator, Threat Actor, vocabularies). MITRE ATT&CK technique pages (names), Groups page.
- Cisco: Management Center 10.0 intrusion events, Threat Defense security event syslog messages, Secure Network Analytics Security Events and Alarm Categories 7.5.3 (PDF text), Cisco XDR incidents and response, "What are indicators of compromise", Umbrella DNS bypass (search extracts only), Talos posts on Olympic Destroyer (2018) and compartmentalized threats (2025).
- Splunk: Vulnerabilities data model (CIM 6.1), SOAR Prompt block. Microsoft Learn: event 4688.

## Facts for the question writers

- **BOD 22-01 is revoked** since 2026-06-10, replaced by BOD 26-04; KEV entries now show whether forensic triage is required. The table of deadlines is an image and was not read: no question on deadlines.
- **KEV needs a CVE ID and a remediation action; EPSS needs a published CVE**: a true zero-day has neither. A KEV entry takes precedence over a low EPSS score. Exploitation data trains EPSS but is not an input of the daily score. Never multiply EPSS by CVSS.
- **Cisco Vulnerability Management (formerly Kenna)**: end of sale 2026-03-10, support until 2028-06-30, no replacement according to the Cisco notice. Not named in the chapter; do not present it as the solution for 3.6.
- Secure Network Analytics: Suspect Data Hoarding is inside to inside, Suspect Data Loss is inside to outside.
- Syslog 430001 has no Impact field; empty fields are left out.

## Doubts

- **Exhibits**: 430001 and 430003 show documented field names, but the only sample line seen on the page is a 430002; the syslog header is therefore left out. The SNA block uses the documented sentence of the alarm details, but the four labels around it are a summary, not a screen. Event 4688 is a list of its XML fields. The CIM record is `key=value` with documented fields and invented values. The tracking register and the case timelines are invented and said so or evident.
- **Umbrella**: the log format pages on securitydocs.cisco.com return only the menu, so there is no Umbrella log exhibit; the report result is described in a sentence.
- **IOA** has no NIST definition; the chapter uses the Cisco page (attack in progress) and says that NIST does not use the word.
- **Pyramid of Pain**: the SANS page does not describe the levels; they come from search extracts of Cisco and SANS pages. Avoid questions on the adjectives.
- ISE ANC from Secure Network Analytics: read in search extracts of a Cisco tech note (222884), not on the page itself.
- The order of the zero-day steps, the automation table and the attribution weights are syntheses, not quotations. CISA places critical patching before containment in its triage timeline, after evidence collection; the chapter says that steps overlap and that containment comes at once if exploitation is in progress. A question on the order must state which case applies.
- Access: no refusal by www.cisco.com. Some WebFetch calls to www.cisco.com were sent in the same message as calls to other sites, never two to www.cisco.com together.
