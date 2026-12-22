# QZ-dcai-15-containers-orchestration-monitoring — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/15-containers-orchestration-monitoring.yaml`: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 1.5.3 (3), 1.5.4 (5), 1.5.5 (2). The correct option is the longest in 2 of the 6 singles (tied with another option in both). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Text of the pages read directly: Kubernetes (Schedule GPUs, Workload Management), NVIDIA GPU Operator (time-slicing, MIG), MIG Support in Kubernetes, vGPU reference, Run:ai "How the Scheduler Works", Install DCGM Exporter, Container Toolkit installation, `nvidia-smi` manual, Slurm overview, quick start and `sbatch`.
- Cisco white paper "Addressing the Challenges of AI/ML Infrastructure": WebFetch extracts.
- No site refused access.
- Figures recomputed by script: 56 MIG instances, 14 instances, pods per node of question 10 (8, and 9 / 11 / 12 for the wrong methods).

## Doubts

1. Question 8: the exhibit combines values of several tools; it is composed for the question and is not a screen of a product. The evidence that decides (HW Thermal Slowdown, computation time per step) is given, and the stem says that the job is synchronous. GPU utilization is left out on purpose: a GPU that waits in a collective operation can still show a high utilization.
2. Question 9: the consolidation can be disabled by an administrator, hence "with its default behavior" in the stem.
3. Question 10: that all the GPUs of a pod are on one node is taught by the chapter; the Kubernetes page cited covers the limits, the labels and the node selector.
4. No question on the metrics of time-sliced containers in DCGM Exporter (two NVIDIA pages differ, Q-dcai-1c).

## Chapter to complete / correct

No error found in `15-containers-orchestration-monitoring`. Additions:

- Section `orchestration`, after "By default, the scheduler uses **bin-packing**: it fills nodes before opening empty ones, which keeps whole servers free for large jobs.": add the order of the attempts when a workload that is entitled to resources does not fit: consolidation (preemptible workloads are moved to fewer nodes, only if all of them can be placed again immediately), then reclaim from projects over their quota or fair share, then preemption of lower priorities in the same project. Used by question 9. Source: https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works
- Section `orchestration`, after "This job receives 4 × 8 = 32 GPUs and runs one task per GPU.": add that `sbatch` returns at once with a job ID, that the script runs once, on one of the allocated nodes, that only `srun` starts tasks on all of them, and that Slurm does not copy user files. Used by question 6. Source: https://slurm.schedmd.com/sbatch.html
- Section `gpu-sharing`, after the table of MIG strategies: with `single`, a pod that requests one `nvidia.com/gpu` receives an instance, not a whole GPU. Source: https://docs.nvidia.com/datacenter/cloud-native/kubernetes/latest/index.html
- Section `monitoring`, row "One GPU slower and hotter than the others": add the evidence, "HW Thermal Slowdown" or "SW Thermal Slowdown" in `nvidia-smi`. Source: https://docs.nvidia.com/deploy/nvidia-smi/

No mock-exam question found wrong. No git command, no sub-agent.
