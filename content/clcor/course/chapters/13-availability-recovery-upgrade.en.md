Three events threaten a phone system: one server stops, the whole system is lost, or the version must change. High availability keeps the service working when a node fails, without any action. Disaster recovery rebuilds what was destroyed. An upgrade replaces the software in a strict order. This chapter is about on-premises Unified CM 15 and the applications around it.

<!-- section: cluster-roles | objectives: 1.1.5 -->
## The cluster and its roles

A Unified CM **cluster** is a group of servers, called nodes, that work as one system and share one configuration database.

| Role | What it does | Usual design |
| --- | --- | --- |
| Publisher | Holds the main copy of the configuration database and sends it to the other nodes | One per cluster, never two |
| Call processing subscriber | Registers phones and trunks, routes calls | In pairs |
| TFTP node | Gives phones their configuration file and firmware | A pair |

The copy of the database to the other nodes is called **replication**. It lets every subscriber work with the same configuration.

Cisco's validated design keeps the publisher and the TFTP nodes apart from call processing, and gives each subscriber a partner. This is **1:1 redundancy**: for each node that carries phones, another node can take all of them.

> **Exam trap.** Replication isn't a backup. A mistake or a deletion on the publisher is copied to every node.

<!-- section: groups-failover | objectives: 1.1.5 -->
## Unified CM groups: who takes the phones

A **Unified CM group** is an ordered list of up to three call processing nodes: primary, backup, tertiary. The phone receives the group through its device pool. It registers to the first node. If this node fails, the phone registers to the next one in the list. When the first node returns, the phone goes back to it.

A call in progress when the node fails continues until the users hang up (*call preservation*), but without features such as hold or transfer.

Two groups with opposite orders share the load:

```text
Device pool   Unified CM group   1st node   2nd node   Phones
DP-North      G-A                SUB1       SUB2       2000
DP-South      G-B                SUB2       SUB1       2000

Normal:       SUB1 = 2000 phones,  SUB2 = 2000 phones
SUB1 fails:   SUB1 = 0,            SUB2 = 4000 phones
```

This is an **active/active** pair. Cisco's Preferred Architecture recommends it to share the load and to shorten the failover. The other design keeps an idle backup for a primary that carries all the phones.

The condition is capacity. SUB2 must be able to carry 4,000 phones. A pair in which each node is 70 % full isn't redundant.

> **Exam trap.** A device pool with only one node in its group has no redundancy, even in a cluster of nine servers. When some phones move after a failure and others stay unregistered, compare their device pools.

A trunk also needs more than one node at each end. Chapter 33 shows route groups, which try several gateways in order.

<!-- section: other-components | objectives: 1.1.5 -->
## Redundancy of the other components

| Component | Mechanism | What happens on a failure |
| --- | --- | --- |
| Unity Connection | A cluster of two nodes at most, publisher and subscriber, both active | The remaining node takes all the calls; it needs enough voice ports for all |
| Expressway | Clusters of up to six nodes; Expressway-C and Expressway-E form separate clusters of equal size | The other nodes take the registrations and calls |
| CUBE | Two routers, active and standby, that share virtual IP addresses (box-to-box redundancy) | The standby keeps the signaling and media of connected calls |
| IM and Presence Service | Nodes in pairs | The partner takes the users |
| Local Gateways of Webex Calling | Several trunks in one route group | Webex Calling tries another trunk |

A detail on CUBE: the standby router receives the state of connected calls only. A call that is still ringing at the moment of the failure isn't preserved.

Hardware counts too. Two virtual machines of a pair must never run on the same physical server, otherwise one power supply stops both.

A cluster can be spread over two data centers, so that a pair survives the loss of a building. Cisco recommends a delay below 80 ms between nodes, because slow links disturb replication.

In the cloud, this work belongs to Cisco: Webex Calling runs in redundant data centers in each region. The customer still has to protect its side, that is, the internet access, the Local Gateways and the local network.

<!-- section: backup | objectives: 1.1.6 -->
## Backup with the Disaster Recovery System

High availability doesn't help after a fire that destroys all the nodes, or after a serious error in the configuration. For that, Unified CM has the **Disaster Recovery System** (DRS). Its backup covers the whole cluster: the database, the platform settings, the music on hold, the TFTP files of the phones and the call records, among others. Custom ringtones and background images aren't in it: save them apart.

| Point | Rule |
| --- | --- |
| Destination | A backup device: a folder on a network server, reached with SFTP |
| When | On a schedule (daily, weekly or monthly) or by hand; at a quiet hour |
| Encryption | The file is encrypted, and the **cluster security password** protects its key |
| Unreachable node | It is skipped: read the report of the backup |
| During a backup | The platform is locked for operating system administration tasks |

Take a new backup in two situations: after every upgrade, and after every change of the cluster security password.

> **Exam trap.** If the security password changed after the backup, the restore asks for the **old** password. A company that keeps the files but not the old password can't use them.

Two figures help to plan. The **recovery point objective** is the amount of recent work that the company accepts to lose: with one backup each night, up to one day of changes. The **recovery time objective** is the time that it accepts to wait before the service returns.

<!-- section: restore | objectives: 1.1.6 -->
## Restore: same identity, right order

