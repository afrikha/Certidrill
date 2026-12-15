A data center switch is never "done": new NX-OS releases bring fixes and features, programmable logic devices need new firmware, and a single defect sometimes needs a patch before the next release. DCCOR objective 1.7 asks you to implement these updates (disruptive or nondisruptive upgrades, EPLD upgrades, patches), and objective 1.8 asks you to manage the configuration around them: checkpoints, rollback, configuration replace and the compliance features of Cisco Nexus Dashboard. The chapter follows the Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide and the System Management Configuration Guide, Release 10.6(x).

<!-- section: upgrade-types | objectives: 1.7.1 -->
## Disruptive and nondisruptive NX-OS upgrades

Every Nexus 9000 upgrade goes through one command, `install all`. Without any keyword the upgrade is **disruptive**: the switch reloads on the new image and stops forwarding while it boots. An **in-service software upgrade (ISSU)** is nondisruptive and must be requested with the `non-disruptive` keyword; the installer then checks whether the platform, the releases and the configuration allow it.

| Upgrade type | What happens | Typical figures (10.6 guide) |
| --- | --- | --- |
| Disruptive (default) | Reload on the new image | Forwarding stops during the reload |
| Standard ISSU, single-supervisor top-of-rack | The CPU resets on the new image while the data plane keeps forwarding | Control plane down for less than about 120 seconds |
| Enhanced ISSU (LXC boot mode) | NX-OS runs in Linux containers; a standby container takes over | Control plane down for less than 6 seconds; needs 16 GB of memory |
| ISSU on a dual-supervisor modular switch | Standby supervisor upgraded, switchover, then the former active, then the line cards | Nondisruptive for the data plane |

Enhanced ISSU needs the switch to boot in LXC mode (the 10.5(x) guide shows `boot mode lxc` in configuration mode, then a save and a reload; `show boot mode` displays the current mode). Enhanced ISSU is not possible when the host kernel differs between the two releases: the installer then performs a standard ISSU and warns "Host kernel is not compatible with target image. Full ISSU will be performed and control plane will be impacted."

Before the upgrade, check the image and its impact:

```text
N9K-1# show file bootflash:nxos64-cs.10.6.2.F.bin sha512sum
N9K-1# show install all impact nxos bootflash:nxos64-cs.10.6.2.F.bin
N9K-1# show incompatibility-all nxos bootflash:nxos64-cs.10.6.2.F.bin
N9K-1# copy running-config startup-config
N9K-1# install all nxos bootflash:nxos64-cs.10.6.2.F.bin non-disruptive
```

The installer prints a compatibility table before asking for confirmation. Without `non-disruptive`, a top-of-rack switch reports:

```text
Compatibility check is done:
Module  bootable          Impact  Install-type  Reason
------  --------  --------------  ------------  ------
     1       yes      disruptive         reset  default upgrade is not hitless
    27       yes      disruptive         reset  default upgrade is not hitless
```

With `non-disruptive` and a supported path, the same switch reports `non-disruptive` with install type `rolling` for module 1 and `reset` for module 27 (the virtual supervisor), with an empty Reason column. A reason such as "Incompatible image for ISSU" means the installer will not perform ISSU. `show install all status` follows an installation in progress.

Useful `install all` keywords:

| Keyword | Effect |
| --- | --- |
| `non-disruptive` | Request ISSU (not available on the N9364E-SG2) |
| `non-interruptive` | No confirmation prompts and the sanity checks are skipped |
| `no-reload` | Stop before the reload; make no configuration change until you reload the switch on the new image |
| `serial` | Nexus 9500: upgrade the I/O modules one at a time |
| `skip-epld` | Do not upgrade the EPLD images bundled in the NX-OS image |
| `min-disruptive` | N9364E-SG2 only (10.6(3)F and later); `show install all min-disruptive drop-time` estimates the outage |

Guidelines that come back in exam questions:

- **Images and paths.** Only 64-bit images are supported: `nxos64-cs` for most Nexus 9000 switches, `nxos64-msll` for the 9500 -R line cards, `nxos64-s1` for the 9800 and N9364E-SG2. Check the supported path in the Cisco Nexus 9000 and 3000 ISSU Support Matrix; an unsupported jump needs an intermediate release.
- **No ISSD.** A nondisruptive downgrade is not supported: going back to an earlier release is disruptive.
- **Blocked features.** ISSU is blocked if `boot poap enable` is configured; Guest Shell is disabled during ISSU; LACP fast rate is not supported for a nondisruptive upgrade; configuration mode is locked during the installation.
- **Routing.** Configure graceful restart (the guide recommends a 240-second restart time) so that BGP and OSPF peers keep the routes while the control plane restarts.
- **vPC.** Both peers must use the same boot mode. Upgrade one peer at a time (the guide upgrades the primary first); during the installation, the upgrading switch locks its peer through CFS, so the peer cannot be upgraded or reconfigured at the same time.

