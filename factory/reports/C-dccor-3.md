# C-dccor-3 — course DCCOR, chapters 18, 19, 21, 22 (EN only)

Checker: `npx tsx factory/check-cert.ts dccor 18-software-updates-config-management 19-monitoring-telemetry-nexus-dashboard 21-ucs-rack-servers 22-ucs-manager-setup-infrastructure` gives `course problems (your chapters): 0`. `npm run content:validate -- --cert dccor --course` reports only chapters of other tasks that do not exist yet and their uncovered objectives. All chapters are `draft`; course.yaml, objectives.yaml and blueprint.yaml are untouched.

Word counts (`wc -w`, including code and tables): 18 = about 2,100; 19 = about 1,700; 21 = about 1,580; 22 = about 1,880.

## Sources fetched (2026-12-15, cisco.com only)

- NX-OS 10.6(x) Software Upgrade and Downgrade Guide: ISSU, upgrade procedure, guidelines, upgrade paths, software image, ISSU platform support, vPC upgrade, examples of upgrade types (the source of the `install all` compatibility table). The 10.5(x) guide was used for the `boot mode lxc` example.
- NX-OS 10.6(x) High Availability Guide: ISSU and HA chapter.
- FPGA/EPLD Upgrade Release Notes, Release 10.6(4)M.
- NX-OS 10.6(x) System Management Guide: SMU, Rollback, Configuration Replace and Commit-timeout, Session Manager, GIR, NetFlow, SPAN, ERSPAN. Fundamentals Guide: configuration files (archive, sanitized).
- NX-OS 10.6(x) Programmability Guide: Telemetry (chapter-3), streaming telemetry sources, gNMI, gRPC agent. developer.cisco.com was not used.
- Nexus Dashboard 4.3.1: Exploring, Anomalies, Advisories, Analyzing and Troubleshooting, Fabrics, Configuration Compliance, Change Control, Fabric Software, Release Notes 4.3.1x, Deployment Guide 4.3.x (overview and prerequisites).
- Cisco IMC GUI Configuration Guide 6.0 (M7 and later): overview, network settings, remote presence, firmware, server utilities (Device Connector). C220 M7 installation guide (Installing the Server). C220 M7 data sheet. C240 M8 vSAN data sheet.
- C-Series integration with UCS Manager 4.3: overview, Direct Connect, SingleConnect, Dual-wire.
- About Intersight Managed Mode (cisco.com IMM guide page).
- UCS Manager 6.0: Getting Started (Initial Configuration), Infrastructure Management (Overview, Equipment Policies, Power Management, Chassis, IOM, Rack-Mount Server chapters), Network Management (LAN Ports and Port Channels, LAN Connectivity).

## Deviations and decisions

- Exhibits that show output use only layouts seen on the fetched pages: the `install all` compatibility table (examples page), the UCS Manager console setup wizard and the peer join, and `show cluster state`. Every other command is shown without output.
- The UCSM prompt `FI-A#` assumes a system name of `FI`; the guide shows `UCS-A#` for a system named `UCS`.
- SMU package names reuse the placeholder pattern of the guide (`CSCaa12345`) with a 10.6.2 release number. This is not a real defect ID.
- Chapter 22 covers the FI switching modes and port roles as infrastructure management (2.2.2). VLANs, pools, vNIC/vHBA templates and server pools are left to chapters 23–25.
- In the Nexus Dashboard section, "AI-powered" (objective 1.9.1) is taught as baseline anomaly detection plus the 4.3.1 MCP server. The ND pages do not use the words "AI-powered".

## Doubts

- **EPLD impact command.** The 10.6(4)M release notes write `show install impact epld bootflash:<image>` in the text but `show install all impact epld <image>` in the example. The chapter uses the form from the example. In 10.6(4)M the EPLD images are read from the NX-OS image file (`nxos64-cs.10.6.4.M.bin`), not from a separate `n9000-epld` file.
- **Enhanced ISSU default.** The 10.6 upgrade guide says ISSU must be enabled and enhanced ISSU needs LXC boot mode. Other passages say that LXC is the default or the only mode on some 9300 models. The `boot mode lxc` command example comes from the 10.5(x) guide. The chapter says only "needs LXC boot mode".
- **6536 unified ports.** The Network Management Guide 6.0 contradicts itself. The rear-view text and the FC breakout procedure give ports 33–36. A note says "Unified Port capability is restricted to the first 16 ports, only ports 1/1-1/16 can be configured as FC", which looks copied from the 6400 note. The chapter uses 33–36.
- **NetFlow apply step.** The guide's step shows `ip flow monitor ipv4 input` (keyword confusion). The chapter follows the configuration example (`ip flow monitor <name> input`).
- **Telemetry prompts.** The guide mixes `config-tm-dest`, `conf-tm-dest` and `config-dest`. The chapter uses `conf-tm-*`, as in most examples.
- **Second FI setup.** The prompt "Peer Fabric interconnect Mgmt0 IPv4 Address" is answered in the guide with what looks like the second FI's own mgmt0 address (.11 after .10 on FI A). The chapter keeps the layout and gives no interpretation.
- **UMM/IMM choice.** The 6.0 console example has no UMM/IMM prompt. The IMM page says the mode is chosen at FI initial setup. The chapter states this without showing a prompt.
- **CIMC defaults.** The default NIC mode depends on the model and the installed adapters. The chapter quotes the C220 M7 defaults and the general rules from the CIMC 6.0 guide.
- **Intersight Help Center.** It is JavaScript-only, so WebFetch could not read it. The ISM/IMM wording and "M8 is the last generation to support UMM" come from the C240 M8 vSAN data sheet, not from an Intersight guide.
- **Session Manager.** The guide's "create a session" step shows a wrong example. Only `configure session`, `verify`, `commit` and `abort` are used.
