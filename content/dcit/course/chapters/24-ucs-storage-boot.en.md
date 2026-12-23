Behind a boot from SAN there is a chain: a server, a vHBA, a VSAN, a login, a zone, a LUN, a boot order. This chapter covers the UCS side of the chain, and the pools that give a server to a profile. The switch side is elsewhere: NPV and NPIV logins in chapter 33, zoning in chapter 34, VSANs in chapter 31.

<!-- section: vhba-vsan | objectives: 2.2.3 -->
## vHBA, VSAN and the login to the fabric

Normal state: the vHBA has a WWPN from a pool and belongs to one VSAN. The FC uplinks of its fabric interconnect (FI) carry this VSAN. The FI is in FC end-host mode (NPV), so the login of the vHBA is sent to the upstream MDS, which gives an FCID. Fabrics A and B use different VSANs and are checked separately.

Follow the login in this order:

| Step | Where | Question |
| --- | --- | --- |
| 1 | FI: `show npv flogi-table` | Does the WWPN have an FCID, in the right VSAN? |
| 2 | MDS: `show flogi database` | Does the MDS see the same login? |
| 3 | MDS: `show fcns database` | Are the vHBA and the array port both registered in this VSAN? |
| 4 | MDS: `show zoneset active vsan 10` | Are both in the same active zone? |

On the FI, enter `connect nxos a` (or `b`) first.

```text
UCS-A(nx-os)# show npv flogi-table
SERVER                                                                  EXTERNAL
INTERFACE VSAN FCID             PORT NAME               NODE NAME       INTERFACE
vfc704    10   0x160400 20:00:00:25:b5:a1:00:07 20:00:00:25:b5:00:00:07 fc1/1
```

This vHBA is logged in, in VSAN 10, through uplink fc1/1. The login, the VSAN and the uplink are good.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No vHBA logs in, on one fabric | No upstream port up, or NPIV disabled on the MDS | FC uplink or NPIV | Chapter 33 |
| One vHBA is absent from the table | The others are present | vHBA down, or its VSAN is not on the uplinks | Correct the VSAN of the vHBA, or add the VSAN to the uplinks |
| The vHBA is logged in, in the wrong VSAN | VSAN column | Wrong VSAN in the vHBA or in the **Fibre Channel Network** policy (IMM) | Correct the VSAN, deploy again |
| vHBAs can't get a WWPN | F0476, "FC pool ... is empty." | WWN pool exhausted | Add a block |
| The VSAN is not operational (UCS Manager) | F0796, VSAN ID from 3840 to 4078 | Range not usable in FC end-host mode with uplink trunking | Use another VSAN ID, or disable the uplink trunking |
| The VSAN is in error disabled state | F0797, VSAN 4079 | Reserved ID | Use another VSAN ID |
| An FC port channel has less bandwidth | F0728, member down | Link or optic | Repair the member |

**Worked case.** After a move to a new SAN, servers of a logistics company (UCS Manager) use VSAN 3900 on fabric A. No vHBA of fabric A logs in. Fabric B, VSAN 200, works. The FC uplinks of fabric A are up, trunking is enabled, and the MDS has NPIV.

So the uplinks and NPIV are good. F0796 names VSAN 3900: it is in the range that is not operational with trunking in FC end-host mode. The fix is a VSAN ID outside the range, on the MDS and in UCS. A zoning change would be useless: there is no login yet.

> **Exam trap.** No FCID means that zoning is **not** the next check. Zoning acts between two devices that are already logged in.

<!-- section: storage-target | objectives: 2.2.3 -->
## From the login to the LUN

Normal state: after the login (FLOGI), the vHBA finds the target in the name server, opens a session with it (PLOGI), asks for its LUNs, and gets the LUN that the array presents to **this** WWPN. The adapter shows all these steps. In UCS Manager, use `connect adapter 1/5/1`, then `connect`, `attach-fls` and `lunlist`. In IMM, the FI has the same path, and the adapter asks for the login `dbgsh` first.

A failing server (extract):

```text
vnic : 13 lifid: 3
  - FLOGI State : flogi est (fc_id 0x161907)
  - PLOGI Sessions
     - WWNN 56:c9:ce:90:cd:93:ff:0a WWPN 56:c9:ce:90:cd:93:ff:0a fc_id 0x000000
       - LUN's configured (SCSI Type, Version, Vendor, Serial No.)
           LUN ID : 0x0000000000000000 access failure
       - REPORT LUNs Query Response
  - Nameserver Query Response
```

Read it from top to bottom:

- `flogi est`, with an FCID: the vHBA is in the fabric. Uplink, VSAN trunk and NPIV are good.
- The target has `fc_id 0x000000`: it was not found.
- `Nameserver Query Response` is empty: the fabric shows no target to this vHBA.

| What `lunlist` shows | Cause to check | Fix |
| --- | --- | --- |
| No established FLOGI | vHBA, VSAN, uplink, NPIV | Previous section |
| FLOGI, empty name server answer, target `fc_id 0x000000` | Zone missing or not active, or target absent from the VSAN | Zoning (chapter 34) |
| The name server lists a target, but not the WWPN of the boot policy | Wrong target WWPN, or the WWNN of the array was entered | Correct the boot policy |
| The target has an FCID, LUN in `access failure`, other LUNs or none in REPORT LUNs | LUN masking on the array, or wrong LUN ID | Present the LUN to the initiator WWPN; use the same LUN ID |
| Everything is listed, the LUN has a type and a vendor | The SAN is good | Boot mode, or no operating system on the LUN |

**Worked case.** The output above comes from server 1/5 of a hospital. The storage team wants to present the LUN again, the network team to replace the optic of the FC uplink.

