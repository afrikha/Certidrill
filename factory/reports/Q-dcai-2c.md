# Q-dcai-2c — question report (2026-12-22)

46 questions in `content/dcai/questions/architecture/`, prefix `dcai-2c-`: 23 for 2.3.1 and 23 for 2.3.2. 33 single, 8 multi, 3 dragdrop, 2 ordering. 11 easy, 23 medium, 12 hard. 16 questions have exhibits. The correct option is the longest in 4 of the 33 singles. Validator: 0 problems.

Every figure was recomputed by script (bits and bytes, TB and TiB, filling, protection, windows, rebuild time).

## Doubts

- **Reasoning, not a quoted fact.** The stem gives the data that decides, but no source states the conclusion word for word: seven nodes to rebuild erasure coding 4+2 with one fragment per node (`ec-node-for-rebuild`); effects of a storage outage per workload (`dd-outage-effect`); replication reproduces a deletion or an encryption (`mu-not-covered-by-replication`); scale-up against scale-out; N-1 controllers; recovery time from restore rate.
- `or-recover-after-ransomware`: NIST SP 800-209 gives the isolated staging environment, the separate systems and credentials, and the retention lock. The order of the five steps is ours; the stem gives the rule that fixes it.
- NIST SP 800-209 was read in the PDF on nvlpubs.nist.gov; the questions cite its page on csrc.nist.gov.
- `scale-out-node-count` and `cap-data-reduction-mix` use values of the Cisco UCS with VAST Data sheet, shown in the exhibit as "sizing data" and typical ratios, without the product name. The page was read through WebFetch, which summarizes: the table wasn't seen in the original.
- `perf-superpod-level` uses the DGX H200 generation of the SuperPOD guide, with the table in the exhibit, as asked in the pipeline notes. The NVIDIA page title contains the typo "NVDIA", kept as published.
- The DGX Best Practices page (cache, RAID 0) is dated March 2022. Only its principles are used.
- `perf-small-files-metadata`: NVIDIA DALI documents the gain of tar archives; MLCommons describes small files as limited by metadata. The link between both is ours.
- The last part of the AI POD training design guide and most of the VAST deployment guide were not read. No question depends on them.
- The PDF of the RAID guide and its web page disagree on the minimum number of drives for RAID 6: no question on it.
- No access refused.

## Chapter to complete / correct

Chapter `25-storage-evaluation`. Nothing contradicts the questions. Facts tested that the chapter doesn't give:

- Section `data-path`, row "`nconnect` mount option | Several parallel TCP sessions for one NFS mount": add "up to 16 connections". Add the `hard` option: with `hard`, requests are repeated until the server answers; with `soft`, the client returns an error, which can corrupt data. Source: https://man7.org/linux/man-pages/man5/nfs.5.html
- Section `units`, sentence "Vendors sell **decimal** units and operating systems often show **binary** ones.": add that `df -h` uses powers of 1024. Source: https://man7.org/linux/man-pages/man1/df.1.html
- Section `checkpoint-writes`: add that a system can have a burst write rate and a lower sustained rate, so a long import and a checkpoint don't get the same rate. Source: https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/vast-data-ucs-ds.html
- Section `read-performance`, sentence "Packing the samples into larger files often helps more than buying drives.": it has no source. Add https://docs.nvidia.com/deeplearning/dali/user-guide/docs/operations/nvidia.dali.fn.readers.webdataset.html
- Section `protection`, sentence "The number of nodes limits the choice.": add that a rebuild after the permanent loss of a node needs one node more than the number of fragments. Reasoning from https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_cloudianhyperstore_c240m5.html
- Section `availability`, row "Deletion, corruption, ransomware": add that the snapshot interval must not exceed the RPO, and that recovery copies need a separate system, separate credentials and a lock, and are restored to an isolated staging environment first. Source: https://csrc.nist.gov/pubs/sp/800/209/final
