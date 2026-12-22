# FIX-dcai-bank-operations — correction pass, DCAI question bank, domain `operations`

Date: 2026-12-22. Scope: `content/dcai/questions/operations/**` (137 files, `dcai-4a` to `dcai-4c`). Every file was read. 24 files were changed: 16 in their content, 3 only for `shuffle: false`, 5 only in a reference title. None was created or deleted. Ids, objectives, types, difficulty, `status: draft` and answer keys are unchanged.

Checks:
- `npm run -s content:validate -- --cert dcai`: 0 problem(s), 0 warning(s).
- `CERT=dcai npx tsx factory/validate.ts --prefix dcai-4`: 137 files, 0 problem(s).
- The correct answer is strictly the longest option in 17 of 100 `single` questions (34 with ties).
- `shuffle` is never inside `body`. No explanation describes a test made by the authors.
- Recomputed by script: NCCL bandwidths, GiB and GB, scaling efficiency, energy and power, metric storage, checkpoint rate. By hand: message rates of `ib_write_bw`, NCCL time-outs, syslog priorities, time zones, packet size with DF, outage of the webhook. No figure had to be corrected.

Short names:
- ND = https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- WP = https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html
- PFC = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- XID = https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- TRI = https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html
- IS = https://intersight.com/help/saas/monitoring/

## Changed files

Near-duplicates:
- `4a-is-host-energy-kwh`: rewritten. It now asks which Metrics Explorer query charts the energy per day and per type of device (Host Energy, Sum, Group By Host Type). `4b-tel-energy-average-power` keeps the calculation. IS + monitoring_tutorial_user_stories/tutorial_analyzing_energy_consumption, IS + monitoring_metrics_explorer
- `4a-nd-mu-expected-behavior`: rewritten (completion time estimated from the time limit, Config-Only backup). `4c-mu-nd-normal-behavior` keeps the five-minute synchronization and the present topology. The deduced option on a job submitted two minutes ago is gone. ND
- `4a-nd-pause-received-from-server`: rewritten. Same decision as `4c-pfc-follow-pauses` (the server at the end is the source). The stem now gives this fact and asks which counter shows that the congestion spreads: PFC sent on the uplinks. WP

Facts and evidence:
- `4c-fabric-manager-version`: rule confirmed (package versions must match for driver releases earlier than 620; from 620, Fabric Manager has its own versions). "Always upgrade both together" removed. The server is now an HGX A100, for which the guide states the failure with `cudaErrorSystemNotReady`. https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- `4c-dd-xid-reaction`: for Xid 95, the catalog says reset the GPU, and the triage page says reboot the node when MIG is disabled. The option now covers both. XID, TRI
- `4c-xid74-after-79`: the catalog describes a GPU connected to the failed one by NVLink. The server now has four A100 GPUs connected directly, without NVSwitch, and the three others log Xid 74. "One second after" corrected (0.7 s). XID
- `4c-nccl-wrong-interface`: NCCL doesn't select `docker*` if another interface is available. `docker0` replaced with `virbr0`. https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html
- `4b-tel-exporter-ecc-missing`: the exporter reloads its CSV file when it changes. Restart removed from the option and the explanation, second reference added. https://docs.nvidia.com/datacenter/dcgm/latest/installation/install-dcgm-exporter.html
- `4a-is-x580p-node-mapping`: the node reports Host Energy and Host Power State, not Host Power. The unsupported reason ("because the GPUs are then used by this server") removed. IS + monitoring_supported_metrics/supported_devices_monitoring
- `4b-tel-energy-average-power`: the counter is described as cumulative and never reset, without attributing this reading to Intersight, whose charts use the sum per period. IS + monitoring_supported_metrics/monitoring_supported_metric
- `4b-hlt-watchdog-repeated-restore`: the mechanism of the watchdog is now in the stem. PFC
- `4c-checkpoint-one-link`: the stem gives the rule of the bond (one link for each flow). No page consulted for this rule; it is given.

Release of Nexus Dashboard in the stem:
- `4a-nd-mu-congestion-score`: 4.1. The three measurements are confirmed by the white paper, whose revision history names ND 4.1. The parts read of the 4.3.1 pages don't mention the score. WP
- `4a-nd-ecn-missing-one-leaf`, `4a-nd-ord-ecn-pfc-tuning`, `4a-tool-mu-intersight-needs`: 4.3.1. In the first two, the counters are those of the switches, collected by Nexus Dashboard, so nothing depends on a view per queue. ND

