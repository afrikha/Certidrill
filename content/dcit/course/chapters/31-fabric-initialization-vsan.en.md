Topic 3.1 starts with two questions: did the switches build one fabric, and is the right VSAN carried from end to end? A Fibre Channel link can be physically up and still carry nothing, because each VSAN initializes separately. The switch then prints an isolation reason, and that reason is usually the answer. This chapter covers Cisco MDS 9000 switches (NX-OS 9.x). Buffer credits are in chapter 32, NPV and FCIDs in chapter 33, zone merges in chapter 34, and fabric binding, which can also isolate a link, in chapter 56.

<!-- section: normal-initialization | objectives: 3.1.1 -->
## What a healthy fabric shows

**Normal state.** Two E ports exchange link parameters. If trunking applies, they compare their VSAN lists. Then, **in each VSAN**, the domain manager (fcdomain) elects a principal switch, gives each switch a unique domain ID and lets it assign FCIDs. FSPF then computes the routes. A healthy VSAN has the state **Stable**, one principal switch, and the same domain list on every switch.

| Step | Command | Healthy answer |
| --- | --- | --- |
| Link | `show interface fc1/13` | Port up, or **trunking** for a TE port |
| VSAN on the trunk | `show interface fc1/13 trunk vsan 10` | `Vsan 10 is up, FCID is ...` |
| Domains | `show fcdomain domain-list vsan 10` | All switches, one **[Principal]** |
| Local role | `show fcdomain vsan 10` | `State: Stable`; interface roles **Upstream**, **Downstream** or **Non-principal** |
| Routing | `show fspf vsan 10 interface` | A full adjacency on the ISL |

```text
MDS-1# show fcdomain domain-list vsan 10
Number of domains: 2
Domain ID              WWN
0x21(33)    20:0a:00:05:30:00:47:df [Principal]
0x22(34)    20:0a:00:0d:ec:08:60:c1 [Local]
```

Here MDS-1 has domain 34 and the other switch is principal. If the list shows only the local switch, the VSAN is not joined to its neighbor: go to the isolation reason, not to the hosts.

Work in that order, and only then look at logins and zoning.

<!-- section: isolation-reasons | objectives: 3.1.1, 3.1.4 -->
## Isolated ISLs: read the reason

**Normal state.** On a TE port, `show interface` prints four VSAN lists: *admin allowed and active*, *up*, *isolated* and *initializing*. Every allowed and active VSAN should be in *up*. **Isolated** means that the link works but the two fabrics could not merge in this VSAN. On an E port, which carries one VSAN, the whole port is down with the reason. On a TE port, ask for the reason VSAN by VSAN.

| Reason printed | Cause | Next command and fix |
| --- | --- | --- |
| **domain overlap** | Both sides use the same domain ID in this VSAN | Compare `show fcdomain domain-list` on both switches; change one ID |
| **vsan not configured on peer** | The VSAN is missing, or not allowed, on the other side | `show vsan` and the trunk allowed list on the peer |
| **zone merge failure** | The active zone sets or zoning settings conflict | Chapter 34 |
| **VSAN mismatch** (**port vsan mismatch** in older releases) | Two E ports (no trunking) in different VSANs | `show vsan membership`; put both ends in the same VSAN |
| **ELP failure** or **ESC failure** | The port parameters could not be negotiated | Compare the configuration of the two ports |
| **other side of the link E port isolated** | The *remote* port isolated the VSAN | Read the reason on the remote switch first |
| **invalid fabric reconfiguration** | The port was isolated during a fabric reconfiguration | `show fcdomain vsan`, on both sides |
| **domain manager disabled** | fcdomain is disabled in this VSAN | Enable it: `fcdomain vsan 10`, then a disruptive restart |
| **domain ID assignment failure** | The assigned domain ID is not valid | The configured IDs and the allowed lists |

The log message for the first case is `PORT-5-IF_DOWN_DOMAIN_OVERLAP_ISOLATION`.

A port that is down for another reason is not isolated: *link failure or not connected*, *SFP not present*, *error disabled* and *inactive* need a different action. **Inactive** is a VSAN problem too, but a local one: the VSAN of the port is deleted or suspended.

