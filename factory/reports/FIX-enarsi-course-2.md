# FIX-enarsi-course-2 — correction pass, ENARSI chapters 17, 18, 19, 21, 22, 23, 31, 32 and their quizzes (part 2 of 3)

I read the Decisions, the enarsi rows of Runs, and every Review / FIX note in `factory/cisco4-pipeline.md`. I also read C-enarsi-2, 3 and 4, QZ-enarsi-17/18/19/21/22/23/31/32, the chapter remarks in Q-enarsi-1d, 2a, 2b, 2c, 3a and 3b, and FIX-enarsi-bank-layer3, vpn and security.

- 8 chapter files changed. Quiz files and bank questions are unchanged. No file was created or deleted, and no other part's files were touched.
- Checks (2026-12-15):
  - `npm run -s content:validate -- --cert enarsi`: 684 files, 0 problem(s), 0 warning(s). Course: 0 problems. Quizzes: 0 problems, 0 warnings.
  - `npx tsx factory/check-cert.ts enarsi <8 chapters>`: course problems (your chapters) 0, all chapters 0.
  - `npx tsx factory/check-quiz.ts enarsi`: 22 files, 0 problem(s), 0 warning(s).

## Changed files

- `17-ospf-types-path-preference.en.md`: three places now say that an NSSA, like a stub area, cannot be a virtual-link transit area: the area-type bullets, the virtual-link bullets and the key points. RFC 3101 says NSSAs "may not be used as a transit area". Source: https://www.rfc-editor.org/rfc/rfc3101.txt
- `18-bgp-neighbors-route-reflectors.en.md`:
  - **asdot example.** The invalid `1.169031` is replaced by 234567 = 3 × 65536 + 37959 = `3.37959`. The text says the low part is 0-65535 (the guide gives the asdot range 1.0-65535.65535). The regex sample is now `3\.37959`, and `clear ip bgp *` is named as the guide's hard reset. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-4byte-asn.html
  - **Activate trap.** It no longer says that an unactivated neighbor "reaches Established". It now says that a neighbor not activated in a family exchanges no prefix in that family, even if its session is up for another family. It adds Cisco's notes that `no bgp default ipv4-unicast` must come before `remote-as` and that "existing neighbor configurations are not affected".
  - **IPv6-neighbor row.** The table row "IPv6-address neighbor not activated under IPv4 unicast" is confirmed by the guide's section on IPv6 neighbor activation (since 12.2(33)SRE4), so it is kept. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-basic-net-0.html
  - **Show commands kept.** `show bgp ipv6 unicast summary` is confirmed on https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-s1.html. `show bgp vpnv4 unicast vrf <name>` is confirmed on tech note 220921. Both are kept.
- `19-bgp-path-selection-policies.en.md`:
  - **ge = le row.** The prefix-list row `ge 24 le 24` is removed, because Cisco's formula does not confirm ge = le. It is replaced by two documented forms: `ge 24`, which runs to /32 per the `ip prefix-list` reference, and `ge 24 le 28`. Sources: https://www.cisco.com/en/US/docs/ios/iproute_bgp/command/reference/irg_bgp2.html (FIX-bank layer3 reading) and the ge-only rule quoted in QZ-enarsi-19.
  - **Attribute table.** LOCAL_PREF is no longer listed as "well-known discretionary". It has its own row: well-known, required in updates to iBGP peers and never sent to eBGP peers. ATOMIC_AGGREGATE stays discretionary. Source: https://www.rfc-editor.org/rfc/rfc4271.txt (sections 5 and 5.1.5)
