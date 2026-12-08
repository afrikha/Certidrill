# FIX-ccna-bank-routing: report

Scope: `content/ccna/questions/routing/` (231 files: 3a 58, 3b 58, 3c 60, 3d 55). No retired product was found. I recomputed every routing-table exhibit (prefixes, header counts, longest match, AD) and every subnet and wildcard, and all of them are correct. 25 files changed. Ids, objectives, types, difficulty and `status: draft` are unchanged.

## Changed files

- `ccna-3a-dd-destination-next-hop.yaml`: reference title completed to "RFC 4632: Classless Inter-domain Routing (CIDR): ...". Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-host-route-match.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-ipv6-lpm-60.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-lpm-slash19-ranges.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-lpm-slash20-match.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-lpm-slash22.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-m-next-hop-destinations.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-ord-matching-prefixes.yaml`: same RFC 4632 title fix. Source: https://www.rfc-editor.org/rfc/rfc4632
- `ccna-3a-ipv6-link-local-next-hop.yaml`: reference title "OSPF for IPv6" changed to "RFC 5340: OSPF for IPv6". Source: https://www.rfc-editor.org/rfc/rfc5340
- `ccna-3a-m-ipv6-table-statements.yaml`: same RFC 5340 title fix. Source: https://www.rfc-editor.org/rfc/rfc5340
- `ccna-3a-m-commands-route-lookup.yaml`: added the CEF command reference, which documents `show ip cef <address>`, the second correct answer. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipswitch/command/isw-cr-book/isw-s1.html
- `ccna-3b-def-ipv6-link-local.yaml`: "a link-local address is valid on every link" changed to "the same link-local address can exist on every link", which is why the interface is required. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-static-xe.html
- `ccna-3b-def-ipv6-unicast-routing.yaml`: removed the unverified claim from the explanation of option d. It now says `ipv6 enable` is an interface command and does not enable routing. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-static-xe.html
- `ccna-3b-flt-m-valid-backups.yaml`: the IPv6 static guide (an IPv4 question) was replaced by the tech note with the IPv4 floating static example and AD 255. Source: https://www.cisco.com/c/en/us/support/docs/dial-access/floating-static-route/118263-technote-nexthop-00.html
- `ccna-3c-p2p-one-side-only.yaml`: removed the unconfirmed "neighbors reach FULL" from the stem, which now says OSPF does not work correctly over the link. The explanation now rests on Cisco's listed cause, "ip ospf network-type mismatch on the adjacent interfaces", instead of an unverified LSA/SPF mechanism. The answer is unchanged. Source: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13699-29.html
- `ccna-3c-dr-ospfv3-priority.yaml`: the OSPFv2 command reference was replaced by the IPv6 command reference that documents `ipv6 ospf priority` (0-255, default 1). Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-i4.html
- `ccna-3c-p2p-ospfv3-command.yaml`: RFC 5340 was replaced by the command reference that documents `ipv6 ospf network ... point-to-point`. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-i4.html
- `ccna-3c-p2p-ospfv3-neighbor-output.yaml`: removed the "OSPFv3 Router with ID ... (Process ID 1)" header line from the exhibit. That line is not in the documented `show ipv6 ospf neighbor` output. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipv6/command/ipv6-cr-book/ipv6-s4.html
- `ccna-3d-hsrp-tie-ip.yaml`: reference title completed with "[Cisco Catalyst 9500 Series Switches]". Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-12/configuration_guide/ip/b_1712_ip_9500_cg/configuring___hsrp.html
- `ccna-3d-hsrp-track-default.yaml`: same 9500 HSRP title fix. Source: same URL.
- `ccna-3d-m-fhrp-differences.yaml`: same 9500 HSRP title fix. Source: same URL.
- `ccna-3d-rid-stable-loopback.yaml`: removed the "OSPF must calculate a new router ID when the interface goes down" sentence. The C9300 guide states it, but tech note 13688 says the ID changes only on reset or reload. The explanation now rests on loopback preference and stability, with the ID applied after a process restart. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg/configuring_ospf.html and https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13688-16.html
- `ccna-3d-rid-copied-config.yaml`: the OSPF command reference was replaced by the neighbor troubleshooting tech note, which lists duplicate router IDs as a cause of neighbor problems. 23862 is kept. Source: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13699-29.html
- `ccna-3d-vrrp-owner.yaml`: the explanation of option d no longer claims an unverified HSRP restriction. It now says VRRP explicitly allows an address owner. Source: https://www.rfc-editor.org/rfc/rfc5798
- `ccna-3d-vrrp-brief-master.yaml`: in the exhibit, the BACKUP line's Time column went from 0 to 3609. This field is the "calculated time that the master virtual device can be down": 3 × 1000 + (256 − 100) × 1000 / 256 ms. The value does not decide the answer. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipapp_fhrp/command/fhp-cr-book/fhp-s1.html and https://www.rfc-editor.org/rfc/rfc5798

Checks: `content:validate --cert ccna`: 1156 files, 0 problem(s), 0 warning(s) for the bank. The 13 quiz problems it reports are "every chapter with objectives has a quiz", for quiz files that are not written yet, and none comes from this change. `check-quiz ccna`: 10 quiz file(s), 0 problem(s), 0 warning(s). Quizzes 32-34 are not written yet. The only rewritten stem, 3c-p2p-one-side-only, mentions no quiz scenario.

## Not confirmed / left as is

- `ccna-3b-def-two-equal`: kept as is. The gateway-of-last-resort tech note (16448) does state that multiple `ip route 0.0.0.0 0.0.0.0` commands load-balance.
- Modern `show standby brief` header layout: not on the fetched pages. It is kept as the current IOS XE format, and no answer depends on it.
- Pri 0 shown for point-to-point OSPFv3 neighbors in 3c-p2p-ospfv3-neighbor-output: not confirmed and not deciding. Left as is.
- Proxy ARP wording in the interface-only static route explanations: 118263 confirms the per-destination ARP but does not name proxy ARP. The rest follows logically. Left as is.
- The OSPFv3 router ID on an IPv6-only router: the sources conflict, and the bank does not test it.
- The 3609 value assumes milliseconds, consistent with the RFC 5798 formula. The command reference gives no unit, and the value does not decide the answer.
- The "Inconsistent address and mask" error text is not used in the bank. The event order in flt-ord-failover is logical rather than quoted. The layouts of `clear ip route *`, `ip host`, traceroute and `show ip interface brief` are standard and not deciding. All left as is.
- Near-duplicates kept, because they have different objectives or decisions:
  - 3a-host-route-match and 3b-flt-host-does-not-float.
  - 3b def-interface-only-arp, net-fully-specified-ethernet and host-interface-only-ethernet.
  - 3b host-ai-return-path and net-return-route.
  - 3c p2p-command and p2p-ai-priority-zero.
- Same-decision pairs with opposite answers were checked, and each is correct for its stem: 3a ad-ebgp and ad-ibgp, 3a host-route-match and lpm-over-ad.
- Verified and unchanged:
  - RFC 2328 §10.5: the mask is ignored on point-to-point, and hellos go to AllSPFRouters.
  - HSRP MAC formats, group ranges, the default track decrement of 10 and the default preemption setting.
  - VRRPv3 defaults, timers, protocol 112 and FF02::12.
  - OSPF protocol 89, the DUP_RTRID1 message, "Cannot allocate router id", wait = dead, and cost 64 for a T1.
  - The fully specified, self-recursive and resolve-default IPv6 static route behavior.
