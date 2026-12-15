Zoning decides which Fibre Channel devices may talk to each other once they are in the fabric. Port security and fabric binding act earlier, at login: they decide which devices and which switches may join the fabric at all, and through which ports. Both are configured on Cisco MDS 9000 switches per VSAN, both keep a configuration database and an active database, and both are disabled by default. This chapter covers objectives 5.3.b (5.3.2, port security) and 5.3.c (5.3.3, fabric binding) with the MDS 9000 NX-OS 9.x Security Configuration Guide. Examples use switch `MDS1`, host and storage ports in VSAN 10 and an ISL to switch `MDS2`.

<!-- section: port-security-model | objectives: 5.3.2 -->
## How MDS port security works

Without port security, any Fibre Channel device can attach to any SAN switch port and reach SAN services allowed by its VSAN and zone membership. Port security rejects logins from unauthorized **Nx ports** (hosts and storage) and **xE ports** (other switches) and reports every intrusion attempt through system messages.

Each entry binds a **logging-in entity** to a **logging-in point**:

| Identifier | Names | Used for |
| --- | --- | --- |
| pWWN | The port WWN of an Nx port | Binding a host or storage port |
| nWWN | The node WWN of a device | Binding all ports of a node: every pWWN of that node is implicitly paired with the switch port |
| sWWN | The switch WWN | Binding an xE port (ISL) to a neighbor switch, or a pWWN to any port of one switch |
| fWWN or interface | The switch port (fc slot/port, port channel) | The point where the device is allowed to log in |
| `any-wwn` | Wildcard | Any device may log in on that interface |

Port security keeps two databases per VSAN:

- **Configuration database**: read-write; your entries go here. Saving the running configuration saves all of it.
- **Active database**: read-only; the one enforced. Activation copies the configuration database into it, and all devices already logged in are learned into it. Saving the configuration saves only activated entries, not learned ones.

Enforcement happens at every activation and whenever a port tries to come up. Once a port is bound, only the bound devices can log in through it, and a bound device can log in only through its bound ports. For an E port the check runs in the port VSAN with the sWWN; for a TE port it runs in each allowed VSAN of the trunk. All members of a PortChannel need the same set of WWNs. The feature needs an Advantage or Premier license tier (formerly ENTERPRISE_PKG).

| Setting | Default |
| --- | --- |
| Port security (`feature port-security`) | Disabled |
| Activation | Not activated in any VSAN |
| Auto-learning | Enabled automatically when port security is activated |
| CFS distribution | Disabled; enabling it covers all VSANs of the switch |

> **Exam trap.** Port security does not replace zoning. A pWWN allowed on fc1/1 by port security still needs a zone to reach its target, and a zoned host can be refused at login if port security binds it elsewhere.

<!-- section: port-security-config | objectives: 5.3.2 -->
## Configuring and activating port security

```text
MDS1(config)# feature port-security
MDS1(config)# port-security database vsan 10
MDS1(config-port-security)# pwwn 21:00:00:e0:8b:05:76:28 interface fc1/1
MDS1(config-port-security)# pwwn 50:06:01:60:3b:20:19:4c fwwn 20:02:00:0d:ec:24:5a:40
MDS1(config-port-security)# swwn 20:00:00:0d:ec:3a:21:c0 interface fc1/16
MDS1(config-port-security)# any-wwn interface fc1/24
MDS1(config-port-security)# exit
MDS1(config)# port-security activate vsan 10 no-auto-learn
```

The host pWWN may log in only on fc1/1, the storage pWWN only on the port whose fWWN is given, and only switch MDS2 (its sWWN) may form the ISL on fc1/16. Port fc1/24 accepts any device. Other forms: `pwwn <pwwn>` alone allows that device on any port of the fabric, and `pwwn <pwwn> swwn <swwn> interface fc3/1` binds it to a port of a remote switch.

| Command | Effect |
| --- | --- |
| `port-security activate vsan 10` | Activates the database **and enables auto-learning** |
| `port-security activate vsan 10 no-auto-learn` | Activates with auto-learning disabled |
| `port-security activate vsan 10 force` | Activates despite conflicts; can log out devices that violate the new active database |
| `no port-security activate vsan 10` | Deactivates and disables auto-learning |
| `port-security auto-learn vsan 10` / `no port-security auto-learn vsan 10` | Starts or stops learning |
| `port-security database copy vsan 10` (EXEC) | Copies the active database into the configuration database |
| `port-security database diff active vsan 10` | Lists the differences used to resolve conflicts |

