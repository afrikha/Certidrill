# Q-dcai-4c — questions report (2026-12-22)

50 questions, English only, all draft: `4.3.4` 9, `4.4.1` 41. Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 13 hard. 26 questions have an exhibit (more than a third: the objective is troubleshooting from messages and output). The correct answer is the longest option in 7 `single` questions of 37. `CERT=dcai npx tsx factory/validate.ts --prefix dcai-4c-`: 0 problem.

## Choices

- The task's mix adds up to 49, so there is one more `single` (37).
- Stems of `dcai-4a-` and `dcai-4b-` were read during the work. Six first drafts on the same decisions (power brake, idle PCIe link, repeated watchdog restore, GPU replacement order, tool per layer, coverage of `ib_write_bw`) were replaced, and a third question on the buffer message became an ordering question.
- Figures recomputed by script: priority 187 and 189, 4.096 µs × 2^n × 7, 4 TB in 160 s, 9000 - 28, conversions of time zones.
- Not asked, because of the review notes: text of a PFC watchdog syslog, thresholds of congestion levels, `-F` of `ib_write_bw`, alarms of the C885A, number of no-drop classes. CRC, `show pie` and buffer message questions name the platform (Cloud Scale) or show the message.

## Doubts

- `www.cisco.com` pages were read through WebFetch, which summarizes. Reference titles follow the style of the bank. The HTML title of the QoS statistics chapter was not confirmed word for word.
- The alarms guide (PDF) could not be read by WebFetch. The four alarms used (`GraphicsCardTemperatureCritical`, `ComputeBladeThrottle`, `StorageVirtualDriveDegraded`, consistency check) were checked in the text extracted for C-dcai-8.
- All `show` values are invented, in the layout of the Cisco pages or as tables. The table "Interface selected by NCCL" and the summary of `ncclras -D` with 32 ranks are adapted from the NCCL documentation.
- Reasoning, not quotes: "one link of the bond carries everything" (`checkpoint-one-link`), "large transfers hang" with a smaller MTU (`mtu-ping-df`), the missing ELAM result without traffic (`nd-elam-needs-traffic`; the page says that ELAM needs an active flow), and the common element of the Xid 31 events (`log-xid31-follows-job`). The exhibit or the stem gives the evidence.
- `fabric-manager-version`: that the service stops at each start with another version is given in the stem. The guide says only that the versions must match for drivers earlier than 620.
- Two NVIDIA pages disagree on Xid 31: the catalog says restart the application and examine it; Table 1 of "GPU Node Triage" says contact the hardware vendor. The question follows the catalog and gives evidence. The two pages also differ on the first reaction to Xid 95 without MIG (reset the GPU / reboot the node): the question only needs "before any application starts again".

## Chapter to complete / correct

- `44-alerts-log-correlation`, section `syslog-nxos`, "`show logging nvram` keeps the most critical messages after a reload.": add that it keeps the most recent 100 messages of severity 0, 1 or 2 and can't be configured, so a link failure (severity 5) is never there. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-system-message-logging-10x.html
- `45-troubleshooting`, section `compute-messages`, "means that **Fabric Manager** is not running, or does not match the driver version": add that the versions must match only for driver releases earlier than 620; from 620, Fabric Manager is versioned separately. Source: https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- Same section, table row "74 | NVLink error to another GPU or an NVSwitch": add that a healthy GPU can log Xid 74 because the GPU at the other end failed. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- Same chapter, section `intersight-nccl`, table of NCCL symptoms: add three rows. `ibv_modify_qp failed … Invalid argument`: wrong GID index, don't set `NCCL_IB_GID_INDEX` since NCCL 2.21. `failed to extend /dev/shm/…` in a container: `--shm-size`. Locked memory correct in SSH but not in Slurm: jobs must be launched with the new limits. Sources: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/networking_troubleshooting.html and https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/runtime_and_mpi_issues.html
- Same section: add `ib_write_lat`, `rdma statistic` and `ncclras -D` (compares versions, variables, ECC and Xid between ranks, without testing the data paths). Sources: the networking page above and https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/ras.html
- Same chapter, section `storage`, "GPUDirect Storage **fails silently**": add the third cause for one mount, the denylist in `/etc/cufile.json`. Source: https://docs.nvidia.com/gpudirect-storage/troubleshooting-guide/advanced-troubleshooting.html
- Same chapter, section `job-view`: add that a job that starts and ends within one 5-minute synchronization has no GPU details, that the fleet collector must run again after a hostname change, and that ELAM in a connectivity analysis needs an active flow and can't be combined with OAM. Sources: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html and https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html
- Same chapter, section `physical-errors`: name `link-down-rca` with its typical result (no PCS alignment: compare FEC, speed, autonegotiation). Source: https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/221572-troubleshoot-link-flap-issue-on-nexus-90.html

## Access

No site refused access. No git command, no sub-agent, no process left running.