The other nondisruptive tool is **graceful insertion and removal (GIR)**: `system mode maintenance` gracefully brings down the protocols and vPC domains and isolates the switch from the network (by default every enabled protocol is isolated; a custom profile can isolate or shut down protocols one by one), you upgrade or repair it, and `no system mode maintenance` brings it back. Snapshots taken before and after (`snapshot create`) are compared with `show snapshots compare`.

> **Exam trap.** `install all nxos bootflash:<image>` without a keyword reloads the switch. A question that says "without traffic loss" expects `non-disruptive` and a supported path; the installer's compatibility table, not the operator, decides whether ISSU is possible.

<!-- section: epld | objectives: 1.7.2 -->
## EPLD upgrades

Line cards, fabric modules, supervisors and fixed switches contain **programmable logic devices** (EPLDs, FPGAs, CPLDs; ASICs are not PLDs). Cisco releases EPLD images separately from NX-OS, with their own release notes (FPGA/EPLD Upgrade Release Notes, Release 10.6(4)M). From 10.5(3)F, the EPLD images are also bundled in the NX-OS image, so `install all` programs them unless you add `skip-epld`. One exception in the 10.6(4)M notes: from 10.6(1)F, on switches affected by the Secure Boot hardware tampering vulnerability whose IO FPGA is older than the fixed version, `install all` does not upgrade the EPLD; use `install epld`.

What to remember about EPLD upgrades:

