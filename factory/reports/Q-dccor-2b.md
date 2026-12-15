# Q-dccor-2b — questions DCCOR, domain compute (2.2.2 to 2.2.5), English only

## Result

- 36 questions in `content/dccor/questions/compute/`, prefix `dccor-2b-`, all `status: draft`, `en` only.
- Per objective: 2.2.2 = 9, 2.2.3 = 9, 2.2.4 = 9, 2.2.5 = 9.
- Types: single 26, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 18 medium, 9 hard.
- Exhibits: 10 questions (UCS Manager CLI configuration sessions only).
- Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-2b-` gives `36 files, 0 problem(s)`; `npm run -s content:validate -- --cert dccor --prefix dccor-2b-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15, cisco.com)

- UCS Manager Infrastructure Management Guide 6.0: Overview, Equipment Policies, Power Management, Chassis Management, I/O Module Management.
- UCS Manager Network Management Guide 4.3 (GUI): LAN Connectivity, LAN Ports and Port Channels, VLANs, MAC Pools, Quality of Service, Upstream Disjointed Layer-2 Networks, Network-Related Policies. Network Management Guide 6.0, LAN Ports and Port Channels (read only, not cited).
- UCS Manager Network Management Guide Using the CLI 4.3: VLAN, LAN Pin Groups, Quality of Service, Network-Related Policies, LAN Ports.
- UCS Manager Storage Management Guide 4.3 (GUI and CLI): Overview, SAN Ports and Port Channels, Fibre Channel Zoning, Named VSANs, SAN Pin Groups, WWN Pools, Storage-Related Policies.
- UCS Manager Server Management Guide 4.3 (GUI and CLI): Service Profiles, Server Pools, Server Boot, Server-Related Policies.
- UCS Manager Administration Management Guide 4.3: Deferred Deployments of Service Profile Updates.
- MDS 9000 Interfaces Configuration Guide 9.x: Configuring N Port Virtualization.

## Decisions

- Exhibits are UCS Manager CLI configuration sessions only. Their syntax and prompts follow the 4.3 CLI guide examples (`create vlan`, `create pin-group` + `set target a port`, `create nw-ctrl-policy` + `set forged-transmit`, `scope eth-classified`, `create vsan` + `set uplink-trunking`, `create wwn-pool` + `set assignmentorder`, `create vnic-templ` + `set redundancy-type`, `create boot-policy` + `set enforce-vnic-name`). No command output is shown: the outputs the CLI guides show are long, and some fields are ambiguous (`Type: Initial Template` on a service profile vNIC).
- I did not use any fact that the pipeline log marks as contradictory. The 6536 unified port range, the MDS NPIV default (the NPIV stem states that NPIV is disabled), the MDS port-channel default mode (the options set the mode explicitly), IMM menu paths and the FC switching-mode reboot sequence do not decide any answer.
- No overlap with 2.2.1 (initial setup, `dccor-2a-`) or rack server discovery. FCoE is not taught: the FCoE VLAN ID of a named VSAN appears only as a CLI argument and in one distractor explanation.

## Doubts

1. `dccor-2b-srv-boot-lvm-local-disk`: Cisco describes the problem (a local disk plus a SAN LUN with default LVM names) but gives no fix. The answer (remove the local disk from the boot order) is inferred from that tip and from the boot policy note "Other devices must not have bootable images to ensure a successful boot".
2. `dccor-2b-srv-initial-template-rebind`: the exhibit edits a template with `scope service-profile APP-TMPL`. The guide documents `scope service-profile <name>` for service profiles, and templates are created with `create service-profile <name> initial-template`. I did not see an example that scopes a template.
3. `dccor-2b-net-hardpin-uplink-down`: `set target a port 1/17` follows the syntax table (`set target {a | b | dual} {port slot/port | port-channel id}`). Cisco's example uses only `port-channel`; the `port` form for a LAN pin group comes from the table. The SAN pin group example does use `port 2/1`.
4. Default vNIC behavior policy: the Network Management Guide 4.3 says that HW Inherit is used when none is specified. The Storage guide says that None is used for vHBAs, and chapter 23 says None for vNICs. No question depends on it, but FIX-dccor-course should check chapter 23.
5. vNIC MTU: the 4.3 QoS chapter says the vNIC MTU is set through the adapter policy, while the vNIC template has an MTU field (1500 to 9000). `dccor-2b-net-qos-jumbo-class` depends only on the class MTU being the upper limit (default 1500, maximum 9216), which both pages state.
6. Possible overlap with `dccor-2d-on-next-boot` and `dccor-2d-user-ack-manual-reboot` (objective 2.4.1). `dccor-2b-dd-maintenance-reboot-policy` matches the Reboot Policy values to their definitions, while the 2d questions are firmware scenarios. Keep both unless the review wants one decision per point across objectives.
7. `dccor-2b-net-disjoint-l2` and `dccor-2b-net-softpin-vif-down` rest on the same rule (a vNIC reaches only one disjoint network). The first is a design question (choose two) and the second a troubleshooting question about the fault symptoms. Their answers differ.
8. `dccor-2b-infra-power-n2` and `dccor-2b-infra-iom-cabling` cite the UCS Manager 6.0 Infrastructure guide. Chapters 23 to 25 use the 4.3 guides. Both versions say the same on these points.