> **Exam trap.** Isolation in one VSAN says nothing about the others. If VSAN 10 is up on the trunk, the cable, the optics, the speed and the trunk mode are proven good.

<!-- section: domain-id-failures | objectives: 3.1.1 -->
## Domain IDs: overlap, refusal and restarts

**Normal state.** Each switch asks the principal for its configured domain ID and gets it. A **preferred** ID can be replaced by another one; a **static** ID cannot. Priority 1 to 254 (default 128, the lowest number wins, then the lowest WWN) chooses the principal. The [domain parameters guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/configuring_domain_parameters.html) gives these behaviors:

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Two stable fabrics are joined and the link is isolated | Same ID in both domain lists; `Auto-reconfiguration: Disabled` | Overlap; nobody may renumber | Change one ID. Auto-reconfigure helps only if it is enabled on **both** switches *before* the connection: enabled later, the fabrics stay isolated |
| A switch isolates its own interfaces in a VSAN | Configured ID is `(static)` and another switch already has it | The principal offered another ID, and a static switch refuses it | Choose a free static ID, or use *preferred* |
| A switch joins with an unexpected domain ID | Configured ID is `(preferred)`, current ID is different | The preferred ID was taken; the switch accepted another | Free the ID, or accept the new one |
| A new switch is isolated in a VSAN although its ID is free | `show fcdomain allowed` does not contain the ID | A subordinate that receives an ID outside its allowed list isolates all its interfaces in the VSAN | Correct the allowed lists; they must overlap and contain the IDs in use |
| New priority or domain ID configured, nothing changed | Running and configured values differ in `show fcdomain vsan` | No restart since the change | `fcdomain restart`, disruptive for a new domain ID |
| Auto-reconfigure is on, but the fabrics do not renumber | **RCF-reject** is Enabled on the interface | The interface refuses the reconfigure fabric frames | `no fcdomain rcf-reject vsan 10` on the interface |

**Which restart?** `fcdomain restart vsan 10` is nondisruptive: it is enough for a priority change. It still disrupts a switch whose configured static ID differs from the running one. `fcdomain restart disruptive vsan 10` sends RCF frames to the other switches and disrupts the whole VSAN. The guide asks for it for most changes, manual domain IDs included.

**The price of a new domain ID.** The first byte of every FCID is the domain ID. Renumbering a switch therefore gives new FCIDs to all its devices in that VSAN (chapter 33). Renumber the side with the fewest logged-in devices.

> **Exam trap.** A static domain ID does not *protect* a switch from an overlap. It makes the switch isolate itself instead of taking another ID.

<!-- section: vsan-and-trunk-failures | objectives: 3.1.4 -->
## VSAN membership and trunks

**Normal state.** An F port belongs to one VSAN, and that VSAN is active on every switch between the host and the storage. A trunk carries a VSAN only if it is **configured and active on both switches and allowed on both ends**.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Host logged in, storage invisible, zoning correct | `show flogi database` shows host and storage in different VSANs | Wrong port VSAN | Move the port in `vsan database` |
| Port down, reason **inactive** | `show vsan membership interface fc1/7` shows VSAN 4094, or the VSAN is suspended | The VSAN was deleted: its ports moved to the **isolated VSAN** | Create the VSAN again **and** assign the ports again |
| VSAN missing from the *admin allowed and active* list | `show vsan` on the local switch | VSAN not created, suspended, or not in the allowed list **here** | Create, activate or allow it locally |
| VSAN in the *isolated* list, *vsan not configured on peer* | `show vsan` on the peer | Same problem, **on the peer** | Fix the peer |
| Host port trunks (TF), several VSANs stay in *initializing* | One VSAN is *up* | Normal until the host logs in to those VSANs | Check the logins, not the trunk |
| Only one VSAN crosses the ISL | The port is **E**, not **TE** | Trunk mode *off* on one side, or *auto* on both | *on* at one end, *auto* or *on* at the other |
| A new VSAN is refused on trunks that work | `show trunk protocol` | Trunking protocol disabled: the TE port keeps only the VSANs negotiated before | Enable the protocol |

