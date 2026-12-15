A storage network tolerates outages less than any other part of the data center. DCCOR objective 3.3 asks you to describe how software and firmware updates affect a Cisco MDS 9000 fabric (disruptive or nondisruptive upgrade, EPLD); objective 3.4 asks you to monitor the SAN with a traditional tool, SPAN, and with the analytics of Cisco Nexus Dashboard. Sources: the MDS 9000 NX-OS Software Upgrade and Downgrade Guide (9.x), the MDS EPLD release notes (9.4(5)), the MDS System Management Configuration Guide (9.x) and the Nexus Dashboard 4.3.1 SAN content.

<!-- section: mds-images-install | objectives: 3.3.1 -->
## MDS NX-OS images and the install all command

Cisco MDS NX-OS consists of **two images**: the **kickstart** image (selected by the KICKSTART boot variable) and the **system** image (SYSTEM variable). File names identify the platform (`m9700-sf4ek9` for MDS 9700 directors with Supervisor-4, `m9148v-s8ek9` for the MDS 9148V); do not rename them. **No payload encryption (NPE)** images carry `npe` in their name; a nondisruptive upgrade or downgrade between an NPE and a non-NPE image is not supported.

The upgrade is driven by `install all`, which must reference kickstart and system images of the **same release**. Two commands come first:

```text
MDS1# show incompatibility system bootflash:m9700-sf4ek9-mz.9.2.1.bin
MDS1# show install all impact system bootflash:m9700-sf4ek9-mz.9.2.1.bin
MDS1# install all kickstart m9700-sf4ek9-kickstart-mz.9.2.1.bin system m9700-sf4ek9-mz.9.2.1.bin
```

`show incompatibility system` (some passages of the guide write `show incompatibility-all system`) lists configured features that the target release does not support; `show install all impact` shows, per module, whether the upgrade will be disruptive. `install all` repeats the check and asks for confirmation. Cisco's example on a dual-supervisor director:

```text
Compatibility check is done:
Module bootable Impact Install-type Reason
------ -------- -------------- ------------ ------
2 yes non-disruptive rolling
3 yes non-disruptive rolling
5 yes non-disruptive reset
6 yes non-disruptive reset
```

Switching modules 2 and 3 are upgraded one after the other (**rolling**); supervisors 5 and 6 are **reset** in turn, with a switchover between them. If the installer aborts, `show install all failure-reason` gives the cause.

> **Exam tip.** MDS installs a kickstart and a system image; a single `nxos` image in `install all` means a Nexus 9000.

<!-- section: mds-disruptive-nondisruptive | objectives: 3.3.1 -->
## Disruptive and nondisruptive upgrades: directors and fabric switches

The impact of an upgrade depends on the hardware:

| Platform | How the nondisruptive upgrade works | Impact |
| --- | --- | --- |
| MDS 9700 director (two supervisors) | The standby supervisor is upgraded, a switchover makes it active, then the former active is upgraded; switching modules follow in a rolling sequence | Data traffic keeps flowing; Telnet or SSH sessions drop at the switchover and must be reopened |
| MDS fabric switch (9100, 9200, 9300 Series, one supervisor) | The single supervisor is upgraded while data traffic keeps flowing | The **control plane is down for about 80 seconds**; the upgrade becomes disruptive if the process exceeds that period or fails |

Cisco recommends dual supervisors on 9700 directors, with both `mgmt0` interfaces connected. Conditions for a nondisruptive upgrade on fabric switches:

- The fabric must be **stable**: no devices logging in or out, and no configuration changes during the upgrade.
- FSPF timers at their defaults: **hello interval 20 seconds, dead interval 80 seconds**.
- **No pending Cisco Fabric Services (CFS) commit** (check with `show cfs lock`) and no zone server merge in progress; either one aborts the upgrade.
- Logging levels reset with `no logging level all` (restore them afterwards): excessive logging can push the outage beyond 80 seconds.
- Do not run an ISSU **at the same time** on switches connected by **FCIP** ISLs; upgrade one, then its neighbor. Concurrent ISSU is allowed on switches connected by Fibre Channel ISLs.
- Nondisruptive upgrade paths are listed in the release notes of the target release.
- On 32 Gbps fabric switches, a supervisor CPU **BIOS** update included in a release is activated only by a disruptive reload. From 9.4(5), `install all` has a `disruptive` option that performs that reload at the end of the ISSU; otherwise you reload later with `reload module 1`.
- On 64 Gbps fabric switches (MDS 9124V, 9148V, 9396V), a one-time disruptive EPLD upgrade to the 9.4(5) IO FPGA versions lets later ISSUs activate new BIOS versions without any reload.

> **Exam trap.** "Nondisruptive" on a single-supervisor fabric switch means that **frames keep flowing**, not that nothing stops: fabric services (logins, name server updates, zoning changes) are unavailable for about 80 seconds. That is why the fabric must be stable and why no CFS commit may be pending.

