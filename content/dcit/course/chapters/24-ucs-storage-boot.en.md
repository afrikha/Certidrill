Behind a boot from SAN there is a chain: a server, a vHBA, a VSAN, a login, a zone, a LUN, a boot order. This chapter covers the UCS side of the chain, and the pools that give a server to a profile. The switch side is in chapters 31 (VSANs), 33 (NPV and NPIV) and 34 (zoning).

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

On the FI, enter `connect nxos a` first.

```text
UCS-A(nx-os)# show npv flogi-table
SERVER                                                                  EXTERNAL
INTERFACE VSAN FCID             PORT NAME               NODE NAME       INTERFACE
vfc704    10   0x160400 20:00:00:25:b5:a1:00:07 20:00:00:25:b5:00:00:07 fc1/1
```

This vHBA is logged in, in VSAN 10, through uplink fc1/1.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No vHBA logs in, on one fabric | No upstream port up, or NPIV disabled on the MDS | FC uplink or NPIV | Chapter 33 |
| One vHBA is absent from the table | The others are present | vHBA down, or its VSAN is not on the uplinks (without trunking, the uplink and the vHBA must be in the **same** VSAN) | Correct the VSAN of the vHBA, or of the uplinks |
| A vHBA logs in, then disappears after a few seconds | No LUN is presented to its WWPN | An initiator without a LUN logs out | Present the LUN on the array |
| The vHBA is logged in, in the wrong VSAN | VSAN column | Wrong VSAN in the vHBA or in the **Fibre Channel Network** policy (IMM) | Correct the VSAN, deploy again |
| vHBAs can't get a WWPN | F0476, "FC pool ... is empty." | WWN pool exhausted | Add a block |
| The VSAN is not operational (UCS Manager) | F0796, VSAN ID from 3840 to 4078 (the 6.0 guide says 4079) | Range not usable in FC end-host mode with uplink trunking or SAN port channels; the vHBAs move to the default VSAN | Use another VSAN ID, or remove trunking and port channels |
| A **port** has a VSAN in error disabled state | F0797 | VSAN of the same range, or VSAN 4079, always reserved | Use another VSAN ID |
| The FC port channel doesn't come up | Channel mode on the MDS | The upstream side must be **active** | `channel mode active` |
| An FC port channel has less bandwidth | F0728, member down | Link or optic | Repair the member |

In FC **switch** mode, the unusable range is 3040 to 4078. A SAN port channel accepts 16 members on the UCS 6400, 6500 and 6600 Series, fewer on X-Series Direct (four or eight, according to the page). After the repair of an individual uplink, the vHBAs stay on the other uplinks until you reset them.

**Worked case.** After a move to a new SAN, servers of a logistics company (UCS Manager) use VSAN 3900 on fabric A. No vHBA of fabric A logs in. Fabric B, VSAN 200, works. The FC uplinks of fabric A are up, trunking is enabled, and the MDS has NPIV.

F0796 names VSAN 3900: it is in the range that is not operational with trunking in FC end-host mode. The fix is a VSAN ID outside the range, on the MDS and in UCS.

> **Exam trap.** No FCID means that zoning is **not** the next check. Zoning acts between two devices that are already logged in.

<!-- section: storage-target | objectives: 2.2.3 -->
## From the login to the LUN

Normal state: after the login (FLOGI), the vHBA finds the target in the name server, opens a session with it (PLOGI), asks for its LUNs, and gets the LUN that the array presents to **this** WWPN. In UCS Manager, use `connect adapter 1/5/1`, then `connect`, `attach-fls` and `lunlist`. In IMM, the FI has the same path, and the adapter asks for the login `dbgsh` first.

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

`flogi est`, with an FCID: the vHBA is in the fabric, so uplink and NPIV are good. The target has `fc_id 0x000000`: it was not found. `Nameserver Query Response` is empty: the fabric shows no target to this vHBA.

| What `lunlist` shows | Cause to check | Fix |
| --- | --- | --- |
| No established FLOGI | vHBA, VSAN, uplink, NPIV | Previous section |
| FLOGI, empty name server answer, target `fc_id 0x000000` | Zone missing or not active, or target absent from the VSAN; then LUN masking and initiator WWPN | Zoning (chapter 34), then the array |
| The name server lists a target, but not the WWPN of the boot policy | Wrong target WWPN, or the WWNN of the array was entered | Correct the boot policy |
| The target has an FCID, LUN in `access failure`, other LUNs or none in REPORT LUNs | LUN masking on the array, or wrong LUN ID | Present the LUN to the initiator WWPN; use the same LUN ID |
| Everything is listed, the LUN has a type and a vendor | The SAN is good | Boot mode, or no operating system on the LUN |

**Worked case.** The output above comes from server 1/5 of a hospital. The network team wants to replace the optic of the FC uplink. The FCID `0x161907` excludes the optic. On the MDS, `show fcns database vsan 10` lists the initiator and the array port: both are logged in to the same VSAN. `show zoneset active vsan 10` has no zone with the WWPN of server 1/5. This is the proof. After the zone is added and the zone set activated, `lunlist` shows an FCID for the target, and the LUN with its vendor.