Three facts from the [VSAN guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_vsans.html) decide many items. Deleting a VSAN does not remove it from the trunk allowed lists. Creating it again does not bring its ports back. All ports of a suspended VSAN are disabled, but the VSAN stays configured: remove the suspension.

> **Exam trap.** The list that misses the VSAN tells you where to look: absent from *allowed and active* is a local problem, present in *isolated* is a disagreement with the peer.

<!-- section: worked-case-overlap | objectives: 3.1.1, 3.1.4 -->
## Worked case: one VSAN missing on a working trunk

A backup team connects MDS-2, which holds only a tape library in VSAN 20, to MDS-1. Hosts in VSAN 10 reach their storage across the new ISL. Backup hosts in VSAN 20 on MDS-1 do not see this library.

```text
MDS-1# show interface fc1/13
...
    Trunk vsans (admin allowed and active) (1,10,20)
    Trunk vsans (up)                       (1,10)
    Trunk vsans (isolated)                 (20)
    Trunk vsans (initializing)             ()
MDS-1# show interface fc1/13 trunk vsan 20
fc1/13 is trunking
    Vsan 20 is down (Isolation due to domain overlap)
MDS-1# show fcdomain domain-list vsan 20
Number of domains: 1
Domain ID              WWN
0x15(21)    20:14:00:0d:ec:08:60:c1 [Local] [Principal]
```

On MDS-2, the same command also shows one domain, 0x15(21), with its own WWN.

1. The link and the trunk are good: VSANs 1 and 10 are up on them.
2. VSAN 20 exists and is allowed on both sides. Otherwise it would be missing from the first list, or the reason would be *vsan not configured on peer*.
3. Zoning is not the cause: the reason would be *zone merge failure*.
4. Both switches are principal of their own VSAN 20 with domain 21. That is the overlap.

The fix keeps the FCIDs of the production side, MDS-1. On MDS-2:

```text
MDS-2(config)# fcdomain domain 22 static vsan 20
MDS-2(config)# fcdomain restart disruptive vsan 20
```

Then check that `show fcdomain domain-list vsan 20` lists 21 and 22 on both switches. The tape library now has an FCID that starts with 0x16. Enabling auto-reconfigure now, on both sides, would not end the isolation: it had to be enabled before the link was connected.

<!-- section: fspf-and-timers | objectives: 3.1.1 -->
## Domains are fine, but traffic does not pass

**Normal state.** FSPF forms an adjacency on each ISL, per VSAN, with the same timers on both ends, and installs a route to each domain. If the domain list is complete but remote devices are unreachable, compare `show fspf vsan 10 interface` on both ends.

| Evidence | Cause | Fix |
| --- | --- | --- |
| The adjacency is not full, for example `FSPF State is INIT` | Hello, dead or retransmit interval different on the two ends | Set the same `fspf hello-interval`, `dead-interval` and `retransmit-interval` |
| Log: "Wrong dead interval for packet on interface" | Dead interval mismatch | Same value on both ends |
| Log: "packet received for non existent region" | Different FSPF regions in the VSAN | Same region on all switches of the VSAN |
| Switches do not see each other in the VSAN | `show fctimer` differs | Align the fabric timers, with care |

These strings come from the older [MDS troubleshooting guide](https://www.cisco.com/en/US/docs/storage/san_switches/mds9000/sw/rel_3_x/troubleshooting/guide/ts_vsan.html), the last complete one that Cisco published; a recent release may word them slightly differently.

<!-- section: key-points -->
## Key points

- Everything happens per VSAN: a trunk can carry VSAN 10 and isolate VSAN 20.
- `show interface fc1/13 trunk vsan 20` gives the isolation reason; the domain list confirms it.
- Domain overlap isolates the link, unless auto-reconfigure was enabled on both sides **before** the connection. A refused static ID isolates the switch; a preferred ID is replaced.
- A domain ID change needs a disruptive restart and changes the FCIDs of the renumbered switch.
- A deleted VSAN moves its ports to VSAN 4094; creating it again does not restore them.
- VSAN absent from *allowed and active*: local. VSAN *isolated*, not configured on peer: remote.
