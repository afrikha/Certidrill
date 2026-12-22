# QZ-dcai-39-apic-ai-fabrics — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/39-apic-ai-fabrics.yaml`, all on 3.3.2: 7 single, 1 ordering, 1 dragdrop, 1 multi. The correct option is strictly the longest in 1 of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- One deviation from the access rule: the first WebFetch of the VAST Data white paper was sent in the same message as a local Bash command (no second request to a site). All the other www.cisco.com fetches were alone in their message.
- www.cisco.com pages read: Cisco APIC and QoS (three parts, up to the end), ACI and VAST Data white paper, ACI Fundamentals 6.2(x) (load balancing), APIC release notes 6.2(1).
- WebFetch answers with extracts and short quotes, so the exact wording of the long pages was not always seen. No site refused access. No page contained instructions for an AI.

## Doubts

1. All exhibits are invented (policies, counters, change plan). They are tables, not screens of APIC. Nothing was configured.
2. Question 7: the page says that the Custom QoS policy of the **source** EPG applies when the contract gives no class. The direction problem (one EPG with the policy, the other without) is an application of this rule.
3. Question 6: the order is the one of the VAST Data white paper. The stem gives the rule that decides it (an object is created after the objects that it refers to).
4. Question 8: "in all the levels" for the WRED Queue Base Multiplier paraphrases "Sets the baseline for WRED thresholds", in a policy that applies to the switch, not to a class.
5. Question 10: the page says that a node policy is "overriding any global policy". No question depends on a merge of the two policies. The quiz uses no accepted range.
6. Avoided: per-packet balancing (path and platforms not found), DLB on EX, FX and FX2 leaves (the Fundamentals guide says not enabled, the 6.2(1) release notes announce enhancements without a list of switches).

## Chapter to complete / correct

No error found in `39-apic-ai-fabrics`, nor in the mock-exam questions of 3.3.2. Additions:

- Section `tuning-load-balancing`, after "The pause multiplier does not exist on GX2 and H1 switches, where the ASIC calculates it dynamically.": on H2R switches, only the No-Drop PG Buffer Threshold can be configured. The page also gives a starting value of 50 for the multipliers. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/kb/Cisco-APIC-and-QoS.html
- Section `qos-level`, table row "Forward Non-ECN Traffic": the option can be configured only when Congestion Notification is enabled. Same page.
- Section `classification`, item 2 "The **Custom QoS** policy of the source EPG": say that both EPGs need the policy when the traffic flows in both directions. Same page.
- Section `worked-design`, step 3 "**Access chain**": the white paper also enables Preserve CoS on the global QoS Class page, and uses access ports without a port channel or vPC toward the array. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-vast-data.html

No git command, no sub-agent.
