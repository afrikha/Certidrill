# Q-ensld-2c — QUESTIONS, ENSLD (300-420 v1.1), objectives 2.3.7, 2.4.1, 2.5.1, English only

58 questions in `content/ensld/questions/campus/`, prefix `ensld-2c-`: 6 for 2.3.7, 24 for 2.4.1, 28 for 2.5.1. Types: 42 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 15 easy, 30 medium, 13 hard. 19 exhibits. `CERT=ensld npx tsx factory/validate.ts --prefix ensld-2c-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources (read 2026-12-22)

All pages were read through WebFetch, which returns the extracts of a small model, not the page itself: SD-Access Solution Design Guide (several passes over its whole length), SD-Access Macro Segmentation Deployment Guide (first 100,000 characters), Campus LAN and Wireless LAN Solution Design Guide (first 100,000 characters), tech notes 8606 (redistribution) and 15986 (administrative distance), RFC 7348, 9300 (not cited), 9301. No refusal, nothing worked around.

## Doubts, to check in FIX

1. **One main source.** Almost all the questions of 2.4.1 and 2.5.1 rest on the SD-Access design guide (update of July 2026).
2. **Facts taken from chapters 26 and 27, not seen in the extracts read here:** "each control plane node holds the full database" (`control-plane-node-capacity`), "LAN Automation sets the MTU to 9100" (`lan-automation-results`), "a VN exists on every edge node unless a fabric zone restricts it" (`weakest-edge-vn-count`; the extracts only say that zones restrict edge and extended nodes).
3. **External EIGRP prefix** (`rd-external-eigrp-wrong-path`): scenario deduced from the administrative distances and from chapter 25. The exhibit is a condensed table, not a full CLI output.
4. **GRE and full-size packets** (`low-mtu-circuit-policy`): arithmetic on the header size, not a quoted statement.
5. **Path over an SD-Access transit** (`order-sda-transit-path`): the guide describes the border, the lookup in LISP/BGP and the steering to the other border. The first and last steps are assembled from the general behavior of a site.
6. **Figures invented for exhibits**, never presented as Cisco limits: 100,000 endpoints per control plane node, "Model A/B"-style VN limits (256 and 4 exist in the Catalyst Center data sheet), 40 Gbps per wireless controller.
7. **Neighboring question:** `small-building-no-fabric` and `ensld-2a-lf-stretched-vlan-all-uplinks` both end in a StackWise Virtual pair with EtherChannels. The first tests when a fabric isn't justified.

## Chapter to complete

- Chapter 26: disaster recovery of Catalyst Center also exists with one node per data center (1+1+1), besides 3+3+1; used by a distractor of `mgmt-disaster-recovery`.
- Chapter 26: a destination that can't be resolved is sent to the default border. Chapter 27 only says that new destinations are unreachable when all control plane nodes are down.
