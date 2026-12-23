An upgrade fails at one of three moments: before the start, when a check refuses it; in the middle, when a device doesn't come back; or after the end, when something still runs the old version. This chapter covers NX-OS 10.6(x), APIC 6.2(x) and MDS NX-OS 9.4 or later. UCS firmware is in chapter 26.

<!-- section: before-or-after-start | objectives: 5.1.1 -->
## Did it fail before or after the start?

**Normal state.** `install all` checks the image, shows the impact for each module, asks for a confirmation, then upgrades. A nondisruptive upgrade (ISSU) keeps the data plane forwarding while the control plane restarts.

| Moment | What you see | What is running | First command |
| --- | --- | --- | --- |
| Before the start | A service refuses, the installer stops | The **old** release, no outage | `show install all failure-reason` |
| After the point of no return | The device reboots disruptively: the changes can't be rolled back | Read `show version` | `show install all status`, `show system reset-reason`, console log |
| After the end | The version is new, a component isn't | The new release | Version of the component |

`show install all failure-reason` is useful in the first case only. If the failure happens later, the installer doesn't propose it: collect the console log and `show tech-support` (`show tech-support issu` on Nexus 9000).

> **Exam trap.** An aborted check isn't an outage. Don't roll back, don't reload: remove the cause and start the same command again.

<!-- section: nxos-upgrade | objectives: 5.1.1 -->
## NX-OS: the upgrade is disruptive, refused or incomplete

Read the impact table before you confirm. By default, an NX-OS upgrade is **disruptive**. The column `Reason` explains the value of the column `Impact`:

```text
N9K-1# show install all impact nxos bootflash:nxos64-cs.10.6.4.M.bin
...
Module  bootable          Impact  Install-type  Reason
------  --------  --------------  ------------  ------
     1       yes      disruptive         reset  default upgrade is not hitless
    27       yes      disruptive         reset  default upgrade is not hitless
```

This reason only says that nobody asked for an ISSU: add the keyword `non-disruptive` and check again. With "Incompatible image for ISSU", the keyword doesn't help: look for another path in the ISSU matrix, or accept a maintenance window.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| ISSU refused | `boot poap enable` in the configuration | ISSU is blocked by this command | Remove it |
| ISSU refused | `Service "vrrpv3" has sent the following message: Feature vrrpv3 is configured.` | VRRP is configured | Adapt the VRRP timers as the release guide says, or plan an outage |
| ISSU refused on one vPC peer | The other peer is upgrading and holds the CFS lock | One peer at a time | Wait for the end, then start |
| ISSU not possible with this pair | One peer in `boot mode lxc`, the other not | Both peers must use the same mode | Align the modes |
| ISSU not supported with this configuration | Port channels use the LACP fast rate | It isn't supported with a nondisruptive ISSU | Normal rate during the ISSU |
| ISSU fails | The reserved VLANs were changed, no reload since | The change isn't in use yet | Save, reload, then ISSU |
| ISSU aborted with MACsec | A cipher suite without XPN | PSK, XPN and MKA version 2 or later on both peers are required | Change the policy |
| The installer ends with an error | Bootflash of the standby supervisor full; command run on the standby; module inserted or power cut during the upgrade; wrong image path; new start less than 10 seconds after another | See the message | Free space; use the active supervisor; full path; start again |
| The image is refused | `show file bootflash:<image> sha512sum` differs from the value on the download page | Corrupted copy | Copy again |
| The switch stays at `loader>` | Boot variable or image missing or corrupted | No bootable image | `set ip`, `set gw`, `cmdline recoverymode=1`, `boot tftp:`, then `init system` (it **reformats** the file system) and `load-nxos` |
| `SYSMGR-2-STANDBY_BOOT_FAILED` | The standby supervisor didn't finish its boot | Usually its boot variables | Correct them |

The image name matters too: `nxos64-cs` is for most Nexus 9000 switches, `nxos64-msll` for the 9500 with R-Series cards, `nxos64-s1` for the 9800. On a 9800, an unsupported image can leave the switch stuck until a power cycle.

**The upgrade succeeded, but…**

