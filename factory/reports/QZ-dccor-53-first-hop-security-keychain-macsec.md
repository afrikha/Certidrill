# QZ-dccor-53-first-hop-security-keychain-macsec — end-of-chapter quiz (350-601 DCCOR v1.2)

File: `content/dccor/quizzes/53-first-hop-security-keychain-macsec.yaml`, 10 questions, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts dccor 53-first-hop-security-keychain-macsec` → 0 problem(s), 0 warning(s) (run again after the candidate reread).

- Objectives: 5.1.3 ×4 (Q2, Q3, Q6, Q7), 5.1.4 ×3 (Q4, Q9, Q10), 5.1.5 ×3 (Q1, Q5, Q8).
- Types: single 8, multi 1 (Q8), dragdrop 1 (Q7). Difficulty 1,1,2,2,2 then 3 ×5.
- Exhibits: Q5 `show macsec mka session interface` (layout and Local-TxSCI value of the 10.6(x) MACsec chapter, single Pending line as in its first example); Q9 TCP keychain in the layout of the BGP chapter's "Configuration example for a TCP keychain" (key strings left out); Q10 classic keychains in the layout of the keychain chapter's ospf-keys example (key strings left out).

## Sources fetched on 2026-12-15 (full pages downloaded, key passages also checked with WebFetch)

Nexus 9000 NX-OS Security Configuration Guide 10.6(x): Configuring DHCP, Configuring Dynamic ARP Inspection, Configuring IP Source Guard, Configuring IPv6 First Hop Security, Configuring Keychain Management, Configure MACsec. Unicast Routing Configuration Guide 10.6(x): OSPFv2, BGP (TCP-AO section), Configuring HSRP, EIGRP.

## Not repeating the mock exam

The 33 dccor-5a questions of 5.1.3–5.1.5 were read. The quiz tests other decisions: `no feature dhcp` effect, DHCPv6 Guard against a rogue DHCPv6 server (the bank asks the RA case), OSPFv2 key ID mismatch between peers, Pending MKA session with no fallback (the bank asks the fallback-secured case), `ipsg-excluded` as the answer (the bank uses it as a distractor and answers with a static binding), IPv6 FHS roles and levels matched to requirements, operational cipher set by the key server plus PFC incompatibility, TCP-AO send-id/recv-id mirroring, accept vs send lifetimes across two peers (the bank asks a single-switch gap).

## Doubts and inferred points

1. Q4: the chapter does not say in so many words that the key ID must match between OSPFv2 peers; the OSPFv2 guide says the receiver validates with the local key string corresponding to the key ID in the packet. The answer rests on that guide sentence.
2. Q8: "the operational cipher suite is determined by the key-server device" is stated in the MACsec chapter (PN exhaustion section); the guide does not describe what happens if the non-key server does not support that suite (both suites in Q8 are supported on Nexus 9000, so not an issue here).
3. Q9: the guide says both "ids of keys match on both peers" (before-you-begin list) and that send-id must equal the peer's recv-id. All options keep key 2 on both switches, so the answer does not depend on whether the key number itself must match.
4. Q10 avoids overlapping send lifetimes on one switch: which key a classic keychain sends when two are in send lifetime is documented only for TCP-AO/MACsec (youngest key), although the OSPFv2 example shows the key with the later start time in use.
5. Avoided, as logged in the pipeline or found contradictory: MACsec on port-channel interfaces, AES_128_CMAC interoperability release, IPv6 FHS prompts and show outputs, IPv6 snooping default level, user-policy cipher default, `arp-ether` double-wide, TCAM region of the IPv6 features (the IPv6 FHS page says port policies go to the ifacl region and VLAN policies to the FHS region, and also requires ing-redirect carving; chapter 53's table lists ing-redirect only).

## Chapter remarks (for FIX-dccor-course)

- Chapter 53 says DHCP snooping does not work with DHCP relay on the same switch. The DAI chapter of 10.6(x) adds that from 10.1(1) `ip dhcp relay dai` builds the binding database from DHCP relay (Nexus 9300-FX only, no vPC, no IPSG). The chapter could mention this exception.
- Chapter 53's FHS table gives `ing-redirect` as the TCAM region of the three IPv6 features; the IPv6 FHS page also names the ifacl (port policies) and FHS (VLAN policies, `hardware profile tcam region fhs`) regions. Worth a reword.
- Chapter 53 says the MACsec "key ID has an even number of characters"; the page's step also says "The range is from 1 to 32 octets, and the maximum size is 64", which reads ambiguously. No question uses it.
