Topic 3.1 asks why devices behind an NPV switch do not log in, and topic 3.2 why an FCID is missing, unexpected or different from yesterday. An edge switch in NPV mode (which includes a UCS fabric interconnect in Fibre Channel end-host mode) has no domain ID, so its core gives every FCID. Read both switches. Domain IDs and VSANs are in chapter 31, zoning in chapter 34, the UCS side of the login in chapter 24.

<!-- section: normal-login-path | objectives: 3.1.3, 3.2.1 -->
## The login path through an NPV switch

**Normal state.** The NP uplink of the edge logs in to an F port of the core and gets an FCID for itself. Then each server login is passed to the core over one NP uplink **of the same VSAN**, and the core returns an FCID from **its own domain**. For this, the core must accept several logins on one port: that is **NPIV**.

On the edge, MDS-2, which is connected to the core MDS-1 (domain 0x21):

```text
MDS-2# show npv status
npiv is enabled
External Interfaces:
  Interface: fc1/1, VSAN: 10, FCID: 0x210100, State: Up
Server Interfaces:
  Interface: fc1/7, VSAN: 10, NPIV: No, State: Up

MDS-2# show npv flogi-table
SERVER    VSAN FCID      PORT NAME               NODE NAME               EXTERNAL INTERFACE
fc1/7     10   0x210101  21:00:00:e0:8b:05:76:28 20:00:00:e0:8b:05:76:28 fc1/1
```

| Question | Where to look |
| --- | --- |
| Is the uplink accepted by the core? | Edge: `show npv status`, external interfaces |
| Did the server log in, and through which uplink? | Edge: `show npv flogi-table` |
| Did the core give the address? | Core: `show flogi database`, with **several** entries on the F port to the edge |
| Is the device known in the whole VSAN? | Core: `show fcns database vsan 10`; the NPV switch appears with the type **npv** |

> **Exam trap.** The first line of `show npv status`, `npiv is enabled`, speaks about the **edge**: it lets one server port log in several times. It proves nothing about the core.

<!-- section: np-uplink-failures | objectives: 3.1.3 -->
## The NP uplink does not come up

