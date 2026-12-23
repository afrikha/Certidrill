In a SAN, security faults hide behind ordinary symptoms: an administrator whose change does nothing, a host that no longer logs in, a link that is up but isolated in one VSAN. This chapter covers AAA and RBAC, port security and fabric binding on Cisco MDS, NX-OS 9.4(x) and later. The general AAA method is in chapter 53, zoning and CFS in chapter 34, and domain IDs in chapter 31.

<!-- section: mds-rbac-evidence | objectives: 5.6.1 -->
## MDS roles: rule, VSAN or pending change?

In the normal state, a user has one or more roles. A role contains numbered rules and a **VSAN policy**, which permits all VSANs by default. When a command is refused, look for the filter that stopped it:

| Question | Command | Note |
| --- | --- | --- |
| Which roles does the user have? | `show user-account` | With several roles, a permit in one role beats a deny in another |
| Does a rule permit the command? | `show role` | Rules apply in ascending order; without a rule, everything is denied |
| Does the role reach the VSAN? | `show role`, VSAN policy | It filters every command except `show` |
| Is the change really active? | `show role status`, `show role pending` | With CFS distribution, a change waits for a commit |

> **Exam trap.** The VSAN policy doesn't filter `show` commands. An administrator who sees everything in VSAN 40 may still have no right to change it.

<!-- section: mds-rbac-case | objectives: 5.6.1 -->
## Worked case: the role was corrected, the refusal remains

Ana has the role `sangroup`, limited to VSANs 10 to 30. She must now also manage zones up to VSAN 40. The security team extends the role on MDS-1. Ana logs in again, and her zone command in VSAN 35 is still refused. In VSAN 20, the same command works. Extracts:

```text
MDS-1# show role pending
...
Role: sangroup
  Description: SAN management group
  vsan policy: deny
  Permitted vsans: 10-40
  ---------------------------------------------
  Rule    Type    Command-type      Feature
  ---------------------------------------------
    1.   permit    config                   *
    2.     deny    config                fspf

MDS-1# show role status
Distribution: Enabled
Session State: Locked
```

1. Rule 1 permits the configuration commands, and the command works in VSAN 20. The rules aren't the cause.
2. Rule 2 denies only FSPF. It has no effect on zoning.
3. The range 10-40 is right, but it is in the **pending** database. Distribution is enabled and the session is locked: nobody committed the change. The switch still applies 10-30.

The fix is `role commit`. It applies the change in the fabric and releases the lock. `role abort` would throw the change away. If the person who started the session has left, `clear role session` removes the lock from any switch, and the pending changes are lost.

<!-- section: mds-aaa-symptoms | objectives: 5.6.1 -->
## AAA and RBAC symptoms on MDS

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A TACACS+ administrator has only read access | The role is network-operator | The server returned no role; `aaa user default-role` is enabled by default | Send `shell:roles="network-admin"` in `cisco-av-pair` |
| The same user is refused at login | `no aaa user default-role` | No role returned, no default allowed | Same fix on the server |
| TACACS+ works on MDS-1, not on MDS-2, after `tacacs+ commit` | MDS-2 has the server, but no key or no server group | CFS distributes neither the keys nor the server groups | Configure both on MDS-2 |
| The same, with TACACS+ over TLS | No trust point on MDS-2 | Trust points aren't distributed either | Configure it on MDS-2 |
| The TACACS+ databases of two fabrics don't merge | `show tacacs+ distribution status` | The same server has two different **ports** | Same port. Keys don't matter; the largest timeout is kept |
| A role can't be edited | `Session State: Locked` | Another user has pending changes | Commit, abort or clear the session |
| Two fabrics merged, the roles differ | `%VSHD-4-VSHD_ROLE_DATABASE_OUT_OF_SYNC` | A merge doesn't change the role databases | Correct the roles on one switch, then commit |
| An administrator limited to some VSANs can't configure an ISL | VSAN policy `deny` in the role | Such users can't modify E ports, whatever the VSAN | Use a role without the restriction |
| The rules of a role seem to be ignored | Command authorization is enabled | The AAA server now decides, not the role | Correct the command set on the server; check it with `test aaa authorization` |

