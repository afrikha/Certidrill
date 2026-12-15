DCCOR objective 2.2.5 names server pools and boot policies, and both only make sense through the object that uses them: the **service profile**, the software definition of a server that UCS Manager applies to a blade. This chapter covers service profiles and their identity pools, server pools and the policies that fill them automatically, boot policies, and service profile templates with the maintenance policy that controls when changes reboot a server. Exam items ask which object makes a profile portable, how a new blade ends up in the right pool with a profile, why a server boots from the wrong device, and what happens to forty servers when someone edits an updating template. Facts follow the Cisco UCS Manager 4.3 Server Management Guide and Administration Guide. Topic 2.2 names the blade chassis; B-Series blades and the 5108 chassis are end of sale since 2025-12-31, new blade deployments use the X-Series (chapter 26), and UCS Manager itself manages X9508 chassis since release 4.3(2).

<!-- section: service-profiles | objectives: 2.2.5 -->
## Service profiles and server identity

A service profile defines a single server and its storage and networking characteristics. When it is associated with a server, UCS Manager configures the server, its adapters, the fabric extenders and the fabric interconnects to match. It holds four kinds of information: the **server definition** (which hardware it needs), **identity** (UUID, MAC address of each vNIC, WWNs of each vHBA), **firmware** revisions, and **connectivity** (vNICs, vHBAs and their policies).

| Type | Identity | Mobility |
| --- | --- | --- |
| Service profile that **overrides** server identity | From pools or manual values; burned-in UUID and MAC addresses are overwritten | Can be disassociated and associated with another server, manually or by a server pool policy; the change is transparent to the LAN and SAN |
| Service profile that **inherits** server identity (hardware-based) | Values present on the server at association (MAC addresses, WWNs, UUID, BIOS versions); no pools or policies needed | Tied to that server, cannot be migrated |

Pools used by service profiles:

| Pool | Content | Note |
| --- | --- | --- |
| UUID suffix pool | SMBIOS UUIDs: fixed prefix (**Derived**, created by the system, or a value you enter as XXXXXXXX-XXXX-XXXX) and variable suffixes | Assignment order Default (random) or Sequential |
| MAC and WWN pools | vNIC and vHBA identities | Chapters 23 and 24 |
| IP pools | Management addresses for the CIMC (replacing the default `ext-mgmt` pool), iSCSI initiator addresses (replacing `iscsi-initiator-pool`) | IPv6 is not available for iSCSI boot pools |
| IQN pools | iSCSI initiator names | For iSCSI boot |

The **expert wizard** (Servers > Service Profiles > *organization* > Create Service Profile (expert)) shows the order of the pieces: identity (name, UUID assignment), networking (LAN connectivity), storage (local disk policy, SAN connectivity, WWNN, vHBAs), zoning, vNIC/vHBA placement, server boot order, maintenance policy, server assignment (and power state), and operational policies (BIOS, external IPMI, management IP address, thresholds, power control, scrub). The **scrub policy** decides what happens to local disks and BIOS settings on disassociation: disk scrub is disabled by default (data preserved); enabled, it erases the first 200 MB (boot sectors) so the old operating system cannot boot.

> **Exam trap.** "Restrict Migration" at association makes UCS Manager refuse to move the profile to another server. Without it, UCS Manager runs no compatibility check before a migration, and association can fail on dissimilar hardware.

<!-- section: server-pools | objectives: 2.2.5 -->
## Server pools, qualifications and automatic placement

A **server pool** is a set of servers with something in common: chassis location, model, memory, CPUs, adapters, local storage. A server can belong to several pools, and pools can be restricted to an organization. Associating a service profile (or a service profile template) with a pool lets UCS Manager pick any available server in it.

Servers enter pools manually (Servers > Pools > *organization* > Server Pools > Add Servers) or automatically through policies evaluated at discovery:

| Policy | Where | What it does |
| --- | --- | --- |
| Server pool policy qualification | Servers > Policies | Rules on the discovered inventory: adapter type, chassis location (first chassis ID and number of chassis), memory, power group, CPU cores and type, storage, server model |
| Server pool policy | Servers > Policies | Target pool + qualification: a discovered server that matches is added to the pool (to every matching pool that has such a policy) |
| Autoconfiguration policy | Equipment > Policies > Autoconfig Policies | Qualification + organization + service profile template: a new matching server gets a service profile created from the template and associated |
| Server discovery policy | Equipment > Policies | New blades discovered **Immediate**ly or only when **User Acknowledged** (by default the system runs a full discovery); optional qualification and scrub policy |
| Server inheritance policy | Equipment > Policies | Creates a hardware-based service profile with the server's burned-in identity at discovery |