- `21-mpls-l3vpn.en.md`:
  - **Reserved labels.** "4 to 15 reserved" now reads "labels 0 to 15 are reserved for special uses", following RFC 7274 (FIX-bank vpn).
  - **`mpls ip` default.** "LDP is enabled globally by default" is now "MPLS forwarding (`mpls ip`) is enabled globally by default". The LDP guide says exactly that. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-overview.html
  - **`No Label` row.** The whole label stack is removed, so VPN traffic in the core loses its VPN label (QZ-enarsi-21 note).
  - **LDP features table.** A 4-row table was added, because the 2a bank questions test these features and the chapter did not teach them:
    - `mpls ldp autoconfig [area]` and `no mpls ldp igp autoconfig`;
    - `mpls ldp sync`: max metric until LDP is synchronized, OSPF and IS-IS only;
    - `mpls ldp session protection`, stating both default durations: indefinite in the configuration guide, 86400 s in the command reference;
    - `no mpls ip propagate-ttl [forwarded | local]`.

    Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-autoconfig.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-igp-synch.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-sessn-prot.html, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m2.html, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m1.html
  - **Parallel links.** One session per pair of LSRs, one hello adjacency per link, and the session ends with its last adjacency. QZ-21 Q6 relies on this. Source: https://www.rfc-editor.org/rfc/rfc5036.txt (sections 1.2 and 2.5.5)
  - **ECMP.** One local label with one outgoing label per next hop. QZ-21 Q7 relies on this. The sentence is written as a consequence of what the chapter already teaches: per-prefix local binding, outgoing label from the IGP next hop.
- `22-dmvpn-mgre-nhrp.en.md`:
  - **Tunnel bandwidth.** The default is no longer stated as a single 9 kbps. The chapter now gives the DMVPN guide's 9 kbps and the `BW 100 Kbit/sec` that a GRE tunnel shows in the interface command reference, and says to set 1000 or more. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/interface/command/ir-cr-book/ir-t2.html
  - **Network ID.** It stays local and need not match. The text adds the guides' recommendation to use the same ID everywhere: the NHRP guide says both. This settles the "contradiction" FIX-bank vpn logged. The change is in the table, the exam trap and the key points.
  - **Holdtime.** The chapter still sets no default, and now says that Cisco pages give 7200, 600 or 2400 s, so configure it. The command reference says 7200. The 17.x NHRP guide says 7200, then 600 (2400 before 16.2.1).
  - **`ip nhrp map multicast dynamic`.** The default is stated as contradictory: enabled since 16.3 per the DMVPN guide, not enabled per the command reference.

  Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_config-nhrp-0.html, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr/command/ipaddr-cr-book/ipaddr-i4.html, DMVPN guide above.
- `23-dmvpn-ipsec-spoke-to-spoke.en.md`:
  - **Phase 3 cause.** "`ip nhrp shortcut` missing on the spoke" became "`no ip nhrp shortcut` configured on the spoke". The chapter adds a sentence and key-point wording that `ip nhrp shortcut` is enabled by default since IOS XE 16.6.2 (command reference), and that `ip nhrp redirect` is disabled by default.
  - **`ip nhrp map multicast dynamic`.** The default is stated as contradictory in the table and in the key points.
  - **EIGRP bandwidth.** "Defaults to 9 kbps" is replaced by the two documented values.
  - **IKEv2 smart-defaults row.** It now states the guide's own conflict: the rule says transport, the sample output shows `Tunnel`. It tells the reader to configure `mode transport`. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html
  - **UDP 4500 row.** "Spokes behind NAT fail after IKE" is corrected. Once NAT is detected, IKE itself and ESP move to UDP 4500, so the negotiation stops after the first exchange on UDP 500. This is the same error as the SCOR ch13 note. Source: https://www.rfc-editor.org/rfc/rfc7296.txt (section 2.23)
  - **Kept as is.** The network-ID exam trap already matches the guides: local, same value recommended. The "phase 1 retransmitted every 10 seconds" row is confirmed on tech note 111976.

  Sources: ipaddr-i4, DMVPN guide, https://www.cisco.com/c/en/us/support/docs/security/dynamic-multipoint-vpn-dmvpn/111976-dmvpn-troubleshoot-00.html
