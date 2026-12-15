# C-scor-2 — course report (2026-12-15)

Chapters written (English only): `14-vpn-deployment-types` (1.6.1), `15-intelligence-zero-trust-safe` (1.7.1, 1.8.1, 1.9.1), `16-security-api-scripts` (1.10.1), `21-firewall-ips-management` (2.1.1, 2.4.1). Prose words (code and table syntax excluded): 2197, 1963, 1516, 1953.

Checks: `npx tsx factory/check-cert.ts scor <4 chapters>`: 0 problems for these chapters. `npm run -s content:validate -- --cert scor --course --chapters ...`: 0 problem(s) in these chapters. Python snippets compiled, JSON blocks parsed, the FDM script run against the sample response gives the output shown.

## Sources fetched (2026-12-15)

- IOS XE: IPsec VTI guide (xe-16), GET VPN guide (xe-16), DMVPN guide (xe-16), NHRP shortcut switching (17.x), FlexVPN spoke-to-spoke and FlexVPN server (17.x), TAC "Configure and Verify FlexVPN Solution" (223120), UTD Snort IPS (xe-17).
- Secure Firewall: FMC device config 7.6 (site-to-site VPN, remote access VPN, Security Intelligence, Threat Intelligence Director, high availability), 7.4 inline sets and passive interfaces, 7.6 "Transparent or Routed Firewall Mode" (PDF), FMC admin 7.6 overview, Security Cloud Control cdFMC overview, FDM 7.2 getting started, TAC 222145 (manager access on a data interface), Snort 3 enable page, ASA 9.17 release notes.
- APIs: FMC REST API Quick Start Guide 7.4 (PDF: token, request/response structure, rate limiting, payload limit), TAC 215972 (FMC Python bulk example, `DOMAIN_UUID` header), FTD REST API Guide (PDF: `/fdm/token`, items/paging layout), Secure Endpoint DevNet overview and authentication pages, TAC 222226 (Secure Endpoint isolation script), ISE 3.4 admin guide (ERS roles and ports), TAC 221675 (Secure Access OAuth token), requests quickstart, authentication and advanced pages.
- Standards: RFC 7296, OASIS CTI STIX/TAXII intro pages and the malicious-URL indicator example, FIRST TLP 2.0, NIST SP 800-207 (PDF text), NIST glossary "defense in depth", Cisco SAFE Overview Guide (updated 2023-10-08), Cisco "Verify Zero Trust Security Whitepaper" (TAC 218443, revision 2.0 of 2024-02-14), Talos "about".

## Doubts and choices

- **Zero trust product mapping** (ch15): Cisco's 2024 white paper names the three areas (workforce, workplace, workloads) and lists products, but does not map products to areas. The table maps Duo and Secure Access to workforce, ISE to workplace, Secure Workload to workloads as "examples"; the mapping follows Cisco/ESG material seen only in search results. Several products listed in that white paper are retired names (SecureX, AnyConnect alone, Umbrella-era wording); not used.
- **No current Cisco zero trust architecture guide** was found; the chapter relies on NIST SP 800-207 for components and tenets.
- **FlexVPN and IKEv1**: Cisco pages call FlexVPN "Cisco's implementation of the IKEv2 standard" without an explicit "IKEv1 not supported" sentence; the chapter only says FlexVPN is built on IKEv2.
- **GETVPN multicast**: header preservation is documented; native multicast data support was not read on the fetched page, so the chapter does not claim it.
- **Threat Intelligence Director**: the 7.6 page lists STIX 1.0–1.2 only (no STIX 2.x); stated as such. No deprecation notice was found in the part read (page truncated at 100,000 characters).
- **Snort 2 end of support**: a search result said 7.6 is the last major version supporting Snort 2; not confirmed on a fetched page, so the chapter only states that Snort 3 is the default for devices newly registered on 7.0+.
- **Manager access on a data interface**: some guides (seen only in search results) add "no DHCP, global VRF only, no subinterface/EtherChannel, secondary interface for redundancy"; versions differ, so the chapter keeps only what the TAC page states (one physical data interface, routed mode, no PPPoE, no separate management/event interfaces).
- **FMC token response status code**: not stated in the Quick Start Guide; the chapter gives none (it uses `raise_for_status()`).
- **ISE 403 for a read-only ERS account**: not verified; the 403 row stays generic.
- **NHRP defaults** (holdtime etc.): not stated, consistent with the enarsi FIX note.
- **Python fence**: `python` is accepted by `lib/content/course.ts` (COURSE_CODE_LANGUAGES) and the course.yaml header, though `tools/course/WRITING_GUIDE.md` still lists the older set.
- **Question writers**: exhibits that may be reused: FDM GET response layout (from the FTD REST API Guide), STIX 2.1 indicator (OASIS example fields). No `show crypto` output was used in ch14 (no layout fetched for this task).
