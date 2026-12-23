# C-clcor-11 — course chapter 63 (350-801 CLCOR v2.0), English only

Date: 2026-12-23. File: `content/clcor/course/chapters/63-llq.en.md`, objective 6.4.1 in every section except the key points. Check: `npx tsx factory/check-cert.ts clcor 63-llq` → 0 problem. Word count: 2147 (`wc -w`). All figures were recomputed with a script.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases: check the wording before quoting. `TD/` = `https://www.cisco.com/c/en/us/td/docs/`.

- `TD/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html`: conditional and always-on policer, unconstrained priority (`bandwidth` rejected), minimum guarantee, excess weight, bytes counted by the scheduler (Layer 2 header, no CRC), `Priority: Strict, b/w exceed drops`.
- `TD/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-mqc-0.html`: first matching class wins, `class-default`, queueing on egress only.
- `TD/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-llq-pps.html`: `priority percent` (of the interface), 99 percent, units.
- `TD/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-multilevel-pq.html`: priority levels, the three ways to police, line `Priority: … kbps, burst bytes …, b/w exceed drops`.
- `TD/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf`: parent shaper when the provider sells less than the interface rate.
- `TD/ios/qos/command/reference/qos_book/qos_n1.html` (older command reference): `priority`, never with `bandwidth` in one class, several priority classes feed one queue, default burst of 200 ms.
- `TD/ios-xml/ios/qos/command/qos-cr-book/A_through_C.html` and `qos-m1.html`: `class-map` default match-all; several DSCP values on one line = one is enough; IPv4 and IPv6.
- `TD/ios-xml/ios/voice/vcr2/vcr2-cr-book/vcr-i1.html`: `ip qos dscp` on a dial peer, defaults EF (media), AF31 (signaling), AF41 (video).
- `TD/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/bwmgmt.html` (validated design 12.x): the class maps VOICE, VIDEO, SIGNALING, their queues, WRED on video, Layer 3 figures in locations.
- `https://www.cisco.com/c/en/us/support/docs/asynchronous-transfer-mode-atm/atm-traffic-management/10105-priorityqueuedrops.html` (2008): the priority bandwidth includes the Layer 2 header, not the CRC; allocate slightly more than needed.
- `https://www.cisco.com/c/en/us/support/docs/routers/asr-1000-series-ios-xe-sd-wan/224129-troubleshoot-interface-packet-drops-in.html`: `show policy-map interface … output`. `https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/20371-troubleshoot-qos-voice.html` (2006): read, not used.

## Doubts (question writers: don't rest a question on these)

1. **Base of a percentage in a child policy.** The scheduling guide gives the parent shaper as the base for `shape percent`. For `bandwidth percent`, the command reference says it for the Cisco 10000 only. Nothing read says it for `priority percent`. The chapter uses kbps in the child, and percentages only for a flat policy on the interface. Do the same.
2. **99 or 75 percent.** The IOS XE 17 guide says 99 percent for priority plus bandwidth percentages; the IOS 15M&T guide and old notes say 75 percent (`max-reserved-bandwidth`). No question on this figure without "IOS XE", and better none.
3. **`bandwidth` beside a limited priority class.** The validated design uses `priority percent` with `bandwidth percent` in one policy map, and the scheduling guide rejects `bandwidth` only with unconstrained priority. The multi-level page (`priority level`) is stricter: it wants a drop policer. No question on `bandwidth` with `priority level`.
4. **Several priority classes.** Classes with `priority` and no level feed one queue (older command reference); levels 1 and 2 have separate queues. The effect "a burst of video delays voice" is reasoning, not a quote.
5. **Default burst.** 200 ms in the command reference, 250 ms for always-on policers in the 17.x guide. The extract shows 60,000 bytes (200 ms at 2,400 kbps). Don't ask for it.
6. **Counters.** The `show` extract is built from documented line formats, not copied from a device. Whether the queue line "total drops" also counts the policer drops isn't documented: the extract leaves it out. The layout of a parent and child output wasn't seen.
7. **AF31 for CUBE signaling** is the default of the command reference (integrated in IOS XE 3.3S, YANG support in 17.7.1a); no page specific to CUBE on 17.x was found. A question should show the marking or the dial peer in its exhibit.
8. **WRED**: "AF42 is dropped earlier than AF41" is the purpose given by the validated design, which sets explicit thresholds. The default thresholds weren't checked.
9. **Fault table**: deduced from the documented rules; Cisco doesn't publish it. A question needs the deciding evidence in its stem. The effect of signaling in `class-default` (slow setup or failure) and the margin of 10 percent are design reasoning, not Cisco figures.
10. **Provider overhead.** The shaper doesn't count the CRC and the inter-packet gap. If the provider counts them, the shaper must be a little lower or use `account`. Left out of the chapter: a stem should say that the rates count the same bytes.

## Access

- **One slip:** the WebFetch of the validated design 12.x (second part) and that of `qos-hierar-sched.pdf` went out in the same message. Every other `www.cisco.com` fetch was alone; no `curl` on that site.
- `…/CVD/Collaboration/enterprise/15/bandwidth.pdf` (guessed address) answered 404: the bandwidth chapter of the validated design 15 wasn't found, so the 12.x page is the source of the class maps. Its markings agree with chapter 14.
- No refusal, no instruction addressed to an AI in what was read, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `63-llq`: nothing known to correct.
- `62-qos-trust-boundaries` (not written when this chapter was finished): it should agree on signaling, CS3 in the design and AF31 as the default of a dial peer.
