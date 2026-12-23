# C-dcid-5: course chapters 23, 24, 25, 26 (2026-12-23)

English only. Check: `npx tsx factory/check-cert.ts dcid 23-service-profiles-vic 24-adapter-policies 25-ucs-x-design 26-compute-ai-ml` → 0 problem for these chapters.

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| 23-service-profiles-vic | 2.3.1 | 2,159 |
| 24-adapter-policies | 2.3.2, 2.3.3 | 2,158 |
| 25-ucs-x-design | 2.4.1 | 2,076 |
| 26-compute-ai-ml | 2.5.1 | about 2,040 |

23 and 24 have about 40 words left for the correction pass.

## Sources read today

`www.cisco.com` pages were read with WebFetch, each alone in its message. WebFetch returns extracts, so check the wording before quoting.

- Service profiles, UCS Manager 6.0 server guide; network-related policies, 4.3 network guide (first 100,000 characters); storage-related policies, 4.2 storage guide (Fibre Channel adapter policy defaults; the 6.0 page was not found).
- VIC 15000 data sheet and Ethernet fabric paper (first 100,000 characters); fNIC tunables guide; teaming and bonding tech note; Intersight VIC guide, guidelines page.
- X9508 data sheet, spec sheet and installation overview; IFM 25G and 100G spec sheets; X210c M8 spec sheet (V.20, 2026-12-11); X410c M8, X580p, X440p and X9516 data sheets; X-Series Direct FAQ and 9108 100G spec sheet (2026-09-08).
- FlashStack X-Series design; AI POD training design (first 100,000 characters); FlashStack AI POD design; C885A M8 specifications.
- Five spec sheets came back from WebFetch as unreadable PDF. I extracted the text from the copies that WebFetch had stored outside the repository.
- Intersight Help Center: **not reopened today**. I read text copies of 2026-12-22 made by earlier tasks (server policies, server profiles, chassis policies, supported systems).
- Not opened today, taken from R-cisco-27: end of sale of UCS Manager on 2027-12-31.

## Doubts (no question should depend on these)

1. **Interrupts for ESXi**: the VIC paper gives completion queues + 2, and the Intersight help rounds this up to a power of two. The chapter gives both.
2. **RoCEv2 and GENEVE on the same adapter**: the Help Center refuses it even on two vNICs, while the VIC guide accepts it on different interfaces for Linux and ESXi. Left out of chapter 24.
3. **VIC 15230 throughput**: the X210c M8 spec sheet contradicts itself. Its adapter list says "4x 25G with both IFM 25G and IFM 100G", and its throughput table gives 1 × 100G per IFM with the 100G IFM. The X410c M8 data sheet says 100 Gbps per server. The chapter follows the throughput table (200 Gbps, 100 Gbps per flow), which agrees with the features section of the same sheet.
4. **Server bandwidth with the 25G IFM**: the X9508 spec sheet has a line "up to 50 Gbps per compute node with two IFMs"; its diagram and the IFM sheet give 100 Gbps per node and per IFM. The chapter uses the second.
5. **X580p per chassis**: its data sheet extract says "up to four nodes" and eight GPUs, while the installation guide and the Intersight help say two nodes. The chapter says two nodes and eight GPUs.
6. **X440p with M8 nodes**: the installation guide limits it to M6 and M7, while the X210c M8 spec sheet offers it. The chapter names no generation.
7. **X-Series Direct, second chassis and rack servers in Intersight**: the older IMM guide on cisco.com refuses them; the Help Center accepts them from infrastructure firmware 6.0(1.250198), and the 2026 spec sheet agrees. The chapter says 20 servers. **DCCOR chapter 26 still states the old limit**: to be reread by its owner.
8. **Default power redundancy of the X9508**: N+1 (Help Center) or Grid (tech note, search extract). No default is given.
9. **C845A M8 maximum power**: the FlashStack extract says about 12.5 kW, the same figure as the C885A. Not confirmed, left out.
10. **Fibre Channel adapter defaults** come from the UCS Manager 4.2 guide. The Intersight help gives ranges but few defaults.
11. **EtherChannel pinning** and the vNICs-per-adapter limit on rack servers (56): left out, incomplete or inconsistent text.
12. In worked examples, the array limit (2,048 commands), the compute node estimate (1.0 kW) and the loads are invented and given in the exhibit. A question that reuses such a figure must state it.

## Points for the neighbouring chapters

- 21 and 22: chapter 25 gives the ports of the 9108 100G and the oversubscription of an IFM, but not the ports of the 6500 and 6600 Series.
- 44: chapter 23 doesn't explain initial and updating templates.
- 34: chapter 24 calculates commands per array port with the throttle count, not a bandwidth ratio.

## Access

No page refused access, and no page addressed an instruction to an AI. No git command, no sub-agent, and nothing downloaded into the repository.
