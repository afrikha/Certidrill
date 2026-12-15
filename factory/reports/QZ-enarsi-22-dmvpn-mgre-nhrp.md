# QZ-enarsi-22-dmvpn-mgre-nhrp — report

File: `content/enarsi/quizzes/22-dmvpn-mgre-nhrp.yaml`, 10 questions (6 single, 3 multi, 1 ordering), English only. `npx tsx factory/check-quiz.ts enarsi 22-dmvpn-mgre-nhrp`: 0 problem(s), 0 warning(s). I ran it again after reading the quiz as a candidate.

| Pos | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.3.1 | 1 | single | Default GRE tunnel IP MTU on a 1500-byte path, no key: 1476 (24 bytes of overhead) |
| 2 | 2.3.2 | 1 | single | NHRP maps a tunnel address to an NBMA address (ARP-like) |
| 3 | 2.3.2 | 2 | single | `show dmvpn` on a spoke: the hub entry is S (from `ip nhrp map`), the spoke-to-spoke entry is D |
| 4 | 2.3.1 | 2 | single | Hub edge ACL with no IPsec yet: `permit gre`. NHRP and EIGRP travel inside GRE |
| 5 | 2.3.2 | 2 | single | Hub `show ip nhrp`: the NBMA address is the outer GRE destination; registered = created by registration; dynamic entries expire; /32 always |
| 6 | 2.3.1 | 3 | ordering | EIGRP hello from an mGRE spoke: outer unicast IPv4 (protocol 47) to the hub NBMA address, GRE with the key, inner IPv4 to 224.0.0.10 (protocol 88), hello |
| 7 | 2.3.2 | 3 | single | The spoke has a static map and a multicast map but no `ip nhrp nhs`, so it never registers, and the hub has no entry and no multicast replication for it |
| 8 | 2.3.1 | 3 | multi (2 of 5) | Recursive routing on a phase 1 spoke: a /32 static route to the hub NBMA address (longest match), or stop advertising the hub NBMA subnet. Traps: a static /24 with AD 200 against EIGRP 90; a default route with an exit interface |
| 9 | 2.3.1 | 3 | multi (3 of 6) | Rebuilt hub: tunnel source, tunnel key and the correct authentication string are needed. Not needed: NHS on the hub, per-spoke maps, matching holdtime |
| 10 | 2.3.2 | 3 | multi (2 of 5) | The new spoke has two faults: a swapped `ip nhrp map` and a missing `tunnel mode gre multipoint` (a p2p tunnel without a destination). A tunnel destination would make it a phase 1 spoke |

I read all 18 mock-exam questions of 2.3.1 and 2.3.2, and skimmed the stems of 2.3.3–2.3.5, first. The quiz keeps their correct answers out of its own correct answers: NHS set to the NBMA address, missing multicast map, tunnel key mismatch, unique flag, keepalives, MTU/MSS, bandwidth, same subnet, holdtime of the responder, phases dragdrop, and the messages dragdrop. The swapped `ip nhrp map` is only a wrong option in the bank; here it is one of the two correct answers of question 10.

## Sources fetched (2026-12-15)

- Security and VPN Configuration Guide, IOS XE 17.x, Dynamic Multipoint VPN (m_sec-conn-dmvpn-dmvpn-0). Used: the `show dmvpn` layout with S and D entries; the tunnel key must be the same on all routers; `ip nhrp map multicast dynamic` "automatically add[s] spoke routers to the multicast NHRP mappings"; the holdtime is "advertised as valid"; the hub configuration stays constant.
- IP Addressing Configuration Guide, IOS XE 17.x, Configuring NHRP (m_config-nhrp-0). Used: the ARP-like role, the `show ip nhrp` layout and flags (registered, unique), the /32 mask, dynamic entries age out, NHRP packets are carried in GRE.
- IP Addressing Services Command Reference (ipaddr-i4). Used: `ip nhrp map ip-address nbma-address`; `ip nhrp authentication` (must share the same string); `ip nhrp nhs`; `ip nhrp registration timeout`.
- Tech notes: 25885 (GRE adds 24 bytes, tunnel MTU 1476); 22327 (`%TUN-5-RECURDOWN` log layout and the more specific /32 static route fix); 118361 (p2p is the default tunnel type and needs a routable destination; mGRE state depends on the tunnel source); 111976 (no fact used in the end).
- 12.4 "Implementing Tunnels" guide: "keep the control-plane routing separate from the tunnel routing". I read it but do not cite it (old release).
- IOS XE 17.x IP Access List Overview: the `gre` protocol keyword, protocol numbers 0–255, the implicit deny, and inbound ACLs that filter traffic to the device.
- RFC 2784 (protocol 47; delivery header, then GRE header, then payload); RFC 2890 (Key field); RFC 2332 (error code 11, Authentication Failure); RFC 7868 (224.0.0.10, protocol 88).

## Doubts and unverified points

- **Q7: no NHS means no registration.** No fetched Cisco page says in so many words that a spoke without `ip nhrp nhs` sends no registration. The answer rests on RFC 2332 (a registration is sent to an NHS), the DMVPN guide (`ip nhrp nhs` "configures the hub router as the NHRP next-hop server") and the chapter. The stem says "never form a working EIGRP adjacency" on purpose: R1 might list R4 for a moment from its hellos before the unicast exchange fails, and I did not check this.
- **Q9: hub without an authentication string.** No fetched page says whether a hub with no string accepts registrations that carry one. So the rebuilt hub has a mistyped string (DMVPN01) rather than none, and the answer depends only on "all routers must share the same string".
- **Q9/Q10: key or no key.** "Keyless hub against spokes with key 100 is a mismatch" is not stated in words. I avoided it: every router in the exhibits has `tunnel key 100` except the rebuilt hub, where the key is one of the commands to add (the DMVPN guide: the same value on all hubs and spokes).
- **Q8: recursive routing.** The log layout comes from tech note 22327, which shows a point-to-point GRE tunnel, so the spoke is a phase 1 spoke with `tunnel destination`. Whether mGRE tunnels log `%TUN-5-RECURDOWN` is not documented on the pages I fetched, so no question uses that. Option d (remove `network 192.0.2.0` on the hub) applies the guide's advice to keep the control-plane routing separate from the tunnel routing. Tech note 22327 itself shows only the static route fix.
- **Contested defaults, avoided.** No answer depends on the holdtime default (the NHRP guide now says 7200 s; earlier reports logged 600 and 2400), the `ip nhrp map multicast dynamic` or `network-id` defaults (both written out in the exhibits), the network ID having to match (it is 1 everywhere), or the `ip nhrp shortcut` default.
- **Chapter 22.** Nothing used here contradicts it. One note for FIX-course: the NHRP configuration guide now gives a default advertised holdtime of 7200 s, which adds to the contradiction already logged. The chapter rightly states no default.
- **Mock bank.** No question of 2.3.1 or 2.3.2 looked wrong on reading.