| Still old | Evidence | Fix |
| --- | --- | --- |
| EPLD | `Flashed-Version` is newer than `Running-Version` | Reload or power cycle: the EPLD was programmed during the ISSU, but runs after the next reload |
| EPLD, not even flashed | The switch has the secure boot vulnerability: `install all` skips its EPLD | `install epld` |
| Guest shell | The version of the guest shell didn't change | `guestshell upgrade` (chapter 41): NX-OS doesn't do it |
| A defect corrected by an SMU is back | `show install committed` doesn't list it | `install commit` was forgotten; an activated SMU that isn't committed is lost at the reload |

<!-- section: mds-upgrade | objectives: 5.1.1 -->
## MDS: conditions of a nondisruptive upgrade

**Normal state.** MDS uses two images of the same release, **kickstart** and **system**. On a director with two supervisors, the standby takes over and the modules follow one by one (`rolling`). A fabric switch has one supervisor: its control plane is down for about 80 seconds, while frames continue.

These 80 seconds explain most of the conditions.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Upgrade aborted before the start | `show cfs lock` shows a lock, or a zone merge is in progress | Not allowed | Commit or abort the changes; wait for the end of the merge |
| Kickstart and system refused | Two different releases in `install all` | They must match | Copy the right pair |
| Upgrade ended by a service | FSPF timers were changed | Hello must be 20 seconds, dead interval 80 | Restore the defaults first |
| The upgrade became disruptive | Logging levels raised for a debug | The control plane was down for more than 80 seconds | `no logging level all` before |
| `MD5 Verification Failed` in `show version image` | Corrupted copy | Transfer | Copy again |
| The upgrade fails, and `/var/volatile/tmp` is used above 9 percent | `show system internal flash` | Not enough margin | Don't continue: Cisco TAC |
| The FCIP tunnel and its paths go down | Both ends upgraded at the same time | FCIP neighbors must be upgraded one after the other; Fibre Channel neighbors can overlap | Upgrade one, then the other |
| The standby of an MDS 9700 needs 10 minutes more | Automatic collection of tech-support is enabled | Documented delay of 600 seconds | Wait |
| `SERVICE_CRASHED` for `cardclient` or `rlir` | During the upgrade only | These services are stopped on purpose | None |
| ISSU to 9.4(3a) or later fails with SAN Analytics | `feature analytics` is enabled | It must be disabled first | Disable, upgrade, enable |
| New release, old BIOS on a 32G fabric switch | The release contains a supervisor BIOS | From 9.4(5), it is installed but loaded only by a disruptive reload | Plan the reload |

**Worked case.** MDS-1, a fabric switch, must move to a new release at 22:00. The command stops at once:

```text
MDS-1# install all kickstart <kickstart-image> system <system-image>
...
Notifying services about the upgrade.
[# ] 0% -- FAIL. Return code 0x401E0066 (request timed out).
Please issue "show install all failure-reason" to find the cause of the failure.

MDS-1# show install all failure-reason
Service: "cfs" failed to respond within the given time period.
```

1. The failure is at 0 percent: MDS-1 still runs the old release. No path was lost.
2. The images passed the earlier steps, and the service is `cfs`, neither the zone server nor FSPF.
3. `show cfs lock` shows a lock on the application `device-alias`, taken at 17:40 by the user `ana`. Someone added aliases and forgot the commit.

Commit or abort the change with Ana's agreement, then start `install all` again. A forced reload with new boot variables would be a disruptive upgrade.

<!-- section: aci-apic-upgrade | objectives: 5.1.1 -->
## ACI: the controllers first

