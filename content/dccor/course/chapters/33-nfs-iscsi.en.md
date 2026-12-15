Servers reach shared storage in two ways: as **files** on a server they mount over the network, or as **blocks** (disks, called LUNs) that look local to the operating system. Objective 3.2.1 asks you to *describe* the two IP storage protocols, NFS for files and iSCSI for blocks, and how they compare with Fibre Channel (chapters 31 and 32). Expect concept questions: which protocol gives a host a raw disk, which port to open in a firewall, what an IQN looks like, or why a protocol needs a lossless network. Protocol facts come from the IETF standards (RFC 1813, RFC 7530 and RFC 8881 for NFS, RFC 7143 for iSCSI), and the UCS side from the Cisco UCS Manager 6.0 Server Management Guide.

<!-- section: block-vs-file | objectives: 3.2.1 -->
## Block storage and file storage

| | File storage (NAS) | Block storage (SAN) |
| --- | --- | --- |
| What the host sees | A remote directory tree, mounted at a local path | A disk (LUN) to partition and format |
| File system | On the storage server | On the host |
| Unit exchanged | Files and file operations (open, read, write, lock) | SCSI commands on blocks |
| Sharing | Many clients share the same files; the server arbitrates locks | A LUN is normally used by one host, or by a cluster file system that coordinates its nodes |
| Protocols | NFS (Unix and Linux), SMB | Fibre Channel, iSCSI, FCoE (outside the v1.2 topics) |
| Network | IP (Ethernet) | FC fabric, or IP for iSCSI |

In block storage, the host is the **initiator** and the storage port is the **target**. The array presents **LUNs** (logical unit numbers) and decides which initiator sees which LUN (**LUN masking**); the network adds its own access control (zoning in Fibre Channel, VLANs and authentication in iSCSI). In file storage, the server **exports** directories to authorized clients.

> **Exam tip.** "The hypervisor must format the volume with its own file system" or "the server must boot from it" points to block storage (FC or iSCSI). "Several clients share the same files" points to NFS.

<!-- section: nfs | objectives: 3.2.1 -->
## NFS: Network File System

NFS is an RPC-based file access protocol. Clients mount a directory exported by the server and use it like a local file system. Versions 3 and 4 (with minor versions 4.1 and 4.2) are in use:

| | NFSv3 (RFC 1813) | NFSv4.0 (RFC 7530) | NFSv4.1 (RFC 8881) |
| --- | --- | --- | --- |
| Server state | **Stateless** server design | **Stateful**: opens, locks and delegations | Stateful, with **sessions** |
| Mount and locking | Separate protocols: MOUNT, and NLM (Network Lock Manager) for locks | Integrated in the single NFS protocol | Integrated |
| Transport | TCP or UDP | A congestion-controlled transport; TCP mandatory | Same as 4.0 |
| Port | 2049 (plus the ports of the ancillary protocols) | **2049** only, which simplifies firewalls | 2049 |
| Security | Host-based (export to client addresses) | RPCSEC_GSS (for example Kerberos V5) must be implemented, its use is optional | Same, with in-band security negotiation |
| Extras | | COMPOUND requests, client caching and delegations | **pNFS** (parallel access to several data servers), sessions |

Key ideas behind the table:

- **Stateless versus stateful.** An NFSv3 server keeps no client state, so it recovers simply after a crash; locking state lives in the separate NLM protocol. NFSv4 integrates locking, which makes the protocol stateful.
- **One port.** Because NFSv4 does not need the MOUNT and lock manager side protocols, a firewall only needs TCP 2049 open. With NFSv3, the client also needs the RPC services that MOUNT and NLM use.
- **pNFS** (NFSv4.1) separates metadata from data: the client asks the metadata server for a **layout**, then reads and writes directly on several data servers in parallel.

In a data center, NFS commonly hosts virtual machine datastores and shared application files. The NFS traffic is ordinary TCP/IP: it needs no special switch features, only enough bandwidth and a consistent MTU end to end when jumbo frames are used.

> **Exam trap.** NFS is a **file** protocol even when it stores virtual disks: the hypervisor stores its virtual disk files on the NFS server, which owns the file system. The hypervisor never formats an NFS export.

<!-- section: iscsi | objectives: 3.2.1 -->
## iSCSI: SCSI over TCP/IP

iSCSI (RFC 7143) carries SCSI commands and data in TCP. The host gets a real block device, as with Fibre Channel, but over an Ethernet and IP network.

| Element | Definition |
| --- | --- |
| Initiator, target | The host (software initiator or an adapter) and the storage node that holds the LUNs |
| iSCSI name | Worldwide unique, attached to the **node**, not to a network adapter, so replacing a NIC does not change it |
| IQN | `iqn.` + date (yyyy-mm) when the naming authority owned the domain + reversed domain name + optional `:` string, for example `iqn.2001-04.com.example:storage.disk2.sys1.xyz` |
| Other formats | `eui.` followed by an EUI-64 identifier, and `naa.` (T11 Network Address Authority) |
| Network portal | An IP address and TCP port; TCP **3260** is the well-known default iSCSI port |
| Portal group | Portals of a node that can carry connections of the same session |
| Session | The group of TCP connections between one initiator and one target; connections can be added and removed |
| Discovery | **SendTargets** (the initiator asks a portal for the list of targets), or **iSNS** (Internet Storage Name Service) for larger environments |