> **Exam trap.** The first two rows have one cause and two symptoms. Read `show aaa user default-role` before you accuse the password.

<!-- section: port-security-or-fabric-binding | objectives: 5.3.1, 5.6.2, 5.6.3 -->
## Port security or fabric binding?

Both work per VSAN and are off by default. Both compare each login with an **active** database, which is a copy of the **configuration** database made at activation. They answer different questions:

| | Port security | Fabric binding |
| --- | --- | --- |
| Question | May this device or switch use **this port**? | May this **switch** join the fabric, on any port? |
| Identity | pWWN, nWWN or sWWN, bound to an interface | sWWN, with an optional domain ID |
| Typical victim | A host after an HBA change or a new cable | A replaced switch, or one with a new domain ID |
| Result | The login is denied and the port goes down | The ISL is isolated in that VSAN |
| Proof | `show port-security violations`: names an **interface** | `show fabric-binding violations`: names a **switch** and a reason |
| Learning | Automatic at activation | None |
| Distribution | Possible with CFS, then commit | None: configure each switch |

On an ISL, the two checks add up. A switch that is allowed by fabric binding can still be refused by port security on the wrong port. Zoning comes later: a device that couldn't log in isn't a zoning problem.

<!-- section: port-security-case | objectives: 5.3.1, 5.6.2 -->
## Worked case: a server after an HBA replacement

A technician replaces the HBA of a server on fc1/1, in VSAN 10. The new pWWN is already in the zone and in the storage array. The server sees no disk.

```text
MDS-1# show port-security violations
VSAN    Interface       Logging-in Entity               Last-Time          [Repeat count]
10      fc1/1           21:00:00:e0:8b:05:76:29(pwwn)   Dec 22 08:32:20 2026    [4]
                        20:00:00:e0:8b:05:76:29(nwwn)

MDS-1# show port-security database active
VSAN    Logging-in Entity               Logging-in Point     (Interface)         Learnt
10      21:00:00:e0:8b:06:d9:1d(pwwn)   20:01:00:0d:ec:24:5a:40(fc1/1)
```

The active database binds fc1/1 to the old pWWN, and the new one was refused four times. The zone isn't involved: the server never logged in.

1. Replace the old pWWN in the configuration database with the new one.
2. Activate the database again: `port-security activate vsan 10 no-auto-learn`. If distribution is enabled, add `port-security commit vsan 10`.
3. Enter `no shutdown` on fc1/1. A port that was shut by a denied login **doesn't come back alone**.

> **Exam trap.** Turning on auto-learning doesn't help here. Learning accepts a new device on a **free** port only. It never replaces a binding: fc1/1 is reserved, so the new pWWN stays refused.

<!-- section: port-security-symptoms | objectives: 5.6.2 -->
## Port security symptoms

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Activation is rejected | Auto-learning is on; entries missing or in conflict with the active database; or the configuration database is **empty** and the active one isn't | An activation needs a consistent database | `no port-security auto-learn vsan 10`; compare with `port-security database diff active vsan 10` |
| Activation is rejected, one PortChannel in the list | One member isn't bound like the others | All members need the same security | Complete the entries |
| Devices drop out after the activation | `force` was used | Devices that violate the new database are logged out | Add them, then activate again |
| The activation has no effect | `show port-security status`: `Session Lock Taken` | Distribution is on, the change is pending | `port-security commit vsan 10` |
| An unknown host was accepted | `Learnt` is `Yes` for its pWWN | Activation also starts auto-learning | Stop learning, remove the entry |
| A learned host has disappeared from the active database | Its port was shut down, learning still on | Shutdown cleans the learned entries | Stop learning first, or bind the host |
| The hosts are logged out by a commit | One commit contains the activation **and** the end of learning | Same effect as `no-auto-learn`: nothing was learned | Two commits |
| A trunk is refused in one VSAN only | The port is a TE port | The check is made in each VSAN of the allowed list | Bind the switch in this VSAN |
| Learned hosts are refused after a restart | They were never in the configuration database | Learned entries aren't saved with the configuration | `port-security database copy vsan 10`, then save; with distribution, the copy locks the VSAN until the commit |
| Port security fails to merge between two fabrics | Activation or learning state differs | Both must be the same on the two sides | Align them before the merge |