- `31-aaa.en.md`:
  - **Mixed-source example.** It is reworded to what the page says. EXEC authorization using RADIUS fails for a locally authenticated user, because no RADIUS data was saved. The list then uses the local database to find an autocommand, and with none the user becomes the EXEC user. "Once the servers answer again" is removed. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html
  - **`config-commands` row.** It is now attributed to the IOS XE 17 configuration guide: command authorization covers global configuration commands, and `no aaa authorization config-commands` stops it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
  - **TACACS+ protection.** The table and the key points now say "packet body protected with the key (Cisco: encrypted; RFC 8907: obfuscated)". Source: https://www.rfc-editor.org/rfc/rfc8907.txt
  - **RADIUS ports.** They are unchanged: the chapter already states both values. RFC 2865 gives 1812 and RFC 2866 gives 1813, with 1645 and 1646 as the old ports; both RFCs were fetched this time. The 250 method-list limit is confirmed on the authentication page.
- `32-acls-ipv6-filters-urpf.en.md`: **not changed.** The IPv6 implicit ND permits are already given as platform-dependent, with the command reference against the ASR 1000 per the XE 17 guide. The exam trap and the `EDGE6-IN` example permit ND explicitly, so nothing depends on the platform.

## Quizzes and bank

- No quiz needed a change. Every quiz answer checked against the changed facts still holds:
  - QZ-17 Q10 (stub transit area);
  - QZ-19 (no ge = le);
  - QZ-21 Q6, Q7 and Q10, now taught by the chapter;
  - QZ-22 (holdtime and network ID written out in the exhibits);
  - QZ-23 (stems state that the spokes have `ip nhrp shortcut`);
  - QZ-31 (no RADIUS port, config-commands or mixed-source answer);
  - QZ-32 (explicit ND permits).
- No bank question became wrong because of these chapter fixes, so none was changed. The bank had already dropped ge = le, the 9 kbps answer and the network-ID dependency (FIX-enarsi-bank-*).

## Not confirmed / left as is

- **NHRP holdtime default:** I could not settle it. The command reference says 7200, and the 17.x NHRP guide says 7200 in one place and 600 (2400 before 16.2.1) in another. The chapters give no single value, and questions must stay off it.
- **`aaa authorization config-commands` in the Security command reference:** WebFetch cut the entry off. The "disabled by default" wording that Q-enarsi-3a reported was not reread. Ch31 follows the configuration guide and names it.
- **LDP session-protection duration:** the guide says indefinite and the command reference says 86400 s. Ch21 states both.
- **VPN label allocation mode:** per the command reference, per-prefix is the default except for connected and aggregate routes on the Cisco 6500 (per-VRF), and the Catalyst 9000 guide supports per-VRF only (Q-enarsi-2b). Neither chapter 21 nor 22 states a default, so there was nothing to fix.
- **ECMP LFIB (QZ-21 Q7):** the `show mpls forwarding-table` command-reference entry (mp-s2) was cut off by WebFetch, so the multi-line output was not seen again. The ch21 sentence is derived from facts the chapter already teaches.
- **`remove-private-as` "since IOS XE 3.1S" (ch18):** the command reference dates the behaviour from 15.1(2)T, with XE 3.1S as the integration release. I kept it, as QZ-18 rated it harmless.
- **Ch32: "a second `ip access-group` replaces the first" and "`established` = ACK or RST":** still not quoted on a fetched page (FIX-bank security). Both are kept, because they are standard IOS behaviour and the bank relies on them.
- **Word counts (wc, whole file):** 17 = 2,100; 18 = 2,231; 19 = 1,969; 21 = 2,293; 22 = 1,956; 23 = 2,740; 31 = 2,065; 32 = 2,182. Chapters 21 and 23 are over the 2,200 target. In 23 the excess comes mostly from the code and output blocks, and it was already 2,615 before this pass.
