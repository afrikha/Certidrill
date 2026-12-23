# C-dcnauto-6 — report (course, 300-635 DCNAUTO v2.0)

Date: 2026-12-22. English only, `course.yaml` untouched.

## Files written

- `content/dcnauto/course/chapters/41-simulation-pyats.en.md` (4.1.1, 4.2.1)
- `content/dcnauto/course/chapters/42-telemetry-architecture.en.md` (4.3.1)
- `content/dcnauto/course/chapters/43-telemetry-subscriptions.en.md` (4.4.1)
- `content/dcnauto/course/chapters/44-source-of-truth.en.md` (4.5.1)
- this report

About 1,800 to 2,000 words each, code included. `check-cert.ts` and `content:validate` report 0 problems for the four chapters.

## What was run (scratch folder), and how

- **pyATS 26.11** without a device: the unicon mock device (`mock_device_cli --os nxos`) replayed `show` output that I wrote in the NX-OS layout, before and after a change. The parse, learn and diff output, the test job result and its exit codes (0 and 1) are real pyATS output; the switch text behind them is not a capture from a real Nexus.
- **NetBox**: no server. A small local HTTP server returned hand-written JSON in the shape of the NetBox API. Run against it: `netbox.netbox` 3.24.0 (`nb_inventory`, `nb_lookup`), `cisco.nxos` 14.1.0 (`nxos_vlans`, `state: rendered`), the reconciliation script (with the pyATS mock). It proves the plugins and the script work with this shape, not with a real NetBox 4.7.
- Chapter 44 uses `https://netbox.example.com` where the run used a local address.
- The `SubscribeRequest` JSON parses with the gNMI protobuf definition; the Telegraf blocks parse as TOML; YAML loads, Python compiles.
- **Not run on any device**: every NX-OS telemetry and gRPC command, both Telegraf configurations, and `show telemetry transport` (layout from the guide, address and port changed).

## Sources (fetched)

- NX-OS 10.6(x) Programmability Guide: `chapter-3.html` (telemetry), `m-gnmi.html`, `m-grpc-agent.html`, `m-streaming-telemetry-sources.html`; Nexus 9000v Guide 10.6(x), overview; Interfaces guide 9.2(x), layer 2 interfaces.
- gNMI/OpenConfig white paper c11-744191; ACI Simulator release notes 6.2(3); Nexus Dashboard 4.3.1 Configuration Compliance.
- developer.cisco.com, CML 2.11 (NX-OS 9000, VM Images, FAQ, CML-Free, External Connectors): WebFetch returned the DevNet home page, so they were rendered with the pre-installed Chromium.
- pubhub: `genie_diff`, `genie_learn`, `pyats_validate`. GitHub: gNMI specification, `mdt_dialout.proto`. Telegraf input plugins `cisco_telemetry_mdt` and `gnmi`.
- docs.ansible.com: `nxos_telemetry`, `nxos_vlans`, `nb_inventory`. NetBox (REST API, VLAN, L2VPN), Nautobot Golden Config.

WebFetch answers through a summariser: reopen the page before building a question on a value.

## Doubts: do not build a question on these

- **YANG paths and depth**: the telemetry guide says depth and filters are not supported for YANG paths, yet its examples write `depth unbounded` on YANG paths. The chapters follow the sentence.
- **`feature nxapi` for the NX-API source**: a step of the guide's procedure, not stated as a requirement.
- **`switchport trunk allowed vlan` without `add` replaces the list**: read in the 9.2(x) guide; the 10.6(x) page address I tried gave 404. The 9.2(x) page has an example that contradicts its own note.
- **`pyats diff` exit code 0** with differences: observed on 26.11, not documented.
- **No `vpc` feature in `pyats learn`**: observed on 26.11.
- **`pyats create testbed netbox`** sends the `Token` header: read in the 26.11 source, not run.
- **Meaning of depth 1 to 32** ("that number of levels"): the guide gives the range only.
- **Which certificate dial-out checks**: the guide gives the commands and example host names; that the hostname is the receiver's is my reading.
- **Telemetry troubleshooting tables** (42, 43): causes deduced from the documented behaviour, except the 20-error rule, the default VRF, the one-day certificate and the call limit, which are documented.
- **CML throughput (about 2.3 Mbit/s)**: a figure of the CML page, not to be asked.
- "gNMI and gRPC" in 4.4 is read as gNMI dial-in and gRPC dial-out, as in A-dcnauto.
