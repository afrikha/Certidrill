Once a Fibre Channel fabric is up (chapter 31), three questions remain: who may talk to whom (zoning), how administrators name devices instead of typing WWNs (device aliases), and how edge switches can join the fabric without consuming domain IDs (NPV and NPIV). CFS, the distribution service behind most of these features, ties them together. Topic 3.1 asks you to *implement* them on Cisco MDS 9000 switches: expect zoning configurations, merge failures, `show zoneset active` output and NPV design questions. Facts and commands follow the Cisco MDS 9000 NX-OS 9.x Fabric, Interfaces and System Management configuration guides, with Nexus 9000 notes from the NX-OS 10.6(x) guides. UCS fabric interconnects in Fibre Channel end-host mode are NPV switches (chapter 24).

<!-- section: cfs-distribution | objectives: 3.1.4 -->
## Cisco Fabric Services (CFS)

**CFS** distributes configuration between MDS switches so that an application (device alias, NTP, RADIUS and TACACS+, roles, syslog, fctimer, allowed domain IDs, the RSCN timer, port security) has the same data everywhere. It is peer-to-peer and runs over Fibre Channel (FC2 frames) or over IP.

| Element | Options |
| --- | --- |
| Scope | **Logical** (per VSAN, for example port security), **physical** (the whole fabric, for example device alias or NTP), or selected switches |
| Mode | **Coordinated** (one administrator at a time, with a fabric lock) or uncoordinated |
| Transport | Fibre Channel by default; CFS over IP is disabled by default (IPv4 multicast 239.255.70.83, IPv6 ff15:efff:4653) and is how NPV switches, which have no ISL, exchange CFS data |
| Regions | 0 (default) to 200: an application assigned to a region only distributes to switches in the same region |

CFS is enabled on the switch by default (`cfs distribute`), but distribution is enabled or disabled **per application**. In **coordinated** mode the workflow is always the same:

1. The first configuration command **locks** the application fabric-wide and copies the effective database into a **pending database**.
2. Changes go to the pending database only; they are not in the running configuration yet.
3. `commit` distributes the pending database, applies it on every switch and **releases the lock**; `abort` discards it and also releases the lock.

Commit and abort work only on the switch that holds the lock. If an administrator leaves without committing, another switch cannot change that application: `show cfs lock` shows the owner, and an administrator can clear the session (for example `clear device-alias session`, which the device alias page allows from any switch in the fabric: the pending changes are discarded and the fabric lock is released). Enhanced zoning uses the same lock-and-commit logic per VSAN, with `zone commit vsan 10`. To release a stuck zoning lock, Cisco recommends `no zone commit vsan 10` (configuration mode) on the switch where the database was locked first; if locks remain on remote switches, `clear zone lock vsan 10` (EXEC mode) on those switches. When two fabrics join, the **CFS merge** compares the application databases.

```text
MDS1# show cfs application
Application    Enabled   Scope
ntp            No        Physical-fc-ip
fcdomain       No        Logical
device-alias   Yes       Physical-fc
Total number of entries = 3
```

> **Exam trap.** A change "made but not visible on the other switches" in coordinated mode was never committed: it still sits in the pending database and the fabric stays locked. A commit changes the running configuration of all participating switches; `copy running-config startup-config fabric` then saves it on all of them.

<!-- section: zoning | objectives: 3.1.5 -->
## Zoning: zones, zone sets and enforcement

**Zoning** controls which ports of a VSAN may communicate. A **zone** groups members; a **zone set** groups zones; only **one zone set is active per VSAN**. Devices that share no zone in the active zone set cannot talk, and members not in any zone fall into the **default zone**, whose policy is **deny** by default.

| Zones versus VSANs | VSAN | Zone |
| --- | --- | --- |
| Purpose | A separate fabric with its own services | Access control inside one VSAN |
| Membership | One VSAN per port (by F port) | Many zones per device, usually by pWWN |
| Traffic limited | Unicast, multicast, broadcast | Unicast |
| Span | Zones never span VSANs | |

Members can be identified by pWWN, fWWN, FCID, fcalias, device alias, domain ID and port, interface, or IP address. **pWWN** (or a device alias) is the usual choice because it follows the device to any port. Cisco recommends **single-initiator, single-target** zones, or **smart zoning**.

**Full versus active zone set.** The **full zone set** is the configuration you edit. Changes take effect only when a zone set is **activated**: the switch copies it into the **active zone set**, enforced in hardware on every switch of the VSAN. Activating a new zone set replaces the old one. The active zone set survives a reboot automatically, but the full database must be saved with `copy running-config startup-config`.