A session goes through a **login phase**, where the two sides authenticate and negotiate parameters, then the **full feature phase**, where SCSI commands flow. Both initiators and targets **must implement CHAP** (Challenge Handshake Authentication Protocol); using it is a configuration choice. RFC 7143 requires different CHAP secrets for the initiator and target directions, and, when a CHAP secret has less than 96 random bits, IPsec encryption to protect the connection.

**Access control** is layered: the target only accepts known initiator names (and CHAP credentials), and the array masks LUNs per initiator IQN. On the network side, iSCSI traffic is usually placed in dedicated VLANs or on a dedicated network, with two independent paths, and the host uses multipathing software across them.

**iSCSI boot on UCS.** A UCS service profile can boot a server from an iSCSI LUN. UCS Manager programs the adapter with an **iSCSI vNIC** that rides on an Ethernet vNIC (the overlay vNIC), an initiator name (entered manually or taken from an **IQN pool**), an IP address (static, from an IP pool or by DHCP) and a static or auto target. At boot, the adapter logs in to the target and posts an **iBFT** (iSCSI Boot Firmware Table) for the operating system installer. With two iSCSI boot vNICs for multipathing, both must use the same IQN. CHAP is configured with authentication profiles, and target discovery by SLP or iSNS is not supported for iSCSI boot. IPv6 iSCSI boot is supported from UCS Manager 6.0(1b) on M6 servers in UEFI mode.

> **Exam trap.** An iSCSI name identifies the iSCSI **node** (for example the host), not one NIC: a host with two NICs and two paths still presents one IQN to the target, and UCS boot multipathing requires the same IQN on both iSCSI vNICs.

<!-- section: protocol-comparison | objectives: 3.2.1 -->
## NFS, iSCSI and Fibre Channel compared

| | NFS | iSCSI | Fibre Channel |
| --- | --- | --- | --- |
| Access type | File | Block | Block |
| Transport | RPC over TCP (UDP for v3) on IP | TCP on IP | FC frames on a dedicated fabric |
| Well-known port or address | TCP 2049 | TCP 3260 | Well-known FC addresses (FFFFFE for FLOGI, FFFFFC for the name server) |
| Identities | Client IP or host name, users (Kerberos with RPCSEC_GSS) | IQN or EUI names | pWWN and nWWN; FCID assigned at login |
| Discovery | Mount of a known export | SendTargets or iSNS | Name server (FCNS) |
| Access control | Export rules, user permissions | CHAP, initiator lists, LUN masking | Zoning, LUN masking, port security |
| Loss handling | TCP retransmission | TCP retransmission | Credit-based flow control (BB_credits): the fabric is designed not to drop frames |
| Network | Shared IP network or dedicated VLANs | Dedicated VLANs or network recommended | Separate fabrics A and B |
| Typical use | Shared files, VM datastores on NAS | Block storage and boot over Ethernet | Large, latency-sensitive block storage and SAN boot |

Choosing between them comes down to three questions:

1. **Does the host need a block device?** Then iSCSI or Fibre Channel; NFS gives files.
2. **What network exists?** iSCSI and NFS reuse Ethernet switches and IP skills. Fibre Channel needs FC ports (MDS switches, or the Nexus 9000 models with SAN switching, chapter 31) and its own operating model with VSANs and zoning.
3. **How are loss and congestion handled?** iSCSI and NFS rely on TCP to recover lost packets, so drops cost retransmissions and latency rather than errors. Fibre Channel avoids drops with credit-based flow control, and gets its redundancy from two separate fabrics with host multipathing.

> **Exam tip.** Map the identifiers to the protocol: WWN and FCID mean Fibre Channel, IQN and TCP 3260 mean iSCSI, export path and TCP 2049 mean NFS.

<!-- section: key-points -->
## Key points

- File storage (NAS, NFS) exports a directory tree and keeps the file system on the server; block storage (SAN, FC or iSCSI) gives the host LUNs that it formats itself.
- NFSv3 (RFC 1813): stateless server, separate MOUNT and NLM protocols, TCP or UDP, port 2049. NFSv4 (RFC 7530): stateful, locking and mount integrated, TCP required, single port 2049, RPCSEC_GSS mandatory to implement. NFSv4.1 (RFC 8881): sessions and pNFS.
- iSCSI (RFC 7143): SCSI over TCP, default port 3260, initiator and target nodes named by IQN (`iqn.yyyy-mm.reversed-domain:string`), EUI or NAA; sessions group TCP connections; discovery by SendTargets or iSNS; CHAP must be implemented by both sides.
- iSCSI access control combines initiator names, CHAP and LUN masking; deploy it on dedicated VLANs with redundant paths and host multipathing.
- UCS iSCSI boot: iSCSI vNIC over an overlay vNIC, IQN from a pool, static or auto target, iBFT for the OS installer, same IQN on both boot vNICs.
- Fibre Channel stays the lossless, credit-based block option with WWNs, FCIDs, zoning and dual fabrics; iSCSI and NFS ride on TCP/IP.
