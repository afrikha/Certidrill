GPU nodes draw a lot of power and wait for local data, so two UCS policies deserve care: the one that shares the watts and the one that prepares the drives. Both have a trap in their name. "Power policy" exists for the chassis **and** for the server, with different settings, and one storage policy holds several independent ways to build volumes. This chapter covers objectives 3.2.2 and 3.2.3 with Cisco Intersight: redundancy and power limits, priority and restore, M.2 boot volumes, drive groups and virtual drives. Chapter 25 covers the choice of shared storage, and chapter 26 the power of the room.

<!-- section: two-power-policies | objectives: 3.2.2 -->
## Two policies with the same name

| | Chassis power policy | Server power policy |
| --- | --- | --- |
| Attached to | **Chassis** profile (X9508) | **Server** profile |
| Question it answers | How much power may the chassis use, and which failure does it survive? | Which server is served first, and what does it do after an outage? |
| Settings | Redundancy, Power Save Mode, Dynamic Power Rebalancing, Extended Power Capacity, Power Allocation | Power Profiling, Power Priority, Power Restore, Processor Package Power Limit |

In Intersight, both are created with the type **Power**. A tab selects the target platform.

Check the platform first. These policies serve X-Series, B-Series and C-Series servers. For the eight-GPU UCS C885A M8, the [AI POD design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) describes a narrower management in Intersight: inventory, health and alerts, remote console, power on and off, basic metrics.

> **Exam trap.** "Grid" is never an answer to a question about a server profile, and "Power Priority: High" is never an answer about the loss of a power feed. Find out which object the stem configures.

<!-- section: chassis-power | objectives: 3.2.2 -->
## Chassis: redundancy and available power

The X9508 has up to six power supplies (PSUs) of 2,800 W each at 200–240 VAC. The redundancy mode decides how many of them count. The [installation guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html) gives the maximum for six PSUs:

| Mode | Usable power | Survives |
| --- | --- | --- |
| Not Redundant | 6 × 2,800 = 16,800 W | Nothing. Not recommended in production |
| N+1 | 5 × 2,800 = 14,000 W | One PSU |
| N+2 | 4 × 2,800 = 11,200 W | Two PSUs |
| Grid (3+3) | 3 × 2,800 = 8,400 W | **One complete feed**, if PSUs 1–3 and 4–6 are on two separate sources |

At 100–127 VAC, a PSU delivers only 1,400 W, so each figure is divided by two.

| Other setting | Effect |
| --- | --- |
| **Extended Power Capacity** | Borrows from the redundant PSUs: +15 % in the redundant modes. In Grid with six PSUs, 8,400 W becomes **9,660 W**. With four PSUs (2+2), 5,600 W becomes 6,440 W |
| **Power Save Mode** | Puts the PSUs that are not needed in standby. They start again when the demand increases or a PSU fails |
| **Dynamic Power Rebalancing** | Moves unused power to the components that need it |
| **Power Allocation (Watts)** | A fixed limit for the chassis. **0** means "all the power that the redundancy mode allows" |

**Worked case.** A chassis with compute nodes and a GPU node can draw 9,000 W. The room has two independent feeds, and the service must survive the loss of one:

1. **N+1** allows 14,000 W, but the loss of a feed removes three PSUs. The three others give 8,400 W, less than 9,000 W. Rejected.
2. **Grid** guarantees 8,400 W. The nodes cannot reach their maximum: they are limited in normal operation.
3. **Grid with Extended Power Capacity** allows 9,660 W. If a feed fails during a peak, the chassis brakes the servers until the demand is back below the normal limit. They stay on, but slower.
4. To keep **full** speed after the loss of a feed, move a node to another chassis.

The third option suits inference that accepts a short slowdown. For a synchronous training job, one slow node slows down the whole job (chapter 11).

> **Exam trap.** N+1 protects against the failure of a **PSU**, not of a **feed**. Two feeds in the stem and "must survive the loss of either" mean Grid, and a check that half of the PSUs can carry the load.

Three more rules:

- For a full chassis at the first discovery, Cisco's [tech note](https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/unified-computing-system/223066-configure-power-policy-on-ucs-x9508.html) recommends N+1 temporarily, until the servers have run power profiling. Then restore Grid.
- With an X580p GPU node, do not change to a mode with **less** available power on a running chassis. A [known defect](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/Chassis-Firmware/6-0/Release_Notes_for_Cisco_UCS_X9508_Chassis_Firmware_Release_6_0.html) (CSCwr31737) can leave servers or GPUs with insufficient power. The workaround is to return to the previous setting.
- A chassis with a fixed Power Allocation cannot join a **Power Group** in the interface. Choose one method: a limit for one chassis, or a shared budget for several. The group shows *Insufficient Power* when its budget doesn't cover the minimum needs of its chassis. Intersight adds a 10 % buffer to these minimums, but not to the rated power of fabric interconnects and fabric extenders.

<!-- section: server-power | objectives: 3.2.2 -->
## Server: priority, restore and profiling

Fields of the [server power policy](https://intersight.com/help/saas/resources/server_policies):

| Setting | Values and default | Scope |
| --- | --- | --- |
| **Power Priority** | High, Medium, Low. Default **Low** | FI-attached servers |
| **Power Restore** | Last State, Always On, Always Off | All |
| **Power Profiling** | On or off. Measures the needs of the server during the BIOS boot | X-Series M6 and M7; ignored elsewhere |
| **Processor Package Power Limit** | Default, Maximum, Minimum. Limits the CPU, not the GPU | C225 M8, C245 M8, C845A M8 |

**Priority** decides the initial distribution of the chassis budget: a server with a higher priority receives more. It does not create power. If all the nodes are High, the effect is the same as if they were all Low.

| Node in the chassis | Priority |
| --- | --- |
| Node with GPUs, production inference | High |
| Kubernetes control plane | High or Medium: small needs, but the cluster depends on it |
| Development and tests | Low |

**Restore** matters after an outage of the room:

- **Last State** is the usual choice: running servers start again, and stopped servers stay off.
- **Always On** suits nodes that must come back whatever their state was.
- **Always Off** lets an administrator start the storage first, then the compute nodes. The server also applies the policy when it cannot reach Intersight.

> **Exam trap.** The server comes back powered off after a site outage, and the power supplies are healthy. Check **Power Restore**, not the redundancy mode. If the chassis is at its limit and only one node is slow, check **Power Priority**.

<!-- section: storage-choices | objectives: 3.2.3 -->
## Storage policy: which part to use

The storage policy of the server profile has several independent parts. The controller decides which one applies:

| Need | Part of the policy | Remember |
| --- | --- | --- |
| Protected boot volume on two M.2 drives | **M.2 RAID Configuration** | The slots of the drives are added automatically |
| Volume on several front drives | **Drive Group Configuration** + virtual drive | Needs a RAID controller. **Not for M.2** |
| One RAID 0 volume on each drive | **MRAID/RAID Single Drive RAID Configuration** | You can include slots that are still empty |
| Drives given directly to the operating system | JBOD state | For software-defined storage |
| NVMe drives connected to the CPU | None: they are not behind a controller | The policy cannot protect them. Use software RAID or replication |

On some C-Series servers (C220 and C240 M7, C225 and C245 M8), **Hybrid Slot Configuration** chooses for each NVMe slot: controller attached, or direct attached to the CPU. In direct mode, the RAID controller no longer sees the drive.

**M.2 boot volume.** The boot-optimized controller, called MSTOR-RAID, supports **RAID 1** or JBOD. In the policy, you give a virtual drive name and the slot of the controller: `MSTOR-RAID-1`, `MSTOR-RAID-2` or both. On the [X210c M8](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x210c-m8/install/b-x210c-m8-install/m-servicing-the-compute-node.html):

- Use two drives of the same capacity. With 240 GB and 480 GB, the volume has 240 GB.
- The boot mode is UEFI. M.2 drives cannot be replaced while the node runs. After the replacement of one drive, accept the prompt to import the configuration, and the rebuild starts. If both drives are replaced, create the volume again and reinstall the operating system.
- The Boot Order policy must also point to this volume: the storage policy creates it, but does not make the server start from it.

> **Exam trap.** The administrator adds a drive group with the slots of the M.2 drives, and the deployment does not give a boot volume. Drive groups are not for the M.2 controller. Enable **M.2 RAID Configuration**.

<!-- section: drive-groups | objectives: 3.2.3 -->
## Drive groups and virtual drives

The order is always the same: **drives → drive group (RAID level) → virtual drive (size, cache) → operating system**. The drive group decides the protection, and the virtual drive is what the server sees.

For six drives of 3.84 TB in one group:

| RAID level | Usable | Supported failures | AI use |
| --- | --- | --- | --- |
| RAID 0 | 23.04 TB | None: one failure loses everything | Cache or scratch data that can be copied again |
| RAID 5 | 19.2 TB | One drive | Mostly reads, such as a local copy of models |
| RAID 6 | 15.36 TB | Two drives | Larger groups, long rebuilds |
| RAID 10 (three mirrors) | 11.52 TB | One per mirror | Many writes, databases |

RAID 50 and RAID 60 stripe the data over two to eight **spans**, each with its own parity.

| Virtual drive setting | Choice |
| --- | --- |
| **Size (MiB)** or **Expand to Available** | The size is in **MiB**: 2 TiB = 2,097,152. *Expand to Available* uses all the space and ignores the size |
| **Strip Size** | 64 KiB to 1 MiB. Large for sequential reads of datasets |
| **Write Policy** | *Write Through*: confirmed when the data is on the drives. *Write Back Good BBU*: confirmed in the cache, and returns to Write Through if the battery is absent. *Always Write Back*: uses the cache even without a battery, with a risk of data loss |
| **Read Policy** | *Always Read Ahead* for sequential reads |
| **Access Policy** | Read Write, Read Only, Blocked |
| **Set as Boot Drive** | Marks this volume for the boot. Not possible on C-Series with 4K native drives |

**Hot spares.** A **global** hot spare serves all the drive groups of the controller, and a **dedicated** one serves a single group. The Tri-Mode M1 24G controllers do not support the global type and accept only one dedicated spare per group. They don't support the access policy of a virtual drive either.

**Drive states.** *Unconfigured Good* means ready for a RAID group, and *JBOD* means given to the operating system. **Unused Disks State** changes the drives that the policy does not use. **Default Drive State** decides what happens to a new drive on a few M6 controllers, and any choice of JBOD or RAID 0 there requires *No Change* in Unused Disks State.

**Deletion.** The policy creates virtual drives but does not delete them. Delete them on the Storage Controllers page of the server. Decommissioning a server does not erase its RAID groups or its data: before reuse, erase the drives explicitly. In Intersight Managed Mode, a **Scrub policy** with the Disk option deletes data on the local drives when the server profile is unassigned.

> **Exam trap.** RAID 0 on local NVMe is a good answer for a dataset cache and a bad one for the only copy of a checkpoint. Read what happens if the data is lost: "can be downloaded again" allows RAID 0.

<!-- section: decision-table | objectives: 3.2.2, 3.2.3 -->
## From requirement to setting

| Requirement or symptom | Setting |
| --- | --- |
| Survive the loss of one of two feeds | Chassis: Grid, PSUs split between the feeds |
| Limit one chassis to 7,000 W | Chassis: Power Allocation 7000 |
| Several chassis share a rack limit | Power Group, no fixed allocation |
| GPU node served before test nodes | Server: Power Priority High for it, Low for the others |
| Servers return to their previous state after an outage | Server: Power Restore, Last State |
| Operating system survives the loss of one boot drive | Storage: M.2 RAID 1 |
| Fastest local scratch space, data replaceable | Storage: RAID 0, or single-drive RAID 0 volumes |
| Tolerate two failed drives in one group | Storage: RAID 6 |
| Drives presented one by one to a storage cluster | Storage: JBOD |
| Policy edited, server unchanged | Deploy the profile again |

<!-- section: key-points -->
## Key points

- Chassis power policy: redundancy, extended capacity, allocation. Server power policy: priority, restore, profiling.
- Six 2,800 W PSUs: 14,000 W in N+1, 11,200 W in N+2, 8,400 W in Grid, 9,660 W in Grid with extended capacity.
- N+1 covers a PSU, Grid covers a feed. Extended capacity is not guaranteed after a failure: the servers are slowed down.
- Power Priority defaults to Low and only distributes a limited budget. Power Allocation 0 means no fixed limit.
- M.2 RAID has its own setting and gives RAID 1. Drive groups need a RAID controller and never include the M.2 drives.
- Drives → drive group → virtual drive. The size is in MiB, and *Expand to Available* ignores it.
- *Write Back Good BBU* protects the cache; *Always Write Back* does not depend on the battery.
- RAID 0 is for data that you can copy again.