<!-- section: mds-epld | objectives: 3.3.1 -->
## EPLD upgrades on MDS switches

MDS modules contain **Electronic Programmable Logic Devices (EPLDs)** that implement hardware functions. Cisco ships their updates in **EPLD bundles** (for example `m9000-pkg3.9.4.5.epld`) released with each NX-OS release; each EPLD keeps its own version number.

- Normally you do not update EPLDs unless Cisco TAC advises it. The exception in 9.4(5) is the 64 Gbps platforms (MDS 9124V, 9148V, 9396V), which should run at least the 9.4(5) EPLDs to improve nondisruptive upgrades.
- The EPLD bundle version must **match the NX-OS release running** on the switch while the EPLD upgrade is installed. NX-OS can later be upgraded or downgraded without touching the EPLDs.
- An EPLD upgrade is **disruptive to the module being upgraded**: the module is power cycled, which stops traffic on all its ports. A module must be online to be upgraded, and an interrupted upgrade must be run again.

| Component | Behavior during an EPLD upgrade |
| --- | --- |
| Switching module (director) | Power cycled: traffic through that module stops |
| Supervisors (director) | Nondisruptive if done in order: upgrade the standby, switch over, then upgrade the new standby, always from the active supervisor |
| Supervisor of a fabric switch | **Disruptive**: no redundant supervisor, all traffic stops, the switch power cycles; it can take up to 30 minutes. Specify module 1 |
| Fan module | Nondisruptive, no power cycle |
| Fabric (crossbar) module, MDS 9700 | Power cycled; nondisruptive if enough fabric bandwidth remains (check `show hardware fabric-utilization detail`) |

```text
MDS1# show version module 1 epld
MDS1# show version epld m9000-pkg3.9.4.5.epld
```

The commands show the EPLDs running on a module and the versions in a bundle. The upgrade itself is started with an `install` command whose exact form Cisco writes in several ways: the 9.4(5) release notes use `install all epld` with the bundle and a module selection, a tech note uses `install module 1 epld` on 64 Gbps fabric switches, and the keywords for fabric modules and the bundle file name are also spelled two ways. Take the syntax from the release notes of the bundle you install, and remember the behavior: one module at a time, or every component in sequence with the active supervisor last after a switchover.

> **Exam trap.** A nondisruptive NX-OS upgrade does not upgrade EPLDs, and an EPLD upgrade of a switching module always interrupts its ports. Plan EPLD upgrades in a maintenance window, one fabric (A or B) at a time.

<!-- section: mds-span | objectives: 3.4.1 -->
## SPAN on MDS: SD ports, sources and RSPAN

The MDS **Switched Port Analyzer (SPAN)** copies Fibre Channel traffic to a **SPAN destination (SD) port**, where a Fibre Channel analyzer is attached. SPAN is nonintrusive: switching of the source traffic is not affected.

| Element | Rule |
| --- | --- |
| Sources | Physical ports, `sup-fc0` (supervisor traffic), port channels (never one member alone), FCIP and iSCSI interfaces, or **VSANs** |
| Direction | Ingress (Rx), egress (Tx) or both per source interface; a **VSAN source is spanned in the ingress direction only** |
| VSAN source | Includes the ports whose **port VSAN** matches (a TE port with another port VSAN is excluded); interfaces and VSANs cannot share a session |
| Filters | Session VSAN filters (`source filter vsan 1-2`) apply to all sources; without a filter, traffic from all active VSANs of the interface is spanned |
| Sessions | Up to 16 per switch, one destination each, and at most three sessions with the same egress (Tx) source port; sessions may share an SD port, and two sessions may share a source if one spans it in the ingress direction and the other in the egress direction |
| SD port | Transmits only, ignores BB_credits, needs no device attached; fixed speed (no `auto`; the supported speeds differ by platform and are worded inconsistently in the guide); shutting it down stops every session that uses it |

On MDS 9700 directors the session is configured as a **monitor session**, and its default state is shut:

```text
MDS1(config)# interface fc2/9
MDS1(config-if)# switchport mode SD
MDS1(config-if)# switchport speed 8000
MDS1(config-if)# no shutdown
MDS1(config-if)# exit
MDS1(config)# monitor session 1
MDS1(config-monitor)# source interface fc5/1
MDS1(config-monitor)# destination interface fc2/9
MDS1(config-monitor)# no shut
```

Verify with `show monitor session all`, which replaces `show span session` on MDS 9700 directors; a session is active only when a source and the SD port are up.

**Remote SPAN (RSPAN)** sends the copy to an analyzer on another MDS switch: a dedicated **SPAN tunnel (ST) port** on the source switch feeds a Fibre Channel tunnel that ends on an SD port of the destination switch. Every switch on the path must be an MDS switch with trunking, a VSAN interface, the Fibre Channel tunnel feature and IP routing enabled (the last two are disabled by default). This applies to fabric switches: MDS 9700 directors do not support ST ports, and on them RSPAN is replaced by **Remote Monitor**.

