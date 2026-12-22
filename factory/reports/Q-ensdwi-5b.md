# Q-ensdwi-5b report (QUESTIONS, ENSDWI, domain security, prefix ensdwi-5b-)

## Output

48 standalone questions, all `status: draft`, in `content/ensdwi/questions/security/ensdwi-5b-*.yaml`. They are English only.

| Objective | Count | Objective | Count |
|---|---|---|---|
| 5.3.2 SIG | 10 | 5.5.1 TCP optimization | 3 |
| 5.4.1 Scheduling | 4 | 5.5.2 DRE | 3 |
| 5.4.2 Queuing | 4 | 5.5.3 Packet duplication | 3 |
| 5.4.3 Shaping | 3 | 5.5.4 FEC | 3 |
| 5.4.4 Policing | 3 | 5.5.5 AppNav | 3 |
| 5.4.5 Marking | 3 | 5.5.6 NGFW | 3 |
| 5.4.6 Per-tunnel and adaptive QoS | 3 | | |

- **Types:** single 35, multi 8, dragdrop 3, ordering 2.
- **Difficulty:** 12 easy, 24 medium, 12 hard.
- **Exhibits:** 15 of 48.
- **Correct option positions (singles):** a 8, b 10, c 9, d 8.

## Checks

- `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-5b-` gives 48 files, 0 problem(s).
- `npm run -s content:validate -- --cert ensdwi --prefix ensdwi-5b-` gives 0 problem(s), 0 warning(s).

## Sources (www.cisco.com, fetched 2026-12-22)

- **Security guide 26.x:** "Integrate Your Devices With Secure Internet Gateways" and "Secure Router NGFW".
- **Forwarding and QoS guide 26.x:** Forwarding and QoS, Per-Tunnel QoS, QoS on Subinterface, Adaptive QoS.
- **Qualified Command Reference, Policy Commands:** policer, burst, exceed, rate, rewrite-rule, sig.
- **Policies guide 26.x:** Configure centralized policies (SIG action, Fallback to Routing, TCP Optimization note), Packet Duplication pages, Forward Error Correction pages.
- **AppQoE guide 26.x:** TCP optimization pages, DRE pages (overview, restrictions, profiles, configure, SSL decryption with policy groups), external service node pages, AppNav-XE pages.
- **Policy Groups guide 26.x:** NGFW overview, restrictions and workflow.
- **IOS XE QoS Scheduling (MQC guide):** the `bandwidth` command is a minimum guarantee, and excess bandwidth is shared.

## Exhibits and the layouts they follow

All exhibits keep a layout seen on a fetched Cisco page. Prompts were changed to Edge1 to Edge5, and lines were left out but never added.

| Exhibit | Source layout |
|---|---|
| `show sdwan running-config` class-map and policy-map with priority, random-detect and bandwidth (2 questions, one with changed class and percentages) | QoS guide |
| `shape_GigabitEthernet0/0/2` parent policy | QoS guide |
| Subinterface `shape_GigabitEthernet4.100` | QoS on Subinterface page |
| `policer` profiles | Command reference example |
| `rewrite-rule` lines | Command reference example (its `(config-policy)#` prompt kept) |
| Spoke `tunnel-qos spoke` | Per-tunnel QoS page, with `bandwidth-downstream` removed as the question asks |
| `show platform software sdwan qos adapt stats` | Adaptive QoS page and chapter 53 |
| `show sdwan tunnel statistics pkt-dup` | Policies guide; the typo line `pktup-tx-other` is left out |
| `show sdwan tunnel statistics fec` | Policies guide, second tunnel block |
| `config-transaction / sdwan / packet-duplication max-preselect` | Configure packet duplication page |
| `show sdwan secure-internet-gateway tunnels` | Chapter 51, which C-ensdwi-5 reports as verbatim from the Security guide. WebFetch could only summarize the long lines, so the exact column spacing comes from the chapter and not from my own fetch |
| `ip sdwan route vrf 1 0.0.0.0/0 service sig` | Security guide |

## Doubts for the reviewer

1. **The PLP limitation contradicts `exceed remark`.** The 26.x Forwarding and QoS page lists "Specifying packet loss priority (PLP) is not supported" under the limitations for IOS XE devices. The command reference says `exceed remark` "sets the PLP to high", and rewrite rules have `low` and `high` entries. No answer depends on PLP; the rewrite rule exhibits simply carry both low and high lines.
2. **Shaping Rate unit.** "Shaping Rate (Kbps)" was not read on a 26.x page; WebFetch could not reach the template field description. A search result attributes kbps to the 17.x Systems and Interfaces guide (range 8 to 100000000), and chapter 53 says kbps. Question `ensdwi-5b-shape-kbps-bps` depends on this unit.
3. **`bandwidth-downstream` unit (kbps).** This comes from chapter 53 and Cisco's example (50000 for a 50 Mbps circuit). It was not stated on the fetched per-tunnel page. Question `ensdwi-5b-ptq-missing-downstream` depends on it.
4. **DSCP-to-EXP mapping.** In `ensdwi-5b-mark-csc-exp`, the only Cisco example of the "standard mapping" is DSCP 10 to EXP 1, and the question uses exactly that value. The "three high-order bits" wording in the explanation is the usual definition, not a Cisco quote.
5. **Bandwidth as a minimum.** That a QoS map Bandwidth % is a minimum and not a cap is taken from the IOS XE MQC Scheduling guide (ASR 1000, 16.9.x title), not from an SD-WAN page. Question `ensdwi-5b-sched-bandwidth-not-cap` depends on it.
6. **FEC modes.** "FEC Always" appears only on the Configure FEC page; the FEC overview page describes only adaptive FEC.
7. **SIG `show endpoint-tracker sla-profile` sample.** The sample shows a jitter of 80 ms, while the text gives a 20 ms default. It was not used.
8. **Application Priority & SLA details.** The Gold/Silver/Bronze classes and the 4/5/6/8-queue models in chapter 53 were not confirmed on the fetched 26.x page (the content was not in the static text). No question uses them.
9. **AppQoE external service node rule.** "Controller via service VPN, nodes reply via VPN 0" is in the topology page. No question was written on it, to avoid overlapping the existing 1b questions on service controllers.

## Overlap check

- The existing bank already has `ensdwi-1b-ngfw-one-engine` (one engine per device, no URL filtering) and `ensdwi-1b-c8000v-tcp-opt` / `ensdwi-1b-service-controller-only` (platform roles). The 5.5.6 and 5.5.1 questions test other decisions: TLS decryption profile, Inspect with the advanced inspection profile, the ZBFW-to-Snort verdict flow, single-ended deployment, BBR/ECN, and removal of the TCP Optimization action.
- `ensdwi-5b-sig-dd-security-fit` names DNS security and service insertion as solutions. Those topics are the 5a batch's objectives, but here they only serve as alternatives to SIG.
