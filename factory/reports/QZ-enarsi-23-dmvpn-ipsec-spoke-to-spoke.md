# QZ-enarsi-23-dmvpn-ipsec-spoke-to-spoke — report

File: `content/enarsi/quizzes/23-dmvpn-ipsec-spoke-to-spoke.yaml`, 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts enarsi 23-dmvpn-ipsec-spoke-to-spoke` gives 0 problem(s) and 0 warning(s), both before and after the candidate reread.

| Pos | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.3.3 | 1 | single | Proxy identities `/47/` between the NBMA addresses: tunnel protection encrypts all GRE, with no crypto ACL |
| 2 | 2.3.4 | 1 | single | No EIGRP adjacency between spokes: a spoke sends multicast only to its multicast mapping (the hub) |
| 3 | 2.3.5 | 1 | single | `clear dmvpn session interface tunnel 0` clears dynamic sessions only (`static` also clears the hub session) |
| 4 | 2.3.3 | 2 | single | Ping works, the spoke retransmits main mode, the hub receives nothing: UDP 500 filtered (not a PSK or policy mismatch) |
| 5 | 2.3.4 | 2 | single | BGP listen range /25 does not cover spoke 10.0.0.140 (limit 3/100 is not the cause) |
| 6 | 2.3.3 | 3 | single | Cisco's DMVPN peer-authentication recommendation: certificates instead of a wildcard PSK, with DHCP spokes and spoke-to-spoke kept |
| 7 | 2.3.5 | 3 | dragdrop | Five hub configurations (split horizon, next-hop-self, summary, redirect): direct, through the hub, or no route |
| 8 | 2.3.4 | 3 | ordering | New spoke: IKE/IPsec SAs, NHRP registration and dynamic multicast mapping, EIGRP adjacency, update |
| 9 | 2.3.3 | 3 | multi (3 of 6) | Filter toward a spoke: UDP 500, ESP, UDP 4500 (NAT peers); not GRE 47, AH or TCP 179 |
| 10 | 2.3.5 | 3 | multi (2 of 5) | Phase 3 without a summary: the shortcut is a next-hop override on the identical EIGRP route (no H route); it falls back to the hub when it expires |

I read the 27 mock-exam questions of 2.3.3, 2.3.4 and 2.3.5 (`content/enarsi/questions/vpn/enarsi-2c-*`) first. I also read `enarsi-2c-mgre-gre-keepalive` (2.3.1) and dropped a planned DPD question because of it. A planned PSK-mismatch question (MM_KEY_EXCH) was too close to `ipsec-isakmp-hash-mismatch`, and became question 4 (UDP 500). No quiz answer repeats a mock decision. Some mock decisions do appear as distractors: a hub-only key in question 6 and `no ip next-hop-self` on a phase 3 hub in question 10.

## Sources fetched (2026-12-15, WebFetch; curl gets "Access Denied" from www.cisco.com)

- IOS XE 17.x Security and VPN guide: Dynamic Multipoint VPN; Configuring Internet Key Exchange Version 2; Configuring Internet Key Exchange for IPsec VPNs (not cited); DMVPN Dynamic Tunnels Between Spokes Behind a NAT Device (not cited).
- IOS XE 17.x IP Addressing guide: Configuring NHRP; Shortcut Switching Enhancements for NHRP in DMVPN Networks.
- IOS XE 17.x IP Routing guide: BGP Dynamic Neighbors.
- IP Addressing Services command reference ipaddr-i4: `ip nhrp holdtime`, `registration`, `redirect`, `shortcut`, `map multicast` and `map multicast dynamic`.
- EIGRP command reference I–R: `ip next-hop-self eigrp`, `ip split-horizon eigrp`.
- Tech note 111976 "Troubleshoot DMVPN Issues" (updated 20 July 2026).
- RFC 7296 (IKEv2, sections 2 and 2.23) and RFC 3948 (not cited).

Exhibits:
- Question 1 copies the `show crypto ipsec sa` ident and #pkts lines of tech note 111976.
- Question 5 copies the `show ip bgp summary` lines of the BGP Dynamic Neighbors guide, which match chapter 23. The lines between the table-version line and the neighbor table are left out: the exhibit is titled "(extract)".
- Other phase 3 outputs (`%` overrides, `show dmvpn` with T1/T2 attributes) are described in prose. WebFetch would not give me their exact layout.

## Doubts and unverified points

- **`ip nhrp shortcut` default** (already in the FIX notes): the command reference says it has been enabled by default since IOS XE 16.6.2. The shortcut page says the default depends on multipoint versus point-to-point. Questions 7 and 10 state that every spoke has `ip nhrp shortcut`, so no answer depends on the default. Chapter 23 still lists "`ip nhrp shortcut` missing on the spoke" as a phase 3 failure cause. The FIX-course pass should reword it.
- **`ip nhrp map multicast dynamic` default**: the command reference says "not enabled". The DMVPN guide and the tech note say it has been enabled by default since 16.3. Question 8 configures it explicitly.
- **NAT traversal ports**: RFC 7296 says an initiator may use UDP 4500 even without NAT. Question 9 therefore puts spokes behind NAT in the stem, so that UDP 4500 is needed whatever the initiator does. It does not claim that UDP 4500 is never used without NAT. No fetched Cisco page names port 4500.
- **Protocol numbers**: GRE is 47 and AH is 51 (questions 1 and 9). These are standard values, but no fetched page states them in words. The tech note shows `/47/` in the GRE proxy identities and gives ESP as IP protocol 50.
- **Routing adjacencies only hub-to-spoke** (question 2; distractor in question 8): no fetched page says this in one sentence. The answer is derived from the `ip nhrp map multicast` usage text: multicast goes only to the NBMA addresses that are configured, and a spoke has only the hub's.
- **Next-hop override** (question 10): the shortcut page says that NHRP uses an override instead of an NHRP route when the route is identical to a route owned by another protocol. The return to the EIGRP next hop after the shortcut expires is inferred from that page and from the teardown of idle tunnels. No page shows this step by step.
- **Event order in question 8**: the IKE → registration → adjacency order follows the tech note's bottom-up workflow (IKE and IPsec before NHRP registration) and the dynamic multicast mapping that registration creates. The hub may receive R5's hellos before registration. That is why the step "become neighbors" requires hellos in both directions.
- **DPD**: the IKEv2 page says DPD is disabled by default and gives the syntax `dpd interval retry-interval {on-demand | periodic}`. It does not explain the difference between on-demand and periodic. No quiz question uses DPD, because `enarsi-2c-mgre-gre-keepalive` covers it.
- **Choice among PSKs**: no Cisco page says which key wins when a wildcard key and a more specific key both match a peer. A planned question was dropped.

The fetched pages do not contradict any chapter 23 statement used in the quiz. The only exception is the `ip nhrp shortcut` default above, which is already logged.