```text
MDS1(config)# zone name HOST1-ARRAY1 vsan 10
MDS1(config-zone)# member pwwn 21:00:00:e0:8b:05:76:28
MDS1(config-zone)# member pwwn 50:06:01:60:3c:e0:1a:f3
MDS1(config-zone)# exit
MDS1(config)# zoneset name FABRIC-A vsan 10
MDS1(config-zoneset)# member HOST1-ARRAY1
MDS1(config-zoneset)# exit
MDS1(config)# zoneset activate name FABRIC-A vsan 10
```

**Enforcement.** Zoning is enforced in **hardware** on each frame (hard zoning, always enabled); name server queries are also filtered, so a host only discovers targets of its zones. By default only the active zone set is distributed to other switches; `zoneset distribute full vsan 10` also sends the full zone set at every activation.

**Basic versus enhanced zoning** (enhanced is disabled by default; `zone mode enhanced vsan 10`):

| | Basic | Enhanced |
| --- | --- | --- |
| Lock | None: two administrators can overwrite each other | One fabric-wide session lock per VSAN |
| Apply | Activation distributes the active zone set | Changes wait for `zone commit vsan 10`, then are activated and distributed |
| Default zone policy | Configured per switch | Distributed fabric-wide |
| References | Zone sets contain copies of zones | Zone sets reference zones |

**Smart zoning** (disabled by default, `zone smart-zoning enable vsan 10`) lets one zone hold many initiators and targets without allowing initiator-to-initiator or target-to-target traffic. Device types come from the name server or are set per member (`init`, `target`, `both`); it works with pWWN, FCID, fcalias and device alias members.

**Zone merge.** When an ISL comes up, both switches merge their active zone sets for each VSAN. Under the default `merge-control allow`, the result is the union. The link is **isolated** for that VSAN if the same zone name has different members, or if settings such as the default zone policy differ. With `zone merge-control restrict vsan 10`, the databases must be identical. To recover an isolated link, the guide offers three options: import the neighbor's active zone set and replace the local one (`zoneset import interface fc1/13 vsan 10`, in EXEC mode), export the local database to the neighbor (`zoneset export vsan 10`), or fix the full zone set by hand, activate it and bring the link up again. Run import and export from a single switch, or the link can isolate again. After a successful merge, the zones learned from the neighbor are in the active zone set but not in the running configuration: Cisco recommends `zone copy active-zoneset full-zoneset vsan 10` (EXEC mode) on the switch to avoid later activation problems, because activating the old full zone set would replace the merged active zone set. The copy deletes all fcalias configuration.

```text
MDS1# show zoneset active vsan 10
zoneset name FABRIC-A vsan 10
zone name HOST1-ARRAY1 vsan 10
* fcid 0x210000 [pwwn 21:00:00:e0:8b:05:76:28] [HOST1-HBA0]
* fcid 0x210020 [pwwn 50:06:01:60:3c:e0:1a:f3] [ARRAY1-SPA0]
```

`show zone status vsan 10` summarizes the default zone policy, the distribution (active or full), the mode (basic or enhanced), merge control, the session lock and smart zoning.

> **Exam trap.** Editing a zone changes nothing on the wire until the zone set is activated, and in enhanced mode until `zone commit`. A host that still cannot see a new array after the zone was "added" usually needs an activation or a commit.

<!-- section: device-alias | objectives: 3.1.7 -->
## Device aliases and fcaliases

A **device alias** is a name for one **pWWN** (one-to-one), such as HOST1-HBA0, usable in zoning, port security and show commands. Device aliases are **independent of VSANs** and distributed fabric-wide by **CFS** (physical scope, coordinated, distribution enabled by default):

```text
MDS1(config)# device-alias database
MDS1(config-device-alias-db)# device-alias name HOST1-HBA0 pwwn 21:00:00:e0:8b:05:76:28
MDS1(config-device-alias-db)# device-alias name ARRAY1-SPA0 pwwn 50:06:01:60:3c:e0:1a:f3
MDS1(config-device-alias-db)# exit
MDS1(config)# device-alias commit
MDS1(config)# zone name HOST1-ARRAY1 vsan 10
MDS1(config-zone)# member device-alias HOST1-HBA0
```

| | Device alias | fcalias |
| --- | --- | --- |
| Scope | Fabric-wide, all VSANs | One VSAN, stored in the zone database |
| Members | Exactly one pWWN | Any member type, several members |
| Shown in | `show flogi database`, `show fcns database`, `show zoneset active` | Not shown next to the pWWN in show outputs |
| Distribution | CFS (device alias application) | Only with the full zone database |

**Basic versus enhanced mode.** In **basic** mode, applications such as zoning expand the alias to its pWWN when you configure it: if the HBA is replaced, every zone must be edited by hand. In **enhanced** mode, the default from MDS NX-OS 8.5(1), zones store the alias name natively, so changing the pWWN behind the alias updates all zones. Fabrics in different modes cannot merge their device alias databases. `device-alias import fcalias vsan 10` converts fcaliases that have a single pWWN member. Names can be up to 63 characters, and with diffs-only distribution (enabled by default) a fabric supports 20,000 device aliases.

