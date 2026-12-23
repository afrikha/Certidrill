# Q-dcai-4a — QUESTIONS, DCAI, domain `operations`

59 questions, prefix `dcai-4a-`: 4.1.1 = 25, 4.2.1 = 34. Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: easy 15, medium 29, hard 15. 18 questions have an exhibit. The correct answer is the longest option (ties included) in 11 of 43 `single`.
Check: `CERT=dcai npx tsx factory/validate.ts --prefix dcai-4a-` → 0 problem(s).

## Method

- www.cisco.com pages were read through WebFetch, one per message: extracts and short quotes, not full pages. The Nexus Dashboard 4.3.1 AI VXLAN page was read in four parts (from characters 90,000, 130,000, 230,000 and 330,000); the first 90,000 were not read.
- Intersight Help Center: loaded with Chromium for this task and read directly (Data Collection, Device Requirements, Metrics Catalog, Metrics Explorer, Device Metrics Tab, Overview, webhook part of Settings).
- NVIDIA, fio, MLCommons, Splunk: WebFetch, and `curl` for most page titles.
- Recomputed by script: 48 GiB/s = 51.5 GB/s, 38.2 GiB/s = 41.0 GB/s, busbw with 16 ranks (190.0 × 1.875 = 356.2), scaling efficiency (96, 92, 70 %), 259,200,000 J = 72 kWh, message rates of the `ib_write_bw` table.
- Compared with batches 4b and 4c. Four questions were replaced because 4c (host name mismatch, missing NIC data, short job) and 4b (counter missing in the exporter file) test the same decision.

## Doubts

1. Exhibit values are invented, except the NCCL table of `bm-nccl-average-line`, which is NVIDIA's published run. The 391 Gb/s of Cisco is given with its conditions in the stem of `bm-ib-plateau-normal`.
2. `bm-ib-host-good-gpu-bad`, `bm-dd-results-suspect`, `bm-scaling-efficiency`, `bm-mu-watch-switches`, `nd-ecn-missing-one-leaf`, `nd-pause-received-from-server`: the interpretation is reasoning from the documented mechanisms, not a quotation. The evidence is in the stem or the exhibit.
3. Meaning of the perftest options `-a`, `-q`, `-n`, `-x` and `--report_gbits`: the NVIDIA pages use most of them without a definition. `-x` (GID index) appears only as a wrong option, from general knowledge.
4. `bm-gds-units-target` relies on gdsio reporting GiB/s. This was read in the sample output of `gds_stats`; the stem gives the unit.
5. `nd-gpu-warning-suppressed`: "Warnings are always suppressed" and the default of 90 °C were read. That the critical temperature threshold accepts 80 °C is deduced from "GPU thresholds can be changed, except power".
6. `nd-mu-expected-behavior`: "a job submitted two minutes ago isn't in the list yet" is deduced from the synchronization every 5 minutes. `dcai-4c-mu-nd-normal-behavior` has the same format with other observations.
7. `is-host-energy-kwh` and `dcai-4b-tel-energy-average-power` both use the host energy counter: one asks for kWh, the other for the average power.
8. `is-x580p-node-mapping`: "because the GPUs are then used by this server" is my explanation. The condition itself is quoted.
9. `nd-delta-analysis`: menu names and functions come from the 4.3.1 page, which was read in extracts.

## Chapter to complete / correct

- `41-benchmarks`, section `storage-benchmark`, "The default is buffered I/O, and a second run could then measure the memory of the server.": not exact for a default run, because fio invalidates the page cache of its files before it starts (`invalidate`, default true). Say instead that files smaller than the memory, read again in a loop (`--time_based`), come from the page cache. Source: https://fio.readthedocs.io/en/latest/fio_doc.html
- Same section, after "`-I 1` writes, 2 and 3 are random read and random write.": add that with `-D` a write test must run first, because it creates the files that a read test needs. Source: https://docs.nvidia.com/gpudirect-storage/configuration-guide/benchmarking-gpudirect-storage.html
- Same chapter, section `collective-benchmark`, after "One node good, two nodes bad": add that `NCCL_IB_DISABLE=1` makes NCCL fall back to IP sockets, so `ib_write_bw` is good and NCCL is slow. Source: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- Same chapter, section `benchmark-layers`, "drops the fastest and the slowest run, and averages the rest": MLCommons uses the same rule; it could be cited too. Source: https://mlcommons.org/benchmarks/training/
- `42-monitoring-nexus-dashboard-intersight`, section `nd-fabric-monitoring`, after "it shows the expected telemetry configuration, and you copy it to each switch yourself.": add the path, Admin > System Status > Telemetry > Switches, Actions > Expected configuration, and that Telemetry is enabled on the General tab of the fabric settings. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- Same section, after "and PTP enabled.": add traffic analytics (latency, congestion and drops per conversation), which needs NTP and PTP and requires flow telemetry and its rules to be removed from all fabrics first. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html
- Same section: Delta Analysis (health delta and configuration delta between two snapshots) is only named in chapter 44; one sentence here would help. Same source.
- Same chapter, section `intersight-metrics`, after the license table: add the down-sampling steps (Advantage: 1 minute to day 63, 5 minutes to day 125, then 10 minutes; Essentials: 10, 30 and 60 minutes), that minimum, maximum and average are preserved, and that a device claimed again is a new endpoint whose history is found with its serial number. Source: https://intersight.com/help/saas/monitoring/monitoring_data_collection
- Same chapter, section `one-view`, "**Intersight webhooks** push events, such as a new alarm, to an HTTPS endpoint": add that only port 443 is supported. Source: https://intersight.com/help/saas/settings

## Access

No site refused access. No git command, no sub-agent.
