# QZ-ccna-44-ipsec-vpn — report

Quiz: `content/ccna/quizzes/44-ipsec-vpn.yaml`, 10 questions on 4.5.1 (formats: 6 single, 1 multi, 2 dragdrop, 1 ordering). Check: `npx tsx factory/check-quiz.ts ccna 44-ipsec-vpn` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07)

- Security and VPN Configuration Guide, Cisco IOS XE 17.x - Configuring Internet Key Exchange Version 2: smart defaults (default proposal AES-CBC-256, SHA-512/SHA-384, used when no proposal is attached to a policy; default transform set `esp-aes esp-sha-hmac`); IKEv2 has built-in DPD and NAT-T.
- Security and VPN Configuration Guide, Cisco IOS XE 17.x - Configuring Security for VPNs with IPsec: crypto ACL selects the protected packets; crypto map applied to each interface IPsec traffic flows through; IPsec applied by crypto maps works with unicast only.
- Security and VPN Configuration Guide, Cisco IOS XE 17.x - IPsec Virtual Tunnel Interfaces: VTI traffic is decided by the routing table, multicast supported, transform set must be in tunnel mode for VTIs; `show crypto session` (UP-ACTIVE), `show ip route`.
- CLI Book 3: Cisco Secure Firewall ASA VPN CLI Configuration Guide, 9.20 - AnyConnect VPN Client Connections (SSL default, IKEv2 configured on both ends, DTLS) — read, not cited.
- Configure Secure Client with Split Tunneling on an ASA: only listed networks are tunneled with split tunneling; tunnel-all is the default otherwise.
- RFC 4301, RFC 4302, RFC 4303, RFC 7296 (section 2.23: after NAT detection in IKE_SA_INIT, all later IKE and ESP packets go over UDP 4500).

## Doubts and unverified points

- Q8: the DMVPN behaviour (hub and spoke with dynamic spoke-to-spoke tunnels) and GRE over IPsec come from the chapter; no DMVPN or GRE over IPsec configuration page was fetched.
- Q10: the `show access-lists` exhibit displays UDP port 500 with the keyword `isakmp`, as IOS does for named ports; not checked on a command reference page.
- Q3 counts one IKE SA per peer and one IPsec SA per direction (RFC 4301: an SA is simplex); it states that each tunnel has one ESP child SA pair and no rekey in progress.
- No question relies on the default IPsec mode (known chapter doubt, see below).

## Chapter issues (not edited)

- "Tunnel mode is the default for IPsec on Cisco IOS XE": the IKEv2 page says that "the default mode for the default transform set is transport", and the IPsec page says that from IOS XE 17.10 "only transport mode is supported for crypto map based VPN solutions". The chapter statement (and the tunnel-mode rows of its table, which tie crypto-map site-to-site to tunnel mode) should be checked by the correction pass. VTIs do require tunnel mode (VTI page), which matches the chapter.
- The IKEv2 page itself is inconsistent on DH groups (smart-default proposal lists group 14 and others; a later section says groups 2 and 5 are the defaults). The chapter does not mention DH groups of the default proposal, so nothing to fix there.
- Mock question `ccna-4c-ipsec-ai-transport-gateways` says gateways "must use tunnel mode": true per RFC 4301 in general, but in tension with the IOS XE 17.10 crypto-map transport-only statement. To review together with the chapter.

## Mock-exam overlap

All 26 mock-exam questions of 4.5.1 were read. The quiz tests other decisions: AH recognized by its missing confidentiality, split tunneling, SA count for three peers, IKEv2 smart defaults, a missing route into an up VTI, which fields ESP tunnel mode encrypts, a protocol-to-characteristic matching (ESP/AH/both/IKE), a VPN-option-to-requirement matching, the VTI data path, and a missing UDP 4500 entry after a peer moved behind PAT.
