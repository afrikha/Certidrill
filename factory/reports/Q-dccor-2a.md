# Q-dccor-2a — questions DCCOR, domain `compute`, objectives 2.1.1 and 2.2.1

56 files `content/dccor/questions/compute/dccor-2a-*.yaml`, all `draft`, English only. `CERT=dccor npx tsx factory/validate.ts --prefix dccor-2a-` gives `56 files, 0 problem(s). Types: single=41 multi=9 dragdrop=4 ordering=2`. `npm run -s content:validate -- --cert dccor --prefix dccor-2a-` gives 0 problems and 0 warnings.

- Per objective: 2.1.1 = 46, 2.2.1 = 10.
- Types: single 41, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4 (NIC modes, default ports, rack connectivity modes, FI setup answers and commands), ordering 2 (Cisco IMC factory reset through F8, revert from UCS Manager to standalone).
- Difficulty: 14 easy, 28 medium, 14 hard.
- Single answers: a 9, b 11, c 10, d 11. Ascending numeric options use `shuffle: false`.
- Exhibits: 13 questions (Cisco IMC CLI, UCS Manager CLI, NX-OS port-channel configuration, FI console setup, `show cluster state`, cabling tables, a change plan), plus the 2 orderings. That is below a third because most of 2.1.1 is GUI-driven, and no Cisco IMC `show` output layout was seen on a fetched page.

## Sources fetched (2026-12-15, cisco.com only)

- Cisco IMC GUI Configuration Guide, M7 and Later Rack Servers, Release 6.0: Overview, Configuring Network-Related Settings, Managing User Accounts, Managing Remote Presence, Managing the Server, Managing Firmware, Configuring Communication Services, Viewing Faults and Logs, Server Utilities, Managing Storage Adapters, Managing Network Adapters, Managing Chassis.
- Cisco IMC CLI Configuration Guide, Release 6.0: Configuring Network-Related Settings, Server Utilities, Cisco IMC Firmware Management.
- C220 M7 Installation and Service Guide: Installing the Server.
- C-Series Server Integration with UCS Manager 4.3: overview, Configuring SingleConnect, Configuring Direct Connect, Troubleshooting.
- UCS Manager 6.0: Getting Started Guide (Initial Configuration), Infrastructure Management Guide (Equipment Policies).
- Reference titles were read on the pages: each GUI or CLI chapter title is the book title, then " - <chapter>", then "[Cisco Integrated Management Controller]". The pattern was checked on two pages and applied to the other chapters.

## Overlap with the parallel batches

Before finishing, I compared the stems with dccor-2b to 2e, which were being written at the same time. I replaced three of my drafts that tested the same decision as theirs:
- BIOS Activation Pending and Cancel Activation: dccor-2d-cimc-bios-activation-pending.
- Exported Cisco IMC configuration without users and certificate: dccor-2e-br-cimc-export-users.
- FI-B not detecting its peer: dccor-2c-fi-b-peer-not-detected.

The replacements are dccor-2a-cimc-mlom-ocp-swap, dccor-2a-cimc-web-services and dccor-2a-ucsm-vip-subnet. Points that are close but decide something different:
- dccor-2a-cimc-firmware-activate (Cisco IMC image in the backup slot) and dccor-2a-cimc-huu-bootloader vs the 2.4.1 firmware batch (2d).
- dccor-2a-cimc-dc-dns and dccor-2a-intersight-config-lock vs 2e (claim code, UCS Manager device connector read-only).
- dccor-2a-ucsm-cluster-state vs dccor-2d-cluster-lead-switch (same output, a different decision).

FIX-dccor-bank-compute should confirm these.

## Cisco contradictions avoided (no answer depends on them)

- **Default NIC mode after a factory reset.** The network settings page gives model-based defaults: Shared OCP Extended, Cisco Card or Dedicated on M7. The Server Utilities page says the BMC defaults to Shared LOM Extended, and that after a Cisco IMC reboot the mode is Cisco Card. No question asks a default NIC mode.
- **IP blocking fail window.** The GUI guide gives a range of 60–280 s and the CLI guide 60–120 s. The exhibit uses 90 s, which is inside both ranges.
- **BIOS install and host power.** The GUI guide says BIOS can be activated with the host on (Activation Pending). The CLI guide says the server must be powered off for the BIOS install. Not asked.
- **Changing the connection mode of a managed rack server.** One passage says decommission and recommission. The SingleConnect-to-Direct-Connect migration instead uses Re-acknowledge. Not asked.
- **Second FI setup.** The meaning of "Peer Fabric interconnect Mgmt0 IPv4 Address" is ambiguous (see C-dccor-3). Not asked.

## Doubts and points for review

- **`show cluster state` layout.** The Getting Started 6.0 page renders the output with broken line breaks ("B: UP," / "SUBORDINATE HA READY"). The exhibit uses the clean layout "B: UP, SUBORDINATE" then "HA READY", as dccor-2d-cluster-lead-switch does, with the cluster ID from the 6.0 page.
- **dccor-2a-ucsm-mgmt-conn-ack.** The exhibit is the SingleConnect guide's CLI example with its stray lines removed (`scope mgm` and a bare `scope mgmt-conn`).
- **Cabling exhibits.** dccor-2a-vic1455-port-pairs and dccor-2a-rack-mixed-cable-speed describe cabling as text tables, not device output. The VIC 15428 port pairs (1-2 to one FI, 3-4 to the other) follow the SingleConnect page, which says the 1467 and 15428 use the same mapping as the 1455.
- **Mixed cable speeds.** The rule (discovery failure, suspended ports, no fault) is in the UCS Manager 6.0 Equipment Policies page, not in the integration guide. Its release-notes cabling link is a placeholder ("xx").
- **dccor-2a-n9k-fex-mode.** The FEX conversion steps for the Nexus 93180YC-FX3 come from the UCS Manager 4.3 C-Series integration guide, not from an NX-OS 10.6 guide. The commands are shown without prompts because the page shows none.
- **dccor-2a-cimc-shared-ocp-port-channel.** The NX-OS exhibit uses `channel-group 20 mode active`. The Cisco IMC guide only says "port-channel" and gives no mode, and the answer does not depend on the mode.
- **dccor-2a-cimc-tacacs-fallback.** The guide defines the "Fallback only on no connectivity" toggle. It does not say whether a reject from one TACACS+ server triggers a try of the second server. The wrong option d is wrong on its local-database fallback regardless.
- **dccor-2a-order-cimc-factory-reset.** The guide also presses F5 and waits about 45 seconds before F10. That step is not among the actions, and the explanation mentions it.
- **dccor-2a-ucsm-vip-subnet.** The rule rests on "three IP addresses in the management subnet". The wizard's reaction to an address outside the subnet was not seen.
- **Hosts.** No new host is needed. developer.cisco.com and the Intersight Help Center were not used.