Activation is **rejected** when the configuration database has missing or conflicting entries compared with the active database, when auto-learning was enabled before the activation, when PortChannel members do not have the same security, or when the configuration database is empty but the active one is not. Review with `diff`, then fix the entries or use `force`.

**Auto-learning** saves the manual work of a first deployment. While it is on, devices already logged in and new devices are added to the active database as learned entries. Learning never overrides a configured binding: if fc1/1 is bound to one pWWN, a new pWWN on fc1/1 is denied even in learning mode. A device that is in no entry, logging in on a port that is in no entry, is permitted only while auto-learning is enabled; with learning off, it is denied. No entry is learned on a shut-down port, and learned entries on a port are cleared when you shut it down while learning is on.

The usual first deployment on one switch, without CFS:

1. `feature port-security`.
2. `port-security activate vsan <id>` (learning starts).
3. Wait until every switch and host has logged in.
4. `no port-security auto-learn vsan <id>`: the learned entries are now enforced.
5. `port-security database copy vsan <id>`: the configuration database matches the active one.
6. `copy running-config startup-config`.

> **Exam trap.** When a login is denied and the port goes down, adding the device to the database later does not bring the port back. Enter `no shutdown` on the interface.

<!-- section: port-security-cfs | objectives: 5.3.2 -->
## Distributing port security with CFS

`port-security distribute` turns on Cisco Fabric Services distribution, which gives one point of configuration for the VSAN across CFS-capable switches. With distribution on:

- The first change creates a **pending database** and **locks** the feature in the VSAN; no other user can change it. `show cfs lock` shows the lock.
- `port-security commit vsan <id>` distributes the pending database and releases the lock; `port-security abort vsan <id>` discards it and releases the lock.
- Activation and auto-learning changes are only **remembered actions** until the commit. Commit after each operation: after activation, and after changing auto-learning. If one commit carries both the activation and the disabling of auto-learning, they are consolidated: nothing is learned, the active database holds only the configured entries, and the devices already logged in that are not in it are logged out. This equals an activation with auto-learning disabled.
- Learned entries are local and are not distributed. When you disable learning and commit, the learned entries of every switch become static entries of an active database that is identical on all switches.
- `clear port-security database auto-learn` and `clear port-security statistics` act on the local switch only and take no lock.

With CFS, the procedure adds a commit after activation, after disabling auto-learning and after the database copy, then `copy running-config startup-config fabric` saves the configuration on every switch.

When two fabrics merge, the port security databases merge (union of the configuration database and static active entries). The merge fails if the activation and auto-learning states differ between the fabrics, or if the combined entries of a VSAN exceed 2 K.

> **Exam trap.** With CFS on, `port-security activate vsan 10` changes nothing in the fabric until `port-security commit vsan 10`. A question that shows the activation but no commit describes a pending, not active, database.

<!-- section: port-security-verify | objectives: 5.3.2 -->
## Verifying port security

```text
MDS1# show port-security violations
VSAN    Interface       Logging-in Entity               Last-Time          [Repeat count]
10      fc1/2           21:00:00:e0:8b:05:76:29(pwwn)   Dec 14 08:32:20 2026    [3]
                        20:00:00:e0:8b:05:76:29(nwwn)
[Total 1 entries]
```

A host tried three times to log in on fc1/2, which is not in its binding. The other `show port-security` commands:

| Command | Shows |
| --- | --- |
| `show port-security database [vsan <id>]` | The configuration database (an asterisk entity means any WWN) |
| `show port-security database active` | The enforced entries, with a Learnt column |
| `show port-security status` | Per VSAN: active database or not, learning state, session lock |
| `show port-security pending vsan <id>` and `pending-diff` | The uncommitted CFS session and its changes |
| `show port-security statistics` | Permitted and denied pWWN, nWWN and sWWN logins |
| `show port-security violations` | The last 100 violations by default |

<!-- section: fabric-binding | objectives: 5.3.3 -->
## Fabric binding

Fabric binding allows ISLs only with the switches listed in the fabric binding database, so an unauthorized switch cannot join the fabric or disrupt it. It is set per VSAN; other VSANs keep accepting ISLs with any switch, subject to their other policies. The Exchange Fabric Membership Data (**EFMD**) protocol makes sure the list of authorized switches is identical on all switches.

