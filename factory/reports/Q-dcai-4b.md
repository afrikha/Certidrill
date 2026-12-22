# Q-dcai-4b — QUESTIONS, DCAI, domain `operations`

28 questions, prefix `dcai-4b-`: 4.3.1 = 10, 4.3.2 = 9, 4.3.3 = 9. Types: single 20, multi 5, dragdrop 2, ordering 1. Difficulty: easy 6, medium 15, hard 7. The correct answer is the longest option in 5 of 20 `single`. 14 questions have an exhibit.
Check: `CERT=dcai npx tsx factory/validate.ts --prefix dcai-4b-` → 0 problem(s).

## Method

- www.cisco.com pages were read through WebFetch, one per message: extracts and short quotes, not the full pages.
- Intersight Help Center: read from the text captured with Chromium the same day by C-dcai-7; the pages Dashboard Management, Metrics Alarm Rules, Suppression Rules and Settings were loaded again to check them and their titles. The Metrics Catalog was not loaded again.
- NVIDIA and Slurm pages: WebFetch, and `curl` for the titles.
- Recomputed by script: average power (3,960,000 J / 600 s), metric storage (four intervals), sliding window of the alarm, NX-API interval.

## Doubts

1. All the values in the exhibits are invented. The exhibits are tables, not raw device output, except the two lines of the DCGM health check, which follow NVIDIA's sample.
2. `dcai-4b-hlt-watchdog-repeated-restore`: "the attached server must be checked" is reasoning from the watchdog mechanism. The guide shows the counters without defining each one.
3. `dcai-4b-hlt-pcie-idle-generation`: rests on "These may be reduced when the GPU is not in use" (nvidia-smi page).
4. `dcai-4b-alt-flapping-notifications`: the times follow the example of the help page (power supply, 5-minute window). "Two" is my count from it.
5. `dcai-4b-alt-mu-noisy-rules` and `dcai-4b-hlt-mu-degraded-not-down`: which conditions are normal is reasoning, as chapter 44 says. By default, Nexus Dashboard itself raises a Critical anomaly at 90 % GPU utilization.
6. `dcai-4b-tel-nxapi-sample-interval`: the factor of five is given in the stem.
7. `dcai-4b-tel-mu-congestion-loop`: the CNP counter of the server NICs in Nexus Dashboard comes from R-cisco-21 and chapter 42. The extract that I read confirms the collection of the NIC counters, but does not name CNPs.
8. Facts of Nexus Dashboard are those of Release 4.3.1, named in the stems.
9. No operations question of batches 4a or 4c existed when these were written, so overlaps with them were not checked.

## Chapter to complete / correct

- `43-telemetry-system-health`, section `health-summary`, after "**Nexus Dashboard** gives an anomaly level to each object: switch, interface, AI cluster, scalable unit, server, GPU and job.": add that the status of a scalable unit is calculated from its leaf switches and servers, and that individual links do not take part directly. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- Same chapter, section `health-indicators`, table row "PCIe | Fewer lanes or lower generation than the maximum, replays": add that the current generation and width may be reduced when the GPU is idle, so read them under load. Source: https://docs.nvidia.com/deploy/nvidia-smi/index.html
- Same chapter, section `gpu-health-checks`: add the reasons that reduce the clocks (SW Power Cap, SW and HW Thermal Slowdown, HW Power Brake), and that a pending row remapping needs a GPU reset. Source: https://docs.nvidia.com/deploy/nvidia-smi/index.html
- Same section, after "The normal sequence for a suspect node is: **drain** it in Slurm or Kubernetes": add `HealthCheckProgram`, which must itself call `scontrol` to drain the node. Source: https://slurm.schedmd.com/slurm.conf.html
- Same chapter, section `nxos-telemetry-ai`, after "Keep its interval long.": add the recommendation of about five times the processing time of the command. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- `44-alerts-log-correlation`, section `intersight-alarms`, after "or through the **ServiceNow** integration.": add the webhook failure behavior (Warning, retries for 48 hours, then Critical and delivery stopped; validate and enable to resume). Source: https://intersight.com/help/saas/settings
- Same section, after "stays active** until somebody disables it.": add that an end date in the past is refused. Source: https://intersight.com/help/saas/configure/rules/suppression_rules
- Same chapter, section `nd-anomalies`, after "**only the first one by priority** applies": add that rules with the scope All Fabrics come first and offer only Suppress, and that suppressed anomalies are not generated again if the rule is disabled. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/detecting-anomalies.html

## Access

No site refused access. One guessed docs.nvidia.com address returned 404 (not used). No git command, no sub-agent.
