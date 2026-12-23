An upgrade fails at one of three moments: before the start, when a check refuses it; in the middle, when a device doesn't come back; or after the end, when something still runs the old version. The moment decides the evidence and the risk. This chapter covers objective 5.1.1 for Nexus switches with NX-OS 10.6(x), ACI fabrics with APIC 6.2(x) and MDS switches with NX-OS 9.4 or later. UCS firmware is in chapter 26.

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

This reason accuses neither the image nor the hardware: nobody asked for an ISSU. Add the keyword `non-disruptive` and check again. The reason "Incompatible image for ISSU" is different: this path doesn't support ISSU, and the keyword doesn't help. Look for another path in the Nexus 9000 upgrade and ISSU matrix, or accept a maintenance window.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| ISSU refused | `boot poap enable` in the configuration | ISSU is blocked by this command | Remove it |
| ISSU refused | `Service "vrrpv3" has sent the following message: Feature vrrpv3 is configured.` | VRRP is configured | Adapt the VRRP timers as the release guide says, or plan an outage |
| ISSU refused on one vPC peer | The other peer is upgrading and holds the CFS lock | One peer at a time | Wait for the end, then start |
| ISSU not possible with this pair | One peer in `boot mode lxc`, the other not | Both peers must use the same mode | Align the modes |
| ISSU not supported with this configuration | Port channels use the LACP fast rate | It isn't supported with a nondisruptive ISSU | Normal rate during the ISSU |
| The installer ends with an error | Bootflash of the standby supervisor full; command run on the standby; module inserted during the upgrade | See the message | Free space; use the active supervisor; start again |
| The image is refused | `show file bootflash:<image> sha512sum` differs from the value on the download page | Corrupted copy | Copy again |
| The switch stays at `loader>` | Boot variable or image missing or corrupted | No bootable image | Boot an image by TFTP, repair the bootflash and the boot variable |

The image name matters too: `nxos64-cs` is for most Nexus 9000 switches, `nxos64-msll` for the 9500 with R-Series cards, `nxos64-s1` for the 9800. On a 9800, an unsupported image can leave the switch stuck until a power cycle.

**The upgrade succeeded, but…**

| Still old | Evidence | Fix |
| --- | --- | --- |
| EPLD | `Flashed-Version` is newer than `Running-Version` | Reload or power cycle: the EPLD was programmed during the ISSU, but runs after the next reload |
| Guest shell | The version of the guest shell didn't change | `guestshell upgrade` (chapter 41): NX-OS doesn't do it |
| A defect corrected by an SMU is back | `show install committed` doesn't list it | `install commit` was forgotten; an activated SMU that isn't committed is lost at the reload |

<!-- section: mds-upgrade | objectives: 5.1.1 -->
## MDS: conditions of a nondisruptive upgrade

**Normal state.** MDS uses two images of the same release, **kickstart** and **system**. On a director with two supervisors, the standby takes over and the modules follow one by one (`rolling`). A fabric switch has one supervisor: its control plane is down for about 80 seconds, while frames continue.

These 80 seconds explain most of the conditions. The neighbors must not notice.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Upgrade aborted before the start | `show cfs lock` shows a lock | CFS changes wait for a commit | Commit or abort them |
| Upgrade aborted before the start | A zone merge is in progress | Not allowed | Wait for the end of the merge |
| Kickstart and system refused | Two different releases in `install all` | They must match | Copy the right pair |
| Routes over the ISL are lost during the upgrade | FSPF timers were changed | The dead interval must be 80 seconds, hello 20 | Restore the defaults first |
| The upgrade became disruptive | Logging levels raised for a debug | The control plane was down for more than 80 seconds | `no logging level all` before |
| `MD5 Verification Failed` in `show version image` | Corrupted copy | Transfer | Copy again |
| The upgrade fails, and `/var/volatile/tmp` is used above 9 percent | `show system internal flash` | Not enough margin | Don't continue: Cisco TAC |
| The FCIP tunnel and its paths go down | Both ends upgraded at the same time | FCIP neighbors must be upgraded one after the other | Upgrade one, then the other |
| ISSU to 9.4(3a) or later fails with SAN Analytics | `feature analytics` is enabled | It must be disabled first | Disable, upgrade, enable |
| New release, old BIOS on a 32G fabric switch | The release contains a supervisor BIOS | It is activated only by a disruptive reload | Plan the reload |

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

