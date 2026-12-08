# Q-encor-1c — questions, encor, objective 1.4.1 (Interpret QoS configurations)

41 standalone questions in `content/encor/questions/architecture/`, prefix `encor-1c-`, English only, all `status: draft`.

- Types: single 30, multi 7 ("Choose two."), dragdrop 3, ordering 1. No scoring NOTE.
- Difficulty: 10 easy, 21 medium, 10 hard.
- Correct option of the singles: a 8, b 8, c 7, d 7. Four calculation singles use `shuffle: false` with ascending values.
- 16 questions have an exhibit block (configuration, CLI session or `show` output). A few more show a short configuration inside the stem.
- Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-1c-` gives 41 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-1c-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

Exam facts come from `factory/profiles/encor.md` and `factory/sources/cisco/350-401-v1.2.txt`. They were not fetched again. Objective 1.4.1 is "Interpret QoS configurations". It has no sub-items in v1.2.

- Quality of Service Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Configuring QoS (restrictions, MQC, trust behavior table, policing/shaping comparison, priority levels, table maps, egress error example)
- Quality of Service Configuration Guide, Cisco IOS XE 17.x (routers), these chapters:
  - Applying QoS Features Using the MQC (`m_qos-mqc-0` and `m_qos-apply`)
  - QoS Scheduling
  - QoS Packet Policing
  - QoS Packet Marking
  - Queue Limits and WRED
  - Congestion Avoidance Overview
  - Also read but not cited: Two-Rate Policer, Policer Enhancement Multiple Actions, Class-Based Policing, Class-Based Traffic Shaping, Configuring WRED, Hierarchical Scheduling, Distribution of Remaining Bandwidth Using Ratio, QoS Packet-Matching Statistics.
- Cisco IOS Quality of Service Solutions Command Reference, match access-group through mls ip pbr (`match dscp`: several values on one line are alternatives; without `ip` it matches IPv4 and IPv6).
- RFC 2474, RFC 2597, RFC 3246, RFC 4594 (DSCP field, AF drop precedence, EF codepoint, service-class table).

## Doubts and choices

- **Router behavior comes from a guide written around the ASR 1000.** The IOS XE 17.x router QoS guide describes its examples on ASR 1000 hardware. This covers the three-parameter scheduler (minimum, maximum and excess weight, with a default excess weight of 1), the default burst (250 ms always-on, 200 ms conditional), how a child percent policer is computed from the parent shaper, and the "queuing only on output" and "flat queuing policy only on a physical interface" rules. The stems say "a Cisco IOS XE router". ISR 4000 and Catalyst 8000 may differ in details. I left out anything the guide calls ASR-specific: the child-before-parent policer order, three-level hierarchies, 1.05-Gbps overdrive and default queue-limit arithmetic.
- **Scheduler arithmetic** (`sched-excess-calc`, `shaper-cap-calc`, `brr-ratio-shape`, `brp-unassigned`) follows the guide's worked examples with new numbers. Each stem says to assume an exact link or shaper rate and to ignore Layer 2 overhead.
- **Catalyst 9300 trust (`c9k-tagged-trust`)** uses the "Tagged → Tagged" row of the guide's trust and queuing table: DSCP and CoS are preserved, and queuing is based on DSCP. The same page also prints legacy default DSCP-to-CoS and CoS-to-DSCP map tables that seem to contradict the "Layer 3 → Tagged: CoS set to 0" row. For that reason I wrote no question on the Layer 3 → tagged case.
- **QoS ACL deny semantics: question dropped.** The Catalyst 9300 page says that a deny entry skips the ACL and that "no QoS processing occurs" when nothing permits the packet. It does not say whether class-default then applies, so the outcome was ambiguous.
- **`c9k-queuing-set-fail` exhibit.** The three message lines and the rule "priority and set cannot both be configured in a policy map" are copied from the 9300 page's example. The CLI session moves between modes without `exit`. The page's own example uses `exit`.
- **`set-dscp-tunnel`.** The marking chapter attaches a flat priority policy to a tunnel. The MQC chapter, however, requires shape-on-parent/queue-on-child on logical interfaces. The stem therefore puts the classes in the child policy of a hierarchical policy on Tunnel100.
- **`show policy-map interface` exhibits** use layouts seen on the fetched pages: the scheduling verification example, the policing examples and the WRED table. The counter values are made up but consistent (packets = output + drops, bytes = packets × size, Bc = rate × time ÷ 8). Outputs are partial where marked.
- **`gre-disposition-marking`** relies on the marking chapter's statement that outer markings are not copied to the inner header at decapsulation.
- No chapter `14-qos` existed when this batch was written (task C-encor-2). Its writer should check that the chapter uses the same terms: conditional vs always-on policer, excess weight, shape-on-parent/queue-on-child.
