A Fibre Channel fabric does not learn addresses from traffic: switches first elect a principal switch and agree on domain IDs, then each device logs in and receives an FCID. Topic 3.1 asks you to *implement* this on Cisco MDS 9000 switches: fabric initialization, FCIDs, the name server, VSANs and SAN port channels. Exam items show `show flogi database` or `show fcns database` output, or ask why a link is isolated and which switch becomes principal. Facts follow the Cisco MDS 9000 NX-OS 9.x configuration guides. Zoning, device aliases, CFS and NPV are in chapter 32.

<!-- section: fc-ports-logins | objectives: 3.1.1, 3.1.3 -->
## Ports, names and the login sequence

Every port has a 64-bit **port WWN (pWWN)** and its node a **node WWN (nWWN)**: permanent identities, while the FCID is the address assigned at login. Switch port roles (`switchport mode`):

| Port mode | Connects to | Notes |
| --- | --- | --- |
| F | An N port (host HBA or storage port) | One N port per F port |
| E | Another switch's E port | Forms an ISL |
| TE | Another TE port | Trunking E port (EISL frames carry the VSAN) |
| NP | An F port of an NPIV core switch | Proxy N port of an NPV switch (chapter 32) |
| TF, TNP | TNP or TN, TF | Trunking versions of F and NP |
| Auto | Any | Default mode; negotiates F, FL, E, TE or TF |

Interfaces default to mode auto, shutdown, port VSAN 1. A host performs three logins:

1. **FLOGI** (fabric login) to the **F_Port Controller**, well-known address **FFFFFE**, which answers with the FCID.
2. **PLOGI** to the **name server**, well-known address **FFFFFC**, to register and query targets; registration with the **Fabric Controller** (FFFFFD) brings state change notifications.
3. **PLOGI** to each target, then **PRLI** (process login) to agree on the upper-layer protocol, typically SCSI-FCP.

The **FLOGI database** lists local logins only, so check it on the switch the HBA is plugged into:

```text
MDS1# show flogi database
INTERFACE  VSAN    FCID            PORT NAME               NODE NAME
fc1/1      10    0x210000  21:00:00:e0:8b:05:76:28  20:00:00:e0:8b:05:76:28
fc1/5      10    0x210020  50:06:01:60:3c:e0:1a:f3  50:06:01:60:bc:e0:1a:f3
Total number of flogi = 2.
```

> **Exam trap.** A host missing from `show flogi database` never completed FLOGI (link, port mode, speed, port VSAN). A host present there but blind to its LUNs points to zoning or LUN masking.

<!-- section: principal-switch-domain-ids | objectives: 3.1.1 -->
## Fabric initialization: principal switch and domain IDs

After E ports exchange link parameters (**ELP**), the **fcdomain** process (FC-SW-2) runs **per VSAN** in four phases:

| Phase | What happens |
| --- | --- |
| Principal switch selection | One switch of the VSAN is elected principal |
| Domain ID distribution | The principal grants each switch a unique domain ID; the domain list travels in EFP (Exchange Fabric Parameters) |
| FCID allocation | Each switch assigns FCIDs from its own domain |
| Fabric reconfiguration | All switches restart principal selection together |

**Principal switch election.** The switch with the highest **priority** wins; on a tie, the **lowest switch WWN** wins. Priority ranges from 1 to 254, **1 is the highest priority**, and the default is **128**. Here MDS1 (domain 0x21) is not the principal of VSAN 10:

```text
MDS1# show fcdomain domain-list vsan 10
Number of domains: 2
Domain ID              WWN
0x22(34)    20:01:00:05:30:00:47:df [Principal]
0x21(33)    20:01:00:0d:ec:08:60:c1 [Local]
```

With both switches at priority 128, the other switch won because its WWN is lower. To make MDS1 principal and pin its domain ID to the value it already uses:

```text
MDS1(config)# fcdomain priority 2 vsan 10
MDS1(config)# fcdomain domain 33 static vsan 10
MDS1(config)# fcdomain restart vsan 10
```

**Domain IDs** range from 1 to 239. With no configured value (default 0), the switch takes the ID the principal gives it.

| Domain ID type | Behavior |
| --- | --- |
| Preferred (default type) | The switch requests the ID but accepts another one if it is taken; applied at runtime only after a disruptive restart |
| Static | The switch accepts only this ID; if it is not granted, its interfaces are **isolated** |

The **allowed domain ID list** (default 1 to 239) limits the IDs a principal grants. When a static ID takes effect is worded two ways in the 9.x guide (after a disruptive or nondisruptive restart in one sentence, "a disruptive restart is required to apply most configuration changes, including manually assigned domain IDs" in another): plan a disruptive restart, in a maintenance window, whenever a switch must change its domain ID. A priority change applies after either type of restart.

**Restarts.** `fcdomain restart vsan 10` is **nondisruptive**: it sends build fabric (BF) frames and only affects the local switch. `fcdomain restart disruptive vsan 10` sends **RCF** (reconfigure fabric) frames and disrupts traffic on **all** switches of the VSAN.