1. The failure is at 0 percent, and the installer proposes the failure reason. MDS-1 still runs the old release. No path was lost.
2. The images passed the earlier steps. A bad checksum or a missing file would have stopped the installer before the notification of the services.
3. The service is `cfs`, neither the zone server nor FSPF.
4. `show cfs lock` shows a lock on the application `device-alias`, taken at 17:40 by the user `ana`. Someone added aliases and forgot the commit.

Ask Ana, then commit or abort the change, check that the lock is gone and start `install all` again. A forced reload with new boot variables would also change the version, but as a disruptive upgrade, with the outage that the ISSU avoids.

<!-- section: aci-apic-upgrade | objectives: 5.1.1 -->
## ACI: the controllers first

**Normal state.** The order is fixed: APIC cluster, wait for **Fully Fit**, then switches in update groups. The controllers are upgraded one at a time. At most two releases may exist in the fabric, and the APICs run the newer one.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The image download fails | Status of the download task | Wrong path, login or permission on the remote server; timeout; full directory on the APIC | Repair, restart the download task |
| Fault `F0058` on the image | The checksum on the leaf differs from the one in the APIC repository | Corrupted or incomplete transfer | Download again |
| Validation reports the APIC disk | `F1527` (80-85%), `F1528` (85-90%) or `F1529` (90% and more) | `/firmware` contains old images | Delete images in the APIC GUI, never with `rm` |
| Validation finds a switch on a third release | The versions of the active nodes | An old upgrade was never finished | Bring all switches to the current release first |
| Switches stay queued | Cluster not Fully Fit, for example "Data Layer Partially Diverged" | The switches wait for a healthy cluster | Repair the cluster: `acidiag cluster` |
| The update group is paused | One switch of the group failed | The pause protects the others | Repair this switch, then resume |
| Both vPC peers rebooted together | The two leaves were in the same group without a vPC pair, or the hosts use only NIC teaming | The built-in protection knows vPC pairs only | Two groups |
| VLANs missing on a leaf after its upgrade | Count of `infraRsToEncapInstDef` greater than `infraAssocEncapInstDef` | The data conversion after the APIC upgrade is incomplete | Compare **before** the switches; Cisco TAC |
| Front-panel VLANs disappear after the upgrade | The VLAN block has the type `internal` | Only `external (on the wire)` is for front-panel ports | Correct before the upgrade |

**Never** decommission or reboot a controller that seems stuck in the middle of an upgrade: this can damage the database or the conversion. Collect the logs and call Cisco TAC. And from APIC 6.2(1), a downgrade to a release before 6.2(1) isn't possible.

> **Exam trap.** The pre-upgrade validation is run twice: before the APICs, and again before the switches. Some errors, such as an incomplete conversion, exist only after the first step.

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

1. The fault was created in November, weeks before the upgrade (tonight is 22 December). It was only minor, because the leaf **refused** the configuration while it saw the APIC on the port.
2. The port is the port of APIC2. When APIC2 rebooted, the link went down. The leaf no longer saw a controller, so the configuration of the EPG could be deployed on 1/1. The port is now an EPG port, and APIC2 is blocked.
3. The image isn't the cause: APIC1 runs it, and APIC2 booted it.
4. The queue of the switches is a consequence: the cluster isn't Fully Fit.

Remove the static binding of the EPG on 1/1. When APIC2 has rejoined and the three controllers are Fully Fit, the upgrade continues. The validation reports this fault: it should have been corrected before the start.

<!-- section: key-points -->
## Key points

- Failure before the start: old release, no outage, `show install all failure-reason`. After: disruptive reboot, console and tech-support.
- "default upgrade is not hitless" means that `non-disruptive` wasn't requested; "Incompatible image for ISSU" means that the path doesn't allow it.
- EPLD runs after the next reload; the guest shell has its own upgrade; an SMU needs a commit.
- MDS: no CFS lock, no zone merge, default FSPF timers, one FCIP neighbor at a time.
- ACI: APICs, Fully Fit, then switches. Queued switches point to the cluster, a paused group to a failed switch.
- A minor F0467 on an APIC port can cut a controller off at its reboot.
- A stuck controller: don't touch it, call Cisco TAC.