If the LUN is seen during the boot, but not by the installed system, check the driver of the vHBA (chapter 26).

With storage connected **directly** to the FIs, no MDS holds the zones. The FI must be in FC switch mode, and zoning is done in UCS. In UCS Manager, zones left by a former external switch are cleared per VSAN, in the CLI (`clear-unmanaged-fc-zone-all`). In IMM, use the **FC Zone** policy, with a VSAN of scope **Storage**. A change of this policy puts the server profile in pending changes until you deploy it.

<!-- section: server-pools | objectives: 2.2.4 -->
## Server pools: the profile waits for a server

Normal state: a profile linked to a server pool takes a free server from it. In UCS Manager, a **server pool policy** puts a discovered server in a pool when it matches the **qualification**. In IMM, the **resource pool** is filled by hand or by a **Server Pool Qualification** policy.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| UCS Manager: the profile stays unassociated | F0463, "server pool ... is empty." | No server matches the qualification, or all are used | Correct the qualification, or add servers |
| The qualification was corrected, the pool is still empty | The servers were discovered before the change | Qualification is evaluated at discovery | Re-acknowledge the servers |
| IMM: **Waiting for Resources**, with an alarm | Pool without a free server | Pool too small | Add a server: the profile takes it by itself |
| IMM: a matching server is not in the pool | Qualifiers match, server fully discovered | The evaluation workflow failed, or a network qualifier meets a domain outside the organization of the pool | **Re-evaluate** the pool, or correct the organization |
| IMM: server assigned, profile **Not Deployed** | No deployment requested | **Initial auto-deploy** not enabled | Deploy the profile |

**Worked case.** A university (UCS Manager) wants a pool of servers with at least 512 GB of memory. The qualification asked for 1024 GB by mistake. An administrator corrects the value to 512, but F0463 stays.

Four free servers with 512 GB were evaluated at their discovery, against the old value. After a re-acknowledgement, they enter the pool and the profiles associate. Re-acknowledge only servers that are free: the action is disruptive.

> **Exam trap.** "Waiting for Resources" is not a failed deployment. A server is missing.

<!-- section: boot-policy | objectives: 2.2.4 -->
## Boot policies and boot from SAN

Normal state: the boot policy (**Boot Order** policy in IMM) is part of the profile, and names the vHBA, the WWPN of the target and the LUN ID. Without a boot policy, UCS Manager applies its default one.

Four values must be identical at both ends:

| In the boot policy | Must equal |
| --- | --- |
| vHBA name (**Interface Name** in IMM) | Name of the vHBA in the profile or in the SAN Connectivity policy |
| Target WWPN | WWPN of the array **port** on this fabric, not the WWNN |
| LUN ID | Host LUN ID presented by the array to this server |
| Boot mode | Mode of the installed system. Legacy is not supported on M7 and later (UCS Manager guide), or on M6 and later (Intersight help) |

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Configuration error at association | **Enforce vNIC/vHBA/iSCSI Name** enabled, names differ | vHBA name | Use the same name in both places |
| The server boots from its local disk | The **Actual Boot Order** has the disk first | Order, or the SAN path fails and the next device is used | Put SAN first; check the LUN if it is already first. If only the *actual* order is wrong, reboot the server |
| The SAN LUN is missing from the **Actual Boot Order**, in UEFI mode | Healthy `lunlist` | No UEFI-aware system on the LUN: such a device is not displayed | Install the system |
| UEFI boot fails after the profile moved to another server | The LUN is listed | The boot loader entry stayed in the old BIOS | Put the UEFI boot parameters in the boot policy |
| The server boots when fabric A is up, not when only B is up | No secondary target, or a wrong one | Incomplete policy | Add a target for each fabric |
| The boot policy was changed, nothing happens | Profile changed, server not updated | Not deployed (IMM), or waiting for the reboot | Deploy, or acknowledge |

**Worked case.** An IMM domain. During maintenance of fabric A, a blade restarts and doesn't find its disk.

- On fabric B, the vHBA has an FCID, and `lunlist` shows the configured target with `fc_id 0x000000`. But its name server answer is not empty: it lists another WWPN, the array port of fabric B.
- In the Boot Order policy, the two SAN devices have the **same** target WWPN, that of the array port on fabric A.

The second boot device names a port that fabric B doesn't have. Correct the target, then deploy the profile.

> **Exam tip.** When a boot fails only during maintenance, compare the **second** path line by line with the first.

<!-- section: key-points -->
## Key points

- Order of the checks: login, name server, zone, LUN presentation, boot policy.
- Target `fc_id 0x000000`, empty name server answer: zoning first. `access failure` with a known target: masking or LUN ID.
- VSAN 3840 to 4078 fails with trunking or port channels in FC end-host mode; 4079 is reserved.
- UCS Manager qualifies servers at discovery: re-acknowledge after a change.
- vHBA name, target WWPN, LUN ID, boot mode: compare them on each fabric.
- LUN seen at boot but not by the system: driver.
