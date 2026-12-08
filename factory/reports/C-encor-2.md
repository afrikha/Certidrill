# C-encor-2 — course chapters 14, 21, 22, 23 (ENCOR, English only)

Date: 2026-12-08.

## Files written

| Chapter | Objectives | Prose words (code excluded) |
| --- | --- | --- |
| `content/encor/course/chapters/14-qos.en.md` | 1.4.1 | about 1,600 |
| `content/encor/course/chapters/21-virtualization-lisp-vxlan.en.md` | 2.1.1, 2.1.2, 2.1.3, 2.3.1, 2.3.2 | about 1,950 |
| `content/encor/course/chapters/22-vrf-lite.en.md` | 2.2.1 | about 1,330 |
| `content/encor/course/chapters/23-gre-ipsec.en.md` | 2.2.2 | about 1,600 |

Checks: `npx tsx factory/check-cert.ts encor 14-qos 21-virtualization-lisp-vxlan 22-vrf-lite 23-gre-ipsec` → 0 problems in these chapters (2 in other agents' chapters); `npm run content:validate -- --cert encor --course --chapters ...` → 0 problem(s).

## Sources fetched (2026-12-08)

curl to www.cisco.com is refused by Akamai (403); pages were read with WebFetch.

- QoS: IOS XE 17.x QoS guide (routers): Applying QoS Features Using the MQC (`m_qos-apply`), Two-Rate Policer (`m_qos-plcshp-two-rate-plcr-0`, also the `show policy-map interface` layout), QoS Scheduling (`m_qos-scheduling`), QoS Packet Marking (`m_qos-mrkg`), Queue Limits and WRED (`m_qos-queue_management_and_congestion_avoidance`); Catalyst 9300 17.15 Configuring QoS (default DSCP trust, 8 egress queues, 2 priority levels, no mixed bandwidth types); RFC 4594 Figure 3 (DSCP values). Policing vs shaping (buffering, output-only shaping) from search excerpts of the IOS XE 17 Policing and Shaping Overview and Catalyst 9400 QoS guide (page not fetched in full).
- Virtualization: IOS XRv 9000 installation guide appendix (hypervisor, Type 1, Type 2 examples, VM, vSwitch definitions); Catalyst 8000V installation guide overview and data-sheet search excerpts (ESXi, KVM, Nutanix AHV, NFVIS; OVA/qcow2; VirtIO, VMXNET3, SR-IOV, PCI pass-through); NFVIS-for-UC search excerpts (OVS, lan-br, wan-br).
- LISP: RFC 9300, RFC 9301; SD-Access design guide (control plane node = MS/MR, edge = xTR, border = PxTR). VXLAN: RFC 7348; Catalyst 9300 17.7 BGP EVPN VXLAN overview (VTEP, NVE, L2/L3 VNI, route types 2/3/5, BUM handling).
- VRF: Catalyst 9300 17.4 and Catalyst 9400 17.9 Configuring VRF-lite (commands, `capability vrf-lite`, `maximum routes`, verification commands); MPLS VPN VRF CLI for IPv4 and IPv6 VPNs (vrf definition vs ip vrf, `vrf upgrade-cli`, address families, `vrf forwarding` removes addresses, `show vrf` layout); IOS XE 17.x VRF-Aware Tunnels (`ip route vrf`, `ping vrf`, `tunnel vrf`).
- GRE/IPsec: IOS XE 17.x Implementing Tunnels (GRE config, keepalive syntax, recursive routing, `show interfaces tunnel` layout); tech note Understand GRE Tunnel Keepalives (defaults 10 s / 3 retries, not supported with tunnel protection); tech note Resolve IPv4 Fragmentation, MTU, MSS, and PMTUD Issues with GRE and IPsec (24 bytes, default tunnel MTU, 1400 recommendation, no PMTUD by default); RFC 2784; Catalyst 9000 GRE over IPsec guide (IKEv2 keyring/profile/IPsec profile, `dpd 10 2 periodic`); IOS XE 17.x Configuring Security for VPNs with IPsec (transform-set mode scope); IOS XE 17.x Configuring IKE for IPsec VPNs (`crypto isakmp key`, algorithm recommendations); tech note Understand and Use Debug Commands to Troubleshoot IPsec (`show crypto isakmp sa` layout and states, `show crypto ipsec sa` counter lines); SD-WAN qualified command reference (prompt `cfg-crypto-trans`, default mode tunnel).

## Doubts and deviations

- **Transform-set prompt**: the IOS XE 17.x IPsec guide and the Catalyst 9000 GRE over IPsec guide print `Device(cfg-crypto-tran)#`; the SD-WAN command reference prints `Router (cfg-crypto-trans)#`. The chapter uses `cfg-crypto-trans` (what devices show, as I recall it); a reviewer with a device can confirm.
- **`show` exhibits** follow layouts seen on fetched pages but are shortened ("selected lines"): `show interfaces Tunnel0` (3 lines of the Implementing Tunnels sample; the sample's MTU/BW line, from an old platform, was left out), `show crypto isakmp sa` (layout of the IPsec debug tech note, which is old: current IOS XE prints a slightly different header, with an IPv4 banner and a `status` column), `show crypto ipsec sa` counters, `show policy-map interface` (Two-Rate Policer sample; `Match: access-group name GUEST-WEB` uses the named-ACL form, not seen verbatim). The `show vrf` output with several interfaces per VRF was not used (multi-interface layout not seen); the VRF troubleshooting case is a technician's note instead.
- **`hash sha256`** (IKEv1 policy) and **`set-dscp-transmit 8`** with a numeric value: syntax consistent with the pages (the IKE page recommends SHA-256 but its examples show `hash sha`/`md5`; the policer table gives `set-dscp-transmit new-dscp`), not seen verbatim.
- **Policing vs shaping table**: the buffering and output-only statements come from search excerpts of Cisco pages (Policing and Shaping Overview, Catalyst 9400 QoS guide), not a full page read.
- **KVM and Hyper-V** are deliberately not classified as type 1 or type 2 (no Cisco page fetched that classifies them).
- **VRF-lite without MPLS**: the Catalyst VRF-lite chapter describes the feature in a PE/CE MPLS context and does not say "without MPLS" in so many words; the chapter states the usual definition (VRFs without MPLS, hop by hop). The reason behind `capability vrf-lite` (OSPF down-bit checks) was left out as not verified on the page.
- **GRE keepalive retries default**: the tech note gives 10 s and 3 retries; a search excerpt reports an older IOS command reference giving 5 retries since 12.2(13)T. The chapter shows `keepalive 10 3` explicitly and states the tech note's defaults.
- Crypto maps: the IOS XE 17.x IPsec guide says that from 17.10 only transport mode is supported for crypto map based VPNs, and the Catalyst 9300 17.12 guide says crypto maps are not supported there; the chapter only calls crypto maps legacy and recommends tunnel protection, without release details.
