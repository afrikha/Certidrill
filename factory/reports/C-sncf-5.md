# C-sncf-5 — report (2026-12-22)

Chapters written (EN only): `210-qos-routing` (2.5.3), `211-vpn` (2.5.4), `212-zero-trust-access` (2.5.5), `31-gui-cli-troubleshooting` (3.1.1). `check-cert`: 0 problems for these chapters. Length without table bars and markers: about 2,020, 2,020, 1,780 and 1,930 words (`wc -w`, which counts table bars: 2,301, 2,318, 2,050, 2,276).

## Access to www.cisco.com

No 403. Pages were read with WebFetch, mostly one at a time with a 15–20 s pause; a few pages were requested together with a search. One guessed address was 404, then found by search. WebFetch gives a summary of a page, not its raw text, and long pages were read in parts; the tail of the remote access page and of some command reference pages was not read.

Read: Device Configuration Guide 10.x (QoS, static routes, PBR, virtual routers, OSPF, BGP, EIGRP, site-to-site VPN, remote access VPN, DAP, ZTNA overview, clientless, universal, NAT, deployment, device registration); Administration Guide 10.x (troubleshooting, health); command reference (CLI use, a–show a, c, show c, show d–h, show j–o, show p–r, show s, d–r, t–z); tech notes 212321, 214572, 214577, 221242, 225858.

## Traps of the profile checked

- QoS on routed interfaces only: confirmed. Added from the guide: not on site-to-site VPN or VTI interfaces, not in ECMP zones, never on fastpathed traffic, but yes on trusted traffic.
- NAT exemption for VPN: confirmed. The bypass option (sysopt permit-vpn) does nothing for route-based VPN.
- Lina vs Snort, Fastpath vs Trust, packets allowed before application identification: confirmed (212321, 214577).
- Clientless and universal ZTNA: confirmed. To add for the question writers: **access control rules of the Management Center are ignored for universal ZTNA**; Secure Access rules decide.
- No trap was contradicted.

## Cisco pages that disagree (do not write questions on these)

- Clientless ZTNA and IPv6: tech note 221242 (7.4.1) says not supported; the 10.x guide accepts NAT66 and NAT44. Not taught.
- Dynamic VTI and ECMP: listed as unsupported in the limitations, but the hub procedure has an ECMP option from 10.0. Not taught.
- PBR: the virtual router chapter still says FlexConfig; the PBR chapter says it is configured in the Management Center since 7.1. The chapter follows the second.
- Universal ZTNA platforms and versions vary between the overview and the chapter; only "7.7.10 or later" is given.

## Doubts

- Clientless ZTNA: no page read says how its traffic relates to the access control policy. The chapter does not state it; do not test it.
- Clientless "routed mode only" comes from the 7.4.1 tech note, not from the 10.x guide.
- Direction of download for a published server (Internet client as initiator) is deduced from the guide's sentence on the connection initiator.
- The CLI outputs are built with fictional values in the format of the command reference examples. The `S*` default route line, the text of the `nat-rpf-failed` line and the column spacing were not seen verbatim. `sftunnel-status-brief` is described in prose for that reason.
- `configure policy rollback`: purpose confirmed in the registration chapter; its command reference entry was not read.
- Some temporary tests in the table of chapter 31 (Fastpath for one host, Do Not Decrypt rule for one host, exemption in the identity policy) are narrower versions of Cisco's mitigations, not quotations.
- The data path tech notes are from 2019; their menu paths were not reused.
