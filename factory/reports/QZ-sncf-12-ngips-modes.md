# QZ-sncf-12-ngips-modes — report

`content/sncf/quizzes/12-ngips-modes.yaml`: 10 questions, all `status: draft`. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Objective | Type | Topic |
| --- | --- | --- | --- |
| 01 | 1.2.2 | single | Traffic stays inside its interface pair |
| 02 | 1.2.1 | single | Which device makes the copies (SPAN or tap) |
| 03 | 1.2.1 | single | MTU of a passive interface |
| 04 | 1.2.2 | multi (2) | Output lines that prove real blocking |
| 05 | 1.2.2 | single | Bypass-Force for a test |
| 06 | 1.2.2 | ordering | Link failure and recovery with Propagate Link State |
| 07 | 1.2.1 | multi (3) | Review of an ERSPAN plan (mode, flow ID range, source IP) |
| 08 | 1.2.2 | dragdrop | Tickets and `show inline-set` lines |
| 09 | 1.2.2 | single | TCP state bypass removed by a decryption policy |
| 10 | 1.2.2 | multi (3) | Review of six link designs |

Sources read with WebFetch on 2026-12-22, one call at a time: 10.x Device Configuration Guide (inline sets and passive interfaces, configuration deployment), tech note 200924, command reference `show i`, IOS XE 17.x ERSPAN. WebFetch returns summaries with short quotes, not raw pages. No access was refused.

## Choices

- Unsettled points of `factory/cisco8-pipeline.md`: no answer depends on the default of Snort fail open (the settings are given when they matter) or on the MTU of an inline set (03 is about a passive interface).
- Closest mock-exam questions: `sncf-1b-failure-to-option` (08 goes from symptom to output line, not from requirement to option), `sncf-1b-propagated-link-down` (06 asks for the whole sequence, with the recovery), `sncf-1b-erspan-prerequisites` (07 shares the routed mode condition, and adds the flow ID range and the meaning of the source IP).

## Doubts

1. 03: the guide gives the default MTU (1500) and the range (64 to 9198). It does not describe what happens to larger mirrored packets; the link between the two is from the chapter.
2. 09: the case comes from tech note 200924 only (TCP state bypass by default on inline sets, removed by a decryption policy or TSID, `tcp-not-syn`). The 10.x guide does not mention it. The fix (both directions through the same device) is a deduction.
3. 04: the bridge group ID 512 is an invented value. The tech note shows other values that are not 0, and 0 in tap mode.
4. 08: the lines come from the command reference and the tech note; no complete output is shown.
5. 06: the reaction of R1 is stated in the stem, not taken from a Cisco page.

## Chapter to complete / correct

Chapter `12-ngips-modes`. No quiz answer depends on these points.

1. Sentence: "If the requirement is "no uninspected packet, ever", clear **Down** as well and accept the outage." Too strong according to the facts already used by the mock-exam question `sncf-1b-existing-connections-after-restart`: connections that exist before a Snort restart are not inspected afterwards. The same doubt applies to the stem of `sncf-1b-never-uninspected` ("no packet may cross FTD1 without inspection"). I did not see this sentence again in the pages read for this task: to be confirmed. Source to check: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-ips.html
2. Sentence: "Put all the pairs that carry the two directions into the **same inline set**: the system then recognizes both directions as one flow." Add that fragments of one packet received on different pairs are not reassembled and are dropped. Same source URL as point 1.
3. Sentence: "**Hardware bypass** needs specific fail-to-wire network modules, available for the Secure Firewall 3100, 4200 and 6100 and the Firepower 4100 and 9300." Confirmed. Could add the other limits of the same page: IPS-only interfaces are not supported in a cluster with individual interfaces, and BFD echo packets are dropped with inline sets. Same source URL as point 1.