```text
UCS-A# scope org /
UCS-A /org # scope service-profile WEB-01
UCS-A /org/service-profile # associate server-pool WEB-POOL WEB-QUAL
UCS-A /org/service-profile* # commit-buffer
```

`associate` takes either `server` with a chassis/slot ID (`associate server 1/4`) or `server-pool` with a pool name and a qualification, optionally followed by `restrict-migration`. In the GUI, the choices are Server Pool, Server, or Custom Server (a chassis and slot that may be empty; the profile associates when a server appears there).

> **Exam tip.** "Every new blade with 512 GB of memory must get a database profile without an administrator" is an **autoconfiguration policy** (qualification + template). "Put it in the database pool" alone is a **server pool policy**. Both rely on a **qualification**.

<!-- section: boot-policies | objectives: 2.2.5 -->
## Boot policies

A boot policy **overrides the boot order in the BIOS setup** and decides the boot devices, their location and their order. It takes effect only in a service profile associated with a server; a service profile without a boot policy uses the default boot policy. Cisco recommends named (global) boot policies, reusable across profiles and templates, over boot definitions local to one service profile.

| Setting | Meaning |
| --- | --- |
| Reboot on Boot Order Change | Reboots every server using the policy after its boot order changes (with a non-Cisco VIC adapter, SAN boot changes always reboot) |
| Enforce vNIC/vHBA/iSCSI Name | Checked: a configuration error if a device named in the boot order does not exist in the service profile. Unchecked: UCS Manager uses the profile's vNICs or vHBAs |
| Boot Mode | **Legacy** or **UEFI**; M7 and later servers support UEFI only; UEFI Secure Boot (Boot Security) requires UEFI mode |

| Boot device | Configuration |
| --- | --- |
| Local devices | Local disk, local LUN, local JBOD, SD card, internal or external USB, embedded local LUN or disk (second-level devices on M5 and later with enhanced boot order) |
| Virtual media | A virtual media device accessible from the server (for example a CD-ROM image) |
| LAN (PXE) | A vNIC name and IP address type (None, IPv4, IPv6); used to install operating systems from a provisioning server |
| SAN | Primary and secondary SAN boot, each a vHBA with boot targets (target WWPN and LUN); if the primary fails, the secondary is tried |
| iSCSI | An iSCSI vNIC, initiator IQN (from an IQN pool), initiator IP, target, on VIC 1300, 1400, 14000 and 15000 adapters |

```text
UCS-A# scope org /
UCS-A /org* # scope boot-policy lab1-boot-policy
UCS-A /org/boot-policy # create san
UCS-A /org/boot-policy/san* # set order 1
UCS-A /org/boot-policy/san* # create san-image primary
UCS-A /org/boot-policy/san/san-image* # set vhba vHBA2
UCS-A /org/boot-policy/san/san-image* # create path primary
UCS-A /org/boot-policy/san/san-image/path* # set lun 0
UCS-A /org/boot-policy/san/san-image/path* # commit-buffer
```

Cisco recommends **SAN boot** because it gives the most service profile mobility: when a profile moves to another blade, the new blade boots the same operating system image from the same LUN and appears to the network as the same server. SAN boot requires that the domain reach the array and that a boot LUN exist; the vHBA's WWPN must be zoned and masked on the array (chapter 24).

