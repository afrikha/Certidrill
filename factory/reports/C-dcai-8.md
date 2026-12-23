# C-dcai-8 — COURSE, DCAI (300-640 v1.0), English only

File written: `content/dcai/course/chapters/45-troubleshooting.en.md` (4.4.1), 8 sections, about 2,400 words with the code blocks (a little above the 2,200 of the brief: one objective covers network, compute and storage). `check-cert` and `content:validate --chapters 45-troubleshooting`: 0 problems.

## Sources (fetched 2026-12-22)

- www.cisco.com: NX-OS 10.6(x) QoS guide (PFC, queuing, QoS statistics chapters); TAC notes 217340 (TAHUSD buffer message), 216239 (CRC tracing), 221572 (link flap), 118994 (MTU); RoCE storage over VXLAN white paper; Nexus Dashboard 4.3.1 AI VXLAN fabric page (characters 0–100,000 and from 330,000); Nexus Dashboard 4.1.1 "Analyzing and Troubleshooting" (first 100,000 characters); Intersight alarms reference guide (PDF text).
- intersight.com/help (Playwright): Servers, Diagnostic Data, Troubleshooting, transceiver metrics, UCS domain network tutorial.
- docs.nvidia.com: Xid catalog, nvidia-smi, DCGM diagnostics and health, Fabric Manager, NIM CUDA driver errors, GPU Operator troubleshooting, NCCL environment, networking, GPU and RAS pages, GPUDirect Storage troubleshooting. slurm.schedmd.com troubleshooting; man7.org ping.
- WebFetch answers through a summarizing model: wording read as extracts, not full text (the Intersight pages and the alarms guide were read directly).

Recomputed by script: 2 TB at 25 GB/s = 80 s; 2,000 GB / 160 s = 12.5 GB/s = 100 Gb/s; 9000 − 28 = 8972; 4.096 µs × 2^20 × 7 = 30.06 s.

## Doubts and choices

1. **PFC watchdog syslog.** The guide says that a syslog is written when a queue is declared stuck, but I found no mnemonic for it (only the LLFC one, `TAHUSD_SYSLOG_LLFCWD_QUEUE_RESTORED`). The chapter names no mnemonic: do not invent one in a question.
2. **`show interface priority-flow-control` outputs** are my own values in the layout of the Cisco white paper. The 10.6(x) guide has no sample output. RxPPP and TxPPP are not defined there, but the per-interface detail of the same paper gives the same figures as received and transmitted PFC frames.
3. **CRC tracing** (stomped or not) and `show pie` are documented for Cloud Scale. I did not check Silicon One switches (N9364E-SG2): name the platform in a question. The 10.2(1) release is that of the TAC notes.
4. **`ib_write_bw --use_cuda`** depends on how perftest was compiled (NVIDIA's own remark).
5. **Connectivity Analysis** menu path is from the Nexus Dashboard 4.1.1 page; not checked again on 4.3.1.
6. **Xid actions** are those of NVIDIA's catalog for a tenant, simplified. Xid 48 has extra rules (Xid 154, SRAM flag). NVIDIA documents Xid 74 for A100 and H100-class GPUs.
7. **My own reasoning, not quotes**: the scope table, "the rank that reports the timeout is often healthy", the reading of `gdsio -x 0/1/2`, the "one of two links" conclusion of the checkpoint example, "large transfers hang" for an MTU fault, and "the operating system may report nothing" for a degraded virtual drive. A question on these must give the evidence in its exhibit.
8. **Alarms guide** is an Intersight Managed Mode document: `ComputeBladeThrottle` concerns blades and compute nodes. I did not check which alarms the C885A M8 raises.
9. The NIC counter definitions came from `networking-docs.nvidia.com` (redirect from docs.nvidia.com), a host that the validator does not list: not cited. Chapter 32 already teaches them.

No site refused access. No git command, no sub-agent, no process left running.
