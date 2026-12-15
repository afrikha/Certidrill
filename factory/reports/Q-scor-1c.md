# Q-scor-1c — questions, SCOR (350-701 v2.0), domain `concepts`, English only

Date: 2026-12-15. 66 standalone questions in `content/scor/questions/concepts/scor-1c-*.yaml`, all `status: draft`, `{ en }` only.

| Objective | Count | Types |
| --- | --- | --- |
| 1.6.1 (VPN deployment types) | 22 | 15 single, 5 multi, 1 dragdrop, 1 ordering |
| 1.7.1 (security intelligence authoring, sharing, consumption) | 22 | 16 single, 4 multi, 2 dragdrop |
| 1.8.1 (zero trust architecture) | 22 | 17 single, 2 multi, 2 dragdrop, 1 ordering |

Total 48 single, 11 multi, 5 dragdrop, 2 ordering, as asked. Difficulty 17 easy / 33 medium / 16 hard. 20 questions carry an exhibit: IOS XE configuration (crypto map, VTI, mGRE, IKEv2 profile, GDOI key server), `show crypto session` and `show dmvpn` outputs, STIX 2.1 JSON, and text exhibits (assistant recommendations, design excerpts, timelines, an e-mail and a report header). Correct single answers: a 12, b 10, c 14, d 12.

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-1c-` → 66 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-1c-` → 0 problem(s), 0 warning(s). Stem comparison with scor-1a/1b/1d: no other batch covers VPN types, STIX/TAXII/TLP, Security Intelligence, TID or NIST SP 800-207 (scor-1d-safe-model-purpose only names STIX/TAXII in a distractor explanation).

## Sources fetched (2026-12-15)

Cisco: IPsec Virtual Tunnel Interfaces (ASR 1000, XE 16), Configure a Multi-SA VTI (214728), Dynamic Multipoint VPN (ASR 1000, XE 16), Implement DMVPN Phase3 Multi-subnet Design (220217), Configure and Verify FlexVPN Solution (223120), Configuring the FlexVPN Server (IOS XE 17), Cisco Group Encrypted Transport VPN (ASR 1000, XE 16); FMC Device Configuration Guide 7.6 chapters Remote Access VPN, Site-to-Site VPN (not cited), Security Intelligence, Threat Intelligence Director, Zero Trust Network Access Overview; Verify Zero Trust Security Whitepaper (218443); Cisco Zero Trust Architecture Guide (design zone, read for the doubt below, not cited); Talos About page. Others: RFC 7296; OASIS CTI documentation (Introduction to STIX, Introduction to TAXII, Using Marking Definitions, Malware Indicator for File Hash, Sighting of an Indicator); FIRST TLP 2.0; NIST SP 800-207 (final).

## Doubts and choices

1. **Two Cisco zero trust frameworks disagree.** The Verify Zero Trust white paper (218443) uses workforce / workplace / workloads and seven core components; the Cisco Zero Trust Architecture Guide (design zone) uses other pillars (user and device security, network and cloud security, application and data security). Only the white-paper definitions are tested (scor-1c-zt-dd-cisco-areas, scor-1c-zt-order-cisco-steps), and the white paper is named in the stems. No question maps a product (Duo, Secure Access, ISE, Secure Workload) to an area, as the pipeline notes require. The chapter's line "no Cisco zero trust architecture guide found" is outdated: the guide exists (`zt-arch-guide.html` in the design zone).
2. **Crypto map end of life**: the 17.6 wording found on Cisco pages is ambiguous (announcement versus removal); no question relies on it. Multi-SA VTI is cited as IOS XE 16.12 and later only in an explanation.
3. **Config prompts**: Cisco pages disagree on the transform-set prompt (`conf-crypto-trans` vs `cfg-crypto-trans`), so configuration exhibits are written in running-config style, without prompts.
4. **`show crypto session` exhibit** follows the layout of the VTI guide and TAC 214728; the "Active SAs" line, truncated on the fetched page, is left out.
5. **DMVPN phase 3** relies on TAC 220217 (redirect and shortcut let the hub summarize); no question relies on the `ip nhrp shortcut` default or NHRP hold times.
6. **STIX JSON exhibits** reuse the OASIS example structure and UUIDs; the real Poison Ivy hash of the OASIS example was replaced by a fictitious SHA-256 and the malware renamed ExampleRAT, so no real hash is attached to a fictional name.
7. **GETVPN**: rekey (`rekey transport unicast`), anti-replay (`replay time window-size`, counter mode only for two members) and the private-WAN limit come from the XE 16 GETVPN guide; native multicast support was not tested.
8. **Threat Intelligence Director** is tested only as the 7.6 guide describes it (STIX 1.x and flat files, Block not available at source level for TAXII/STIX, TTL purge); STIX 2.x ingestion by TID is not claimed.
9. **FlexVPN**: the comparison table (crypto map / DMVPN / FlexVPN) comes from 223120; "server authenticates with certificates when EAP is used" from the IOS XE 17 FlexVPN server page (the XE 16 URL returned a generic page). The `ip unnumbered` requirement for the virtual template is not tested.
10. **SP 800-207 mapping questions** (resource portal for BYOD, enclave for legacy, sandboxing, identity governance for SaaS, SDP network controller) follow the document's own examples; the "contextual vs singular" and "score vs criteria" questions use its definitions verbatim in spirit, not its figures.
11. Text exhibits that are not command output (assistant recommendations, design notes, timelines, inventory, e-mail, report header) are invented situations, never device output.