`shuffle: false` added at the level of the question (options in ascending order): `4a-bm-mlperf-storage-au`, `4a-bm-nccl-busbw-compute`, `4a-bm-mu-mlperf-compare`.

Reference title completed ("2. Benchmarking GPUDirect Storage — …", https://docs.nvidia.com/gpudirect-storage/configuration-guide/benchmarking-gpudirect-storage.html): `4a-bm-dd-results-suspect`, `4a-bm-dd-tool-layer`, `4a-bm-gds-compare-path`, `4a-bm-gds-files-first`, `4a-bm-gds-units-target`.

## Doubts settled without a change

- Xid 31 (`4c-log-xid31-follows-job`): the catalog says that it is typically an application error, but that the driver or the hardware can cause it; the triage page suspects the hardware. The job history of the exhibit decides. XID, TRI
- `4c-nccl-timeout-90s`: values 0 to 31 are valid, default 20, retry count 7 at most. The table of the page gives 60 s, 2, 4 and 8 minutes for 21 to 24. NCCL environment page
- `4a-nd-dd-ai-data-sources`, `4b-tel-mu-congestion-loop`: CNP and NACK counters come from DTS. ND
- `4a-nd-gpu-warning-suppressed`: warnings always suppressed, critical temperature 90 °C by default, only the power threshold can't be changed. ND
- `4b-hlt-scalable-unit-link-down`, `4a-nd-email-needs-intersight`, `4a-nd-monitored-expected-config`: confirmed. ND
- `4c-nd-elam-needs-traffic`, `4a-nd-traffic-analytics-switch`, `4a-nd-delta-analysis`: confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html
- `4b-alt-flapping-notifications`: the sequence is that of the example of the help page, which gives two notifications. `4b-alt-metric-window-clear`: the clearing rule is documented.
- `4c-log-same-second`, `4c-log-nvram-severity`: confirmed (System Message Logging, 10.6(x)).
- `4c-roce-in-group-0`: the title of the page "Monitoring QoS Statistics" is exact.

## Not confirmed / left as is

- `4c-pfc-follow-pauses` and `dcai-3a-pfc-trace-origin` (domain `deployment`, another agent) ask the same decision with almost the same exhibit. One of them should be rewritten; not done here, because the second file is outside this scope.
- `4b-tel-status-rollup-minimum` and `4a-is-explorer-min-by-host` both use the statistic Minimum, on different metrics and with different distractors: kept.
- `4a-bm-ib-host-good-gpu-bad` and `4c-gpudirect-acs-redirect` start from the same symptom; the first asks for the location, the second for the correction: kept.
- Reasoning on evidence given in the exhibit, kept: `4a-bm-dd-results-suspect`, `4a-bm-scaling-efficiency`, `4a-nd-ecn-missing-one-leaf`, `4b-alt-mu-noisy-rules`, `4b-hlt-mu-degraded-not-down`, `4c-mtu-ping-df`.
- The PFC guide doesn't define RxPPP and TxPPP. The explanations use the usual meaning (received, sent).
- The title of the fio page contains a version number that changes with each build: the short title is kept.
- The Intersight alarms guide (PDF) was not opened again; the three alarms used were compared with the text extracted by C-dcai-8.

## Chapter to complete / correct

- `45-troubleshooting`, section `compute-messages`, Xid table: for Xid 95, add that the triage page asks for a reboot of the node when MIG is disabled, while the catalog asks for a GPU reset. TRI, XID
- Same section, "means that **Fabric Manager** is not running, or does not match the driver version": the versions must match only for driver releases earlier than 620 (already asked by Q-dcai-4c). https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- `42-monitoring-nexus-dashboard-intersight`: name the release where the congestion score is described (white paper, revision for ND 4.1). WP

## Access

- www.cisco.com: WebFetch only, one per message (extracts and short quotes). docs.nvidia.com, slurm.schedmd.com, fio.readthedocs.io and mlcommons.org: pages downloaded and read directly. Intersight Help Center: text captured the same day by the question and course agents, and one page title loaded with Chromium.
- No site refused access. No page contained instructions addressed to an AI. No git command, no sub-agent.