The FCID `0x161907` excludes the optic. The empty name server answer comes **before** any exchange with the array, so a new presentation can't help now. On the MDS, `show fcns database vsan 10` lists the initiator and the array port: both are logged in to the same VSAN. `show zoneset active vsan 10` has no zone with the WWPN of server 1/5. This is the proof. After the zone is added and the zone set activated, `lunlist` shows an FCID for the target, and the LUN with its vendor.

If the LUN is seen during the boot, but not by the installed operating system, the SAN and the boot policy are good. Check the driver of the vHBA (chapter 26).

With storage connected **directly** to the FIs, no MDS holds the zones. The FI must be in FC switch mode, and zoning is done in UCS. In IMM, use the **FC Zone** policy, with a VSAN of scope **Storage**. A change of this policy puts the server profile in pending changes until you deploy it.

<!-- section: server-pools | objectives: 2.2.4 -->
## Server pools: the profile waits for a server

Normal state: a profile linked to a server pool takes a free server from it. In UCS Manager, a **server pool policy** puts a discovered server in a pool when it matches the **qualification**. In IMM, the **resource pool** is filled by hand or by a **Server Pool Qualification** policy (network, server, tag and hardware qualifiers).

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| UCS Manager: the profile stays unassociated | F0463, "server pool ... is empty." | No server matches the qualification, or all are used | Correct the qualification, or add servers |
| The qualification was corrected, the pool is still empty | The servers were discovered before the change | Qualification is evaluated at discovery | Re-acknowledge the servers |
| IMM: **Waiting for Resources**, with an alarm | Pool without a free server | Pool too small | Add a server: the profile takes it by itself |
| IMM: a matching server is not in the pool | Qualifiers match, server fully discovered | The evaluation workflow failed, or a network qualifier meets a domain outside the organization of the pool | **Re-evaluate** the pool, or correct the organization |
| IMM: server assigned, profile **Not Deployed** | No deployment requested | **Initial auto-deploy** not enabled | Deploy the profile |

**Worked case.** A university (UCS Manager) wants a pool of servers with at least 512 GB of memory. The qualification asked for 1024 GB by mistake. F0463 is raised and the new profiles stay unassociated. An administrator corrects the value to 512, but nothing moves.

- Four servers with 512 GB are discovered and have no profile: servers exist.
- The policy is right **now**. The servers were evaluated at their discovery, against the old value.
- After a re-acknowledgement of the four servers, they enter the pool and the profiles associate.

Re-acknowledge only servers that are free: the action is disruptive.

> **Exam trap.** "Waiting for Resources" is not a failed deployment. No policy needs a correction: a server is missing.

<!-- section: boot-policy | objectives: 2.2.4 -->
## Boot policies and boot from SAN

Normal state: the boot policy (**Boot Order** policy in IMM) is part of the profile, and names the vHBA, the WWPN of the target and the LUN ID. Without a boot policy, UCS Manager applies its default one. The policy overrides the order of the BIOS menu.

Four values must be identical at both ends:

| In the boot policy | Must equal |
| --- | --- |
| vHBA name (**Interface Name** in IMM) | Name of the vHBA in the profile or in the SAN Connectivity policy |
| Target WWPN | WWPN of the array **port** on this fabric, not the WWNN |
| LUN ID | Host LUN ID presented by the array to this server |
| Boot mode | UEFI on M7 and later servers: legacy is not supported |

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Configuration error at association | **Enforce vNIC/vHBA/iSCSI Name** enabled, names differ | vHBA name | Use the same name in both places |
| The server boots from its local disk | The **Actual Boot Order** has the disk first | Order, or the SAN path fails and the next device is used | Put SAN first; check the LUN if it is already first |
| The server boots when fabric A is up, not when only B is up | No secondary target, or a wrong one | Incomplete policy | Add a target for each fabric |
| All paths are listed, no boot, new server | Healthy `lunlist` | No operating system on the LUN yet | Install it |
| The boot policy was changed, nothing happens | Profile changed, server not updated | Not deployed (IMM), or waiting for the reboot | Deploy, or acknowledge |

**Worked case.** An IMM domain. A blade boots from SAN on fabric A. During maintenance of fabric A, it restarts and doesn't find its disk.

- On fabric B, the vHBA has an FCID: the login is good.
- `lunlist` shows the configured target with `fc_id 0x000000`. But its name server answer is not empty: it lists another WWPN, the array port of fabric B. So the zone is active and the array is present.
- In the Boot Order policy, the two SAN devices have the **same** target WWPN, that of the array port on fabric A.

The two WWPNs prove the cause: the second boot device names a port that fabric B doesn't have. Correct the target, then deploy the profile. Nobody saw the error earlier, because fabric A was always available.

> **Exam tip.** A redundancy fault stays silent until the first path fails. When a boot fails only during maintenance, compare the **second** path line by line with the first.

<!-- section: key-points -->
## Key points

- Order of the checks: login, name server, zone, LUN presentation, boot policy.
- `show npv flogi-table` on the FI, then `show flogi database` on the MDS.
- `lunlist` separates the causes: FLOGI, target FCID, name server answer, LUN.
- Target `fc_id 0x000000` with an empty name server answer: check the zoning first.
- `access failure` with a known target: masking or LUN ID.
- VSAN 3840 to 4078 fails with uplink trunking in FC end-host mode; 4079 is reserved.
- UCS Manager qualifies servers at discovery: re-acknowledge after a change.
- **Waiting for Resources** means no free server.
- vHBA name, target WWPN, LUN ID, boot mode: four values to compare, on each fabric.
- LUN seen at boot but not by the system: driver.