- The list holds **sWWNs**, each with an optional **domain ID**. A switch whose sWWN is missing, or that uses another domain ID than the one listed, sees its ISL **isolated** in that VSAN.
- **FICON** VSANs require the sWWN and the persistent domain ID of every switch, and fabric binding is mandatory there. For **Fibre Channel** VSANs, the configuration guide requires the sWWN only and makes the domain ID optional; the MDS command reference also says that the persistent domain ID must be specified with the sWWN. Listing the domain ID avoids depending on either reading.
- Fabric binding is disabled by default and must be enabled on **every** participating switch. Disabling it discards its configuration.
- It is **not distributed by CFS**: configure it on each switch.
- Licensing: Advantage or Premier tier for open systems VSANs; no license for FICON VSANs from NX-OS 9.4(1a).

```text
MDS1(config)# feature fabric-binding
MDS1(config)# fabric-binding database vsan 10
MDS1(config-fabric-binding)# swwn 20:00:00:0d:ec:3a:21:c0
MDS1(config-fabric-binding)# swwn 20:00:00:0d:ec:24:5a:40 domain 11
MDS1(config-fabric-binding)# exit
MDS1(config)# fabric-binding activate vsan 10
MDS1(config)# exit
MDS1# fabric-binding database copy vsan 10
MDS1# copy running-config startup-config
```

The first sWWN has no domain ID, which the configuration guide's FC procedure treats as any domain (its output shows "Any"); the second may join only with domain 11. Activation overwrites the active database with the configuration database. It is refused when an entry conflicts with the current fabric, for example a logged-in switch that the new list would deny; `fabric-binding activate vsan 10 force` overrides. After activation, switches that violate the active database are logged out, and switches denied earlier are reset. You cannot disable fabric binding in a FICON-enabled VSAN.

```text
MDS1# show fabric-binding violations
VSAN Switch WWN [domain]     Last-Time             [Repeat count] Reason
10   20:00:00:0d:ec:24:5a:40 [0xc] Dec 14 05:46:14 2026   [2]    Domain mismatch
10   20:00:00:0d:ec:51:0e:80 [*] Dec 14 05:44:58 2026      [2]    sWWN not found
```

The second listed switch joined with domain 12 (0xc) instead of 11; an unknown switch was refused. `show fabric-binding status` shows which VSANs have an active database, `show fabric-binding database [active]` the lists, and `show fabric-binding efmd statistics` the EFMD merge exchanges.

> **Exam trap.** In a Fibre Channel VSAN, a domain ID in the list is optional but enforced once set: a listed sWWN that comes up with another domain ID is isolated with "Domain mismatch".

<!-- section: compare | objectives: 5.3.2, 5.3.3 -->
## Port security versus fabric binding

| | Port security | Fabric binding |
| --- | --- | --- |
| Binds | Devices to interfaces | Switches to the fabric, whatever the port |
| Identifiers | pWWN, nWWN, fWWN, sWWN, interface | sWWN and persistent domain ID |
| Protects against | Unauthorized end nodes and switches on specific ports | Unauthorized switches joining the fabric |
| Activation | Per VSAN | Per VSAN |
| Learning | Auto-learning | None |
| CFS distribution | Yes (`port-security distribute`) | No; EFMD checks the lists match |

The two features are independent and complement each other. On an E or TE port, the switch login is checked by both: port security in the port VSAN (each allowed VSAN for a TE port) and fabric binding.

> **Exam tip.** Match the requirement to the feature: "this host may log in only on fc1/1" is port security; "only these switches may join VSAN 10, on any port" is fabric binding. On Nexus 9000 Ethernet ports, port security is a different feature that secures **MAC addresses** (`switchport port-security`, one address by default, shutdown on violation).

<!-- section: key-points -->
## Key points

- Both features are disabled by default, configured per VSAN, and enforce an **active** database copied from a **configuration** database at activation.
- Port security binds pWWN, nWWN or sWWN to an interface or fWWN; `any-wwn` is the wildcard; learning never overrides a configured binding.
- `port-security activate vsan <id>` also starts auto-learning; disable learning to enforce learned entries, then `port-security database copy vsan <id>`.
- Activation is rejected on conflicts or while auto-learning is on; `force` can log out devices; a port shut after a denied login needs `no shutdown`.
- With `port-security distribute`, changes are pending and locked until `port-security commit vsan <id>`; learned entries are not distributed.
- Fabric binding: sWWN list (domain ID required in FICON; optional in FC according to the configuration guide), enable on every switch, no CFS, violating ISLs isolated, `force` to activate despite conflicts.