**Normal state.** Every external interface is **Up** with an FCID. When it is not, `show npv status` can print the reason. The state strings of this chapter come only from an old guide ([SAN-OS 3.x](https://www.cisco.com/en/US/docs/storage/san_switches/mds9000/sw/rel_3_x/troubleshooting/guide/ts_npv.html)), and the 9.x guide lists none: learn the **cause**, not the wording.

| State of the external interface | Cause | Fix |
| --- | --- | --- |
| **Failed(NPIV is not enabled in upstream switch)** | The core accepts one login only per port | `feature npiv` on the **core**; the port then comes up by itself |
| **Failed(Mismatch in VSAN for this upstream port)** | The NP port and the core F port are in different VSANs | Same VSAN on both ends |
| **Failed(neighbor on the upstream port is not fabric)** | The cable goes to something that is not a fabric switch | Correct the cabling |
| **Other** | The core port is not in F mode, or is shut down | `switchport mode F` and `no shutdown` on the core |

Uplinks bundled in a **SAN port channel**, or that trunk several VSANs, have two more conditions on the core ([MDS port channel note](https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9706-multilayer-director/217690-troubleshoot-mds-trunk-port-channel-li.html)):

```text
MDS-1# show feature | include npiv
npiv                  1          enabled
MDS-1# show feature | include fport
fport-channel-trunk   1          enabled
```

| Symptom | Evidence | Cause |
| --- | --- | --- |
| Members to a UCS fabric interconnect become error-disabled as soon as they join the port channel | One of the two features is not enabled on the core, or `channel mode active` is missing from the port channel | F port channels need both features and the active mode |
| Single links work, but port channel and trunking do not | `show wwn oui` on the core does not list the vendor ID (OUI) of the neighbor | The switch does not recognize its neighbor as a Cisco device: add it with `wwn oui`, or upgrade |

Is NPIV enabled by default? The 9.x [NPV guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html) says yes from NX-OS 8.4(2). An upgrade keeps the previous state, so read `show feature`.

<!-- section: server-side-failures | objectives: 3.1.3 -->
## The uplink is up, but servers do not log in

**Normal state.** Each server interface is **Up**, and its logins are spread over the uplinks of its VSAN.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| One server is absent | Its interface waits for a login (old wording: **Waiting for FLOGI**) | The server sent no login | Check the HBA, the cable, `switchport mode F` and `no shutdown` |
| All servers of one VSAN are absent | Their interfaces wait for an uplink (**Waiting for External Interface**); the uplinks that are up belong to another VSAN | No uplink in the VSAN of the server | Put an NP uplink in this VSAN, or trunk it |
| A server is blocked although other uplinks are up | `show npv traffic-map` ties its interface to an uplink that is down | A **traffic map** is a constraint: the server cannot use any other uplink | Correct the map |
| Servers lose their paths for a moment when an uplink fails | Their external interface changed in `show npv flogi-table` | Normal: the devices of the failed uplink are logged out and log in again on another one | F port channel between edge and core |
| Servers log out when a *new* uplink is added | Disruptive load balancing is configured | `npv auto-load-balance disruptive` reinitializes server interfaces | Enable it once, in a maintenance window, then disable it |
| The new uplink stays almost empty | Existing logins still use the old uplinks | A logged-in server does not move by itself | Shut and re-enable its interface, in a maintenance window |
| All servers of the edge are cut together, and the core shut its port | A **port monitor** portguard action on the core | A non-trunking F port to an NPV switch counts as an *edge* port | `switchport logical-type core` on that port |
| Logins are refused by port security on the core | The bindings of the F port | They must contain the NP uplink **and** each server | Add the missing pWWNs |

A server that is in the edge table and also in the FLOGI database of the core has finished its login. If it sees no storage, go to the VSAN and to the zoning **on the core**. The edge has no zoning, no name server and no local switching. Zone by pWWN: all these servers share the fWWN of the core port.

`feature npv` **erases the configuration and reboots** the switch. NPV doesn't support loop devices.

<!-- section: npiv-logins | objectives: 3.1.3, 3.2.1 -->
## Several logins on one port, and refused logins

**Normal state.** With NPIV, one F port shows several lines in `show flogi database`: same interface, different pWWNs, different FCIDs. One line per virtual HBA, or per server behind an NPV switch, is expected.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The hypervisor logs in, its virtual HBAs do not | One entry only on the port | NPIV disabled on the switch that receives the logins | `feature npiv` on that switch |
| A login is refused after a server was cloned | The same pWWN is already logged in on **another switch** of the VSAN | Duplicate pWWN: by default the new login is **rejected** and the first one is kept | Give each vHBA a unique pWWN (UCS: a WWPN pool without overlap) |
| The server that used to work disappears, the clone works | `no fcns reject-duplicate-pwwn vsan 10` is configured | The new login succeeds and the older name server entry is deleted, although the first switch still shows the login in its FLOGI database | Same, and restore the default |
| Two devices with one pWWN log in on the **same** switch | `show flogi database` | The rejection concerns another switch: here the login is accepted | Unique pWWNs; port security prevents it |

> **Exam tip.** One line only on an F port that leads to an NPV switch: only the uplink logged in, and the servers are blocked behind it.

<!-- section: fcid-problems | objectives: 3.2.1 -->
## FCIDs that are unexpected or that change

**Normal state.** An FCID has three bytes: domain, area, port. The first byte is the domain ID of the switch that accepted the login, in this VSAN. **Persistent FCIDs** are enabled by default: a device that reconnects in the same VSAN of the same switch gets the same FCID, on any port and after a reboot.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| All FCIDs of one switch changed | New first byte on every device of the switch | The **domain ID** changed (merge, preferred ID replaced, renumbering) | Restore the domain ID and make it static |
| One device has a new FCID after a move | It logs in on another switch, or in another VSAN | New domain, or another FCID database | Expected; do not depend on the FCID |
| FCIDs change after each reboot | `FCID persistence` is disabled in `show fcdomain vsan 10` | Only a volatile cache is used, and a reboot empties it | `fcdomain fcid persistent vsan 10` |
| AIX or HP-UX host loses its disks after a change | A new FCID for the storage port | Cisco asks for persistent FCIDs in the VSAN of these hosts | Persistence, plus a static entry if needed |
| A manual entry is refused | Its first byte is not the current domain ID | Domain mismatch: the command is rejected | Use the runtime domain ID |
| An HBA does not work on the same switch as its storage, although zoning is right | Both FCIDs have the **same area** byte | Some HBAs need an area different from that of the storage port | Shut the port, add the entry below, re-enable it |

```text
MDS-1(config)# fcdomain fcid database
MDS-1(config-fcid-db)# vsan 10 wwn 50:05:08:b2:00:71:c8:c2 fcid 0x21ee00 area
```

**Cleaning up.** `purge fcdomain fcid vsan 10` deletes only the **dynamic** entries that are **not in use**. Static entries and FCIDs in use stay. Read the *Used* and *Assignment* columns of `show fcdomain fcid persistent vsan 10`.

Zoning by FCID turns any of these changes into an outage; zoning by pWWN or device alias does not.

> **Exam trap.** An FCID that starts with the core's domain for a server cabled to the edge is **correct**. An NPV switch has no domain of its own.

<!-- section: worked-case-npv | objectives: 3.1.3, 3.2.1 -->
## Worked case: every server behind one edge is down

The core MDS-1 is replaced by another switch with the same VSANs, zoning and domain ID 0x21. Hosts and arrays cabled to it work. None of the servers behind the NPV edge MDS-2 comes back.

```text
MDS-2# show npv status
npiv is enabled
External Interfaces:
  Interface: fc1/1, VSAN: 10, State: Failed(NPIV is not enabled in upstream switch)
Server Interfaces:
  Interface: fc1/7, VSAN: 10, NPIV: No, State: Waiting for External Interface
  Interface: fc1/8, VSAN: 10, NPIV: No, State: Waiting for External Interface

MDS-1# show feature | include npiv
npiv                  1          disabled
```

1. The servers only wait for the uplink: their HBAs are not the problem.
2. The VSANs match: a mismatch has its own reason, and both sides use VSAN 10.
3. `npiv is enabled` on MDS-2 concerns the edge only.
4. The core confirms it: NPIV is disabled.

The fix is `feature npiv` on MDS-1. The uplink comes up, then the servers log in. The proof is `show flogi database` on MDS-1: the F port to MDS-2 now has one line for MDS-2 and one for each server, all with FCIDs that start with 0x21.

<!-- section: key-points -->
## Key points

- NPV is the mode of the edge; NPIV is the feature that the core must have. The FCID always comes from the core's domain.
- A failed uplink: NPIV, VSAN mismatch, not a fabric switch, or a core port that is not F.
- An interface that waits for a login: look at the server. One that waits for an uplink: look at the uplinks of that VSAN and at the traffic map.
- F port channels and trunks to an NPV edge need `feature npiv`, `feature fport-channel-trunk` and active mode.
- A duplicate pWWN on another switch is rejected by default; on the same switch, it is accepted.
- New first byte: the domain ID changed. Persistent FCIDs survive a reboot, not a change of domain, switch or VSAN.
