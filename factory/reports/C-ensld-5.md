# C-ensld-5: ENSLD course chapters 32, 33, 34, 35 (English only)

Status: draft, four chapters written, each under 2,200 words (`wc -w`). `factory/check-cert.ts` and `content:validate`: 0 problems in these four chapters on 2026-12-22 (problems shown for "all chapters" belong to chapters not written yet or written by other tasks).

## Sources read (2026-12-22)

- **32**: IOS XE 17.x Security and VPN guide (GET VPN, GET VPN G-IKEv2, resiliency and 8K GM scale, DMVPN, per-tunnel QoS, BFD on DMVPN, IPsec VTI); NHRP shortcut switching guide (XE 16.12); tech note 25885 (MTU, GRE, IPsec); tech note 41940 (DMVPN dual hub); WAN Design Summary CVD (March 2017).
- **33**: WAN Design Summary and IWAN Design Guide CVDs (March 2017); tech notes 13762, 217964, 118263; IOS XE 17.x BGP neighbor sessions, BFD and object tracking pages; Reliable Static Routing Backup (12.2SX PDF); RFC 4116, RFC 3704; AWS Direct Connect resiliency toolkit and Well-Architected REL02-BP02; Microsoft Learn ExpressRoute high availability, disaster recovery and VPN backup pages.
- **34, 35**: Cisco Catalyst SD-WAN Design Guide (updated August 2024); Recommended Computing Resources (updated December 2026); ENSDWI chapters of this repository for consistency (multicast, sizing).

## Traps of the profile, checked

| Trap | Result |
|---|---|
| DMVPN phases | Confirmed (NHRP shortcut switching guide): phase 3 allows summaries, phase 2 needs the remote spoke as next hop |
| GET VPN header preservation, private WAN | Confirmed (GET VPN guide): "applicable only when the WAN network acts as a private network"; no NAT after encryption (CVD) |
| GRE over IPsec MTU | Confirmed (25885): 1,476 for GRE; at most 1,440 (transport) or 1,420 (tunnel) with IPsec; 1,400 recommended. MSS 1,360 from the DMVPN guide |
| Two providers without path diversity | Confirmed in principle by AWS REL02-BP02 ("separate physical paths"), the Direct Connect models and the ExpressRoute page. No Cisco page found that names ducts, building entries or power feeds: that checklist is general engineering practice |
| Return path | Confirmed (217964 transit AS, RFC 4116 addressing, RFC 3704 reverse path filtering, ExpressRoute asymmetry) |
| SD-WAN control redundancy, TLOCs, hub-and-spoke vs mesh | Confirmed (design guide): a Manager cluster doesn't replace a standby at another site |
| L3VPN vs L2VPN responsibility | Not taught here (chapter 31) |

No trap had to be corrected.

## Doubts and deviations

1. The SD-WAN Design Guide is based on Manager 20.6 and below. Figures taught from it: 4 ms between cluster members, graceful restart 12 h, IPsec rekey 24 h, BFD 1 s x 7, 10-minute averages. To recheck when Cisco publishes a new edition.
2. Sources disagree on the anti-replay window maximum (4096 in the design guide, 8192 in the command reference) and the OMP hold time default changed from 60 to 300 s by release: the chapters give neither number.
3. The availability arithmetic (downtime per year, series and parallel) and the "typical reading" column of chapter 33 are calculations and orders of magnitude, not Cisco figures.
4. "A full mesh of 500 sites means close to 2,000 tunnels per router" is a calculation (2 local x 998 remote TLOCs, all colors reachable), not a platform limit.
5. In chapter 33, the reliable static routing design comes from an old guide (12.2SX); object tracking itself is in the 17.x guide. The extract has not been run on a router.
6. The worked examples are fictional; their choice follows only from the stated requirements.
7. The CVDs of 2017 describe IWAN, a retired solution: used for principles, no scale figure taken from them.

## Access

- No refusal. The GET VPN Design and Implementation Guide (2018 PDF) is reported by the search engine as behind a Cisco login: not opened; the configuration guide was used instead.
- Some guessed Cisco URLs returned 404 (wrong file names); the right pages were found by search. The former AWS hybrid connectivity whitepaper pages now redirect to the Direct Connect guide.
- `lib/vendors.ts` accepts only some paths of docs.aws.amazon.com for Cisco, so REL02-BP02 is cited here and not linked in the chapter.
