# Q-clcor-6c — QUESTIONS, CLCOR domain `media` (2026-12-23)

44 questions in `content/clcor/questions/media/`, prefix `clcor-6c-`, English only, all draft.

- Per objective: 6.3.1 19 (`clcor-6c-tb-*`), 6.4.1 25 (`clcor-6c-llq-*`).
- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard. Exhibits: 20, all of 15 lines or fewer.
- Positions of the right answer (single): a 8, b 9, c 7, d 8. It is the longest option in 4 of 32.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-6c-` → `44 files, 0 problem(s)`; `npm run content:validate` with the same prefix: 0 problem, 0 warning.
- The figures (87.2 and 91.2 kbps per call, sums, number of calls) were recomputed with a script. No configuration was entered on a device.

## Sources read today

www.cisco.com with WebFetch, which returns extracts: check the wording before quoting. `TD/` = `https://www.cisco.com/c/en/us/td/docs/`.

- `TD/switches/lan/catalyst9300/software/release/17-12/configuration_guide/qos/b_1712_qos_9300_cg/configuring_qos.html` (default trust based on DSCP, trusted boundary with CDP, policing).
- `TD/switches/lan/catalyst9300/software/release/17-17/configuration_guide/qos/b_1717_qos_9300_cg/configuring_auto_qos.html` (commands, generated policy, video phones).
- `TD/switches/lan/catalyst9300/software/release/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html` (`switchport priority extend`, untrusted by default).
- `TD/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html` (characters 0 to about 120,000 of 160,501, and 90,000 to the end): trusted and untrusted devices, reasons against conditional trust, access lists, WAN edge policies.
- IOS XE 17: `m_qos-scheduling.html`, `m_qos-mqc-0.html`, `qos-conmgt-llq-pps.html`, `qos-conmgt-multilevel-pq.html`, `qos-hierar-sched.html`.
- Command references: `A_through_C.html` (`class-map`), `qos-m1.html` (`match dscp`), `qos_n1.html` (`priority`), `vcr-i1.html` (`ip qos dscp`).
- Notes 10105 (Layer 2 header counted by the priority queue), 7934 (bandwidth per call), 221906 (CoS trust and native VLAN).
- RFC 8325 and `help.webex.com/en-us/article/b2exve`: the addresses answer today. The text used is the copy saved by C-clcor-10. The overview of the Preferred Architecture 15 was read in the text saved by R-cisco-30.

## Doubts and choices

1. **Conditional trust: two Cisco positions.** The Catalyst guide documents `trust device cisco-phone`; the Preferred Architecture 14 advises against conditional trust for collaboration and marks with access lists on all ports. The overview of the Preferred Architecture 15 gives no detail. Questions on the command say what the command does; `tb-why-no-conditional-trust` names the Preferred Architecture.
2. **DSCP of the computer behind a detected phone** (`tb-computer-dscp-behind-phone`): the design guide says that phones rewrite only CoS on their PC port. The stem gives this fact, and the chapter says otherwise (see below).
3. **Marking when no phone is detected**: disabled trust in one place, CoS and DSCP set to 0 with Auto QoS in another. `tb-cdp-disabled-on-phone-port` asks only for the cause.
4. **Priority with a rate and `bandwidth` in one policy**: the scheduling guide refuses `bandwidth` only with an unlimited priority class; the multi-level page is stricter. `llq-three-rules` follows the scheduling guide and the design guide, which uses both together.
5. **AF31 for CUBE signaling**: default in the command reference; the stem shows it in a capture.
6. **Several `priority` classes, one queue** (`llq-two-priority-classes`): read in the older command reference, still online.
7. **Child policy of `llq-shaper-in-bits`** uses `police` and `bandwidth remaining`, so that no absolute guarantee exceeds the wrong shaper rate. That the router accepts the whole policy was not confirmed on a page.
8. The `show` extracts are simplified and built from documented line formats. The generated Auto QoS policy is simplified, with class names of our own.
9. Dragdrop `llq-dd-evidence-correction` and the fault questions rest on the documented rules; the deciding evidence is in the stem or the exhibit.
10. Nearby questions of the other batches, with other decisions: `clcor-6b-split-media-port-range` and `tb-shared-port-range-video`; `clcor-6b-sig-gateway-other-value` and `llq-cube-signaling-af31`; `clcor-6b-srtp-keeps-qos` and `llq-after-encryption`; `clcor-6a-ch-one-call-too-many` and `llq-more-calls-than-planned`. Compare them in the review. ENCOR has questions on the same MQC rules (first class, conditional limit, output only) without voice.

## Access

- **One slip**: the WebFetch of `qos-conmgt-llq-pps.html` went out with a shell command (`true`) in the same message. Every other www.cisco.com fetch was alone. No curl on that site.
- No refusal, no instruction addressed to an AI seen in the extracts, no git, no sub-agent, no Cisco page saved in the repository.

## Chapter to complete / correct

- **62-qos-trust-boundaries**, section `trust-boundary`: "A **recognized** phone extends it to itself. The computer plugged into this phone stays outside." True for the CoS only: the phone doesn't rewrite the DSCP of the computer, and the port trusts the DSCP. An input policy is needed. Same correction for the key point "Phone yes when recognized by CDP, computer no." Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html
- **62-qos-trust-boundaries**, section `trust-boundary`, table row "Cisco IP phone | Yes, if it is **recognized**": add that the Preferred Architecture doesn't use conditional trust for phones and marks with one access list policy on all access ports (range and DSCP for phones, since audio and video share a range). It trusts gateways, CUBE and application servers. Same source.
- **62-qos-trust-boundaries**, section `catalyst`: complete. The chapter doesn't mention `switchport priority extend` (the phone writes CoS 0 in the tagged frames of the computer by default). Tested by `tb-phone-default-extend`. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html
- **62-qos-trust-boundaries**, section `wireless`: complete. A switch port that trusts CoS loses the marking of frames in the native VLAN; trust DSCP toward the controller. Tested by `tb-cos-trust-untagged-frames`. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221906-understand-troubleshoot-qos-over-wirel.html
- **62-qos-trust-boundaries**: complete. An input policy at the WAN edge marks what the access layer couldn't mark. Tested by `tb-unmanaged-switch-branch`. Source: the design guide above.
- **63-llq**, section `policy-map`: complete. `class-default` can't be a priority class. Tested by `llq-three-rules`. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-multilevel-pq.html
