# C-dcai-7 — COURSE, DCAI (300-640 v1.0), English only

Files in `content/dcai/course/chapters/`: `41-benchmarks.en.md` (4.1.1), `42-monitoring-nexus-dashboard-intersight.en.md` (4.2.1), `43-telemetry-system-health.en.md` (4.3.1, 4.3.2), `44-alerts-log-correlation.en.md` (4.3.3, 4.3.4). About 1,950 to 2,200 words each without code blocks. `check-cert`: 0 problems in these four chapters. `course.yaml` was not touched: its `references` for these chapters are still empty; the pages are listed at the end of each chapter.

## Method

- www.cisco.com pages were read through WebFetch, which returns extracts and short quotes, not the full page. Intersight Help Center and API documentation were read in full with Chromium.
- Figures recomputed by script: 391/400, NCCL algbw and busbw (32 ranks), DLB gains, GiB/s to GB/s and Gb/s, scaling efficiency, syslog priority.
- No page refused access. `docs.nvidia.com/datacenter/dcgm/latest/gpu-telemetry/dcgm-exporter.html` is only a redirect notice, and `docs.nvidia.com/doca/sdk/doca-telemetry-service-guide` redirects to a host that is not accepted: not followed. The `nccl-tests` and `perftest` repositories on github.com were not fetched.

## Doubts and points for the question writers

1. **NCCL arguments and bus bandwidth definition** (`-b`, `-e`, `-f`, `-g`; factor 2(n-1)/n) come from a search extract of the `nccl-tests` README and PERFORMANCE.md, not a page I opened. The factor reproduces the busbw column of NVIDIA's BasePOD output exactly (152.37 × 1.9375 = 295.22). Cite the BasePOD page.
2. **"94.9 average, 295 at large sizes"** is NVIDIA's published run. Do not present it as a target for a Cisco cluster.
3. **`ib_write_bw` options** `-a`, `-F`, `-q`: seen in NVIDIA examples; the meaning of `-a` is read from the output sizes, `-F` is not explained in the course.
4. **391 Gb/s**: Cisco's measure in one white paper (June 2025). Use it only with the source conditions (400 Gb/s port, large messages).
5. **PFC watchdog syslog text**: the PFC chapter says that a syslog entry is created but shows no PFC message (only an LLFC one). No invented message in the course; do not write one in a question. No BGP message text either (not seen for NX-OS).
6. **Nexus Dashboard interface view**: the Trends and statistics tab and its congestion counters were seen in the 4.1.1 guide (search extract) and white papers, not in a 4.3.1 page. No thresholds are published for mild, moderate and severe: no question on numbers. The "more than 100 microbursts" anomaly is a 4.1.1 value, left out.
7. **AI job facts** (5 minutes, 30 seconds, 15 days, 15 minutes, 90 % and 90 °C, co-hosted cluster) are from the 4.3.1 AI Data Center VXLAN fabric settings page. State the release in the stem.
8. **DTS port 9100 and Fluent Bit ports 4319/4320** are sample-configuration values: left out.
9. **GPU metrics on the UCS C885A M8**: the Intersight device table gives a minimum firmware for GPU metrics on this server, but the API page `hw-gpu` does not list it for GPU utilization, GPU memory utilization and bytes (it lists it for clocks, power, PCIe and status). Avoid "GPU utilization of a C885A in Intersight".
10. **GPU driver**: the metrics table requires the driver for utilization and memory utilization (NVIDIA) and for AMD power. The course gives only the first two.
11. **DCGM diagnostic durations and levels** differ between two NVIDIA pages (three levels in the feature overview, four in the diagnostics page): no exact duration in the course.
12. **NX-OS telemetry example**: path labels, `query-condition` and intervals are from the guide. `path "show queuing interface" depth 0` applies the documented NX-API source to that command; this exact path was not seen in the guide.
13. **Watchdog output**: extract of the guide's sample, with rows removed. "Still being dropped" is my reading of `[Shutdown]` with Restored 0.
14. **Metric alarm rules**: the supported metric list (no GPU) and limits are those of the December 2026 help page and may grow.
15. **Tables of interpretation** (ECN/PFC patterns, result combinations, which conditions deserve an alert, common chains) are reasoning from the documented mechanisms, not quotations. The incident time line is invented.
16. **MLPerf**: rounds seen: Training v6.1, Inference v6.1, Storage v3.0. The Storage utilization limits (90 % and 85 %) are those of v3.0. The Inference page names the Offline and Server scenarios, but not their latency limits.
17. Not opened, from general knowledge: `show system resources`, `show environment`, `show logging nvram` after a reload, `journalctl -k`, `libaio` with `direct=1`.
