Two devices are logged in to the same VSAN and still cannot talk: the cause is almost always a rule that was written but not applied. Topic 3.2 covers the three services where this happens. A zone waits for an activation, a device alias waits for a commit, and Cisco Fabric Services (CFS) carries both the commit and the lock that blocks the next administrator. Compare what is **configured** with what is **in force**, then look for a lock.

<!-- section: host-target-not-visible | objectives: 3.2.2 -->
## The host does not see its target

**Normal state.** Both pWWNs are in the FLOGI or name server database of the VSAN, and both are members of one zone of the **active** zone set. Other devices belong to the default zone, whose policy is **deny** by default.

| Evidence | Cause | Fix |
| --- | --- | --- |
| One pWWN is missing from `show fcns database vsan 10` | The device is not logged in, or is in another VSAN: zoning is not the subject | Chapter 33 |
| The zone exists in `show zone vsan 10` but not in `show zoneset active vsan 10` | Zone never added to the zone set, or zone set not activated since | Add it, then `zoneset activate name FABRIC-A vsan 10` |
| The zone is active, with an old or mistyped pWWN | Wrong member | Correct the member, activate again |
| "Zoneset not present", default zone deny | No active zone set | Activate one |
| Hosts without any zone reach storage on one switch only | The default zone is permit there. In basic mode, this policy is **not distributed** | `no zone default-zone permit vsan 10`, after zoning the devices that rely on it |
| Two *initiators* of one active zone cannot talk, `smart-zoning: enabled` | Smart zoning allows only initiator to target | Normal: disable smart zoning for this zone if they must talk; the device types stay configured |
| A member of a smart zone has the wrong type | The type of the device differs between two zones | One device must have the same type in all its zones |

Worked case. On MDS-1, a second array port was added to a zone an hour ago. The host still sees one path:

```text
MDS-1# show zone name HOST1-ARRAY1 vsan 10
zone name HOST1-ARRAY1 vsan 10
  pwwn 21:00:00:e0:8b:05:76:28
  pwwn 50:06:01:60:3c:e0:1a:f3
  pwwn 50:06:01:68:3c:e0:1a:f3
MDS-1# show zoneset active vsan 10
zoneset name FABRIC-A vsan 10
  zone name HOST1-ARRAY1 vsan 10
  * fcid 0x210101 [pwwn 21:00:00:e0:8b:05:76:28]
  * fcid 0x210020 [pwwn 50:06:01:60:3c:e0:1a:f3]
```

The third member is in the full zone set (the configuration) and not in the active one (the copy that the hardware enforces). Activate the zone set.

> **Exam trap.** Activation replaces the whole active zone set. If someone activates FABRIC-B "to add one zone", all the zones of FABRIC-A that are not in FABRIC-B stop working.

<!-- section: activation-merge | objectives: 3.2.2 -->
## Merge failures between two switches

**Normal state.** When an ISL comes up, the switches compare protocol versions, then zone policies, then the zone databases. With `merge-control: allow`, the default, the result is the union of both databases.

| Difference between the two switches | Result |
| --- | --- |
| Same zone set name, different zones | Success: union |
| One side empty | Success: it receives the zones of the other side |
| Same **zone** (or alias) name, different members | Failure: the ISL is isolated |
| Default zone permit on one side, deny on the other | Failure: the ISL is isolated |
| Any difference, with `merge-control: restrict` | Failure: they must be identical |

`show interface` then gives the reason *Isolation due to zone merge failure*. On a trunk, only the VSAN in conflict is isolated: `show interface fc1/1 trunk vsan 10`.

Worked case. A new ISL connects MDS-1 and MDS-2. VSAN 20 works, VSAN 10 is isolated. The log says "Zone merge failure, isolating interface fc1/1 received reason: Default zoning policy conflict".

