# C-enarsi-2 — ENARSI course chapters 14–17 (English only), 2026-12-15

## Output
- `content/enarsi/course/chapters/14-eigrp-neighbors-stubs.en.md` has these sections: classic-named and address-families-vrf (1.9.1), neighbor-requirements and authentication (1.9.2), stub-routing (1.9.4), key-points. 2,160 words (wc, code blocks included).
- `content/enarsi/course/chapters/15-eigrp-path-selection.en.md` has these sections: classic-metric and wide-metrics (1.9.6), dual-feasibility and active-sia (1.9.3), load-balancing (1.9.5), key-points. 2,188 words.
- `content/enarsi/course/chapters/16-ospf-neighbors.en.md` has these sections: ospfv2-ospfv3-families (1.10.1), then adjacency-requirements, adjacency-troubleshooting, ospfv2-authentication and ospfv3-authentication (1.10.2), key-points. 2,179 words.
- `content/enarsi/course/chapters/17-ospf-types-path-preference.en.md` has these sections: network-types, area-types, router-types and virtual-links (1.10.3), path-preference (1.10.4), key-points. 2,075 words.
- No `.fr.md` files. I did not edit course.yaml, objectives.yaml or blueprint.yaml, and I wrote no questions.
- Checks:
  - `npx tsx factory/check-cert.ts enarsi 14-eigrp-neighbors-stubs 15-eigrp-path-selection 16-ospf-neighbors 17-ospf-types-path-preference` gave "course problems (your chapters): 0". There are 2 problems in other chapters, from other agents.
  - `npm run content:validate -- --cert enarsi --course --chapters ...` gave 0 problems for these chapters.
- Worked example in chapter 15 (classic metric, computed by hand):
  - via R2: 3328 / RD 3072, the successor.
  - via R3: 28672 / RD 3072, a feasible successor.
  - via R5: 3584 / RD 3328, not a feasible successor, because RD equals FD.
  - `variance 9` installs the R3 path; `variance 8` does not.

## Sources fetched (curl, converted to text in the scratch folder)
- IOS XE 17.x IP Routing configuration guide (`routers/ios/config/17-x/ip-routing/b-ip-routing/`). EIGRP modules:
  - m_ire-enhanced-igrp: load balancing, offset lists, K-value mismatch, goodbye message.
  - m_ire-eigrp-stub-rtg.
  - m_ip6-route-eigrp-xe.
  - m_ire-rte-auth.
  - m_ire-sha-256.
  - m_ire-wid-met: 64-bit, picoseconds, 65536, K6, `metric rib-scale`, 10 µs minimum delay.
  - m_ire-classic-to-named: `eigrp upgrade-cli`.
  - m_eigrp-ip6-nsf.
  - VRF-Lite pages for IPv4 and IPv6.
- Same guide, OSPF modules:
  - m_iro-cfg-0: router ID, 17.13.1a router-ID change, point-to-multipoint, NSSA, RFC 1587, virtual links not through stub areas, ASBR default route.
  - m_iro-ospfv2-crypto-authen: key chain HMAC-SHA, key selection, `show ip ospf interface` sample.
  - m_iro-ospfv3-authtrailer.
  - m_ip6-route-ospfv3-auth-ipsec.
  - m_ip6-route-ospfv3-add-fam-xe: IPv4 AF needs an IPv4 address plus IPv6 enabled, one AF per instance, third-party devices, instance ID ranges.
  - m_ip6-route-ospfv3-xe.
  - m_iro-afsupport-v3.
