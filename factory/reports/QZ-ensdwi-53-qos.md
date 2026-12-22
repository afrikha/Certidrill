# QZ-ensdwi-53-qos — report

`content/ensdwi/quizzes/53-qos.yaml`: 10 questions, all `draft`, English only. `check-quiz`: 0 problem(s), 0 warning(s).

- Types: 6 single (q1–q5, q9), 2 multi (q6, q10), 1 dragdrop (q7), 1 ordering (q8). Difficulty 1, 1, 2, 2, 2, then 3.
- Objectives: 5.4.1 (q3, q10), 5.4.2 (q2, q4), 5.4.3 (q1, q7), 5.4.4 (q6), 5.4.5 (q5), 5.4.6 (q8, q9).

## Sources

- Forwarding and QoS Configuration Guide, Release 26.x and Later: Forwarding and QoS, Per-Tunnel QoS, Adaptive QoS. Qualified Command Reference, Policy Commands. All four were fetched with WebFetch on 2026-12-22.
- WebFetch returns summaries, and a direct download was refused by www.cisco.com. The exact wording and the output layouts were read in the full-text copies of the same pages saved by C-ensdwi-6 on 2026-12-15, not in a copy downloaded today.

## Exhibits

- q3: layout of `show sdwan running-config` on the Per-Tunnel QoS page, with the `priority percent` / `bandwidth percent` child policy of the Forwarding and QoS page; own percentages and rate.
- q5, q10: `policy` / `class-map` / `access-list` / `rewrite-rule` blocks of the Forwarding and QoS page; own names and values.
- q6: command sequences of the `policer` and `access-list` examples in the command reference, joined in one exhibit. `source-ip` is in the syntax of the same page.
- q9: five rows of Cisco's `show platform software sdwan qos adapt history GigabitEthernet0/0/4` sample. Only the prompt and the date and time are changed. The range (10,000 to 40,000, default 20,000) is the one of Cisco's `adapt stats` sample for the same interface name.

## Deduced, not stated by Cisco

- q3: that `bandwidth percent` applies to the shaped rate comes from Cisco's output (20 % shown as 20000 kbps under a 100 Mbps shaper).
- q8: Cisco says that the spoke publishes its downstream bandwidth per TLOC route through OMP and that the hub sets up the session automatically. The step through the Controller is general OMP behavior.
- q9: that DOWN has no effect at the configured minimum is deduced from the two rows at 10000 with 29.4 % WAN loss. "About 7,000 kbps" is 9,990 × (1 − 0.294).
- q10: that a class mapped to a queue absent from the QoS map falls into class-default is standard MQC behavior (class-default matches any); the SD-WAN guide does not say it.

## Contradictions avoided

- PLP: "not supported" in the 26.x limitations, but set by `exceed remark` in the command reference. No answer depends on it (rewrite lines only carry `low`; the remark option in q6 fails because the excess must be dropped).
- `layer-2-cos` is in the examples and the GUI steps of the QoS guide. The command reference mentions 802.1p CoS but leaves the keyword out of its syntax line. q5 depends on the QoS guide.
- The command reference example that calls a policer uses `action drop` in one place and `action accept` in another. q6 uses `accept`, as the chapter does.
- The unit of `bandwidth-downstream` is not used.

## Chapter 53: points to check (FIX-ensdwi-course)

- `bandwidth-downstream` "(kbps)": unit not stated on a 26.x page (already reported by FIX-ensdwi-bank-security).
- Adaptive QoS: the chapter does not show `show platform software sdwan qos adapt history`, the most useful output for troubleshooting. It also leaves out the 90 % thresholds.
- The restriction that per-VPN QoS cannot be configured together with per-tunnel QoS (Per-VPN QoS page) is missing.
- Policing: "Drops the excess" / "Remarks the excess" is right, but the 26.x limitation on PLP should be mentioned next to `exceed remark`.
- Shaping: the overview of the QoS page also says "Subinterfaces on VLANs do not support shaping", while its note and the QoS on Subinterface page support shaping on Layer 3 subinterfaces. The chapter follows the second one.

## Mock-exam questions

No error found in the 5.4.x questions.
