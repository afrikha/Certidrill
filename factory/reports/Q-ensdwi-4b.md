# Q-ensdwi-4b — report

## Result

- 55 questions, all `status: draft`, English only, in `content/ensdwi/questions/policies/`, prefix `ensdwi-4b-`.
- Per objective: 4.3.1 = 14, 4.3.2 = 14, 4.4.1 = 27.
- Types: single 40, multi 9 (one "Choose three."), dragdrop 4, ordering 2.
- Difficulty: 15 easy, 27 medium, 13 hard.
- Exhibits: 17 questions (configuration listings, `show ip vrf brief`, `show sdwan bfd sessions alt`, `show sdwan app-route params`, `show sdwan policy from-vsmart`, Controller `show running-config` excerpt, one SD-WAN Manager error message).
- Correct answers of the single questions: a 9, b 10, c 11, d 10. Four singles use `shuffle: false` (numbers in ascending order).
- Checks: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-4b-` → 55 files, 0 problem(s); `npm run content:validate -- --cert ensdwi --prefix ensdwi-4b-` → 0 problem(s), 0 warning(s).

## Sources fetched (www.cisco.com, 2026-12-22)

- Policies Configuration Guide, Release 26.x and Later: AAR (application-aware routing, SLA, best tunnel path, application probe classes, data plane tunnel performance monitoring, apply policies to sites and VPNs, activate, configure AAR policies, feature history), Enhanced AAR (overview, configure, verify), centralized policy (overview, configure), Controller policy components.
- Policy Groups Configuration Guide 26.x: Application Priority and SLA (information, create a policy). Used as background, not cited.
- Network Topology 26.x: Hub-and-Spoke configuration and verification; Create Topology; Activate the topology.
- Routing Configuration Guide 26.x: route leaking, configure route leaking, restrictions for route leaking and redistribution.
- Segmentation Configuration Guide, IOS XE Catalyst SD-WAN 17.x (no 26.x edition): segmentation page.
- Catalyst SD-WAN Analytics guide (PPR: requirements, activation, application groups, applying recommendations, closed loop) and the Catalyst SD-WAN Analytics FAQ.

## Exhibit layouts

- Controller policy listings follow the layouts of the Policies guide (`app-route-policy` / `sequence` / `match` / `action`, the remote-color example, `apply-policy` with site lists) and of the Segmentation guide control-policy example.
- `show ip vrf brief` and the service VRF commands follow the Segmentation guide; `route-replicate` listings follow "Configure route leaking" (the inter-service example is Cisco's, with one prefix-list line added).
- `show sdwan bfd sessions alt` and `show sdwan app-route params` follow the EAAR verification page (column spacing compressed, values changed). `show sdwan policy from-vsmart` with `fallback-best-tunnel latency` follows the Best tunnel path page. The `show running-config` excerpt with `topology hub-and-spoke` / `enable` follows the Hub-and-Spoke verification page (prompt `Controller1#` instead of `sdwanController#`).
- I did not use `show sdwan app-route stats` output: WebFetch returned its layout, but I could not check the column alignment against the raw page (direct downloads from cisco.com are refused with 403), so tunnel measurements are given in prose.

## Doubts and choices

1. **VPN membership policy CLI.** I could not fetch the command reference entry for `vpn-membership` (the configuration commands page stops before it). VPN membership questions use only what the 26.x "Configure centralized policies" page and chapter 43 say: decided on the Controllers, only one VPN membership policy in the wizard, routes of disallowed VPNs not sent. No VPN membership CLI exhibit, and no question depends on its direction or default action (C-ensdwi-4 doubt 2).
2. **Route leaking vs `export-to`.** Following the pipeline note, no question depends on `export-to` or on the restriction "route leaking using centralized policy is not supported". The drag-and-drop `dd-segmentation-tools` uses router `route-replicate`, OMP advertisement, VPN membership and a control policy reject (Cisco's segmentation example) only.
3. **`vrf forwarding` removes the interface address.** `vrf-forwarding-missing` and `order-service-vrf` rely on Cisco's documented order (vrf forwarding before ip address) and explain it by the usual IOS XE behavior; the fetched SD-WAN pages show the order but do not state the removal.
4. **SLA dampening default.** The EAAR configure page says the default dampening is 120 seconds, while its mode table gives a dampening multiplier of 120 with a 10-second poll (a 20-minute window). `eaar-dampening` relies on the table (10 s x 120 = 20 minutes, as the page computes it) and on the sample output, not on the "120 seconds" sentence.
5. **SLA class ranges and default classes.** Loss is 0–100 or 1–100 and latency 0–1000 or 1–1000 depending on the page, and the SLA page says the default class thresholds changed in 17.15.1a. No question uses a range or a predefined SLA class value.
6. **AAR averaging period.** The monitoring page says the router computes the means "every hour", while the chapter and the EAAR page tie the calculation to the poll interval. `hello-count-calc` only asks how many hellos one evaluation uses (bucket size times multiplier), which both readings share.
7. **AAR for hub-and-spoke (20.9.1).** The feature history allows an AAR policy on a hub for spoke-to-spoke traffic, which seems to contradict "AAR only affects service-side-to-tunnel traffic". `multi-aar-statements` keeps Cisco's general rule; a reviewer may want to add "at a branch" to that option.
8. **Default action options.** Cisco states only that the AAR default action is `default-action sla-class NAME` and that `strict` is not allowed there. `default-action-strict` offers valid or clearly wrong lines only, not untested combinations with colors.
9. **`sla-class remote-preference`.** The remote-color example on the AAR configure page writes `sla-class remote-preference` / `remote-color mpls lte` / `remote-color-restrict`; `remote-color-restrict` copies it as shown.
10. **Possible overlap with `ensdwi-4a-` (4.1.1).** `hs-policy-tloc-list` (4.3.2) tests the hub-and-spoke control-policy trap of chapter 43: a missing route sequence with `set tloc-list`. If batch 4a has a question on the same decision, one of them should be changed in the FIX pass.
11. **PPR.** "Not supported for Cloud OnRamp for SaaS traffic" (chapter 44) was not found on the pages I fetched, so no question uses it. The 48 hours apply to activation (Analytics guide), and the six applications or application lists are the embedded license limit. Both are only used in explanations.
12. **Reference titles** are the browser titles WebFetch reported. For two pages it gave only the short title ("Cisco Catalyst SD-WAN Analytics", "Cisco Catalyst SD-WAN Controller Policy components"), and I kept those.
