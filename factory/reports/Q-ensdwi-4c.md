# Q-ensdwi-4c — report

## Result

- 27 questions, all `status: draft`, English only, in `content/ensdwi/questions/policies/`, prefix `ensdwi-4c-`, all on objective 4.5.1 (Configure Direct Internet Access).
- Types: single 19, multi 5 (all "Choose two.", 5 options each), dragdrop 2, ordering 1.
- Difficulty: 7 easy, 13 medium, 7 hard.
- Exhibits: 8 questions (3 `show` outputs, 5 configuration excerpts).
- Correct positions of the single questions: a 5, b 5, c 4, d 5.
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-4c-` → `27 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-4c-` → 0 problem(s), 0 warning(s).

## Topics covered (one decision per question)

NAT on the WAN interface as the precondition for the NAT DIA route; the missing `ip nat route vrf 1 0.0.0.0 0.0.0.0 global`; reading the `n*Nd` route; regional DIA (advertising the NAT route through OMP, device CLI template only); tracker defaults; tracker withdrawal behavior; ICMP tracker host route; tracker group Boolean; `show endpoint-tracker tracker-group`; ICMP tracker CLI (`interface-icmp`, `icmp-interval`); default action drop in a selective DIA policy; selective DIA method; `from-tunnel` policies also apply to return DIA traffic; multiple NAT methods (`match-interface`); port capacity and DIA pools; pool address restrictions; flow stickiness; NAT DIA port forwarding; site-local failover (17.16.1a); multi-select on multiple NAT methods, NAT DIA behaviors, tracker rules, features that need NAT DIA (URL filtering, Umbrella), ICMP trackers; matching of DIA methods and tracker commands; ordering of a tracker group configuration.

## Sources (www.cisco.com, fetched on 2026-12-22)

- Cisco Catalyst SD-WAN NAT Configuration Guide, Release 26.x and Later (pages updated 2026-09-28): NAT DIA, feature history, NAT configurations, advertising NAT routes through OMP, NAT DIA IPv4 over IPv6 tunnels, port forward, ALGs, source port preservation, all NAT DIA tracker pages (feature history, trackers, ICMP tracker, workflow, configure, stabilize, verify), site-local failover pages.
- Cisco Catalyst SD-WAN NAT Configuration Guide, Release 17.x, Configure NAT (feature template steps for the NAT DIA route: Cisco VPN template, IPv4 Route, Gateway VPN; no 26.x page shows these steps).
- Cisco Catalyst SD-WAN Policies Configuration Guide, Release 26.x and Later: Configure centralized policies (actions, default action drop, NAT fallback procedure, `from-tunnel` note, redirect DNS notes, preferred color group restriction), feature history.
- Cisco Catalyst SD-WAN Security Configuration Guide, Release 26.x and Later: URL Filtering, Advanced Malware Protection, Cisco Umbrella Integration (NAT DIA requirement).
- Qualified Command Reference: NAT, Tracker and Policy commands.

## Exhibits and the layout they follow

| Question | Exhibit | Source layout |
| --- | --- | --- |
| `cli-missing-nat-route` | Interface and default route configuration | "Configuration example for NAT DIA route", NAT guide 26.x (the `ip nat route` line removed, prompt removed) |
| `nd-route-output` | `show ip route vrf 1 nat-route` | NAT DIA IPv4 over IPv6 tunnels page, 26.x (verbatim lines; part of the code legend replaced by `...`, said in the stem) |
| `regional-hub-omp` | `show ip route vrf 10 \| include 0.0.0.0` on a spoke | Verification of NAT route advertisements through OMP, 26.x: the "Gateway of last resort" and `m 0.0.0.0/0 [251/0] via 10.1.1.10, 2d16h, Sdwan-system-intf` lines, kept with Cisco's values; the `include` filter is mine |
| `tracker-group-boolean` | endpoint-tracker configuration | Tracker group CLI steps, 26.x (optional threshold/multiplier/interval lines omitted, names and addresses changed) |
| `tracker-group-output` | `show endpoint-tracker tracker-group` | Verify page, 26.x (verbatim, prompt Edge1) |
| `policy-default-drop` | `data-policy` and `apply-policy` | Data policy example of the NAT guide 26.x and the course chapter 42 layout; `app-list` match as in the Policies guide examples |
| `multi-nat-match-interface` | Multiple NAT methods | Configuration example of the NAT guide 26.x (addresses changed, pool line from the `ip nat pool` syntax) |
| `port-forwarding` | Port forwarding | Port forward configuration example, 26.x (address changed, two of the three static lines kept) |

## Doubts for review

1. **NAT translation timeouts contradict each other.** The NAT guide (configuration groups) gives UDP 1 minute and TCP 60 minutes by default; the command reference `ip nat translation` gives udp-timeout 300 s and tcp-timeout 86,400 s. No question depends on a timeout value.
2. **NAT fallback.** The 26.x procedure says traffic "falls back to direct internet access when tunnel connectivity is unavailable"; the feature history (as the 17.x guide) describes a routing-based alternative for traffic sent to DIA. Following the pipeline decision, no answer depends on its semantics: `nat fallback` appears only as a distractor whose wrongness does not depend on what it does (`policy-default-drop`: it only concerns traffic matched by the sequence), and in the stem of `site-local-failover`.
3. **Flow stickiness command.** The NAT guide writes `flow-stickiness-disable`; an example in the policy command reference writes `flow-stickiness disable`. Only `flow-stickiness-disable` is quoted (guide spelling), never as the answer.
4. **Tracker interval examples.** The tracker command reference gives the range 20 to 600 seconds but shows examples with `interval 1` and `interval 10`. Questions use only the range and the default.
5. **Reserved port range** for source port preservation: UDP 12346–12445 in one paragraph and 12346–12426 in another of the same 26.x page. Not used; the `preserve-sdwan-ports` command appears only as a distractor.
6. **`ip nat inside` on the LAN interface.** The Cisco NAT DIA examples never mark the service interface `ip nat inside`; the two questions that offer it as a distractor say only that it does not create the route that NAT DIA needs, not that it is harmful.
7. **New 26.x material not in chapter 45.** Site-local failover for NAT DIA (17.16.1a), the ICMP default probe interval of 2 seconds, `icmp-interval`, the Tracker DIA Stabilize Status setting (`endpoint-tracker-settings dia-stabilize-status`), port forwarding with NAT DIA and the preferred color group restriction come from the 26.x guides and are not in the course chapter. They do not contradict it; the COURSE agent may add them in a FIX pass.
8. **Exhibit `regional-hub-omp`.** The `| include` filter is added to keep the exhibit short; the two lines themselves follow the Cisco sample.
9. **Overlap with 4a/4b.** No policies question existed when this batch was written. `policy-default-drop` and `from-tunnel-return` touch data-policy rules (default action, direction) in a DIA context; the reviewer should check that 4a/4b do not test the same decision with the same answer.