DRS doesn't install anything. You first install the failed node again, then restore its data. The new node must be a twin of the old one:

- the **same version**, with the entire version string identical;
- the same host name, IP address, DNS configuration and type of deployment.

So DRS doesn't move a cluster to new addresses or to a new release.

| What was lost | What to do |
| --- | --- |
| One subscriber | Install it again, restore only this node, restart it. The other nodes continue to work |
| The publisher, with healthy subscribers | Install it again and restore it. DRS can take the database from a good subscriber, which can be more recent than the last backup |
| The whole cluster | Install and restore the publisher first, then the subscribers. Restart the publisher first, then the others |

At the end, check replication. The command `utils dbreplication runtimestate` gives a state for each node:

| State | Meaning |
| --- | --- |
| 0 or 1 | Setup in progress |
| 2 | Good |
| 3 | Connected, but the tables may differ |
| 4 | Failed: no more connection for the data |

> **Exam tip.** The expected answer is 2 on **every** node. After a restore, replication starts by itself but can take hours in a large cluster: a 0 a few minutes after the restart isn't yet a fault.

On a **Dedicated Instance** (chapter 11), Cisco makes the backups each night, for its own disaster recovery. The customer has no access to them and can't use them to undo a change.

<!-- section: upgrade-path | objectives: 1.3.1 -->
## Choosing the upgrade method

Unified CM keeps two partitions on its disk. The **active** one runs. The **inactive** one can receive the new version while calls continue. The change is a restart on the other partition, called the **version switch**.

| Method | Principle | When |
| --- | --- | --- |
| Direct standard upgrade | Installs the new version on the inactive partition, then switches | From a release that Cisco lists for it: 12.5 and 14 for a move to 15 |
| Migration with Prime Collaboration Deployment | Builds new nodes and brings the data over | Older sources, new hardware, a new hypervisor or new host names |
| Fresh install with data import | Exports the data to SFTP, then installs release 15 and imports it | An alternative to the migration tool, from 10.5 |

A direct standard upgrade starts from the web page of the operating system administration, from the command line or from Prime Collaboration Deployment. A **clusterwide** upgrade is started once, on the publisher, which then drives the other nodes. A node-by-node upgrade gives more control and more work.

There is no direct refresh upgrade to release 15. In this older method, phones without a backup node were out of service already during the installation.

> **Exam trap.** Two products share a first name. Prime Collaboration **Deployment** is current and used for upgrades and migrations. Prime Collaboration Provisioning and Assurance are retired.

<!-- section: upgrade-order | objectives: 1.3.1 -->
## The order of a cluster upgrade

First the installation, which doesn't stop the phones, then the switch, which restarts the nodes.

1. Run the **Upgrade Readiness COP file**. It checks replication, expired certificates and free disk space, among others. The new phone firmware can also be installed in advance, to shorten the interruption of the phones.
2. Make a DRS backup.
3. Stop all configuration changes.
4. Install the new version on the inactive partition of the **publisher**.
5. Install it on the subscribers, once the publisher is done. The IM and Presence publisher can start at the same time as they do.
6. Switch the version of the **publisher** and wait until it has restarted.
7. Switch the subscribers, never both nodes of a pair at once, so that each phone always has one node of its group.
8. Wait until replication is good on all nodes.
9. Switch the IM and Presence nodes after the Unified CM nodes, their own publisher first.
10. Run the readiness file for the period after the upgrade, test calls and make a new backup.

The administrator can let the system switch by itself at the end of the installation, or do it later by hand. By default, it doesn't switch. For a clusterwide upgrade, the administrator defines the order of the restarts in advance.

> **Exam trap.** A change made between the installation and the switch is lost, because the new partition received its copy of the configuration earlier. Only the data that Cisco calls User Facing Features is updated at the switch. "The phones added on Tuesday have disappeared since the switch on Wednesday" is this case.

During a restart, the phones of the node register to the next node of their group. If there is none, they are out of service.

<!-- section: going-back | objectives: 1.3.1 -->
## Going back

After a direct upgrade, the old version is still on the inactive partition. If a serious fault appears, switch back: the publisher first, then the backup subscribers, then the primary ones. If this returns the cluster to an older release, reset replication from the publisher with `utils dbreplication reset all`. Changes made since the upgrade are lost.

A migration doesn't offer this switch back. For a fresh install with data import, Cisco has a rollback COP file.

| Fault | Tool |
| --- | --- |
| The new version has a fault after a direct upgrade | Switch back to the inactive partition |
| A node is destroyed | Install the same version, restore with DRS |
| A node stops for ten minutes | Nothing: the Unified CM group does the work |

<!-- section: key-points -->
## Key points

- The publisher holds the database, subscribers in pairs carry phones and calls, TFTP nodes serve files.
- A Unified CM group lists up to three nodes in order; the device pool gives it to the phone.
- In an active/active pair, each node must be able to carry the load of both.
- Replication isn't a backup; DRS makes encrypted backups of the cluster to an SFTP server.
- A restore needs the same version, host name, IP address and DNS, and the security password of the day of the backup.
- Replication is good when every node shows 2.
- Upgrade and switch the publisher first, then the subscribers, then IM and Presence; freeze changes until the end.
- The inactive partition is the way back after a direct upgrade.
