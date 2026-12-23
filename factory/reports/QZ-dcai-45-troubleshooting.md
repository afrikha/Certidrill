# QZ-dcai-45-troubleshooting — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/45-troubleshooting.yaml`: 5 single, 2 multi, 2 dragdrop, 1 ordering. Objective: 4.4.1 (10). The correct option is the longest in none of the 5 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Text read directly: NVIDIA Xid catalog, Fabric Manager guide, GPUDirect Storage troubleshooting (chapters 4 and 5), Slurm `scontrol`, one note of the NCCL environment page.
- WebFetch extracts: TAC notes 216239 (CRC), 217340 (buffer message) and 221572 (link flap), Nexus Dashboard 4.3.1 AI VXLAN fabric page, NX-OS 10.6(x) PFC chapter, NCCL pages (GPU, networking, RAS), GPU Node Triage, Initial Incident Report.
- The Intersight alarms guide (PDF) was not fetched, so no question depends on an alarm of this guide. The quiz has no Intersight question: the mock exams already cover the Intersight part of the chapter.
- No site refused access. No page contained instructions for an AI.
- Recomputed by script: 1,500 - 600 = 900 frames; ranks 5, 13, 21 and 29 = GPU 5 of servers 1 to 4; 400 Gb/s = 50 GB/s (above the 46 GB/s of question 9).

## Doubts

1. Question 7: the TAC note says that the CRC counter counts the stomped and the other frames, and that the two ASIC registers add up to it. It does not show a mixed case; the subtraction follows from this. The stem gives the rule.
2. Question 8: the catalog says to follow Xid 154 if it is present, and otherwise to reset the GPU. The restart after the end of the other job relies on the exhibit (no error on this job) and on `scontrol`, which describes a drain followed by a restart.
3. Question 9: the values are invented. The three paths and the fallback through CPU memory are documented and given; the location is the common part of the slow paths, as the exhibit shows. NVIDIA publishes no such table.
4. Question 10: the exhibits are tables adapted from the sample output of the RAS page and from the layout of `show interface priority-flow-control`. The PFC chapter says that a device sends pauses when a queue reaches its threshold. It does not define RxPPP and TxPPP (see C-dcai-8, doubt 2).
5. Question 6: the order is that of the TAC note. The step that checks the compatibility of the optics is left out of the list.
6. Question 4: the scope reasoning is that of the chapter, and the exhibit gives the evidence.

## Chapter to complete / correct

In `45-troubleshooting`:

- Section `compute-messages`, table row "48 | Uncorrectable (double-bit) ECC error | Reset the GPU": add a row for **Xid 154**, which summarizes the recovery action (none, drain, GPU reset, node reboot) and takes precedence over the action of the other Xids of the same group. Add Xid 45, the cleanup of a stopped application: with another Xid, follow the other one. Used by question 8. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- Section `physical-errors`, "The CRC counter includes both types.": add that the difference between the two counters gives the frames damaged on this link, so one port can show both faults. Used by question 7. Source: https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/216239-nexus-9000-cloud-scale-asic-crc-identifi.html
- Same section, after "gives a root cause for a flap (`link-flap-rca`) or for a port that stays down (`link-down-rca`).": add the method of the note (system message, event history to separate a physical flap from an LACP initialization, `show pie`, replacement, then a swap test of one component at a time). Used by question 6. Source: https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/221572-troubleshoot-link-flap-issue-on-nexus-90.html
- Section `intersight-nccl`, table row "RDMA good from host memory, slow from GPU memory": add that `nvidia-peermem` must be loaded on each start of the node. Used by question 3. Source: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/gpu_troubleshooting.html
- Same table, row "Job frozen in the middle of a run": add that a small group of late ranks is normal while the counts increase, and that the late ranks can be converted to a GPU, an adapter and a leaf switch. Used by question 10. Source: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/ras.html
- Section `storage`, table of the `gdsio` options: add the comparison of the three results (only `-x 0` slow; `-x 0` and `-x 2` slow; all slow). Used by question 9. Source: https://docs.nvidia.com/gpudirect-storage/troubleshooting-guide/troubleshooting-performance.html

## Mock-exam question to correct

- `dcai-4c-nccl-wrong-interface`: the exhibit says that NCCL selected `docker0` although `ens1f0` is up. NVIDIA writes that `lo` and `docker*` interfaces "would not be selected unless there are no other interfaces available". The answer (`NCCL_SOCKET_IFNAME=ens1f0`) stays right, but the exhibit is not realistic: replace `docker0` with another interface that is up and cannot reach the other servers, for example a virtual bridge `virbr0`. Source: https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html

No git command, no sub-agent.
