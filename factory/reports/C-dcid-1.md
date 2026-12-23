# C-dcid-1: course, DCID (300-610 v1.2), English only

Files in `content/dcid/course/chapters/` (`wc -w`, front matter and tables included; limit 2,200):

| Chapter | Words | Objectives |
|---|---|---|
| `00-getting-started.en.md` | 2,061 | none |
| `11-ai-concepts-hardware.en.md` | 2,167 | 1.1.1, 1.1.2, 1.1.3 |
| `12-ai-network-needs-sustainability.en.md` | 2,154 | 1.1.4, 1.1.5 |
| `13-rdma-rocev2-infiniband-ethernet.en.md` | 2,175 | 1.2.1 to 1.2.4 |

`check-cert dcid` on these four chapters: 0 problem. Each of 11, 12 and 13 has a worked example (requirements, options, verdict per option). The method for reading requirements is in 11, section `reading-requirements`.

## Sources (read on 2026-12-23)

- www.cisco.com, WebFetch, which returns extracts and not the full text: AI/ML networking blueprint; AI/ML network challenges; AI POD training design guide (characters 0 to 200,000 of 235,327); Cisco IT data center sustainability; Nexus Dashboard data sheet; N9300 Smart Switch FAQ; What are AI workloads; AI/ML overview of industry trends.
- curl: infinibandta.org (specification FAQ, About InfiniBand); networking-docs.nvidia.com (RDMA programming guide, RoCE, subnet manager, subnet manager high availability, BlueField-3 introduction, BlueField modes, Skyway gateway); docs.nvidia.com (Dynamo disaggregated serving, RDMA setup); energystar.gov (PUE); 1.ieee802.org (802.1Qbb); rfc-editor.org (RFC 5040, iWARP).
- Exam facts, names and end-of-sale dates of chapter 00: taken from R-cisco-27, not reread.

## Doubts (for the question writers)

1. **Operational sustainability (1.1.5).** The topic gives no definition and I found none on a Cisco page. The chapter covers energy, utilization, life cycle and how manageable the platform is for its team. That scope is my reading: no question on the definition of the term.
2. **SmartNIC against DPU.** No neutral definition found. The chapter says to read the function in the stem. No question that asks for the difference between the two words. DPU, NIC mode and SuperNIC are NVIDIA's terms.
3. **InfiniBand against Ethernet.** No neutral comparison exists on the pages read. The IBTA and Cisco both make performance claims: never the reason for an answer. "Team skills" and "usually dedicated to the cluster" are judgments: state them in the stem.
4. **Distance.** The IEEE page describes PFC networks as having a limited bandwidth-delay product and hop count. That a lossless class doesn't suit long links between cities is my conclusion, so the chapter gives no kilometer limit. The IBTA mentions long-reach InfiniBand: don't write that RDMA can't leave a site.
5. **Firewall of the operating system and RDMA** (13, section `rdma`): deduced from the bypass of the network stack, not read on a page. Don't test it unless the stem gives the fact.
6. **Backend adapters: one port per GPU and one leaf.** The design guide doesn't describe backend redundancy, and the plan of checkpoints and spare capacity is general practice. A question must say how the servers are connected.
7. **Classical machine learning on CPUs** ("often enough") is general knowledge. The Cisco page only says which data suits each method.
8. **AI POD guide, frontend adapters of the C885A**: the guide says both "four available" and "up to two". Not used.
9. **Starting values** (12.5 and 25 Gbps per GPU, 4:1) are recommendations of one design guide, partly from NVIDIA. Put them in the stem.
10. **DPUs in Nexus smart switches**: the FAQ says that the Hypershield subscription is separate. Failure modes in the DPU table of chapter 11 are reasoning about placement, not quotes.
11. **iWARP** is in one table row for context. It isn't in the exam topics.

Invented figures of the examples, recomputed: 00 (2:1, 2.4:1, seven uplinks), 11 (112 GB, 3 servers, 45 h), 12 (2:1 and 1.33:1 after the loss of a spine; 53,300 and 43,680 kWh, 18 % less; 64 and 128 GPUs).

## Access

- **One slip:** the WebFetch calls for the N9300 Smart Switch FAQ and for the AI workloads page went out in the same message. All the other www.cisco.com pages were fetched alone. No curl on that site.
- No refusal (403, 401, 429). Some guessed addresses answered 404 (IBTA, NVIDIA, NVM Express) and were dropped.
- I noticed no instruction addressed to an AI in the text returned. No git command, no sub-agent. Pages were saved only in the private scratch folder.