**Reactivation order.** With learning on: stop learning, copy the active database, correct it, activate. Without the copy, the configuration database lacks the learned hosts.

<!-- section: fabric-binding-case | objectives: 5.3.1, 5.6.3 -->
## Worked case: an ISL isolated in one VSAN

The chassis of MDS-3 failed and was replaced, with the same configuration and the same domain IDs. Its ISL to MDS-1 is a trunk for VSANs 10 and 20. VSAN 20 works, VSAN 10 is isolated.

```text
MDS-1# show fabric-binding status
VSAN 10 :Activated database
VSAN 20 :No Active database

MDS-1# show fabric-binding violations
VSAN Switch WWN [domain]     Last-Time             [Repeat count] Reason
10   20:00:00:0d:ec:51:0e:80 [*] Dec 22 05:44:58 2026      [2]    sWWN not found
```

1. The trunk carries VSAN 20, so the cable, the optics and the trunk are good.
2. Fabric binding is active in VSAN 10 only, which matches the symptom.
3. The reason is `sWWN not found`: the new chassis has a new switch WWN, and the list still contains the old one, with domain 13.

A domain ID problem is excluded: fabric binding would say `Domain mismatch`, and an overlap has its own isolation reason on the interface (chapter 31). Port security is excluded: its violations name an interface.

The fix goes on **every switch of the VSAN**, because CFS doesn't distribute fabric binding:

```text
MDS-1(config)# fabric-binding database vsan 10
MDS-1(config-fabric-binding)# no swwn 20:00:00:0d:ec:3a:21:c0 domain 13
MDS-1(config-fabric-binding)# swwn 20:00:00:0d:ec:51:0e:80 domain 13
MDS-1(config-fabric-binding)# exit
MDS-1(config)# fabric-binding activate vsan 10
```

The activation resets the switches that were refused before. Then check that the violation counter no longer grows and that VSAN 10 is up on the trunk.

<!-- section: fabric-binding-symptoms | objectives: 5.6.3 -->
## Fabric binding symptoms

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A known switch is isolated | `Domain mismatch`, `[0xc]` | It joined with domain 12, the list says otherwise | Correct the list or the domain ID |
| Any switch can join | `No Active database` | The list was written but never activated | `fabric-binding activate vsan 10` |
| Activation is rejected | A switch in the fabric isn't in the list | The new list conflicts with the current fabric | Complete the list; `force` logs that switch out |
| The corrected list has no effect | The active database shows the old entry (`fabric-binding database diff active vsan 10`) | Only activation copies the configuration | Activate again, then save |
| The new entries have vanished from the configuration | `fabric-binding database copy vsan 10` was used | It copies the **active** database to the configuration | Enter them again, activate |
| The feature can't be disabled | FICON VSAN | Fabric binding is mandatory there | None |

The domain in the violation is in hexadecimal: `[0xc]` is 12.

> **Exam trap.** `force` isn't a repair. For both features, it activates the database despite the conflict, and the devices or switches that violate it lose their access.

<!-- section: key-points -->
## Key points

- MDS roles: rules, then VSAN policy, then a pending change. The VSAN policy doesn't filter `show` commands.
- `role commit` makes a distributed role change active; `clear role session` removes a lock and the changes.
- No role from the server: network-operator, or a refused login if the default role is disabled.
- CFS doesn't distribute TACACS+ keys, server groups or trust points.
- Port security names an interface; fabric binding names a switch and a reason.
- After a denied login, correct the database, activate, then `no shutdown`.
- Auto-learning never replaces an existing binding.
- Fabric binding: new chassis, new sWWN; update the list on every switch, then activate.