- **Disruptive.** The upgraded module powers down for a short time; modules are upgraded one at a time. On a switch with a single supervisor, the EPLD upgrade is disruptive.
- **Independent of ISSU.** During a nondisruptive `install all`, the EPLD is programmed but runs only after the next reload or power cycle (the installer's FPGA table shows a Running-Version and a Flashed-Version).
- **Backward compatible.** Downgrading NX-OS does not require downgrading the EPLD.
- **Only online modules** can be upgraded.
- **Golden and primary regions.** The FPGA keeps a golden (backup) region and a primary region; the golden region is upgraded only on request.

In Release 10.6(4)M, the EPLD images are read from the NX-OS image file itself (for example `nxos64-cs.10.6.4.M.bin`):

```text
N9K-1# show version module 1 epld
N9K-1# show install all impact epld bootflash:nxos64-cs.10.6.4.M.bin
N9K-1# install epld bootflash:nxos64-cs.10.6.4.M.bin module all
N9K-1# show install epld status
```

The release notes write the impact command `show install impact epld` in their text and `show install all impact epld` in their example; the block above uses the example. The impact command lists, per module, the EPLD, its running version, the flashed version, the new version and whether an upgrade is required, followed by a compatibility check that says whether the upgrade is disruptive. On a dual-supervisor switch, upgrade the standby supervisor by its slot number, switch over, then upgrade the other one; `install epld ... module <slot> golden` targets the golden region, and only one region (primary or golden) is programmed per reload.

> **Exam tip.** EPLD versions do not have to match the NX-OS release you downgrade to, but a new NX-OS release may need new EPLDs: read the EPLD release notes of the target release before planning the outage window.

<!-- section: patches | objectives: 1.7.3 -->
## Patches: software maintenance upgrades (SMUs)

A **software maintenance upgrade (SMU)** is a package (an `.rpm` file) that fixes one specific defect in one release; it never adds features. An SMU is either a **process restart** SMU (the affected process restarts) or a **reload** SMU (the switch must reload). The patch type is displayed by `show install pkg-info <package>`.

The package lifecycle has four states: added, activated, committed, removed.

```text
N9K-1# install add bootflash:nxos64-cs.CSCaa12345-1.0.0-10.6.2.lib32_64_n9000.rpm
N9K-1# show install inactive
N9K-1# install activate nxos64-cs.CSCaa12345-1.0.0-10.6.2.lib32_64_n9000
N9K-1# show install active
N9K-1# install commit nxos64-cs.CSCaa12345-1.0.0-10.6.2.lib32_64_n9000
N9K-1# show install committed
```

- `install add <file> activate` combines the first two steps; `install activate ... no-immediate-reload` postpones the reload of a reload SMU.
- An activated but **uncommitted** SMU is lost after a reload: `install commit` makes it persistent.
- Activating a new SMU does not deactivate earlier ones.
- To remove a patch: `install deactivate <package>`, `install commit`, then `install remove <package>` (or `install remove inactive` for every inactive package).
- `install all nxos <image> package <smu>` upgrades and patches in one operation, and SMUs installed this way are committed automatically after the upgrade. From 9.3(9), a reload SMU can be applied without a disruptive reload by an ISSU to the image already running: `install all nxos <same image> package <smu> non-disruptive`.
- From 10.3(4a)M, `keep-committed-smu` keeps a previously installed SMU after an upgrade to the same image version, when the SMU is compatible with the target image.
- `show install log` lists the past operations.

> **Exam trap.** A switch that "lost" its patch after a reload had an SMU activated but never committed. The fix is `install commit`, not a new `install add`.

<!-- section: config-management | objectives: 1.8.1 -->
## Configuration management: checkpoints, rollback and configuration replace

**Checkpoint and rollback** keep copies of the running configuration and return to one of them without a reload.

```text
N9K-1# checkpoint before-change description baseline before VLAN cleanup
N9K-1# show checkpoint summary
N9K-1# show diff rollback-patch checkpoint before-change running-config
N9K-1# rollback running-config checkpoint before-change atomic
N9K-1# show rollback log exec
```

| Rollback type | Behavior |
| --- | --- |
| `atomic` (default) | Applies the rollback only if no error occurs |
| `best-effort` | Applies the rollback and skips the commands that fail |
| `stop-at-first-failure` | Stops at the first error; the commands already applied stay |

Rules from the guide: up to ten user checkpoints, names up to 80 characters that cannot start with "system", and `checkpoint file bootflash:<name>` saves a checkpoint to a file. NX-OS also creates **system checkpoints** (names starting with "system-") when you disable a feature with `no feature`, remove a Layer 3 instance or when a license expires, so you can roll back these events. Checkpoints need the network-admin role, and `write erase` followed by a reload deletes them; `clear checkpoint database` deletes them on purpose.

**Configuration replace** replaces the whole running configuration with a complete configuration file and applies only the differences:

```text
N9K-1(config)# configure replace bootflash:golden.cfg show-patch
N9K-1(config)# configure replace bootflash:golden.cfg verbose commit-timeout 300
N9K-1(config)# configure replace commit
N9K-1(config)# show config-replace status
```

With `commit-timeout` (30 to 3,600 seconds), the switch returns to the previous configuration unless `configure replace commit` arrives in time: protection against a change that cuts your access. Unlike `copy bootflash:file running-config`, which merges lines into the running configuration, configuration replace removes what the file does not contain, so the file must be a full configuration.

Other tools of the same family:

- **Session Manager** (`configure session <name>`, prompt `N9K-1(config-s)#`) stages ACL and QoS changes, validates them with `verify`, then applies them with `commit` or discards them with `abort`; up to 32 sessions.
- **Configuration archive** (`archive` mode with `path`, `maximum` 1 to 14 with a default of 10, `time-period`, `write-memory`) keeps numbered copies of the configuration; `show archive log config all` shows the logged commands. The Fundamentals guide notes that `archive` does not apply to Nexus 9300-FX and -R series switches.
- `show running-config sanitized` masks passwords and keys before you share a configuration.

At fabric scale, **Cisco Nexus Dashboard** manages the configuration intent of NX-OS fabrics: configuration compliance compares the intended configuration with the running configuration of each switch and marks it In-Sync or Out-of-Sync, and change control lets an administrator stage changes behind a ticket so that another user approves them before deployment.

> **Exam tip.** "Return to the configuration of last week without a reload and fail cleanly if anything cannot be applied" is `rollback running-config checkpoint <name>` (atomic by default). "Apply this golden file and undo it automatically if I lose access" is `configure replace ... commit-timeout`.

<!-- section: key-points -->
## Key points

- `install all nxos bootflash:<image>` is disruptive by default; add `non-disruptive` for ISSU and read the compatibility table (Impact, Install-type, Reason).
- Standard ISSU on a top-of-rack switch keeps the data plane forwarding (control plane down less than about 120 s); enhanced ISSU uses LXC boot mode (less than 6 s, 16 GB). No nondisruptive downgrade.
- vPC peers: same boot mode, one at a time; graceful restart keeps routing peers stable; ISSU is blocked by `boot poap enable`.
- EPLD upgrades are disruptive per module, independent of ISSU, backward compatible; bundled in the NX-OS image from 10.5(3)F (`skip-epld` to skip).
- SMUs fix one defect: `install add`, `install activate`, `install commit`; uncommitted SMUs disappear after a reload.
- Checkpoints (ten, atomic rollback by default), configuration replace (full file, `commit-timeout`), Session Manager for ACL and QoS; Nexus Dashboard compares intent with running configuration.

Sources: [NX-OS Software Upgrade and Downgrade Guide, Release 10.6(x)](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/upgrade/cisco-nexus-9000-series-nx-os-software-upgrade-and-downgrade-guide-106x.html), [FPGA/EPLD Upgrade Release Notes, Release 10.6(4)M](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/epld/nxos-n9k-epld-1064M.html), [System Management Guide, Release 10.6(x): Software Maintenance Upgrades](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-performing-software-maintenance-upgrades-10x.html), [Rollback](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-rollback-10x.html), [Configuration Replace](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m_performing_configuration_replace_9x.html), [Nexus Dashboard configuration compliance](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html).