> **Exam trap.** A boot order with a SAN LUN and a local disk can boot from the **local disk** if the operating system or logical volume manager is configured incorrectly (Cisco's example: Linux LVM with default names picks the volume with the lowest SCSI ID). Cisco's tip names the cause, not a single fix: the operating system and its volume manager must be set up so that the intended SAN LUN is the device that boots, and the actual boot order (below) shows which device the server really uses.

The **actual** boot order applied to a server is shown in its Boot Order Details area (General tab), which is where you compare the configured and actual order. A change to a boot policy used by an updating service profile template may propagate to every server created from it, and re-association is then triggered automatically to rewrite the boot order in the BIOS. A named boot policy is referenced, not copied: Reboot on Boot Order Change acts on every server that uses the policy, so editing the named policy itself also reaches profiles created from an initial template. The initial-template rule covers changes made to the template, not to the named policies that its profiles use.

<!-- section: service-profile-templates | objectives: 2.2.5 -->
## Service profile templates and the maintenance policy

A **service profile template** creates many service profiles with the same vNICs, vHBAs, policies and pools (Servers > Service Profile Templates). For a single similar profile, cloning a service profile is enough.

| | Initial template | Updating template |
| --- | --- | --- |
| Profiles created from it | Bound to the template, inherit all properties | Bound to the template, inherit all properties |
| Later template changes | **Not** propagated (unbind and rebind a profile to pick them up) | Propagated automatically to every bound profile |
| Pool IDs on Reset | Lowest available ID of a sequential pool | Might try to keep the same ID |

One template change does **not** reach existing profiles, even with an updating template: if you change the UUID suffix pool assigned to an updating template, UCS Manager does not change the UUID already assigned to the service profiles created from it. To give such a profile a UUID from the new pool, use **Reset UUID** (Actions area of the profile's General tab), which is offered when the profile comes from an updating template, names a UUID suffix pool, and has a UUID that is not derived from the server hardware. Reset MAC Address and Reset WWPN do the same for a vNIC or a vHBA.

```text
UCS-A# scope org /
UCS-A /org # create service-profile WEB-TEMPLATE updating-template
UCS-A /org/service-profile* # set boot-policy SAN-BOOT
UCS-A /org/service-profile* # set identity uuid-pool UUID-POOL
UCS-A /org/service-profile* # set maint-policy USER-ACK
UCS-A /org/service-profile* # commit-buffer
UCS-A /org/service-profile # exit
UCS-A /org # create service-profile WEB-01 instance
UCS-A /org/service-profile* # set src-templ-name WEB-TEMPLATE
UCS-A /org/service-profile* # commit-buffer
```

In the GUI, **Create Service Profiles From Template** creates several instances at once, and **Associate with Server Pool** on a template (pool and optional qualification) makes every profile created from it draw a server from the pool. A template's vNICs and vHBAs usually come from **vNIC and vHBA templates**, themselves initial or updating (chapters 23 and 24).

Some changes to a service profile or an updating template (for example deleting a vNIC, a boot order change, or a firmware upgrade through a host firmware package) are **disruptive** and need a reboot of every server bound to it. The **maintenance policy** of each service profile decides when that reboot happens:

| Reboot Policy | Deployment |
| --- | --- |
| **Immediate** | As soon as the change is saved |
| **User Ack** | Pending until a user with administrator privileges acknowledges it (Pending Activities) |
| **Timer Automatic** | In the next maintenance window of a schedule (one-time or recurring occurrences) |
| **On Next Boot** | With User Ack or Timer Automatic: a reboot, shutdown or reset of the host also applies the pending change, if a host OS reboot goes through BIOS POST (an ESXi Quick Boot, a software-only restart, does not) |

The **soft shutdown timer** (150, 300 or 600 seconds, or Never) sets how long UCS Manager waits before a hard shutdown. The maintenance policy does **not** defer the initial association of a profile, the final disassociation, decommissioning, re-acknowledging or resetting a server; nor does it stop a profile from being deleted or a firmware upgrade from being installed directly without a policy.

> **Exam trap.** An updating service profile template whose profiles use a maintenance policy set to Immediate will reboot every bound server as soon as a disruptive change is saved. The safe answer is a maintenance policy with **User Ack** (or Timer Automatic) on the template **before** editing it.

<!-- section: key-points -->
## Key points

- A service profile is the server's software definition: hardware requirements, identity (UUID, MAC, WWN), firmware and connectivity. Profiles that override identity (pools) are portable; profiles that inherit burned-in identity are tied to one server.
- Pools: UUID suffix, MAC, WWNN, WWPN, IP (ext-mgmt replacement, iSCSI), IQN; Default (random) or Sequential assignment.
- Server pools can be filled manually or by server pool policies with qualifications; an autoconfiguration policy creates and associates a profile from a template for matching new servers; server discovery policy is Immediate or User Acknowledged.
- Boot policies override the BIOS boot order; named policies are preferred; Legacy or UEFI (UEFI only on M7 and later); local, virtual media, LAN (PXE), SAN (primary and secondary) and iSCSI devices; SAN boot gives the most mobility.
- Initial templates: one-time copy (unbind and rebind to refresh). Updating templates: changes propagate to bound profiles, except a new UUID suffix pool, which needs Reset UUID on each profile.
- The maintenance policy (Immediate, User Ack, Timer Automatic, On Next Boot) controls when disruptive changes reboot servers, but not initial association, disassociation, decommission, re-acknowledge or reset.
