# QZ-encor-11-design-high-availability — report

File: `content/encor/quizzes/11-design-high-availability.yaml`. It has 10 questions: 1.1.1 ×5 (01, 03, 05, 07, 08) and 1.1.2 ×5 (02, 04, 06, 09, 10).
Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6–10 are single, dragdrop, multi, ordering and multi (choose three).
`npx tsx factory/check-quiz.ts encor 11-design-high-availability` reports 0 problem(s), 0 warning(s).

## Avoiding mock-exam overlap

All 42 bank questions on 1.1.1/1.1.2 (`encor-1a-*`) were read first. The quiz tests decisions the bank does not use:

- NIST community cloud. The bank uses hybrid and PaaS.
- The "NSF-aware" role term.
- The arithmetic of the core link count (N × 2 vs N × (N − 1) / 2).
- How many SVL members to use.
- Who handles backups and DR for on-premises SD-WAN control components.
- A Simplex `show redundancy states` output. The bank uses a Duplex one.
- Spine-leaf oversubscription arithmetic.
- The order of events in an NSF/SSO switchover.
- The Catalyst 9400 NSF/SSO restrictions (different images, HSRP, a neighbor without graceful restart).

## Sources (all fetched 2026-12-08)

- Campus LAN and WLAN design guide:
  - N × 2 vs N × (N − 1) / 2 links
  - at least two SVL members, up to eight
  - the routed access, traditional multilayer and simplified distribution properties
  - BGP EVPN vs SD-Access
- SD-Access design guide: LISP, VXLAN, TrustSec and Catalyst Center.
- Catalyst SD-WAN design guide:
  - cloud-hosted vs on-premises responsibilities
  - the SD-WAN Manager backup cannot be active
  - MPLS-only reachability for on-premises components
- Catalyst 9300 17.15 NSF/SSO chapter: the OSPF NSF operation steps, CEF epoch handling, and NSF-awareness defaults.
- Catalyst 9400 17.15 NSF/SSO chapter: the restrictions, and the Simplex `show redundancy states` output. Q06 reproduces that output's layout.
- Catalyst 9500 17.15 StackWise Virtual chapter: what the SVL carries, and recovery mode.
- Nexus 9000 VXLAN BGP EVPN design guide: spine/leaf scaling and the rule that more spines means lower oversubscription.
- NIST SP 800-145 PDF: deployment model definitions.

## Doubts

- Q09, ordering:
  - The 9300 guide describes OSPF removing stale routes, then updating the RIB, then the FIB. It describes CEF removing entries with an older epoch once the RIB has converged.
  - The quiz puts "CEF refreshes FIB entries with a new epoch" before "CEF removes older-epoch entries", which matches both passages.
  - "Sends NSF signal" comes before "rebuilds neighbor list / resyncs LSDB", as the guide orders it.
- Q08: no Cisco page gives a numeric oversubscription example. The 3:1 and 2:1 ratios are plain arithmetic, using the ratio definition stated in the stem.
- Q10:
  - The HSRP restriction ("HSRP is not supported with NSF SSO") is quoted from the Catalyst 9400 guide only. The question limits itself to that platform.
  - The OSPF NSF-awareness default comes from the 9300 guide.
- Q01 cites the NIST PDF (nvlpubs.nist.gov), which is an accepted host. The title is the document title, because a PDF has no HTML title.

## Chapter remarks (not edited)

- Chapter 11 gives `nsf ietf restart-interval` (1–1800 s, default 120). Neither the 9300 nor the 9400 NSF/SSO chapter fetched here shows that command or its range. The quiz does not use it. FIX-course should check it against the IOS XE OSPF NSF command reference.
- The "Catalyst 9400 NSF/SSO guide" the chapter cites is the 17.15 page used here. The restrictions and the Simplex output match the chapter.
