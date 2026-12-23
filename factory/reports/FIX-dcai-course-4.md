# FIX-dcai-course-4 — correction pass, DCAI course chapters 41 to 45 and their quizzes

Date: 2026-12-22. Scope: `content/dcai/course/chapters/41` to `45` and `content/dcai/quizzes/41` to `45`. Five chapters and two quizzes changed (43, 45); quizzes 41, 42 and 44 were read and needed no change. No file created or deleted, except this report. Ids, objectives, types, difficulty, answer keys, section markers and `status: draft` are unchanged. No bank question was changed, and no chapter fix makes one wrong.

Checks: `content:validate --cert dcai`: 0 problem(s), 0 warning(s). `check-cert.ts dcai`: 0. `check-quiz.ts dcai`: 0.

Short names:
- ND = https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- ND-T = https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html
- TEL = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- NCCL = https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/
- GDS = https://docs.nvidia.com/gpudirect-storage/
- XID = https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- IS = https://intersight.com/help/saas/

## Errors corrected

- `41-benchmarks`, fio: the tool invalidates the cached pages of its files before it starts; the cache distorts a test when small files are read again in a loop. https://fio.readthedocs.io/en/latest/fio_doc.html
- `41-benchmarks`, MLPerf Inference: definitions of Offline and Server removed, because the cited page doesn't give them; what remains is the load generator, the pattern and the metric of each scenario. https://mlcommons.org/benchmarks/inference-datacenter/
- `41-benchmarks`, ECMP sufficient: the reason is now the rail-optimized design. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html
- `41-benchmarks`, gdsio: the comparison of the CPU use removed (not on the page). GDS configuration-guide/benchmarking-gpudirect-storage.html
- `41-benchmarks`: sentences on how Cisco ran its tests replaced with the documented method of MLPerf Training (extremes discarded, rough variance) and with published values. https://mlcommons.org/benchmarks/training/
- `42-monitoring-nexus-dashboard-intersight`, counters per queue: removed from the section and from the key points (found only for Nexus Dashboard Insights 6.5.x); the chapter now sends the reader to `show queuing interface`. ND-T
- `42`, co-hosted clusters: the restriction applies to the whole feature "Analytics for AI fabrics", not only to the NIC counters. ND
- `42`, congestion score: Release 4.1 named. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html
- `43-telemetry-system-health`, DCGM Exporter: the counters CSV reloads automatically; only the YAML configuration needs a restart. https://docs.nvidia.com/datacenter/dcgm/latest/installation/install-dcgm-exporter.html
- `43`, PCIe: read the values under load; an idle GPU may reduce the link generation and width. https://docs.nvidia.com/deploy/nvidia-smi/index.html
- `43`, stale telemetry: the interval of a YANG path is compared with the total streaming time of all the sensor groups. TEL
- `45-troubleshooting`, Fabric Manager: package versions must match only for driver releases earlier than 620; the error `cudaErrorSystemNotReady` is now tied to HGX A100, for which the guide states it. https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html

## Additions that a quiz or bank question needs

- `41`: write test first with `-D` (GDS benchmarking page); `NCCL_IB_DISABLE=1` (NCCL env.html); memory rules of MLPerf Storage (https://mlcommons.org/benchmarks/storage/).
- `42`: traffic analytics prerequisites, Delta Analysis (ND-T); upload of the collector file, Config-Only backup, optics of switch interfaces only (ND); down-sampling schedules, new endpoint after a new claim (IS monitoring/monitoring_data_collection); driver for the power of AMD GPUs (IS monitoring/monitoring_supported_metrics/supported_devices_monitoring); webhook port 443 (IS settings).
- `43`: collector counters, filter only on `interface`, five times the processing time (TEL); reasons for reduced clocks and pending row remapping (nvidia-smi page); level 1 as a readiness check (https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html); `HealthCheckProgram` (https://slurm.schedmd.com/slurm.conf.html); Hardware Status (https://intersight.com/apidocs/introduction/hw-gpu/); status of a scalable unit (ND).
- `44`: limit of 500 alarms (IS configure/rules/metric_alarms_rules); end date in the past (IS configure/rules/suppression_rules); webhook failure (IS settings); slots of the timeline (IS monitoring/topology/historical_event_timeline); All Fabrics rules, suppressed anomalies, maintenance (https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html); `logging origin-id` and NVRAM log (https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-system-message-logging-10x.html); time stamp offset and `isSynced` (https://www.rfc-editor.org/rfc/rfc5424.html); Xid 74 caused by the peer (XID).
- `45`: Xid 45, 74 and 154, reboot for Xid 95 without MIG (XID, https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html); CRC minus stomped CRC (https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/216239-nexus-9000-cloud-scale-asic-crc-identifi.html); method for a flapping link and `link-down-rca` (https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/221572-troubleshoot-link-flap-issue-on-nexus-90.html); ELAM (ND-T); very short jobs (ND); GID index, `--shm-size`, Slurm limits, `nvidia-peermem` at each start, late ranks, `ncclras -D`, `ib_write_lat`, `rdma statistic` (NCCL troubleshooting pages); comparison of the three gdsio paths and denylist (GDS troubleshooting-guide pages).

## Quiz questions changed

- `43-03`: explanation of option b: a path label doesn't accept a depth. TEL
- `45-05`: HGX A100 servers in the stem and the explanation (Fabric Manager guide).
- `45-08`: the stem now gives the rule that a healthy job must not be interrupted. The priority of Xid 154 is documented (XID).
- `45-09`: the stem gives the rule that a slow element slows every path that uses it.
- `45-10`: RxPPP and TxPPP are defined in the exhibit.
- Other questions listed as deduced (41-07, 41-10, 42-10, 43-09, 44-06, 44-10, 45-04, 45-07): the rule or the evidence was already in the stem or the exhibit, or the chapter now teaches it. No change.

## Not confirmed / left as is

- Per-queue counters in Nexus Dashboard 4.3.1: no page found; that isn't proof that the view doesn't exist. No question depends on it.
- The subtraction CRC minus stomped CRC follows from the TAC note (the CRC counter covers both types, and the two ASIC registers add up to it), which doesn't show the calculation itself.
- The comparison of the three gdsio paths is reasoning from the documented paths; NVIDIA publishes no such table.
- Fabric Manager on HGX H100 and later: the effect of a stopped service on new CUDA jobs depends on persistence mode, so the chapter names HGX A100 only. From release 620, systems with NVSwitches older than the fourth generation still check the version of a library that the driver installs; not taught.
- Delta Analysis: the health and configuration comparison was confirmed by FIX-dcai-bank-operations; the parts of ND-T read here show only its title.
- Requests of the QZ reports not followed, because no question needs them: menu path of the expected telemetry configuration, collection interval of physical disks, on-demand diagnostics, uses of DCGM levels 2 to 4, small I/O on Lustre.
- Chapter 45 is long (about 3,100 words with its code blocks); every addition has a question behind it.

## Access

- www.cisco.com: WebFetch only, one per message, which returns extracts and not full pages. One web search limited to www.cisco.com for the per-queue view.
- docs.nvidia.com, slurm.schedmd.com, fio.readthedocs.io, mlcommons.org (Training, Storage) and the Intersight Help Center: read in the copies that other agents of this wave downloaded the same day. The MLPerf Inference page was fetched again, and RFC 5424 was downloaded.
- No site refused access. No page contained instructions addressed to an AI. No git command, no sub-agent.
