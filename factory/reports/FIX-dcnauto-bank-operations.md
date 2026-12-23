# FIX-dcnauto-bank-operations — correction pass, DCNAUTO question bank, domain `operations`

Date: 2026-12-22. Scope: `content/dcnauto/questions/operations/**` (171 files, `dcnauto-4a` to `dcnauto-4c`). Every file was read, 8 were changed. None was created or deleted. Ids, objectives, types, difficulty, `status: draft` and answer ids are unchanged.

Checks: `npm run -s content:validate -- --cert dcnauto`: 683 files, 0 problem(s), 0 warning(s). `factory/validate.ts` on the three prefixes: 0 problem(s). The correct answer is the longest option in 35 of 124 `single` questions. `shuffle: false`: four uses, all at the level of the question.

Sources: PG = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/

## Changed files

- `4a-tel-native-mac-all`: **the former answer was wrong.** The guide has the same note in the sections `path mac` and `path mac-all`: updates and deletions are sent only for MAC addresses with an IP adjacency, so a change to `mac-all` brings nothing. The question now asks why the messages are missing; the answer is this rule. PG + chapter-3.html
- `4a-val-crc-hidden`: the stem gives the presence of `in_crc_errors` in the default exclusion list (seen by running, not listed on the page). https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html
- `4a-val-setup-errored`: the rule on blocked test sections is documented; sentence and reference added. https://pubhub.devnetcloud.com/media/pyats/docs/aetest/structure.html
- `4a-sim-aci-contract-traffic`: "health scores are simulated values" isn't stated by the page; option c explained without it. https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/release-notes/cisco-aci-simulator-release-notes-623.html
- `4b-gnmi-ninth-collector`: the guide doesn't say what counts as a call; the stem now gives 8 active calls for a maximum of 8. Default 8, maximum 16, per VRF: confirmed. PG + m-gnmi.html
- `4c-hd-empty-anomaly-list`: the page doesn't say that anomalies need telemetry, only that the troubleshooting checks that telemetry is enabled and not paused. The stem now says that the statistics are missing too. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-421/detecting-anomalies-advisories.html
- `4c-hd-out-of-sync-healthy`: `pending` is another value of the field, so "a deployment is pending" was removed from the meaning of `outOfSync`. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html and the published schema of the Manage API
- `4c-cn-docker-forward-drop`: the server already routed before Docker, so Docker couldn't have enabled IP forwarding itself. The stem now describes a new server where Docker enabled it. https://docs.docker.com/engine/network/firewall-iptables/

## Points of the task

- Explanations that describe a test: none found in the domain, `4a-sim-*` included. The simulators are named only as the subject of the question.
- 20 errors and `no grpc-retry`: the guide says that the switch disables the connection after 20 errors, and that the address must be unconfigured and configured again. It gives `no grpc-retry` (10.6(4)M, in the mode of the destination host) in the section on chunking, without the default or a link with the 20 errors. In this domain, only option d of `4a-tel-multi-switchover` mentions the procedure, and it agrees with the guide.

## Doubts settled without a change

- Telemetry guide: `do-filter-updated` (condition quoted, "trigger only when operSt changes from up to down"), `do-event-depth-two`, `do-failed-collections` ("invalid path, OC model not installed"), `do-nxapi-cadence`, `do-nodeid-precedence`, `do-source-interface-vrf`, `do-host-by-name`, `do-chunking`, `do-three-errors`, `tel-one-second-target`, `tel-seven-consumers`, `tel-multi-switchover`.
- gNMI chapter: `gnmi-default-sample`, `gnmi-two-intervals`, `gnmi-target-defined-interval`, `gnmi-only-new-events`, `gnmi-suppress-per-leaf`, `gnmi-count-subscriptions`. `gnmi-features-openconfig`: PG + m-yang.html, reopened.
- Nexus 9000v guide: memory, order of the adapters, TRM, ISSU, consistency checker, carrier state, and the ESXi setting of `sim-lacp-esxi-bpdu`. The suspended state (also in `cn-round-robin-suspended`) is the documented default of `lacp suspend-individual` (port channels chapter 10.6(x)).
- NX-API CLI chapter: separator, 10 commands and code 413, code 501, cookie of 600 seconds, single object for one command.
- `hd-anomaly-score-rises`: the schema says "highest alert score found in this query". `anomalyLevel`, `discoveryStatus`, `cleared`, `remaining`: confirmed in the published schemas (copies downloaded by C-dcnauto-7).
- `hd-crc-two-readings`: the CRC counter includes the stomped frames, confirmed.
- `hd-api-key-401`, `hd-token-expires`, `hd-naive-dates`: the status or the rule is given in the stem.

## Not confirmed / left as is

- `hd-counter-went-down`, `val-multi-overlay-snapshots`, `val-wait-convergence`, `val-retry-overwrites-pre`, `val-order-after-failure`: reasoning; the deciding constraints are in the stems.
- `val-raw-snapshots` and `val-only-in-post`: the exhibits show the result; the page doesn't mention `Only in`.
- gNMI and telemetry: "only one of these may be active at one time" for on-change subscriptions. The scope is unclear, and no question uses it.
- Similar questions kept: `val-dd-risk-command` and `val-multi-overlay-snapshots` (two shared pairs); `hd-unknown-not-healthy` and `hd-conditions-for-healthy`. No opposite answers found.
- Reference titles: no incomplete one found. The page summariser returned only the visible heading for the ACI Simulator and Nexus Dashboard pages, so the longer browser titles weren't confirmed.
- Not reopened: NetBox, Nautobot, Ansible, Linux manual pages, kernel, CML, DevNet authentication, user roles, vPC and Layer 2 interfaces. The batch reports list them as read. Nothing was run on a device.

## Access

- **Deviation:** two www.cisco.com fetches (both of PG + chapter-3.html) were sent in the same message, once. All the others were alone. No curl, no refusal.
- The Telegraf page (docs.influxdata.com) ends with an "Ask AI" block that asks for a response format; ignored.

## Chapter to complete / correct

- `42-telemetry-architecture`, section `data-sources`: the addition asked by Q-dcnauto-4a on native paths must say that the restriction to addresses with an IP adjacency applies to updates and deletions of `mac` **and** `mac-all`. Source: PG + chapter-3.html
- `42-telemetry-architecture`, section `limits-availability`, sentence "If a receiver returns 20 errors, the switch disables the connection to it.": correct. `no grpc-retry` (10.6(4)M) can be named, without a link to the 20 errors, which the guide doesn't explain. Same source.
- `46-linux-container-networking`, sentence "A host that was a router for other traffic can stop routing it after Docker is installed.": this happens only if Docker enables IP forwarding itself, as the previous sentence says; a host that already forwarded isn't in this case. Source: https://docs.docker.com/engine/network/firewall-iptables/
