# C-encor-4 — course report (2026-12-08)

## Output
- `content/encor/course/chapters/35-ebgp.en.md` (3.2.3, about 2,050 words with code)
- `content/encor/course/chapters/36-pbr-nat.en.md` (3.2.4, 3.3.2, about 1,930 words)
- `content/encor/course/chapters/37-ntp-ptp.en.md` (3.3.1, about 2,040 words)
- `content/encor/course/chapters/38-fhrp.en.md` (3.3.3, about 1,870 words)
- English only, no `.fr.md`. No questions written (COURSE task).
- Checks: `npx tsx factory/check-cert.ts encor 35-ebgp 36-pbr-nat 37-ntp-ptp 38-fhrp` → 0 problems (all chapters: 0). `npm run content:validate -- --cert encor --course --chapters ...` → 0 problem(s), 47/47 objectives covered.

## Sources fetched (WebFetch, 2026-12-08)
- BGP: tech note 13753-25 "BGP Best Path Selection Algorithm" (13 steps, LOCAL_PREF 100, missing MED = 0, always-compare-med, router ID, oldest path); Catalyst 9300 17.15 "Configuring BGP" (keepalive 60 / holdtime 180, weight 0 / 32768, AD 20 / 200, command syntax); IOS XE 17.x "BGP 4" (TCP 179, address-family / activate / network / `no bgp default ipv4-unicast`, router ID, states); tech note 218027 "Troubleshoot BGP Basic Issues" (IOS XE `show ip bgp all summary` layout, NOTIFICATION and BADAUTH syslog lines, disable-connected-check, ebgp-multihop, update-source, weight 40000 example); tech note 220604 (state descriptions); tech note 26634 "BGP Case Studies" (`show ip bgp` layout, AS_PATH loop prevention, eBGP next hop); tech note 19345 "BGP routes that do not advertise" (exact route needed for `network ... mask`, `% Network not in table`); RFC 4271 (message types, holdtime 0 or ≥ 3 s, ORIGIN values, LOCAL_PREF iBGP only, MED not propagated).
- PBR: IOS XE 17.x "Policy-Based Routing" (inbound, local PBR, permit/deny semantics, match clauses); Catalyst 9300 17.9 "Protocol-Independent Features" (one route map per interface, adjacent next hop, set interface / default next-hop / default interface not supported, NAT and PBR not on the same interface, verification commands); tech note 47121 "PBR with next-hop commands" (set ip next-hop vs set ip default next-hop order, default route not explicit, `debug ip policy` line endings).
- NAT: IOS XE 17.x "Configuring NAT for IP Address Conservation" (terms, syntax, 24 h timeout, pool exhaustion → drop + ICMP host unreachable, ACL warning); C9000 NAT guide (interface overload syntax, `clear ip nat translation *`, restrictions); tech note 8605-13 (`show ip nat translations`, `show ip nat statistics`, `debug ip nat` layouts; route checked before translation); tech note 13772-12 (translation rows with protocol and ports).
- NTP: C9000 NTP guide (UDP 123, version 4 default, stratum 15 limit, auth commands, disabled on interfaces by default); IOS XE 17.x System Management "Network Time Protocol" (sync rules, `ntp master` caution, access-group order, poll 64/1024 s, receiver-side authentication, `Clock is synchronized, stratum 8, reference is 127.127.1.1`); IOS basic system management command reference (`ntp master` default stratum 8, range 1-15); tech note 220303 (`show ntp associations` layout, `*`, `#`, `~`, reach 377).
- PTP: Catalyst 9300 17.17 "Configuring Precision Time Protocol" (clock types, BMCA order, defaults 128 / domain 0, message classes, two-step only, L2/L3 IPv4 multicast, modes, `show ptp clock` sample, system clock not synced with PTP).
- FHRP: C9000 FHRP guide "HSRP" (defaults, v1/v2 not interoperable, IPv6 range, track default 10, MHSRP); IOS XE 17.x Network Services "Configuring HSRP" (states, v2 ranges, UDP 1985, election, syntax for track/MD5/timers msec/preempt delay, `show standby` and `show standby brief` samples); IOS XE 17.x "VRRPv3 Protocol Support" (syntax, defaults, no authentication, VRRPv2 unavailable with v3, `vrrpv2`, owner mode); Catalyst 9500 17.3 "VRRPv3: Object Tracking Integration" (`track 1 decrement 20`, `show vrrp` sample); RFC 5798 (224.0.0.18, protocol 112, priorities, preempt default, timers, MACs, no authentication).

## Facts not confirmed on a fetched page (please review)
- NAT order of operations for outside-to-inside (NAT before routing) and the inbound ACL position: cited to tech note 6209-5, which C-ccna-5 fetched but I did not re-fetch.
- `DSW1(config-track)#` prompt after `track 1 interface ... line-protocol` (prompt not shown on the fetched pages).
- `ntp server 192.0.2.10 key 10 prefer` keyword order; `ntp access-group` type descriptions (only the names and the "first match" rule were read; the command reference and the configuration guide list the order slightly differently, the chapter uses the configuration guide's order peer, serve, serve-only, query-only).
- PTP: "lower value wins at each BMCA step", the offset / mean-path-delay derivation from the four timestamps (described without formula), "Steps Removed 1 = one path from the grandmaster", and gPTP as the TSN profile come from IEEE 1588 / 802.1AS knowledge, not a fetched page. The 17.17 page gives the PTP domain CLI range as 4-127 while stating default 0 (page inconsistent); the chapter shows no `ptp domain` command.
- BGP: `Idle (Admin)` for a shut neighbor seen only in search excerpts of command references; "holdtime is the smaller of the two OPEN values" not stated (left out). `show ip bgp` legend lines omitted on purpose (only the old IOS legend was seen); column spacing of the exhibits is approximate.
- HSRP v2 `show standby` header and `(v2 default)` text not seen, so the exhibit uses a version 1 group. `show standby brief` legend lines ("P indicates configured to preempt") omitted. HSRP MD5 / preempt delay lines in `show standby` not shown (not seen).
- NAT per-protocol default timeouts differ between the router guide (UDP 300 s, TCP 7440 s in the extract) and the C9000 guide (TCP 24 h, UDP 5 min, ICMP 1 min): only "simple entries 24 h" is taught.
- `show ip nat statistics` pool `misses` counter meaning not stated in the chapter (only "allocated 100 %" is interpreted).

## Notes
- `course.yaml` references for these chapters remain `[]` (not my file); candidate references are the Cisco pages above.
- Example AS numbers are private (65001-65030, 64999); addresses are documentation or RFC 1918 ranges.
