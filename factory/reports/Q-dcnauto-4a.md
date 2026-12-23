# Q-dcnauto-4a — question report (2026-12-22)

61 questions in `content/dcnauto/questions/operations/`, prefix `dcnauto-4a-`: 4.1.1 = 15 (`sim-*`), 4.2.1 = 22 (`val-*`), 4.3.1 = 24 (`tel-*`). Types: single 45, multi 10, dragdrop 4, ordering 2 (one single more than the approximate mix, to reach 61). Difficulty: 16 easy, 31 medium, 14 hard. 19 questions have an exhibit. The correct option is the longest in 11 of 45 `single` questions. `factory/validate.ts` and `content:validate`: 0 problems.

## Checked by running

- pyATS 26.11 with the unicon mock device (no switch; the `show` text was written in the NX-OS layout). Real pyATS results behind the exhibits, with some lines removed and directories or tasks renamed: differences of `show bgp l2vpn evpn summary`, `show nve peers`, `show nve vni`, `show vlan`, `show vpc`; `Identical`; `Only in`; wrong `os`; command without quotes; `--raw` (the comparison lists no file); result tree `ERRORED` / `BLOCKED`.
- `val-lost-peer-passes`: the job really ends with exit code 0 when the VTEP is absent from the table. `val-json-key-type` (`KeyError: 20`) and the text search of `val-bitset-substring` were run in Python.
- `val-crc-hidden`: `in_crc_errors` is in the default exclusion list of the NX-OS parser of `show interface`; the difference with and without `--no-default-exclusion` was run.
- Not run on a device: the telemetry configurations, the outputs `show telemetry transport` and `show telemetry data collector details` (column names from the guide) and `show port-channel summary`.

## Sources

NX-OS 10.6(x) Programmability Guide (telemetry, gNMI), Nexus 9000v Guide 10.6(x) overview, ACI Simulator release notes 6.2(3), pyATS and Genie documentation, gNMI specification: read with WebFetch, which summarizes. The two CML pages (NX-OS 9000, VM Images) were read in the text that C-dcnauto-6 rendered with Chromium the same day; I didn't open them again.

## Doubts

- `tel-native-mac-all`: the guide says that updates and deletions of the path `mac` are sent only for MAC addresses with an IP adjacency, and that `mac-all` covers layer 2 and layer 3 entries. That `mac-all` also reports the moves in switched VLANs is my reading of the two sentences. This is the main doubt.
- `sim-lacp-esxi-bpdu`: the guide asks to change the ESXi setting that blocks guest BPDUs from 1 to 0 for LACP. The suspended state of the member ports is the usual NX-OS behavior without LACP packets, not a captured output.
- `val-setup-errored`: the documentation page of the results doesn't define `BLOCKED` after a failed setup. The behavior was observed.
- `val-multi-overlay-snapshots`, `val-wait-convergence`, `val-retry-overwrites-pre`, `val-order-after-failure`: reasoning. The deciding constraints are in the stems.
- Not asked: streaming syslog through gNMI (the page contradicts itself on `ON_CHANGE`), and the rule of a single active on-change subscription for gNMI and telemetry (ambiguous sentence).
- Four telemetry questions were replaced during the work because batch 4b had written the same decision. `tel-default-depth` and `do-event-depth-two` are close but have different answers.

## Chapter to complete / correct

- `41-simulation-pyats`, section `simulation-tools`, sentence "Each needs at least 10 GB of memory, and 12 GB is recommended.": add that the 10 GB of the Nexus 9500v include one line card, and that each additional line card needs 1.2 GB. Also add that the adapters of a Nexus 9300v map in sequence (first mgmt0, then Ethernet1/1), and that Tenant Routed Multicast isn't supported. For LACP on ESXi 8.0 or later, the host setting that blocks guest BPDUs must be 0. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/n9000v-9300v-9500v/cisco-nexus-9000v-9300v-9500v-guide-release-106x/m-overview.html
- `41-simulation-pyats`, section `simulation-tools`, sentence "The virtual shell (VSH) doesn't work on its switches, because NX-OS isn't there.": add that the MP-BGP route reflector and OSPF external routed networks don't work on the simulator. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/release-notes/cisco-aci-simulator-release-notes-623.html
- `41-simulation-pyats`, section `reading-diff`, sentence "By default, `diff` ignores keys that always move, such as counters and the time of the last flap.": add that for `show interface` on NX-OS the list also contains `in_crc_errors`, so an error counter that grows stays `Identical`. Also add `Only in <directory>`, for a file that exists on one side only. Source: https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html
- `42-telemetry-architecture`, section `data-sources`, table row "Native": add the paths `rib`, `mac`, `mac-all` and `adjacency`, and the restriction of `mac` to addresses with an IP adjacency. After "Cisco asks you to avoid commands that need more than 30 seconds to return JSON.", add the recommended cadence of five times the processing time (batch 4b asks it). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
