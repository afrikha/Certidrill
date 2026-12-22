# C-sncf-7 — report (2026-12-22)

Chapters written (English only): `41-malware-defense-secure-endpoint` (4.1.1, 4.2.1), `42-threat-intelligence-director` (4.3.1), `43-pxgrid-rapid-threat-containment` (4.5.1, 4.6.1), `44-xdr-logging-splunk` (4.4.1, 4.7.1, 4.8.1). `check-cert`: 0 problems. At most 2,200 words each by `wc -w`.

## Access

- No refusal from `www.cisco.com`. **Deviation from "one at a time, spaced out"**: pages were read with WebFetch in small groups of two or three calls sent together, with 15–20 s pause commands between them in the same group; I cannot confirm that the pauses really separated the requests. A few groups had no pause at all.
- WebFetch gives a summary written by a small model with short quotations, not the page itself. Long pages were read in two parts.
- `docs.xdr.security.cisco.com` answers WebFetch (R-cisco-15 could not read it with a headless browser). Used for incidents, investigation, verdicts, response, Secure Firewall integration.

Read: Device Configuration Guide 10.x (`advanced-access-file`, `advanced-access-tid`, `identity-ise`, `identity-pxgrid`, `access-rules`, `access-policies` first part, `encrypted-traffic-eve`); Administration Guide 10.x (`events-file-malware`, `correlation-remediations`, `correlation-policies`, `analysis-external-tools`); version 10 release notes (first part); consolidated integration guide; XDR integration guide (two chapters); SAL On Premises 7.5.3 guide (two chapters); SAL SaaS guide and licence page; Cisco Security Cloud app guide (two chapters); SnortML white paper and inspector reference; tech notes 220856 and 210524. ANC details on the ISE side: SISE chapter 43.

## Traps of the profile checked

| Trap | Result |
| --- | --- |
| Malware Cloud Lookup vs Block Malware | Confirmed. File rules are prioritized by action: Block Files, Block Malware, Malware Cloud Lookup, Detect Files |
| Dispositions, retrospective events | Confirmed: files queried in the past week; no IP address in the event |
| Dynamic analysis | Confirmed: Unknown or Unavailable disposition, and preclassified as potential malware |
| Decryption needed | Confirmed for files and for TID; not for EVE |
| TID observables, indicators, actions, elements | Confirmed. Elements are the managed devices; complex indicators and TAXII or STIX sources cannot be set to Block |
| pxGrid SGTs and sessions | Confirmed |
| Rapid Threat Containment = remediation through ISE ANC | The 10.x guides read do not use the name. Mapping kept and said in the chapter |
| SAL on-premises vs SaaS | Confirmed. From 10.0 only a Data Store deployment can be configured on premises |
| 4.8 = SnortML and EVE | Reading kept and said in the chapter. **"Fed by Talos" is only partly supported**: the EVE page does not name Talos (updates by VDB), the SnortML page speaks of LSP updates. The chapter names Talos only in general terms |

No trap was contradicted.

## Cisco pages that disagree or are unclear (no question on these)

- **ANC or EPS**: the 10.x remediation chapter lists an ANC module but documents only the steps of "pxGrid Mitigation" (ISE EPS); the ISE chapter says ANC replaces EPS. Chapter 43 teaches both and uses the documented steps as example. Do not test the names of the ANC module's options.
- **Destination SGT**: the ISE chapter requires the SXP Topic for destination SGT, but also says that the tag of a user session can match source or destination. The access rules chapter calls SGT objects "Source only". Chapter 43 gives the requirement; chapter 24 gives the priority order. Avoid a question where only the session tag is available.
- **SAL SaaS minimum versions**: the consolidated guide and the SaaS guide give direct and syslog the other way round (6.4 and 7.0). Not taught.
- **SAL SaaS storage tiers**: 2/4/10 TB or 5/10/40 TB. Not taught; retention of 1, 2 or 3 years and 90 days rolling agree.
- **XDR minimum versions and SnortML defaults per base policy** change with releases: not taught, or said in general terms.
- **Splunk app**: the consolidated guide and part of the Administration Guide still describe the old app. The chapter uses the Cisco Security Cloud app.

## Deductions, not Cisco sentences

- 42: Trust and fastpath traffic gives no observation (the guide says to allow rather than trust, because TID depends on inspection); a Block on one observable of a complex indicator acts without waiting for the pattern; the TID Do-Not-Block List does not cancel a Security Intelligence block.
- 43: choice of source or destination in the remediation; most rows of the two troubleshooting tables combine several pages.
- 44: SnortML needs decryption for HTTPS (it reads HTTP parameters); an XDR feed is consumed as a custom Security Intelligence feed (the XDR page says only that Secure Firewall consumes the feed at its URL); fields known only at the end of a connection.
- 43, 44: tech note 210524 is from version 6.1; only its event flow was used, not its menus.

## For the question writers

- TID vs Security Intelligence order, inheritance, Publish vs Do-Not-Block List, and Block on a hash with a Malware Cloud Lookup rule (Monitored) are well documented.
- Splunk wizard: intrusion events sent by the device have no impact flag; TLS only through the management interface; duplicates with existing syslog settings.
- Threat score threshold: the guide says "equal to or worse than"; do not test the direction with numbers.
