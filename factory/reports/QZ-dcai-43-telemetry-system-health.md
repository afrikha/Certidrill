# QZ-dcai-43-telemetry-system-health — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/43-telemetry-system-health.yaml`: 6 single, 2 multi, 1 ordering, 1 dragdrop. Objectives: 4.3.1 (6), 4.3.2 (4). The correct option is the longest in none of the singles (10: four options of equal length). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- www.cisco.com, WebFetch, one per message (extracts, not full pages): NX-OS 10.6(x) Programmability Guide, chapter Telemetry (all but the last 5,000 characters); QoS guide, Priority Flow Control; System Management guide, Online Diagnostics (not cited).
- NVIDIA, WebFetch: DCGM Feature Overview, DCGM Diagnostics, DCGM Exporter Metrics, Install DCGM Exporter, `nvidia-smi` (not cited).
- Intersight, read directly with Chromium: Servers, Metrics Catalog, API page `hw-gpu`.
- No site refused access. No page contained instructions addressed to an AI.

## Doubts

1. All the values in the exhibits are invented. The exhibit of 06 is a summary with the documented field names, not raw output.
2. Question 10: I did not see `show queuing pfc-queue` as a telemetry path in the guide. The stem says that NX-API returns its output correctly. The deciding facts (NX-API at depth 0 only, milliseconds, minimum of five seconds, five times the processing time) are documented.
3. Question 06: the guide gives two possible reasons for skipped collections (interval too aggressive, lack of resources) and for dropped payloads (resources, state of the transport). The list contains only one action for each counter, so the matching has one solution.
4. Question 07: the rule of Hardware Status (1 for ok or degraded, 0 for failed) comes from the API page and is given in the stem. The two servers with an alarm have a Critical one: the page doesn't say how a Warning alarm changes the health status.
5. Question 09: the reading of the trends is reasoning (a counter that increases, a gauge that falls), as in the chapter. The stem says that no counter was cleared.
6. Not used: the effect of acknowledging or suppressing an alarm on the health status (the page Servers does not confirm it in the part read), and the total streaming time of YANG paths, already asked by `dccor-1e-tel-cadence-streaming-time`.

## Chapter to complete / correct

`43-telemetry-system-health`:

- Section `gpu-nic-telemetry`, "if the alert you want depends on them, add them to the file and restart the exporter.": the current installation page says that changes to a collector CSV are reloaded automatically; a restart is needed for changes to the YAML configuration. Source: https://docs.nvidia.com/datacenter/dcgm/latest/installation/install-dcgm-exporter.html
- Section `nxos-telemetry-ai`, after the table of verification commands: add the meaning of the fields of `show telemetry data collector details`. Failed: invalid path or collection error. Skipped: interval too aggressive or lack of resources. Dropped: resources or state of the transport. Successful does not guarantee that data is returned. Used by question 06. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- Same section, "`counters=[detailed]` returns only the counters that aren't zero.": add that only the label `interface` accepts filters. Used by question 03. Same source.
- Same section, "If streaming a path takes longer than its interval": for YANG paths, the guide compares the interval with the total streaming time, the sum of the current streaming times of all the sensor groups. Same source.
- Section `health-summary`, after "**Intersight** calculates the health of a server **only from its known alarms**.": add that the metric Hardware Status is 1 for ok and degraded, and 0 only for failed. Used by question 07. Source: https://intersight.com/apidocs/introduction/hw-gpu/
- Section `gpu-health-checks`, diagnostic levels: add the uses named by NVIDIA (level 1 as a readiness metric, level 2 as an epilogue on failure, levels 3 and 4 by an administrator after a failure). Source: https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html
- Section `health-indicators`, "**On-demand** tests are started by you to localize a fault.": add that disruptive tests can't be run on demand, and that PortLoopback runs only on ports that are administratively down. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-online-diagnostics-10x.html

Mock exam: `dcai-4b-tel-exporter-ecc-missing`, answer "Enable the ECC rows in the metrics list and restart the exporter": still the best option, but the restart is no longer necessary according to the page above. Reword the option and its explanation.

No git command, no sub-agent.
