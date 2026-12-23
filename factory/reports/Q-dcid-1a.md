# Q-dcid-1a: 50 questions, DCID, domain `network`

Files: `content/dcid/questions/network/dcid-1a-*.yaml`. `CERT=dcid npx tsx factory/validate.ts --prefix dcid-1a-`: 50 files, 0 problem.

| Objective | 1.1.1 | 1.1.2 | 1.1.3 | 1.1.4 | 1.1.5 | 1.2.1 | 1.2.2 |
|---|---|---|---|---|---|---|---|
| Questions | 5 | 7 | 7 | 9 | 4 | 10 | 8 |

- Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 24 medium, 13 hard. 20 questions have an exhibit.
- Right answers of the `single` questions: a 8, b 10, c 10, d 9. The right answer is the longest option in 7 of 37.
- Calculations redone: every figure is in the stem or the exhibit.

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts and not full text): AI/ML networking blueprint; AI/ML network challenges; AI POD training design guide (characters 0 to 200,000 of 235,327); What are AI workloads; AI/ML overview of industry trends; N9300 Smart Switches FAQ; Cisco IT data center sustainability; NX-OS 10.6(x) priority flow control; NX-OS 10.6(x) dynamic load balancing; RoCE storage over VXLAN.
- Other sites: NVIDIA (RoCE, BlueField modes, BlueField-3 introduction, Dynamo disaggregated serving), IEEE 802.1Qbb, ENERGY STAR (PUE), with curl.

## Doubts

- **Facts placed in the stem because no page settles them**: the 200 KB that arrive after a pause and the queue size (`rv-threshold-plan`), one UDP source port for the eight queue pairs (`rv-hash-field-queue-pairs`), the training software that needs all its servers (`tr-or-restart-after-failure`), the present functions of the CPU cores (`hw-free-cpu-cores`).
- **Fictional values**: all rates, thresholds, counters, PUE and CO2 values of the exhibits, and the switch models 1 to 4.
- `hw-tenant-administrators` and `hw-bluefield-mode-per-network` use NVIDIA's mode names (DPU mode, NIC mode, Zero Trust). The stems say that the cards are BlueField-3. No question asks for the difference between SmartNIC and DPU.
- `su-*`: no question on the definition of operational sustainability. The levers come from Cisco's paper, which says that it uses outside air and is *evaluating* containment.
- `tr-data-fits-deep-learning` tests only which data suits each method (Cisco page), not the hardware.
- DCAI has questions on the destination queue pair hash and on static pinning as configuration choices. The questions here choose the method from requirements, with other figures.
- The restart after a checkpoint is general practice: the Cisco pages say that the job halts and that checkpoints go to shared storage.

## Chapter to complete / correct

- `12-ai-network-needs-sustainability`, sentence "containment of the cold air, outside air when the climate allows it": the extract of https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html says "we're evaluating alternative cooling technologies, such as liquid immersion and containment". Containment is presented there as evaluated, not as a lever already in use.
- `13-rdma-rocev2-infiniband-ethernet`, section `ethernet`: static pinning and weighted ECMP (after the loss of a leaf-spine link) are missing. Two questions use them. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html
- `13-rdma-rocev2-infiniband-ethernet`, section `rocev2`: the hash on the destination queue pair is missing (chapter 12 only says "a hash on another field"). Same source.
- `13-rdma-rocev2-infiniband-ethernet`, section `rocev2`: add in a line that a VTEP copies DSCP to the outer header and brings the ECN mark back (chapter 19 has it). Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html
- `11-ai-concepts-hardware`, section `dpus-smartnics`: "A stricter variant also restricts what the server can do to the card" could name it (Zero Trust mode). Source: https://networking-docs.nvidia.com/doca/archive/3-6-1/bluefield-modes-of-operation

## Access

- **One slip**: the WebFetch of the Cisco page "What are AI workloads?" went out in the same message as a WebFetch of energystar.gov. All the other www.cisco.com pages were fetched alone. No curl on that site.
- No refusal (401, 403, 429). No page addressed an instruction to an AI. No git command, no sub-agent. Pages were saved only in the private scratch folder.