> **Exam trap.** A device alias that "does not exist on MDS2" was created but not committed. A device alias mapped to an fWWN or to two pWWNs is not possible: that is an fcalias.

<!-- section: npv-npiv | objectives: 3.1.8 -->
## NPV and NPIV

**NPIV** (N Port ID Virtualization) lets one N port log in several times and receive **several FCIDs**, one per virtual machine or per virtual HBA. It is a feature of the switch that accepts the logins, typically the **core**: `feature npiv`. The 9.x NPV page says that NPIV is enabled by default from MDS NX-OS 8.4(2) and that a switch upgraded with NPIV disabled keeps it disabled, while one procedure line on the same page still calls the disabled state the default: on an NPV edge, `show npv status` reports it on its first line (`npiv is enabled`); on a core, enable `feature npiv` explicitly rather than assume either state.

**NPV** (N Port Virtualization) is a mode of the **edge** switch. An NPV switch does **not** join the fabric: it has **no domain ID** and looks like a host to the core and like a switch to its servers. Its uplinks are **NP ports** (proxy N ports) connected to F ports of an **NPIV-enabled core**. When an NP port comes up, the NPV switch first logs itself in (with the NP port fWWN as its pWWN), then proxies each server login to the core, so all servers receive FCIDs from the core's domain.

| | NPIV | NPV |
| --- | --- | --- |
| Where | Core switch (and HBAs, hypervisors) | Edge switch, UCS fabric interconnect in end-host mode |
| What | Several FCIDs on one F port | Switch mode: proxies its servers' logins over NP ports |
| Domain ID | Unchanged | None: saves domain IDs in large fabrics |
| Enabling | `feature npiv` | `feature npv`: **erases the configuration and reboots** the switch |

Rules that come up in exam questions:

- **No local switching** on an NPV switch: even two devices on the same NPV switch talk through the core.
- **Zoning and the name server live on the core**; zone NPV-attached devices by pWWN or device alias (fWWN, interface or domain-based zoning is not recommended for them).
- Server logins are spread over the NP uplinks. If an NP link fails, its devices are logged out and log back in over the remaining links. Moving a logged-in server to a new uplink is disruptive (`npv auto-load-balance disruptive` does it automatically).
- `npv traffic-map` pins server interfaces to chosen external interfaces.
- Trunking and F port channels between core and edge need `feature fport-channel-trunk` on the core, and F port channels use Active mode only.

On MDS2, an NPV edge switch whose uplink fc1/1 connects to MDS1 (domain 0x21), the external interface and the servers get FCIDs from MDS1's domain:

```text
MDS2# show npv status

npiv is enabled

External Interfaces:
====================
  Interface: fc1/1, VSAN: 10, FCID: 0x210100, State: Up

  Number of External Interfaces: 1

Server Interfaces:
==================
  Interface: fc1/7, VSAN: 10, NPIV: No, State: Up

  Number of Server Interfaces: 1
```

`show npv flogi-table` on the edge lists each server login with its FCID and the external interface it uses; on the core, `show fcns database` lists the NPV switch's own logins (FC-4 type npv) and the servers behind it, all with FCIDs from the core's domain. On a Nexus 9000 (N9K-1), FC NPV mode applies to the whole switch and is enabled with `install feature-set fcoe-npv` then `feature-set fcoe-npv`.

> **Exam trap.** NPV does not replace NPIV, it needs it: the edge in NPV mode logs several servers in through one NP port, so the core F port must accept several logins. A UCS domain in end-host mode connected to an MDS with NPIV disabled leaves its vHBAs unable to log in.

<!-- section: key-points -->
## Key points

- CFS distributes application configuration over FC or IP, per VSAN (logical) or fabric-wide (physical). Coordinated applications lock the fabric, edit a pending database, and apply it at commit; abort or commit releases the lock, only on the lock owner.
- Zoning: zones in zone sets, one active zone set per VSAN, default zone deny, hard zoning in hardware. Changes apply at activation (and at `zone commit` in enhanced mode). Prefer pWWN or device alias members and single-initiator single-target or smart zoning.
- Enhanced zoning adds a fabric-wide lock, commit and fabric-wide default zone policy. Merge allow gives the union; conflicting zones or policies isolate the ISL for that VSAN.
- A device alias maps one name to one pWWN, fabric-wide, distributed by CFS and committed; an fcalias lives in one VSAN's zone database and accepts any member type. Enhanced device alias mode (default from 8.5(1)) updates zones when a pWWN changes.
- NPIV: several FCIDs per F port, on the core; its default state is worded two ways in the 9.x guide, so check it rather than assume it. NPV: edge mode without a domain ID, NP ports toward an NPIV core, no local switching, zoning on the core; `feature npv` erases the configuration and reboots.