**Merging fabrics.** Overlapping domain IDs **isolate** the link unless **auto-reconfigure** (disabled by default) is enabled on both sides. `fcdomain rcf-reject` lets an interface refuse RCFs.

> **Exam trap.** A lower priority *number* means a higher priority. Between two switches left at 128, the one with the lower WWN is principal; changing a priority only takes effect at the next principal selection, after an `fcdomain restart`.

<!-- section: fcid-structure | objectives: 3.1.3 -->
## FCIDs: structure, allocation and persistence

An **FCID** is a 24-bit address: **domain**, **area** and **port**, 8 bits each. The domain is the switch's domain ID, which FSPF, the fabric routing protocol, uses to reach the switch. In 0x210020, the domain is 0x21 (33), the area 0x00, the port 0x20.

| Fact | Detail |
| --- | --- |
| Who assigns it | The switch the device logs in to, from its own domain, in the FLOGI accept |
| Scope | Per VSAN: the same FCIDs can be reused in different VSANs |
| Persistence | **Persistent FCIDs** are enabled by default: a pWWN gets the same FCID after a reboot or reconnection |
| Manual entries | `fcdomain fcid database`, then `vsan 10 wwn` followed by the pWWN and `fcid 0x210030`; entries are static unless marked `dynamic` |
| Cleanup | `purge fcdomain fcid vsan 10` deletes unused dynamic entries |
| Several FCIDs on one port | NPIV: one N port, many logins, one FCID each (chapter 32) |

With persistence on, the FCIDs in use survive a reboot and each newly connected device is added as a dynamic entry. With persistence off, a best-effort volatile cache of 4,000 WWN-to-FCID bindings is used and lost at reboot. A static entry must use the switch's runtime domain ID, and because the domain is part of the FCID, changing a switch's domain ID changes the FCIDs of all its devices.

> **Exam tip.** Decode an FCID before reading anything else in an exhibit: its first byte tells you which switch the device is attached to (its domain ID).

<!-- section: fcns-rscn | objectives: 3.1.6 -->
## The name server (FCNS) and RSCN

The **name server** (FCNS) keeps the attributes of all hosts and storage ports **per VSAN**: FCID, pWWN, nWWN, FC-4 type (SCSI-FCP) and feature (initiator or target). One instance per switch shares a **distributed database**, so every switch answers for the whole VSAN. Devices register at PLOGI to the name server and deregister at logout; if a device does not register its FC-4 feature, the switch learns it with its own PRLI.

```text
MDS1# show fcns database vsan 10
VSAN 10:
FCID        TYPE  PWWN                    (VENDOR)        FC4-TYPE:FEATURE
0x210000    N     21:00:00:e0:8b:05:76:28 (Company A)     scsi-fcp:init
0x210020    N     50:06:01:60:3c:e0:1a:f3 (Company 1)     scsi-fcp:target
0x220000    N     21:00:00:e0:8b:05:7b:13 (Company A)     scsi-fcp:init
Total number of entries = 3
```

FLOGI and FCNS answer different questions:

| | FLOGI database | FCNS database |
| --- | --- | --- |
| Scope | Devices logged in to **this switch** | Devices of the **whole VSAN** |
| Created by | FLOGI | Registration at PLOGI to FFFFFC |
| Shows | Interface, VSAN, FCID, pWWN, nWWN | FCID, type, pWWN, vendor, FC-4 type and feature |

By default (`fcns reject-duplicate-pwwn`), a FLOGI with a pWWN already registered on another switch is rejected and the first login is kept.

**RSCN** (Registered State Change Notification) tells hosts that subscribed with **SCR** about changes: zoned devices joining or leaving, name server changes, new zone enforcement. The host then queries the name server again. Switches exchange **SW-RSCNs**.

> **Exam trap.** A device that appears in `show fcns database` on a remote switch but not in `show flogi database` there is normal: it logged in on another switch of the same VSAN.

<!-- section: vsans-trunking | objectives: 3.1.9 -->
## VSANs and trunking

A **VSAN** is an isolated fabric on shared hardware, with its own principal switch, domain IDs, FSPF, name server and zoning.

| VSAN fact | Value |
| --- | --- |
| VSAN 1 | Default VSAN: every port starts in it; it cannot be deleted but can be suspended |
| VSAN 4094 | Isolated VSAN: ports of a deleted VSAN move there and carry no traffic |
| User VSANs | 2 to 4093, up to 256 configured per switch |
| Membership | Per F port (port VSAN); a device is in exactly one VSAN |
| Default name and load balancing | VSAN0010 for VSAN 10; src-dst-ox-id |
| Operational | Active and at least one port up |