```text
MDS-1# show zone status vsan 10
VSAN: 10 default-zone: deny distribute: active only Interop: default
    mode: basic merge-control: allow
    session: none
MDS-2# show zone status vsan 10
VSAN: 10 default-zone: permit distribute: active only Interop: default
    mode: basic merge-control: allow
    session: none
```

- The cause is `default-zone`, the only field that differs.
- Importing the neighbor's zone set would not help: the policy is not part of it.

Fix the policy on MDS-2, then restart the merge for this VSAN only: remove VSAN 10 from the allowed list of the trunk and add it again ([zone troubleshooting](https://www.cisco.com/en/US/docs/storage/san_switches/mds9000/sw/rel_3_x/troubleshooting/guide/ts_zones.html)). A `shutdown` of the port would also cut VSAN 20.

For a **member** conflict, choose the side that is right:

| Action | Command, from one switch only | Effect |
| --- | --- | --- |
| Import | `zoneset import interface fc1/1 vsan 10` | The active zone set of the neighbor replaces the local one |
| Export | `zoneset export vsan 10` | The local one replaces the neighbor's |
| Repair | Edit the full zone set, activate it, restart the merge | You choose zone by zone |

After a successful merge, the zones learned from the neighbor are active, but absent from the local configuration. The next activation of the old full zone set would remove them. Run `zone copy active-zoneset full-zoneset vsan 10` first; this copy deletes all fcalias configuration ([MDS zoning guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html)).

> **Exam trap.** `distribute: active only` is the default. `zoneset distribute full vsan 10` also sends the full zone set, from the next activation.

<!-- section: enhanced-zoning-session | objectives: 3.2.2 -->
## Enhanced zoning: changes that wait, sessions that block

**Normal state.** In enhanced mode, the first zoning command opens a session and locks the VSAN in the whole fabric. `zone commit vsan 10` applies the changes and closes the session. `show zone status` then shows `session: none`.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Activation accepted, nothing changes | `show zone pending-diff vsan 10` lists the change | No commit | `zone commit vsan 10` |
| Zoning commands are refused for one administrator | `session:` names another user or a remote domain | Lock held elsewhere | Let the owner commit or discard |
| The lock stays after a lost login | Same, but the owner has no open session | Orphan session | See below |
| In basic mode, zones of a colleague disappear at activation | `mode: basic` | No lock: the last activation wins | Move to enhanced mode |

To release an orphan session, keep this order:

1. `show zone pending-diff vsan 10`: clearing the lock **deletes** these changes.
2. `no zone commit vsan 10` on the switch that took the lock first (with `force` for the session of another user).
3. `clear zone lock vsan 10` on the remote switches where a lock remains.

<!-- section: device-alias | objectives: 3.2.3 -->
## Device aliases: missing, stale or in conflict

**Normal state.** One name for one pWWN, the same on every switch, in every VSAN. The database is distributed by CFS after `device-alias commit`. The mode is **enhanced** by default from NX-OS 8.5(1). An upgraded switch that already had aliases keeps its old mode: read `show device-alias status`.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The alias is unknown on MDS-2 | `show device-alias database pending-diff` on MDS-1 shows a `+` line | Not committed | `device-alias commit` |
| The commit fails | Status: "Operation is not permitted as the fabric distribution is currently disabled" | Distribution disabled on this switch | `device-alias distribute` |
| The commit is refused by another application, such as IVR | `show device-alias internal validation-info` | The change contradicts its configuration | Correct that application |
| A rename is rejected | `show device-alias session rejected` | A name or pWWN reused within one session | Commit between the two changes |
| Others cannot edit aliases | `Locked By:-` in the status | Session of another user | Owner commits or aborts; otherwise `clear device-alias session`, from any switch |
| After an HBA replacement, the alias is right and the host has no access | The zone shows the **old pWWN** | Basic mode: the zone stored the pWWN, not the name | Replace the member, activate; use enhanced mode in future |

```text
MDS-1# show device-alias status
Fabric Distribution: Enabled
Database:- Device Aliases 24  Mode: Enhanced
Locked By:-User "admin" SWWN 20:00:00:0c:cf:f4:02:83
Pending Database:- Device Aliases 26  Mode: Enhanced
```

The pending database holds two aliases more than the effective one.

**Merge conflicts.** `show cfs merge status name device-alias` gives the result: one **Merge Master** when the databases are merged, two when they are not. `show device-alias merge status` prints the reason:

| Reason | Fix |
| --- | --- |
| Another device-alias already present with the same name | One name, two pWWNs: correct it on one side |
| Another device-alias already present with the same pwwn | One pWWN, two names: rename one |
| Databases could not be merged due to mode mismatch. | Choose one mode for both fabrics |

`show device-alias merge conflicts` lists the entries. Procedure: `no device-alias distribute` on the side to correct, make the change, then `device-alias distribute`, which restarts the merge ([device alias guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/distributing_device_alias_services.html)).

> **Exam trap.** Do not "repair" a failed merge with an empty commit. A commit sends the database of the local switch: from a switch without aliases, it wipes those of the fabric.

<!-- section: cfs | objectives: 3.2.4 -->
## CFS: who distributes, who holds the lock

**Normal state.** CFS distribution is enabled on the switch, and each application that must be the same everywhere is enabled too. A change locks the application, `commit` distributes it, and the lock goes away.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Nothing is distributed, for any application | `Distribution : Disabled` in `show cfs status` | `no cfs distribute`: the switch acts as if it were isolated | `cfs distribute` |
| One application is not distributed | `No` in the Enabled column of `show cfs application` | Distribution of this application disabled: it neither sends nor accepts | Enable it, for example `ntp distribute` |
| Some switches never receive the change | `show cfs region` differs | An application exchanges data only inside its **region** | Same region on all switches concerned |
| An NPV switch receives nothing | `Distribution over IP : Disabled` | It has no ISL and can use IP only | CFS over IP, with static peers |
| Commit fails and the lock remains | **No** other switch answered with success (one is enough to apply the change and release the lock) | Nothing was applied anywhere | Repair the connectivity, then commit again or abort |
| CFS over IP: a switch is missing from `show cfs peers` | Another multicast address (default 239.255.70.83) | Only switches with the same address, or static peers, see each other | Same address everywhere |

```text
MDS-3# show cfs lock name ntp
Scope      : Physical
--------------------------------------------------------------------
 Switch WWN               IP Address       User Name    User Type
--------------------------------------------------------------------
 20:00:00:05:30:00:6b:9e  10.76.100.167    admin        CLI/SNMP v3
 Total number of entries = 1
```

Worked case. An operator on MDS-3 cannot change NTP. The lock belongs to `admin`, on the switch whose WWN is shown. Ask the owner first: `commit` keeps the work, `abort` discards it, and **both work only on the switch that holds the lock**. If the owner is gone, `clear ntp session`, from any switch, releases the lock, and the pending changes are lost. For NTP, CFS distributes only the servers and peers, not the keys.

`Scope: Physical` means one lock for the fabric. A `Logical` application, such as port security, is locked per VSAN and cannot use IP.

> **Exam tip.** A commit changes only the *running* configuration of the switches. `copy running-config startup-config fabric` saves them all ([CFS guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/using_the_cfs_infrastructure.html)).

<!-- section: key-points -->
## Key points

- Login first, then zoning: both pWWNs in the name server, both in one zone of the **active** zone set.
- Full zone set = configuration, active = enforced. Enhanced mode also needs a commit.
- A merge fails on the same zone name with different members, on different default zone policies, or on any difference with `restrict`. Only the VSAN in conflict is isolated.
- Release a zoning lock with `no zone commit` on its owner first, `clear zone lock` on the others last.
- In a zone, basic device alias mode stores the pWWN, enhanced mode the name. The alias merge fails on duplicates or on a mode mismatch.
- CFS: check the switch, the application, the region, the transport, then the lock. Commit and abort work on the lock owner only.
