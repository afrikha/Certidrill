# QZ-dcai-41-benchmarks — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/41-benchmarks.yaml`, all on 4.1.1: 7 single, 2 multi, 1 dragdrop. The correct option is strictly the longest in 1 of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- www.cisco.com, one WebFetch, alone in its message: Cisco Nexus 9000 Series Switches for AI Clusters white paper.
- NVIDIA: NCCL networking troubleshooting, BasePOD cluster level NCCL test, Benchmarking GPUDirect Storage. MLCommons: Training, Storage, Inference Datacenter (read, not cited). fio documentation (first 190,000 of 332,259 characters).
- WebFetch answers with extracts and short quotes. One web search for the meaning of the `#wrong` column returned only github.com pages, which are not accepted for this repository: not opened. `curl` was used for two page titles on docs.nvidia.com. No site refused access. No page contained instructions for an AI.

## Computed by script

- Question 3: 63.1 (average of five), 60.7 (without the two extremes), 60.2 (median) minutes.
- Question 6: 391 Gb/s = 48.875 GB/s; 388 Gb/s = 48.5 GB/s; 44.0 GiB/s = 47.24 GB/s; 18.2 GiB/s = 19.54 GB/s; 182 × 1.875 = 341.25 GB/s.
- Question 9: 291.0 / 295.2 = −1.42 %, 291.3 / 295.4 = −1.39 %; 291.0 / 1.9375 = 150.2 GB/s.

## Doubts

1. All exhibits are invented, except the three AlltoAll values of question 8 (Cisco white paper, given with their conditions) and the "before" values of question 9, which are close to NVIDIA's published run.
2. The formula of the bus bandwidth and the meaning of the average line come from the `nccl-tests` project, not from a page that was opened. They are written in the exhibits of questions 6 and 9.
3. Questions 7 and 10 are reasoning: the pairs of runs and the isolation of the slow link. The NVIDIA page documents the comparison of host memory with GPU memory and the test between two nodes. In question 10 the evidence is in the exhibit.
4. Question 5: the plateau rule is from the chapter. The cited MLCommons page only describes the clients as load generators.
5. Avoided: `#wrong` different from 0 (no accepted page explains the column), MLPerf Inference scenarios (the page names them but does not define them), `--iodepth` (its entry was not in the parts read), `-F`.

## Chapter to complete / correct

`41-benchmarks` (in addition to the points of Q-dcai-4a):

- Section `job-benchmark`, sentence "It has its own scenarios: Offline is about throughput, while Server sends queries over time under a latency limit.": the cited MLCommons page does not define the scenarios. Give another source (the inference rules) or limit the sentence. https://mlcommons.org/benchmarks/inference-datacenter/
- Same section, first paragraph on MLPerf Training: add that each benchmark is run several times, that the lowest and highest results are discarded and the others averaged, with a remaining variance of about ±2.5 % for imaging and ±5 % for the others. https://mlcommons.org/benchmarks/training/
- Section `storage-benchmark`, paragraph "**MLPerf Storage** goes further without needing GPUs.": add the cache rules. The dataset of a training test must be at least five times the total memory of the clients. For a checkpoint test, each client writes more than three times its memory, unless the caches are dropped between writing and reading. https://mlcommons.org/benchmarks/storage/
- Same section, sentence "If `-x 0` isn't faster, or doesn't use less CPU, GPUDirect Storage isn't bringing its benefit": the page read does not compare the CPU use. It also says that for small I/O on Lustre, the POSIX path can have a lower latency. https://docs.nvidia.com/gpudirect-storage/configuration-guide/benchmarking-gpudirect-storage.html
- Section `collective-benchmark`, sentence "The same paper adds that when traffic stays within one leaf, plain ECMP is sufficient": correct. The paper gives the reason, the rail-optimized design, and says that the advanced modes are validated for future needs. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html

No mock-exam question found wrong. No git command, no sub-agent.
