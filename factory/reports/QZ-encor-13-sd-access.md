# QZ-encor-13-sd-access — report

Quiz `content/encor/quizzes/13-sd-access.yaml`: 10 questions, `encor-qz-13-01` to `-10`, English only, draft.

- Objectives: 1.3.1 ×6 (01, 03, 04, 06, 08, 10), 1.3.2 ×4 (02, 05, 07, 09).
- Types: 6 single, 2 multi (06 choose two, 10 choose three), 1 dragdrop (07). Positions 6–10: multi, dragdrop, single, single, multi. No ordering item: I found no process sequence on a fetched page that is both unambiguous and not already tested by `encor-1b-sda-order-endpoint-flow`.
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts encor 13-sd-access` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources

Every fact comes from the page I fetched on 2026-12-08: "Design Zone - Software-Defined Access - Cisco" (cisco-sda-design-guide.html). I checked: EID and RLOC definitions, /32 Loopback 0 and "RLOC reachability cannot use the default route", the guidance on Layer 3 routed access, point-to-point links and no STP, IS-IS with LAN Automation and OSPF for a manual build, BFD, MTU (50 bytes, DF bit, minimum 1550, 9100), intermediate nodes (no VXLAN, IP reachability only), "no inter-VN communication unless route leaking" and "use an external firewall", and micro-segmentation inside a VN. Also: two control plane nodes recommended, uncached remote endpoints unreachable while the control plane is down, fabric AP VXLAN to the edge with CAPWAP control to the WLC, OTT definition, mixed mode, LISP Extranet replacing BGP route leaking, CMD inline tagging discarded by a next hop that does not understand it, SXP for devices without inline tagging, VRF-aware peer for shared services, the Layer 2 handoff rules, and the extended-node traffic encapsulated by the edge node.

## Doubts and inferences

- 06: the guide says that endpoints cannot reach **uncached** remote endpoints while the control plane is down. The opposite statement (cached mappings keep working) is inferred from it and from the chapter's Exam trap. It is not quoted from the guide. The exhibit pins LISP/BGP and dedicated control plane nodes so that no border holds the HTDB.
- 07 t4: the border querying the control plane node for traffic entering the fabric comes from the chapter and general LISP behaviour (ITR map-request). I found no Cisco sentence on the fetched parts that says it explicitly.
- 02 and 03 test fabric and OTT wireless as SD-Access elements, as the chapter does. The profile says wireless as a domain left ENCOR v1.2. The chapter treats fabric wireless as part of 1.3, so I kept it to these two items.

## Chapter / mock exam remarks (not edited)

- Chapter 13 states EtherType 0x8909 for CMD and an 802.1Q trunk between extended node and edge node. Neither appears on the parts of the design guide I fetched (not used in the quiz).
- Close but different decisions in the bank:
  - 10 shares the MTU fact with `encor-1b-sda-underlay-mtu`, but it combines it with the default-route and routed-access rules.
  - 09 relates to `encor-1b-sda-sgt-propagation-two` and `encor-1b-sda-ip-transit-sgt-lost`. Its decision is the diagnosis of inline-tag drops by a non-capable next hop.
  - 08 relates to the distractor "edge nodes route between VNs" of `encor-1b-sda-segmentation-two`.
