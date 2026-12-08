# Q-encor-2b — ENCOR questions, domain `virtualization`, objectives 2.2.2, 2.3.1, 2.3.2

55 files `content/encor/questions/virtualization/encor-2b-*.yaml`, all `draft`, English only. Validator (`CERT=encor npx tsx factory/validate.ts --prefix encor-2b-`): `55 files, 0 problem(s)`.

- Per objective: 2.2.2 GRE/IPsec = 19, 2.3.1 LISP = 18, 2.3.2 VXLAN = 18.
- Types: single 40, multi 9 (one "choose three"), dragdrop 4, ordering 2 (matches the target).
  - 2.2.2: single 13, multi 4, dragdrop 1, ordering 1.
  - 2.3.1: single 14, multi 2, dragdrop 1, ordering 1.
  - 2.3.2: single 13, multi 3, dragdrop 2.
- Difficulty: 13 easy, 28 medium, 14 hard.
- Exhibits: 17 of 55 (2.2.2: 8, 2.3.1: 5, 2.3.2: 4), all `text` blocks of 15 lines or fewer.
- Single answers spread: a 10, b 9, c 11, d 10. I checked option lengths: where the correct option was clearly the longest, I rebalanced the options.
- Overlap with encor-1b (SD-Access) avoided: no question on the SGT in the VXLAN header, on LISP `encapsulation vxlan` or on SD-Access unresolved destinations. The underlay MTU question is an arithmetic one.

## Sources fetched (2026-12-08)

Cisco:
- Understand GRE Tunnel Keepalives
- Implementing Tunnels (ASR 1000, IOS XE 16)
- The "%TUN-5-RECURDOWN" Error Message and Flapping EIGRP/OSPF/BGP Neighbors Over a GRE Tunnel
- Resolve IPv4 Fragmentation, MTU, MSS, and PMTUD Issues with GRE and IPsec
- Configuring Security for VPNs with IPsec (IOS XE 17)
- IPsec Virtual Tunnel Interfaces (ASR 1000, IOS XE 16)
- Configure a Multi-SA Virtual Tunnel Interface on a Cisco IOS XE Router
- Understand and Use Debug Commands to Troubleshoot IPsec
- Configuring Internet Key Exchange for IPsec VPNs (IOS XE 17)
- Configuring Internet Key Exchange Version 2 (IOS XE 17)
- Configure and Troubleshoot LISP
- LISP VXLAN Fabric (Catalyst 9300, 17.9): Overview and Configuring Fabric Edge Node
- BGP EVPN VXLAN (Catalyst 9300, 17.18): Overview, Layer 2 Overlay and Layer 3 Overlay

RFCs: 2784, 7296, 7348, 9300, 9301.

The IOS XE 17 versions of the tunnel and VTI guides returned 404, so those references point to the IOS XE 16 ASR 1000 pages.

## Not verified on a fetched page (review)

- **Two `database-mapping` lines for the same prefix** with different RLOC, priority and weight (multihoming exhibit in encor-2b-lisp-priority-weight). The syntax comes from single-line examples in the LISP tech note, and the priority and weight rules come from RFC 9301.
- **LISP CLI style.** The old-style commands (`ipv4 itr map-resolver`, `ipv4 etr map-server … key`, site `authentication-key`, `eid-prefix … accept-more-specifics`) come from the "Configure and Troubleshoot LISP" tech note, which is IOS-era, not from a current IOS XE guide. The `service ipv4` style comes from the Catalyst 9300 17.9 guide.
- **50-byte VXLAN overhead** (encor-2b-vxlan-underlay-mtu: 1550 for a 1500-byte payload). I computed it from the RFC 7348 header sizes; no Cisco page states it.
- **Exhibit layouts from older pages.** The `show crypto isakmp sa` and `show crypto ipsec sa` layouts come from the older IPsec debug tech note. The `show interfaces tunnel` layout comes from the IOS XE 16 ASR 1000 guide, with its MTU line omitted.
- **Tunnel and keepalive configuration** in the encor-2b-gre-keepalive-one-side exhibit uses the tech note's layout (`interface tunnel 0`, unindented). The encor-2b-gre-df-mtu exhibit uses the usual indented layout.

## Deviations and doubts

- **"L2CP" in `show nve peers`** (encor-2b-vxlan-nve-peers) is shown as in the guide but not interpreted. No option depends on what it means.
- **NAT-T (UDP 4500) not covered.** The IPsec firewall question states that there is no NAT in the path.
- **Crypto map end of life.** The Multi-SA tech note mentions crypto map end of life in IOS XE 17.6. No question relies on it, but questions that present crypto maps as a current option may need a look.
- **Same-VNI, different-VLAN case** (encor-2b-vxlan-inner-tag). The answer relies on the RFC 7348 default ("SHOULD strip the VLAN tag") and on VLANs being mapped locally per VTEP, as the Cisco overview describes. Distractor d uses the guide's definition of a Layer 3 gateway ("forward traffic to a different VLAN"), which some readers may find ambiguous.
- **IKEv2 constructs** (encor-2b-dd-ikev2-constructs). The transform set is the unused item. With IKEv2, IOS XE still uses an IPsec transform set for phase 2, so the target wording was chosen so that no target describes it. Please check.
