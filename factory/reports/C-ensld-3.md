# C-ensld-3 — course ENSLD, chapters 21, 22, 23, 24 (EN only)

Date: 2026-12-22. Four chapters written, all draft; `course.yaml` untouched; no question written.

| Chapter | Objectives | Words (`wc -w`, table markup included) |
| --- | --- | --- |
| 21-campus-high-availability | 2.1.1, 2.1.2, 2.1.3, 2.1.4 | 2194 |
| 22-campus-layer2-stp-convergence | 2.2.1, 2.2.2, 2.2.3 | 2102 |
| 23-poe-wol-layer2-security | 2.2.4, 2.2.5 | 2170 |
| 24-multicampus-topologies-convergence | 2.3.1, 2.3.2, 2.3.6 | 2159 |

## Traps of the profile, checked

| Trap | Result |
| --- | --- |
| FHRP and STP root alignment | Confirmed (Campus HA design guide) |
| StackWise Virtual dual-active detection | Confirmed (Catalyst 9500 17.15 guide): fast hello and enhanced PAgP; the former active switch goes into recovery |
| NSF needs graceful restart from neighbors, NSR does not | Confirmed (Catalyst 9500 NSF/SSO 17.15, OSPF NSR 17.7). Added: BGP graceful restart takes precedence over NSR |
| BFD timers vs CPU | **Made more precise.** Cisco says BFD is *less* CPU-intensive than reduced IGP timers; the limit is the platform minimum, higher on redundant systems (250 or 750 ms x 3), and the interplay with a switchover. Taught that way |
| Looped, loop-free, routed access; triangles not squares | Confirmed (Campus HA guide, Borderless Campus guide). The guide calls triangles "only a recommendation": said in chapter 24 |
| MST vs Rapid PVST+ | Confirmed with platform limits. Added: the Catalyst 9300 data sheet gives the same virtual port limit for both, so MST does not replace pruning |
| PoE budget | Confirmed (Catalyst 9300 data sheet) |
| WoL with 802.1X and directed broadcast | Confirmed (Catalyst 9300 802.1X 17.18 guide, WoL tech note). Added: PortFast is required |

"Summarization black holes" is only mentioned in chapter 24 (Layer 3 link in the distribution pair); it belongs to chapter 25.

## Sources

Read with WebFetch unless marked. PDF pages: WebFetch saved the file, text extracted locally with `pdftotext`.

- Campus Network for High Availability Design Guide (PDF); Routed Access Layer using EIGRP or OSPF System Assurance Guide (PDF); Borderless Campus 1.0 Design Guide (PDF): the parts used, found by keyword.
- Campus LAN and Wireless LAN Solution Design Guide and SD-Access Solution Design Guide (partly: long pages, end not read).
- Catalyst 9500: StackWise Virtual (17.15, 17.9), NSF with SSO (17.15), OSPF NSR (17.7), BFD (17.12), STP (17.18), OSPF and EIGRP (17.17), Protocol-Independent Features (17.15), OSPFv2 LFA (17.16), EIGRP LFA (17.10), Link Debounce (17.13).
- StackWise Virtual white paper; StackPower white paper; Catalyst 9300 data sheet; 90 W UPOE+ deployment guide.
- Catalyst 9300: PoE (17.11), perpetual and fast PoE (17.12), 802.1X (17.18), IP Source Guard (17.12), port-based traffic control (17.17).
- Tech notes: Wake-on-LAN across VLANs, REP on Catalyst 9000, MST on Catalyst 9000. IOS XE 17.x BGP IPv6 NSR; CEF load-balancing scheme.
- RFC 5882, RFC 5286.
- Search excerpts only (page not read): GLBP on Catalyst 9000, UDLD timers, port security, DAI, DHCP snooping, private VLANs, MACsec, `power inline port priority`, carrier delay, vPC, ARP and MAC aging defaults (HSRP tech note), double tagging, EIGRP variance.

No page refused access.

## Doubts

- **Old measurements.** 60–200 ms, 800–900 ms and 1.8 s come from Cisco guides of 2008 on Catalyst 4500 and 6500. No newer published figures found; the chapters attribute them to Cisco's guides, without the date.
- **HSRP and NSF/SSO**: "not supported" is the wording of the Catalyst 9500 guide; other platforms document SSO-aware HSRP.
- **OSPF NSR on a StackWise Virtual pair** (worked example, chapter 21): the NSR page speaks of redundant route processors and does not name StackWise Virtual. The example infers it, because the fixed Catalyst 9500 has no other form of redundancy. To be reviewed.
- **MST instances**: 64 (Catalyst 9500 guide), 65 (Catalyst 9300 guide, ENCOR chapter 32), 16 (MST tech note). Chapter 22 quotes the 9500 value.
- **OSPF maximum paths**: 16 by default in the OSPF 17.17 page, 4 for most protocols in Protocol-Independent Features. No default is taught, only the hardware limit of 16.
- **EIGRP LFA and ECMP**: the page both excludes ECMP and describes a selection among LFAs for ECMP; the chapter follows the restriction.
- **Carrier delay**: 2 s by default in the Catalyst 9600 command reference, 0 ms on the switches of the routed access guide. No default is taught.
- **Fast PoE delay**: 10–15 s and 15–20 s on the same page; no figure in the chapter.
- **UPOE at the device**: 51 W (deployment guide, used) or 54.4 W (UPOE+ white paper).
- The 50 percent rule for two shared paths and "a few dozen VLANs" for Rapid PVST+ are design arithmetic and judgment, not Cisco limits.
