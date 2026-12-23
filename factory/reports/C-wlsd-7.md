# C-wlsd-7 — course chapters 36, 37, 41, 42 (2026-12-23)

| File | Objective | Words (`wc -w`) |
|---|---|---|
| `content/wlsd/course/chapters/36-mobility-data-path.en.md` | 3.3.1 | 2,155 |
| `content/wlsd/course/chapters/37-site-tags-roaming-domains.en.md` | 3.4.1 | 2,162 |
| `content/wlsd/course/chapters/41-link-aggregation.en.md` | 4.1.1 | 1,982 |
| `content/wlsd/course/chapters/42-stateful-switchover.en.md` | 4.1.2 | 2,042 |

Checks: `check-cert.ts wlsd` on the four chapters: 0 problem; `content:validate --course --chapters …`: 0 problem.

## Pages read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `SW/` = `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/`. WebFetch returns extracts, not verbatim text: reread before quoting.

| Page | Used for |
|---|---|
| `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 300,000) | Site tags, mobility groups, data link encryption, LAG, SSO, RMI |
| `CG/m_vewlc_mobility.html` | Ports, encryption mismatch, mobility MAC, FlexConnect |
| `SD/213913-building-mobility-tunnels-on-catalyst-98.html` | IP answers while the ports are blocked; PMTU 1385 |
| `SD/221707-configure-9800-wireless-lan-controller-m.html` | **The four tunnel states**; static one-to-one NAT only |
| `SD/226071-understand-traffic-flow-in-foreign.html` (first 100,000 characters) | DHCP and data of anchored clients cross the tunnel |
| `CG/m_auto-wncd-lb.html` | RF-based balancing |
| `SD/221965-troubleshoot-wireless-lan-controller-cpu.html` | WNCD, tag to process rule, default tag in turn, tag affinity output |
| `CG/m_lacp_pagp.html` | LAG, multi-LAG |
| `CG/m_vewlc_high_availability.html` (characters 0 to 200,000) | SSO requirements, fault table, gateway check |
| `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-6/deployment-guide/c9800-ha-sso-deployment-guide-rel-17-6.pdf` | Topologies, no preemption, recovery states, monitoring of the standby's links |
| `SW/lyr2/b_1713_lyr2_9500_cg/configuring_etherchannels.html`, `SW/ha/b_1713_ha_9500_cg/configuring_cisco_stackwise_virtual.html` | Load balancing, modes, MEC |
| `https://blogs.cisco.com/networking/wireless-catalyst-9800-wlc-kpis-part-1` | "Check for low PMTU"; not a host path accepted for a question reference |

## Calculations redone

- 36: 1,200 × 0.30 = 360; × 1.5 = 540 Mb/s; + 600 = 1,140; × 0.85 = 969.
- 37: 1,500 / 5 = 300; headquarters 420 + 90 = 510; 1,000 / 4 = 250; 60 + 160 + 12 = 232; total 1,232.
- 41: 11 + 3 = 14 Gb/s per direction; 2, 3 and 4 links of 10 Gb/s with one link or one switch lost; 14 / 20 = 70 %; review case 16 Gb/s.
- 42: 900 + 60 = 960 access points, below 2,000.

## Doubts (no question may depend on them)

**36**
- What the 9800 does with an anchored client when only the data path is down (refused, or accepted without traffic) is not on the pages read. The stem must give the symptom. The symptom of the case in chapter 36 (associated, applications stop) is part of the case, not a documented behavior.
- The meaning of PMTU (largest packet on the path) and the advice to test with large packets are my reading of the column name and of the blog's "low PMTU". No threshold is published; 1385, 1005 and 1006 appear in examples.
- Return traffic through anchor and foreign is implied by note 226071, not described there.
- Note 226071 places the handoff on UDP 16667; the configuration guide and note 221707 put control on 16666. Keep 16666 = control, 16667 = data.
- The mismatch of data link encryption that disables the data path is written in the part of the guide on 9800 and AireOS; the best practices guide says that both sides must enable it.
- The double load of an anchored client on uplinks (36) and of a centrally switched client on the port channel (41) is arithmetic on the documented path, not a sentence of Cisco. A question must describe the path or give the load per direction.

**37**
- RF-based balancing: the extracts disagree on the size of the tags for which it is recommended (one says small tags under 100 access points, two say 100 or more; the CPU note says 17.12 with more than 500 access points). Ask only: "new network: well-designed site tags" and "tags can't be drawn, or badly balanced existing network: RF-based".
- First release of the `load` command: 17.9.2 (best practices) or 17.9.3 (CPU note). Not in the chapter.
- How a tie is decided when several processes have the same number of tags isn't documented. The chapter says "can land". That heavy tags are placed first is documented; that each then goes to the least loaded process is a deduction, used in step 4 of the case.
- The 40 % threshold for the default tag comes from the CPU note only, and isn't in the chapter.
- Never present neighbors in different site tags as a fault in local mode.

**41**
- LACP and PAgP on an SSO pair of **9800-CL**: "not supported" in the 17.6 deployment guide; the 17.18 LAG chapter doesn't repeat it. The chapter names no exception: ask about physical models only.
- The 17.18 LAG chapter asks for LACP on the switch even in its `on` procedure, which contradicts the mode. Use "`on` only with `on`".
- "One conversation stays on one link" follows from the hash described in the EtherChannel guide ("packets from the same host use the same port").

**42**
- **Where the RP goes when it isn't a direct cable**: the best practices guide wants another switch than the one of the RMI; the 17.6 deployment guide and the 17.18 LAG chapter want the same distribution switch as the uplinks (or a direct cable). The chapter gives only the principle (one failure must not cut both) and the recommended direct cable. No question on the switch.
- RP down, RMI up: standby in recovery, restart when RP returns (17.18). The 17.6 guide calls the state active-recovery in one place. Ask for the result, not for the name of the state.
- Failover "under a second" comes from the N+1 white paper (17.4). About 8 seconds is the default detection of the gateway loss only; the range is 6 to 12. No question on an exact time.
- Whether the gateway check is on by default isn't stated in the text; an example shows it disabled. The stem must say if it is enabled.
- "The management VLAN and client VLANs must exist at both places" follows from the shared management address and the RMI rules; I found no sentence on client VLANs.

## Chapter to complete / correct

None. Chapters 36 and 37 have about 40 words of margin. Chapter 36 refers to 33 (VLAN plan), 35 (ports, NAT) and 42; chapter 37 to 25; 41 and 42 to 43. Those chapters were not all written when I finished: check the references in the correction pass.

## Access and rules

- **Rule slip, once**: the WebFetch of note 226071 (www.cisco.com) went out in the same message as a WebSearch. Every other www.cisco.com fetch was alone. No `curl` on that site.
- The first address tried for the RF-based balancing chapter (`m-auto-wncd-lb.html`, from R-cisco-35) answers 404; the right one is `m_auto-wncd-lb.html`.
- The deployment guide PDF came back unreadable; its text was extracted from the copy that WebFetch had stored outside the repository, into the private scratch folder.
- No instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository.
