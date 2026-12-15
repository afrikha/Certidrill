# Q-dccor-1e — questions DCCOR, domain `network`, objectives 1.10.1 and 1.11.1

50 files `content/dccor/questions/network/dccor-1e-*.yaml`, all `draft`, English only. Validator: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-1e-` gives `50 files, 0 problem(s). Types: single=37 dragdrop=3 multi=8 ordering=2`; `npm run content:validate -- --cert dccor --prefix dccor-1e-` gives 0 problems, 0 warnings.

- Per objective: 1.10.1 = 25 (single 18, multi 4, dragdrop 2, ordering 1); 1.11.1 = 25 (single 19, multi 4, dragdrop 1, ordering 1).
- Difficulty: 12 easy, 25 medium, 13 hard.
- Single answers: a 9, b 10, c 8, d 10. Multi answers spread over b-c, c-e, b-d, d-e, d-e, c-d, b-c, a-d (all "Choose two.").
- Exhibits: 14 questions (NX-OS telemetry configuration, `show telemetry transport 0`, `show telemetry control database sensor-groups`, `show telemetry data collector details`, a gNMI SubscribeRequest payload, the gnmi-console client command of the gNMI page, gRPC configuration, plus three plain-text plans: firewall policy, ND addressing plan, ND cluster plan). Every exhibit is 15 lines or fewer.
- No existing dccor stem on 1.10.1 or 1.11.1 when the batch started.

## Sources fetched (2026-12-15, www.cisco.com only)

- Nexus 9000 NX-OS Programmability Guide 10.6(x): Telemetry (chapter-3), Streaming Telemetry Sources, gNMI - Management Interface, gRPC Agent, gRPC Tunnel.
- Nexus Dashboard 4.3.1 articles: Exploring Your Nexus Dashboard, Detecting Anomalies, Identifying Advisories, Analyzing and Troubleshooting Your Network (4.3.1x), Configuration Compliance, Using Change Control and Rollback, Working with MCP Server, Understanding your Nexus Dashboard Fabrics, Working with Cisco Intersight, Managing Your Fabric Software, Working with Cisco Tech Support, Search and Explore; the 4.3.1 user content collection page.
- Nexus Dashboard Deployment and Upgrade Guide 4.3.x: Deployment Overview and Requirements, Prerequisites and Guidelines.
- developer.cisco.com was not used.

## Cisco self-contradictions (no correct answer depends on them)

- Telemetry guide, YANG paths: it says depth, filter-condition and query-condition are not supported for YANG, yet its own cadence example uses `depth unbounded` on YANG paths. dccor-1e-tel-event-subscription-rules (option d) relies only on the filter-condition sentence; dccor-1e-tel-cadence-streaming-time does not use the YANG depth rule.
- gNMI guide: the payload example titled "Subscribe to DME Stream/Sample" sets the outer mode to ONCE, while its mode table pairs SAMPLE with STREAM. The exhibit of dccor-1e-tel-dial-in-gnmi uses STREAM/SAMPLE (table) and the answer depends only on it being a gNMI Subscribe request.
- ND 4.3.x deployment guide: secondary nodes "must be added during cluster deployment and cannot be added once the cluster has been initialized", but a later paragraph says worker nodes "can also be added to an existing cluster". No question asks about adding secondary nodes to a 3-node cluster (chapter 19 says "can add up to 3 secondary nodes" without timing: fine).
- Telemetry prompts: the guide mixes `config-tm-*`, `conf-tm-*` and `config-dest`; the questions use `conf-tm-*` as chapter 19 does. `show running-config telemetry` is shown flat (no indentation), as on the page.

## Inferences and points for review

- dccor-1e-nd-bug-scan-on-demand: the 65 percent CPU/memory threshold is documented, but whether it can be changed is not; option a is wrong because a lower threshold would exclude more devices. The answer rests on "on-demand scans do not consider CPU and memory metrics".
- dccor-1e-nd-advisory-serial-validation: option d speaks of "a rule that suppresses the field notice"; whether ND offers suppression rules for advisories was not checked (anomaly rules exist). The option is wrong either way (it does not validate serial numbers).
- dccor-1e-tel-collector-skipped: the fix suggested in the explanation (raise the interval, reduce data) is inferred from the meaning of Skipped.
- dccor-1e-tel-receiver-proto, option c explanation: "NX-API data in GPB" is inferred from the guide's NX-API example streamed to a gRPC/GPB destination.
- dccor-1e-nd-form-factor-mix, option b: "standby nodes of a physical cluster are physical nodes" is inferred from the same-form-factor rule.

## Overlap risk with dccor-1d (1.9.1, written in parallel)

- 1.9.1 includes "AI-powered tools such as Cisco Nexus Dashboard". dccor-1e-assurance-baseline (baseline anomaly detection as an assurance concept) and the Analysis Hub questions (dccor-1e-dd-nd-analysis-hub, delta, pre-change, traffic analytics, bug scan) may test the same decisions as dccor-1d ND monitoring questions. For FIX-dccor-bank-network: compare both batches and keep one question per decision.
