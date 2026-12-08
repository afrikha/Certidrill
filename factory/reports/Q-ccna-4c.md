# Q-ccna-4c — questions CCNA, services, objectives 4.5.1 and 4.6.1 (2026-12-07)

## Output
- 72 files in `content/ccna/questions/services/`, prefix `ccna-4c-`, English only, all `status: draft`.
- Objectives: 4.5.1 = 26 (`ccna-4c-ipsec-*`), 4.6.1 = 46 (`ccna-4c-acl-*`).
- Types: single 52, multi 12 (10 "Choose two.", 2 "Choose three."), dragdrop 5 (2 with `reuse: true`), ordering 3. No scoring NOTE.
- Difficulty: 22 easy / 36 medium / 14 hard (4.5.1: 8/13/5; 4.6.1: 14/23/9).
- 24 questions with a ```` ```text ```` exhibit: configuration commands with prompts, `show ip access-lists`, `show interfaces tunnel`, `show crypto ipsec sa`, a keyring comparison, an OSPF log message, a packet summary. 4 stems evaluate an AI assistant's recommendation: 3 wrong (`ipsec-ai-transport-gateways`, `ipsec-ai-legacy-transform`, `acl-ai-ssh-port`) and 1 right (`acl-ai-first-match`).
- Correct option of `single`: a 13, b 13, c 15, d 11. Three `single` items use `shuffle: false` (ascending values).
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-4c-` → `72 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-4c-` → `0 problem(s), 0 warning(s)`.
- Overlap check: I grepped the stems in `content/ccna/questions/`. I replaced two drafts that repeated decisions of other batches: `access-class 23 in` on the VTY lines (`ccna-4a-m-vty-ssh-subnet`) and one entry for two adjacent /24 subnets (`ccna-4b-nat-acl-wildcard`). I also avoided `show ip interface` for finding the applied ACL (`ccna-2d-show-ip-int-acl`), the traceroute `!A` (`ccna-2d-ai-trace-acl`) and DHCP blocked by an SVI ACL (`ccna-1e-acl-blocks-discover`).

## Sources fetched (references; " - Cisco" and "[Cisco IOS XE 17]" dropped from titles)
- Security and VPN Configuration Guide, IOS XE 17.x:
  - "Creating an IP Access List and Applying It to an Interface": number ranges, implicit deny, wildcard 0.0.0.0 assumed when omitted, `host`/`any`, inbound before and outbound after the routing lookup, outbound ACLs not filtering router-generated traffic, an empty ACL permitting all, applying a nonexistent ACL then adding the first entry, remarks up to 100 characters.
  - "IP Access List Overview": one ACL per interface, protocol and direction, wildcard bits, even-network example, deleting an entry of a numbered ACL deletes the whole ACL, standard ACLs near the destination, log 5-minute intervals, explicit denies counted.
  - "Refining an IP Access List": sequence numbers 10/10, entries without a number appended, `ip access-list resequence`, `no <seq>`.
  - "Configuring Security for VPNs with IPsec": services, ESP/AH protocols 50/51, UDP 500 in ACLs, transform-set syntax, deprecated DES/3DES/MD5 (17.11.1a), crypto map `match address`.
  - "IPsec Virtual Tunnel Interfaces": SVTI site-to-site, DVTI remote access, routing and multicast, `show interface tunnel` lines.
  - "Configuring Internet Key Exchange Version 2": built-in DPD/NAT-T, EAP, smart defaults, keyring syntax.
- Catalyst 9300 Security Configuration Guide 17.9.x "IPv4 ACLs": port operators, `established` (ACK or RST), `www`/`domain` examples, `access-class`, router ACLs vs VLAN maps, standard ACL syntax and `show access-lists` format.
- RFC 4301 (modes, SA simplex, AH vs ESP services) and RFC 7296 (IKE_SA_INIT/IKE_AUTH, four messages, CREATE_CHILD_SA, UDP 500/4500).
- Cisco Secure Firewall ASA 9.20 VPN CLI guide, "AnyConnect VPN Client Connections": SSL and IPsec/IKEv2, SSL default, DTLS purpose and fallback, address pools.
- Budget: 8 WebFetch and 5 web searches. Direct downloads from cisco.com are blocked (HTTP 403, Akamai), so WebFetch was the only way to read the pages.

## Doubts (for review)
1. **Zero counters.** In the `show ip access-lists` exhibits, an entry with no matches shows no "(n matches)" suffix (classic IOS behaviour), and some explanations say "shows no matches". I took this from memory; the fetched C9300 sample has no counters at all. The same goes for showing 443 as `eq 443` and 80 as `eq www`.
2. **IPsec facts from standards knowledge, not fetched:**
   - AH breaking through NAT because its integrity check covers the outer header addresses (`ipsec-ah-through-nat`, RFC 4302, not fetched);
   - ESP encapsulated in UDP 4500 after NAT detection (RFC 3948, not fetched; RFC 7296 confirms only the IKE port change);
   - the `ahp`/`esp` ACL protocol keywords;
   - the `show crypto ipsec sa` lines `#pkts encaps/encrypt/digest` and `#pkts decaps/decrypt/verify`, and `current_peer ... port 500`.
3. **Avoided on purpose.** The IPsec chapter says "From Cisco IOS XE Release 17.10, only transport mode is supported for crypto map based VPN solutions". That conflicts with the course chapter's "tunnel mode is the default on IOS XE". The IKEv2 page's summary of the default transform set mode was contradictory. So no question depends on a Cisco default mode: mode questions rely on RFC 4301. The course chapter `44-ipsec-vpn` may need a check on this point.
4. **Facts not on a fetched page:**
   - `access-class` on lines: the overview page still says "vty uses only numbered access lists", so no question uses a named ACL with `access-class` (`acl-dd-commands` names the command only).
   - ICMP `echo`/`echo-reply` keywords (`acl-icmp-echo-only`): the C9300 page only documents ICMP types by number and says echo-reply cannot be filtered on that platform, so the question is set on router R1.
   - SSH = TCP 22 (`acl-ai-ssh-port`, `acl-range-telnet-ssh`).
   - The `(config-ext-nacl)` prompt; only `(config-std-nacl)` appears on a fetched page.
5. **Outbound ACLs and locally generated traffic.** The router guide says outbound ACLs do not filter router-generated traffic. The C9300 guide says router ACLs are enforced on CPU-generated traffic. `acl-outbound-local-traffic` therefore names an ISR 4000 router.
6. **Behaviours from experience, not from a fetched page:**
   - a second `ip access-group ... in` silently replaces the first (`acl-one-per-direction`); the page states only the one-per-direction rule;
   - standard ACL syntax that rejects `tcp` (`acl-standard-number-port`);
   - IOS accepting non-contiguous wildcards (`acl-wildcard-even-hosts`); the overview page confirms them with the even-network example.
7. **Secure Client.** The fetched ASA page lists SSL and IPsec/IKEv2 only. "IKEv1 is not a Secure Client protocol" comes from a search extract (Secure Firewall Threat Defense guide), and L2TP as a wrong option is from knowledge. Split tunnelling was left out (not on the fetched page).
8. **`ipsec-crypto-acl-new-subnet` uses a crypto map** (legacy, IKEv1 by default with `ipsec-isakmp`) to test the "crypto ACL selects the traffic" concept. The exhibit omits the ISAKMP policy and keys on purpose.