> **Exam trap.** A VSAN configured as a SPAN source never gives you the egress traffic, and in an IVR topology the egress of a source port is not captured either: span the ingress of the ports at both ends of the flow in one session.

<!-- section: nexus-dashboard-san | objectives: 3.4.1 -->
## Monitoring SAN fabrics with Cisco Nexus Dashboard

Cisco Nexus Dashboard (4.x) manages MDS SAN fabrics alongside LAN fabrics, with counter-based monitoring and flow analytics compared against a learned baseline.

| Function | Where | What it gives you |
| --- | --- | --- |
| Fabric Overview metrics | Fabric Overview of a SAN fabric | CPU, memory, traffic, temperature and power of switches |
| Congestion Analysis | Fabric Overview, Congestion Analysis | Slow drain statistics per switch and port: **TxWait%** and Peak TxWait%, drops, credit loss recovery, over-utilization, port monitor events; the last 24 hours by default, history up to two weeks with the date picker; a topology view colors congested links. For MDS switches running NX-OS 9 and later, this performance monitoring data is polled with **NX-API** for the FC ports (the feature is enabled automatically if it is not already enabled); SNMP is used for NX-OS 8 and earlier |
| SAN Insights | Analyze, SAN Insights | Flow analytics per initiator-target-LUN (**ITL**, SCSI) or initiator-target-namespace (**ITN**, NVMe): IOPS, throughput, **exchange completion time (ECT)**, **data access latency (DAL)**, compared to a baseline |
| Host Path Redundancy | Analyze, Host Path Redundancy | Checks that each host enclosure reaches its storage through redundant paths; can run automatically every 24 hours |
| Event Analytics | Analyze, Event Analytics, Alarms, Alarm Policies | Alarm policies, including SAN Insights anomaly policies on ITL or ITN flows |

**SAN Insights** is the AI-powered part: MDS switches stream flow metrics to Nexus Dashboard (SAN Telemetry Streaming, compact GPB). Nexus Dashboard **trains an ECT baseline per flow** (the training period is seven days by default and is repeated periodically; the 4.3.1 page words the recalibration interval in more than one way), then shows the **percentage deviation** of the current ECT from that baseline and classifies it with low, medium and high thresholds. Prerequisites:

- Enable SAN Insights in **Admin, System Settings, Feature Management**.
- Configure one **persistent IP address** per receiving node, synchronize clocks with NTP, and license the switches.

The wizard is under **Manage, Fabrics**, SAN fabric, **Actions, Configure SAN Insights**: pick the switches, the receiver, the subscription (SCSI, NVMe or both) and a query type per switch: **host** (ports facing initiators), **storage** (ports facing targets) or **ISL**. Only one query type is supported per switch, and the ISL query belongs only on switches that have storage connected (storage-edge switches). Do not install both host and storage queries for the same flows: Nexus Dashboard does not deduplicate ITLs, so metrics would be counted twice. Commit pushes the CLI to the switches; some views take up to two hours to show data.

| Requirement | Tool |
| --- | --- |
| Decode the frames of one problem exchange with an analyzer | SPAN to an SD port (RSPAN if the analyzer is on another switch) |
| Find which host suffers from slow storage response compared with normal | SAN Insights (ECT deviation from baseline) |
| Find a slow-drain device that holds buffer credits | Congestion Analysis (TxWait%) |
| Prove that every host has paths through both fabrics | Host Path Redundancy |

> **Exam tip.** SPAN copies frames for offline analysis of a few ports; SAN Insights computes flow metrics continuously for the whole fabric and flags deviations from what it learned. Questions that mention "baseline", "anomaly" or "exchange completion time" point to Nexus Dashboard, not SPAN.

<!-- section: key-points -->
## Key points

- MDS NX-OS: kickstart plus system image of the same release; check `show incompatibility system` and `show install all impact`, then `install all`.
- Dual-supervisor directors upgrade without traffic loss; single-supervisor fabric switches keep forwarding but lose the control plane for about 80 seconds (stable fabric, default FSPF timers, no pending CFS commit).
- Never ISSU two FCIP-connected switches at the same time.
- EPLD bundles match the running release; an EPLD upgrade power cycles the module (fabric switch: the whole switch). Director supervisors: standby first, then switchover.
- SD ports transmit only and use a fixed speed; VSAN sources are ingress only; MDS 9700 uses `monitor session`, shut by default; RSPAN (fabric switches) uses an ST port and a Fibre Channel tunnel, replaced by Remote Monitor on MDS 9700.
- Nexus Dashboard: Congestion Analysis (TxWait%), SAN Insights (ITL/ITN, ECT and DAL against a learned baseline), Host Path Redundancy, alarm policies.
