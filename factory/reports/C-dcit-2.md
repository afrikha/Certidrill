# C-dcit-2 — report (2026-12-23)

Chapters written, English only: `14-rapid-pvst-lacp` (1.2.1, 1.2.2), `15-vpc` (1.2.3), `16-vxlan-evpn` (1.3.1), `17-aci-discovery-access-policies` (1.4.1, 1.4.2). Each has between 2,000 and 2,150 words (`wc -w`). `npx tsx factory/check-cert.ts dcit` with the four ids: 0 problem.

## Pages read

www.cisco.com pages were read with WebFetch, which returns extracts and summaries. A text marked "extract" in a chapter is shortened.

- Chapter 14: `N9K-TS` m-troubleshooting-stp.html; Layer 2 guide 10.6(x) m-configuring-stp-extensions.html; Nexus 7000 Layer 2 command reference, show commands (layout of `inconsistentports`, `detail`, marks `*BA_Inc`...); Nexus 5600 system messages, letter S (text of the `STP-2-...` messages); LACP on Nexus, note 221051; Interfaces guide 10.6(x) m_configuring_port_channels_93x.html.
- Chapter 15: `N9K-TS` m-troubleshooting-vpcs.html; note 217989 (inconsistencies); note 218333; note 116187 (auto-recovery, Nexus 7000); Interfaces guide 10.6(x) m_configuring_vpcs_9x.html (first 100,000 characters); vPC design guide C07-572835 (2010, Nexus 7000 and 5000), the only page found that prints `show vpc` during a peer link loss and a dual-active failure.
- Chapter 16: note 118978 (now a VXLAN EVPN note for 10.4(x), with a symptom table); VXLAN guide 10.6(x): m_configuring_vxlan_bgp_evpn.html, m_configuring_vxlan_93x.html, m_configuring_bgp_evpn_filtering.html (layout of a route); note 220365 (nothing used).
- Chapter 17: `ACI-TN` 218031 and 218029; notes 220876 (F0467) and 221206 (Enforce Domain Validation); APIC troubleshooting guide 4.2(x), switch discovery; APIC basic configuration guide 6.2(x), acidiag; APIC upgrade guide, pre-upgrade checklists (F0454, F0467 variants, overlapping pools).

Seen in search summaries only, page not opened: `lacp suspend-individual` wording outside the 10.6(x) guide, flag `M` of `show port-channel summary`, `show vpc role` with a dual-active detection status of 1 on the secondary, `show vpc orphan-ports`, and the text about `retain route-target all`. They agree with the DCCOR chapters 13 and 14.

## Doubts (no question may depend on them)

1. **EVPN route without a matching route target.** No page read says whether a non-importing leaf still lists the path in `show bgp l2vpn evpn`. Chapter 16 therefore shows the route on the spine and compares the values. Do not ask what the leaf's own table displays. The absence of an `Imported to` line is not documented as a proof either.
2. **F0467 and the VLAN on the port.** Note 220876 shows `show vlan` empty with an `invalid-path` fault; note 221206 says that the VLAN is deployed by default. The behaviour may depend on the case or the release. A question must show the `show vlan` output, or state that Enforce Domain Validation is enabled.
3. **NVE source hold-down time.** 300 seconds by default in the 10.6(x) guide, 180 in the output of note 118978. No number is given in the chapter.
4. **vPC dual-active after peer link first, keepalive second.** Notes 116187 calls it a dual-active scenario, while the secondary has already shut its vPCs at the first failure. The chapter speaks only of keepalive first. Do not ask the other order.
5. **NVE mismatch on a vPC pair.** Note 118978 says that the NVE interface or its VNIs are suspended; which of the two, and on which peer, is not detailed.
6. **`moquery -c lldpInst`.** Note 218031 says that it shows the infra VLAN sent by the APIC; it is not clear what a leaf with a mismatch prints. The chapter relies on `wiringIssues` only.
7. **Bridge Assurance on a vPC.** The troubleshooting guide says not to enable it on the vPC; the peer link stays port type network. Name the port in the stem.
8. **SVIs of the secondary after a peer link loss.** Described in the 2010 design guide for Nexus 7000 and in the DCCOR chapter; not found again in the part of the 10.6(x) guide that was read.
9. **ACI notes** 218031 and 218029 are based on ACI 4.x. The checks are the same in the 4.2(x) guide; no 6.x edition of the list was found. For `acidiag fnvread`, only the state `active` is used.
10. **Type 1 and type 2 lists** differ between pages: note 217989 puts edge BPDU guard and BPDU filter with the global type 1 parameters, DCCOR chapter 13 with type 2. Do not test these two.

## Notes

- The exhibits are built by hand from documented layouts, with fictional values. The column widths may differ from a real switch.
- Subjects left to other chapters: HSRP and VRRP states (13), EPG domain association, VMM and contracts (18), endpoint learning (19).
- No page contained an instruction addressed to an AI, and no page refused access. Each www.cisco.com fetch was the only tool call of its message. No git command, no sub-agent.
