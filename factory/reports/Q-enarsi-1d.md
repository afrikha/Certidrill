# Q-enarsi-1d — 47 questions, layer3, prefix `enarsi-1d-` (English only), 2026-12-15

## Output
- 47 files in `content/enarsi/questions/layer3/enarsi-1d-*.yaml`, all `status: draft`, English only (no `fr` key).
- Count per objective: 1.9.5: 4, 1.9.6: 3, 1.10.1: 5, 1.10.2: 5, 1.10.3: 5, 1.10.4: 5, 1.11.1: 4, 1.11.2: 4, 1.11.3: 4, 1.11.4: 4, 1.11.5: 4.
- Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 12 hard. Exhibits in 17 questions.
- Checks:
  - `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-1d-` gave 47 files, 0 problem(s).
  - `npm run content:validate -- --cert enarsi --prefix enarsi-1d-` gave 0 problems and 0 warnings.
- Overlap check: I read the stems of the 1a/1b/1c batches.
  - 1b already covers "E1 beats E2" and the "equal E2 tie-break". My OSPF path questions test different decisions: the E2 metric alone deciding, the inter-area total cost, and a multi with two complete solutions.
  - 1a already covers the prefix-list `ge 24 le 24` entry and the route map that has no final permit. I did not write a prefix-list or a missing-permit question.

## Sources fetched (curl, 2026-12-15)
- IOS XE 17.x IP Routing configuration guide pages:
  - EIGRP (m_ire-enhanced-igrp)
  - EIGRP Wide Metrics
  - Configuring OSPF (m_iro-cfg-0)
  - OSPFv2 Cryptographic Authentication
  - OSPFv3 Address Families
  - OSPFv3 Authentication Trailer
  - OSPFv3 Authentication Support with IPsec
  - Configuring a Basic BGP Network
  - BGP Neighbor Session Options
  - BGP Support for 4-byte ASN
  - Removing Private AS Numbers
  - BGP 4 Soft Configuration
  - BGP Next Hop Unchanged
  - Cisco BGP Overview
- Catalyst 9300 17.14 "Configuring BGP".
- Command references:
  - EIGRP A-H, I-R and S-V
  - OSPF ospf-a1, ospf-i1 and ospf-s1. The URLs with the `iro-` file names return 404; the `ospf-` names work.
  - BGP M-N
- Tech notes: 16406, 118974, 13684-12, 13697-25, 7112-26, 6208-nssa, 13699-29, 13690-18, 8313-27, 13753-25 and 26634.
- RFCs 2328, 5340, 4271, 4456 and 3101 (rfc-editor.org).

## Exhibits
Each exhibit follows a layout seen on a fetched page, with this batch's addresses:

| Exhibit | Layout source |
| --- | --- |
| `show eigrp protocols` (classic) | EIGRP configuration guide |
| `show ip eigrp topology all-links` and the named-mode topology entry with `RIB is` | EIGRP S-V command reference |
| `show ip ospf neighbor` | 13684-12 |
| `show ip ospf interface`, and `Adv Router is not-reachable` | 7112-26 |
| `debug ip ospf adj` key-ID mismatch, including the wrapped second line | 13697-25 |
| `show ip bgp prefix` with 2 paths and `(metric n)` | Basic BGP guide and 13753-25 |
| Routing-table lines | OSPF route line in 13697-25 |

The other exhibits are configuration extracts.

## Doubts and choices (please review)
1. **Course chapter 18: invalid asdot example.**
   - The chapter says `1.169031 (= 1 × 65536 + 169031)`. That is not valid asdot, because the low-order part must be at most 65535.
   - 234567 in asdot is 3.37959. The same wrong example appears in Cisco's "BGP Support for 4-byte ASN" page.
   - My question (`enarsi-1d-bgp-4byte-regex-asplain`) uses the documentation ASN 65550 = 1.14 instead.
   - FIX-course suggested: correct the chapter 18 example.
2. **OSPFv3 AF page wording.** The Cisco page says "only one address family can be configured per instance", while its own examples put both address families under one `router ospfv3 1`. No question depends on this.
3. **Third-party AF bit.** The Cisco statement that third-party devices do not set the AF bit, so they form no IPv4-AF adjacency, may be dated now that RFC 5838 exists. `enarsi-1d-ospfv3-af-statements` uses it as Cisco documents it.
4. **iBGP between loopbacks.** In practice, `update-source` on one side is often enough. The question offers only the "both sides" option, so it remains the single defensible answer.
5. **Contradictory defaults from the pipeline notes** (EIGRP active timer, auto-summary, NHRP holdtime, IP SLA, RADIUS ports, DHCP) are not used. `Active Timer: 3 min` appears only inside the Cisco `show eigrp protocols` layout, and no answer depends on it.
6. **Minimum OSPF cost of 1** (reference/bandwidth below 1) comes from the course chapter. A distractor explanation in `enarsi-1d-ospf-reference-bandwidth` relies on it, but no fetched page states it explicitly. The stem itself states that the 1 and 10 Gbps interfaces currently have cost 1.
7. **Transit prevention with `set community no-export` on inbound routes** (`enarsi-1d-bgp-prevent-transit`) is reasoned from the well-known community definition (case-study tech note and Catalyst 9300 guide). No Cisco page shows this exact design.