**Normal state.** The order is fixed: APIC cluster, wait for **Fully Fit**, then switches in update groups. The controllers are upgraded one at a time. At most two releases may exist in the fabric, and the APICs run the newer one.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The image download fails | Status of the download task | Wrong path, login or permission on the remote server; timeout; full directory on the APIC | Repair, restart the download task. Each APIC needs its own copy |
| Fault `F0058` on the image | The checksum on the leaf differs from the one in the APIC repository | Corrupted or incomplete transfer | Download again |
| Validation reports the APIC disk | `F1527` (80-85%), `F1528` (85-90%) or `F1529` (90% and more) | `/firmware` contains old images | Delete images in the APIC GUI, never with `rm` |
| Validation finds a switch on a third release | The versions of the active nodes | An old upgrade was never finished | Bring all switches to the current release first |
| Switches stay queued | Cluster not Fully Fit, for example "Data Layer Partially Diverged" | The switches wait for a healthy cluster | Repair the cluster: `acidiag cluster` |
| The update group is paused | One switch of the group failed | The pause protects the others | Repair this switch, then resume |
| Both vPC peers rebooted together | The two leaves were in the same group without a vPC pair, or the hosts use only NIC teaming | The built-in protection knows vPC pairs only | Two groups |
| VLANs missing on a leaf after its upgrade | Count of `infraRsToEncapInstDef` greater than `infraAssocEncapInstDef` | The data conversion after the APIC upgrade is incomplete | Compare **before** the switches; Cisco TAC |
| Front-panel VLANs disappear after the upgrade | The VLAN block has the type `internal` | Only `external (on the wire)` is for front-panel ports | Correct before the upgrade |

Other faults must also be corrected **before** the switches reload:

| Fault | Risk at the reload |
| --- | --- |
| `F0467`, `port-configured-as-l2` or `-l3` | Two contradictory policies: the wrong one can be deployed first, and a working configuration breaks |
| `F0467`, `prefix-entry-already-in-use` | The same subnet in two external EPGs of a VRF: same risk |
| `F3545` | Policy CAM full: another set of contracts can be deployed |
| `F1821` | Partition nearly full: the boot image may be removed, and the switch stops at the loader |
| `F0454` | Link to another ACI fabric: discovery through its infra VLAN. Disable LLDP on it |
| `F2732` | The SSD of an APIC is worn out: replace it with Cisco TAC |

**Never** decommission or reboot a controller that seems stuck in the middle of an upgrade: this can damage the database or the conversion. Collect the logs and call Cisco TAC. And from APIC 6.2(1), a downgrade to a release before 6.2(1) isn't possible.

> **Exam trap.** The pre-upgrade validation is run twice: before the APICs, and again before the switches.

<!-- section: aci-case | objectives: 5.1.1 -->
## Worked case: APIC2 doesn't come back

The upgrade of a cluster of three starts. APIC1 is finished. APIC2 reboots into the new release and doesn't rejoin the cluster. The switches are queued. Its only working link goes to Leaf101, port 1/1. From APIC1:

```text
apic1# moquery -c faultInst -x 'query-target-filter=wcard(faultInst.descr,"port-configured-for-apic")'
...
code     : F0467
cause    : configuration-failed
descr    : Configuration failed for uni/tn-PROD/ap-WEB/epg-FRONT node 101 eth1/1
           due to Port Connected to Controller, debug message:
           port-configured-for-apic: Port is connected to the APIC;
severity : minor
created  : 2026-11-03T09:12:40.263+00:00
```

1. The fault was created weeks before the upgrade. The leaf **refused** the configuration while it saw the APIC on the port.
2. The port is the port of APIC2. When APIC2 rebooted, the link went down, so the configuration of the EPG could be deployed. The port is now an EPG port, and APIC2 is blocked.
3. The image isn't the cause: APIC1 runs it. The queue of the switches is a consequence: the cluster isn't Fully Fit.

Remove the static binding of the EPG on 1/1. When APIC2 has rejoined and the three controllers are Fully Fit, the upgrade continues.

<!-- section: key-points -->
## Key points

- Failure before the start: old release, no outage, `show install all failure-reason`. After: disruptive reboot, console and tech-support.
- "default upgrade is not hitless" means that `non-disruptive` wasn't requested; "Incompatible image for ISSU" means that the path doesn't allow it.
- EPLD runs after the next reload; the guest shell has its own upgrade; an SMU needs a commit.
- MDS: no CFS lock, no zone merge, default FSPF timers, one FCIP neighbor at a time.
- ACI: APICs, Fully Fit, then switches. Queued switches point to the cluster, a paused group to a failed switch.
- A minor F0467 on an APIC port can cut a controller off at its reboot; other old faults break a leaf at its reload.
- A stuck controller: call Cisco TAC.
