# QZ-dcai-42-monitoring-nexus-dashboard-intersight — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/42-monitoring-nexus-dashboard-intersight.yaml`: 6 single, 2 multi, 1 ordering, 1 dragdrop, all on 4.2.1. The correct option is the longest in none of the singles, except two ties (02 and 04). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Intersight Help Center (Data Collection, Metrics Explorer, Metrics Catalog, Device Requirements, Device Metrics Tab, Servers) and the API page `hw-gpu`: read directly with Chromium.
- www.cisco.com: WebFetch, one per message, which returns extracts and not the full page. Nexus Dashboard 4.3.1 AI VXLAN fabric settings (characters 90,000–190,000 and from 330,000), "Analyzing and Troubleshooting Your Network" (first 100,000 characters, not used), networking blueprint for AI/ML, white paper on the challenges of AI/ML infrastructure (not cited).
- NVIDIA: Install DCGM Exporter (WebFetch).
- No site refused access. No page contained instructions addressed to an AI.

## Doubts

1. All the values in the exhibits are invented. The exhibits of 04, 06 and 10 are tables, not screens of a product.
2. Question 06: the page says that the internal temperature threshold is "based on the limits published by the DCGM Exporter", without its formula. The exhibit therefore gives its value (92 °C).
3. Question 10: the reading of the counters is reasoning from the PFC and ECN mechanisms of the blueprint. The stem gives the design rule (ECN below PFC on each port), and the exhibit gives the marks by port.
4. Question 07: the answer for the NIC counters rests on the retention of 15 days (4.3.1). The stem says that no data is exported.
5. Question 09: the two schedules are in the exhibit, because the chapter does not give the intermediate steps. The learner must know which schedule applies.
6. Close mock-exam questions, checked for a different decision: `dcai-4b-alt-gpu-internal-temperature` (06 adds the power threshold and the Warning level), `dcai-4a-is-retention-two-domains` (09 adds the UCS Manager and standalone modes), `dcai-3a-pfc-trace-origin` (10 ends on a port without marks, not on a server).

## Chapter to complete / correct

`42-monitoring-nexus-dashboard-intersight`:

- Section `nd-ai-jobs`, "NIC telemetry is available on **co-hosted** clusters only.": the page has the sentence "This functionality is only available for co-hosted clusters" in the list "Guidelines and limitations: Analytics for AI fabrics", and the extract does not say that it concerns NIC telemetry only. To check in the page; no question uses it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html
- Section `nd-fabric-monitoring`, "Selecting a counter shows it **per queue**": found only for Nexus Dashboard Insights 6.5.x (search extract), not in a 4.3.1 page. The white paper cited by the chapter does not mention it. Name the release or reword. No question depends on it.
- Section `nd-ai-jobs`, after "Run the fleet collector again after a hostname change, a topology change, an interface rename or a NIC replacement.": add that the zip file is uploaded in the AI settings of the fabric, area "Job monitoring telemetry". Used by question 08. Same source as the first point.
- Same section, after "its GPUs, the optics, the interface analytics": add that the optics are those of the switch interfaces; server-interface optics counters are not available from DTS in this release. Same source.
- Same section: add that only Config-Only backup and restore operations are supported with this feature. Same source.
- Section `intersight-metrics`, after the license table: add the two down-sampling schedules (already asked by Q-dcai-4a). Used by question 09. Source: https://intersight.com/help/saas/monitoring/monitoring_data_collection
- Same section, "GPU utilization and memory utilization need the **GPU driver installed on the host**": the page puts the same note on the power of AMD GPUs. Source: https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/supported_devices_monitoring
- Same section, "Advantage (IMM and standalone) | **1 minute**": metrics of physical disks are collected every 30 minutes or longer. Same source.

No mock-exam question of 4.2.1 found wrong.
No git command, no sub-agent.