- EIGRP command reference (`iproute_eigrp/command/ire-cr-book/`): A1, I1, S1. These cover `show eigrp protocols`, `show ip eigrp neighbors`, `show ip eigrp topology` (including all-links), `traffic-share balanced`, `variance` (1–128), `timers active-time` and `stub`.
- OSPF command reference (`iproute_ospf/command/iro-cr-book/`): A1, I1, S1. These cover `area stub`, `area nssa`, `area nssa translate`, `area virtual-link`, `ip ospf authentication`, `ip ospf dead-interval`, `ip ospf hello-interval`, `ip ospf network`, `show ip ospf`, `show ip ospf border-routers`, `show ip ospf neighbor` and `show ip ospf virtual-links`.
- Tech notes:
  - 16406: EIGRP; source of FD/RD/FS, variance, "always use delay", 50 % bandwidth and query range.
  - 118974: EIGRP common issues; source of log reasons, SIA, `topology active` outputs and the SIA fixes.
  - 13699-29: OSPF neighbor states.
  - 13684-12: ExStart/Exchange and MTU.
  - 7112-26: network type mismatch, `Adv Router is not-reachable`.
  - 13690-18: NBMA and point-to-multipoint, 30/120 timers.
  - 13689-17: OSPF broadcast media.
  - 13697-25: OSPF authentication debugs.
  - 8313-27: virtual link authentication, hellos suppressed.
  - 6208: NSSA.
- RFCs: 7868 (EIGRP, SIA timing), 2328 (hello checks, DR election, stub areas, path preference, RFC1583Compatibility), 3101 (NSSA tie-breaks), 5340 (OSPFv3 instance ID, link-local, per-link).

## Doubts and choices (please review)
1. **`timers active-time` default.** The EIGRP command reference says "This command is disabled by default". RFC 7868, tech note 118974 and `show eigrp protocols` (`Active Timer: 3 min`) all say 3 minutes. The chapter teaches 3 minutes and does not quote the command's default.
2. **Exhibit headers.**
   - The `show ip eigrp topology active` exhibit follows the layout in tech note 118974, but uses the current `EIGRP-IPv4 Topology Table` header from the command reference. The tech note prints the old `IP-EIGRP Topology Table`.
   - The `%DUAL-...` log lines keep Cisco's `IP-EIGRP(0) 1` wording, copied from the tech note: the SIA logs are verbatim and the neighbor-down reasons are quoted from it.
3. **Hold-time detail.** Chapter 14 says the Hold column counts down from 15 to about 10 with default timers. This is inferred from the 5 s hello and 15 s hold, not quoted.
4. **Stub status in `show ip eigrp neighbors detail`.** No layout was seen for it, so it is described in prose only.
5. **Equal-cost path count.** `show eigrp protocols` shows `Maximum path: 4`, and tech note 16406 says "up to four". The maximum value of `maximum-paths` is not given: the old tech note says six, which is outdated.
6. **`traffic-share balanced`.** Described as Cisco puts it ("traffic is distributed proportionately to the ratios of the metrics"). No share counts are given.
7. **OSPFv3 `authentication mode deployment`.** The Cisco text is self-contradictory: it says the mode allows adjacency with unconfigured routers, but also that packets without a trailer are dropped. The chapter only says it eases migration.
8. **Timers on point-to-multipoint over Ethernet.** Hello 30 / Dead 120 is shown in Cisco's serial point-to-multipoint and non-broadcast outputs. The chapter presents these as "timers seen in Cisco outputs", not as a rule for every medium.
9. **Not stated (unverified):**
  - the instance ID ranges per address family (RFC 5838 was not fetched);
  - the default seed metric for redistribution into OSPF (the `[110/20]` in the exhibit is just a value);
  - virtual links through an NSSA (only the stub-area restriction is stated);
  - the exact NSSA type 7 to type 5 forwarding-address rules;
  - the IOS behavior for a router with area 1 and area 2 interfaces but no area 0 interface (RFC 3509 was not fetched).
10. **The `delay` unit** (tens of microseconds) comes from tech note 16406 ("total delay" in tens of µs in the formula) and from the ENCOR verification. There is no separate `delay` command-reference page in this run.
11. **The `show ip ospf border-routers` exhibit** uses the command-reference layout with the dotted area format (`Area 0.0.0.0`).