```text
MDS1(config)# vsan database
MDS1(config-vsan-db)# vsan 10 name FABRIC-A
MDS1(config-vsan-db)# vsan 10 interface fc1/1
MDS1(config-vsan-db)# end
MDS1# show vsan 10
vsan 10 information
name:FABRIC-A state:active
in-order guarantee:no interoperability mode:no
loadbalancing:src-id/dst-id/oxid
```

**Trunking** carries several VSANs on one ISL: the ports become **TE** ports and exchange **EISL** frames that carry the VSAN ID. It is set with `switchport trunk mode` (default **on**, except on NPV switches where it is off) and the **trunk allowed VSAN** list (default 1 to 4093):

| Local mode | Remote mode | Result |
| --- | --- | --- |
| on | on or auto | Trunking (TE port) |
| off | any | No trunking (E port) |
| auto | auto | No trunking (E port) |

Cisco recommends **on** at one end and **auto** at the other. On a TE port, `show interface` lists trunk VSANs as up, **isolated** or initializing. The trunking protocol is enabled by default on E ports and disabled on F ports; trunking F ports (TF, toward an NPV switch) are enabled on the core with `feature fport-channel-trunk`.

On a Nexus 9000, SAN switching exists only on the N9K-C93180YC-FX, N9K-C93360YC-FX2 and N9K-C9336C-FX2-E, after `install feature-set fcoe` and `feature-set fcoe`.

> **Exam trap.** VSAN 10 in a trunk can be *isolated* while VSAN 20 on the same link is up: each VSAN builds its own fabric, so a domain ID overlap or a zone merge failure affects only that VSAN.

<!-- section: san-port-channels | objectives: 3.1.2 -->
## SAN port channels

A **SAN port channel** bundles up to **16** links, possibly on different modules, into one logical ISL or F to NP uplink (numbers 1 to 256). Frames are spread per flow (src-dst-id) or per exchange (src-dst-ox-id, the default). The choice is an attribute of each VSAN, set in the VSAN database (`vsan 20 loadbalancing src-dst-id`), so two VSANs on the same port channel can balance differently. A member failure does not change FSPF routing.

| Mode | Behavior |
| --- | --- |
| **Active** | The port channel protocol negotiates with the peer; members come up automatically; an incompatible member is **isolated** |
| On | No protocol; members must be shut and unshut by hand when added; an incompatible member is **suspended** |

F port channels (toward an NPV switch or a UCS fabric interconnect) support **Active** only. The 9.x guide says that the default mode changed from On to Active in MDS NX-OS 8.4(1), but some of its procedure steps and examples still show On as the default: always configure `channel mode active` (or On) explicitly and check it with `show port-channel database`.

Members must match the port channel's **compatibility parameters**: speed, mode, rate mode, port VSAN, trunk mode, allowed VSAN list, and the same remote switch. `channel-group 10 force` copies the port channel parameters onto a new member.

```text
MDS1(config)# interface port-channel 10
MDS1(config-if)# channel mode active
MDS1(config-if)# switchport mode E
MDS1(config-if)# switchport trunk mode on
MDS1(config-if)# switchport trunk allowed vsan 10
MDS1(config-if)# interface fc1/13-14
MDS1(config-if)# channel-group 10 force
MDS1(config-if)# no shutdown
MDS1(config-if)# end
MDS1# show port-channel summary
Interface                 Total Ports        Oper Ports        First Oper Port
port-channel 10                2                 2                  fc1/13
```

`show port-channel database` adds the channel mode and each member's state, and `show port-channel consistency` displays the consistency status of the members.

> **Exam trap.** Port channeling and trunking are different things that work together: a port channel adds bandwidth and resilience between the same two switches, while trunking carries several VSANs. A TE port channel does both.

<!-- section: key-points -->
## Key points

- Logins: FLOGI to FFFFFE gives the FCID; PLOGI to the name server FFFFFC registers the device; SCR to FFFFFD subscribes to RSCNs; PLOGI then PRLI to the target before I/O.
- fcdomain runs per VSAN: principal switch selection (priority 1 to 254, 1 highest, default 128; tie to the lowest WWN), domain ID distribution (1 to 239), FCID allocation, reconfiguration.
- Preferred domain IDs accept another value; static IDs isolate the interfaces if refused. Nondisruptive restart sends BF; disruptive restart sends RCF to the whole VSAN. Overlapping domains isolate the ISL unless auto-reconfigure is on.
- FCID = domain, area, port (8 bits each); persistent FCIDs are on by default; FCIDs can repeat across VSANs.
- FLOGI database: local logins. FCNS: distributed name server for the whole VSAN, with FC-4 type and feature. RSCNs tell registered hosts to query the name server again.
- VSAN 1 is the default, 4094 the isolated VSAN, 2 to 4093 for users; each VSAN runs its own fabric services. Trunking (TE, EISL) carries several VSANs: on plus auto is recommended.
- SAN port channels: up to 16 members, Active or On mode set explicitly (Active isolates an incompatible member, On suspends it), F port channels Active only, matching compatibility parameters.
