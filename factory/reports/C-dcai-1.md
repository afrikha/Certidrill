# C-dcai-1 — COURSE, DCAI (300-640 v1.0), English only

Files written in `content/dcai/course/chapters/`: `00-getting-started.en.md`, `11-ai-workload-types.en.md` (1.1.1–1.1.4), `12-lifecycle-use-cases-infrastructure-types.en.md` (1.2.1, 1.3.1, 1.4.1–1.4.4), `13-network-storage-components.en.md` (1.5.1, 1.5.6). About 1,310, 1,820, 2,000 and 1,930 words, table pipes excluded. `check-cert` and `content:validate --chapters`: 0 problems in these four chapters; the 61 others belong to chapters not written yet.

## Sources (fetched 2026-12-22)

- www.cisco.com: AI POD for Enterprise Training and Fine-Tuning Design Guide (characters 0–200,000 of 235,000); FlexPod RAG with NIM (whole page); FlashStack RAG (first part only); Unified Edge for Red Hat design guide (first part); "What are AI workloads?"; MSDC white paper c11-743245; Silicon One "Evolve your AI/ML Network"; NVMe over FC solution overview; high-performance data platform white paper; MDS 9.x interface buffers.
- sec.cloudapps.cisco.com: Securing AI/ML Ops.
- docs.nvidia.com: NIM benchmarking metrics, NeMo PEFT, Dynamo deployment introduction, enterprise RAG deployment guide, GPUDirect Storage overview and design guides (PDF).
- NIST AI 100-1 (Figure 3 read as an image), AI 600-1, SP 800-145. NVM Express: overview, NVMe-oF 1.1a, NVMe/TCP presentation (2019). Amazon S3 user guide.
- WebFetch answers through a summarizing model, so the wording of Cisco pages was read as extracts, not as full text.

Figures recomputed by script: end-to-end latency 10.475 s, weights of a 70B model (140 / 70 / 35 GB), 50 TB at 10 Gb/s (11.1 h), 40 cameras at 8 Mb/s (3.456 TB/day), 8 × 12.5 Gb/s = 12.5 GB/s, 2 TB checkpoint (160 s and 40 s). All decimal units.

## Not verified on a page, or choices

1. **Lifecycle stages.** Cisco publishes no numbered lifecycle that I found; the exam topic names none. The chapter uses NIST's stages (the "People & Planet / Use or Impacted by" column is left out). The "infrastructure" column is my own mapping. Do not write an ordering question on NIST's exact names without giving them in the options.
2. **Drift.** The word is not on the Cisco pages read; they describe the phenomenon (quality declines as real-world data changes, shifts in data distribution).
3. **Cloud, on-premises, hybrid.** The comparison is reasoning from NIST 800-145 and general knowledge. Cisco's "AI infrastructure report" PDF exceeds WebFetch's size limit and its web version is a gated landing page, so its cost survey figures are not used. No page read states cloud egress fees; the text says only that providers "may charge".
4. **Use-case table.** Sector and use case come from Cisco (AI workloads page, Unified Edge guide); the "requirement that dominates" column is my judgment.
5. **Inference-only cluster without a backend network** and "local checkpoints must be copied to shared storage" are deductions, not quotes.
6. **Block for a pod's persistent volume.** General rule; the FlashStack RAG guide uses iSCSI block volumes for application pods, and S3 object storage for the large files of Milvus. File volumes are possible too: a question must state the sharing requirement.
7. **Storage bandwidth.** 12.5 Gb/s per GPU is a minimum from an NVIDIA reference architecture, quoted by the Cisco guide. Name the source or give the value in the stem.
8. **Frontend 4:1 oversubscription** is a "safe starting point" in this guide, not a rule.
9. **NVMe-oF.** nvmexpress.org marks the NVMe-oF 1.1a document as historical: fabrics are now in the Base and Transport specifications (NVMe 2.4, August 2026). The facts taught (transports, NQN, namespaces) are not release-specific. I found no Cisco page on zoning of FC-NVMe devices: nothing is said about it.
10. **64K queues** is the rounded figure of the NVMe overview; the specification says 65,535 I/O queues.
11. **GPU sharing per RAG service** (half a GPU for embedding, one for the reranker, one for the LLM) is one NVIDIA design: never the basis of a question without the exhibit.

No site refused access; the only failure was the PDF size limit above. No git command, no sub-agent.
