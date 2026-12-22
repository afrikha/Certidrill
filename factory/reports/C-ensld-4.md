# C-ensld-4 — COURSE, ENSLD (300-420 v1.1), English only

Files written in `content/ensld/course/chapters/`:

| Chapter | Objectives | Words (excluding code blocks, markers and table pipes) |
| --- | --- | --- |
| `25-multicampus-route-control-vrfs.en.md` | 2.3.3, 2.3.4, 2.3.5, 2.3.7 | 2,177 (raw `wc -w`: 2,501) |
| `26-sd-access-architecture.en.md` | 2.4.1 | 1,869 (2,182) |
| `27-sd-access-fabric-design.en.md` | 2.5.1 | 1,832 (2,159) |
| `31-wan-options-provider-vpns.en.md` | 3.1.1–3.1.6, 3.2.2, 3.2.3 | 1,941 (2,242) |

`npx tsx factory/check-cert.ts ensld <the 4 chapters>`: 0 problems in these chapters. The remaining ones belong to chapters of other tasks. `content:validate` with `--chapters`: 0 problems in these chapters.

## Sources (fetched 2026-12-22)

- Chapter 25: High Availability Campus Network Design guide (PDF, old), Routed Access design guide (old), OSPF command reference (`area filter-list`, `area range`), IP routing guide 17.x (OSPF inbound filtering), Catalyst 9500 26.x OSPF and VRF-lite guides, tech notes 8606 (redistribution), 8651 (route selection, administrative distances) and 216541 (VRF route leaking), campus Network Virtualization path isolation guide (PDF, old), BGP EVPN VXLAN external connectivity guide, RFC 2328.
- Chapters 26 and 27: Cisco SD-Access Solution Design Guide (updated 2026-07-30), Catalyst Center data sheet (VN scale per edge platform).
- Chapter 31: WAN Design Summary (2017), MPLS WAN, Layer 2 WAN and VPN over 3G/4G guides (2014), Catalyst SD-WAN design guide, Extended Enterprise SD-WAN guide, cellular interfaces guide, WAN MACsec guide, MPLS Layer 3 VPN and EIGRP Site of Origin guides (26.x), OSPF sham link guide, `allowas-in` tech note, Data Center Interconnect guide (5 microseconds per km), DWDM primer (old), Mplify (formerly MEF) service pages, RFC 4364, 4577, 4664, 4762, 6513, 7209, 7432.

## Traps of the profile

None of the traps used here was contradicted by a source. Refinements taught in the chapters:

- **Summarization black hole**: the Layer 3 link between the two summarizing routers cures it only if it carries the specific routes.
- **Redistribution tags**: tags stop the feedback, but not the wrong path for prefixes that are already external in EIGRP (AD 170 against OSPF 110). An inbound filter is needed as well.
- **SD-Access transit over a 1,500-byte circuit**: not strictly impossible. Cisco's guide allows a TCP MSS adjustment on the anycast gateways, which does not help large UDP packets. Questions should not say "unsupported".
- **Border types**: the design guide keeps the terms external, internal and internal + external, but notes that the Catalyst Center interface no longer uses all of them. Keep questions on behavior (default exit or registered prefixes).

## Doubts

1. **Old validated figures.** "About 8 VRFs" for VRF-lite and "25 remote routers per VLAN" on a Layer 2 WAN come from old Cisco guides. The chapters call them guidelines; questions should not ask for the number alone.
2. **SD-Access site sizes** are guidelines that Cisco revises. The table follows the July 2026 design guide.
3. **Catalyst 9200 VN limits** (1, 4 or 32 user-defined VNs) come from the current data sheet, which also gives 16 for the Catalyst 9200CX (not in the chapter).
4. **Catalyst Center maximum latency** appears only in an image of the data sheet. It was not verified and is not in the course.
5. **From general knowledge, not from a fetched page**: E-Tree built on VPLS or EVPN with leaf isolation, a private AS per site as a cure for the AS loop check, and SXP running over TCP.
6. **`as-override`**: the dedicated tech note was not found; the behavior was taken from another Cisco MPLS guide and a search result.
7. The four worked examples (hospital group, university, hospital, clinics) are invented, and their verdicts follow from the design rules above.

## Access problems

No refusal and nothing worked around. Some pages returned 404 or redirected to a product or list page: the Network Virtualization path isolation and services edge HTML pages (the overview PDF was used instead), the OSPF design guide 7039, an `as-override` tech note and the EVPN campus design guide.
