Topic 2.4 asks how firmware updates affect blade and rack servers, 2.5 how to back up and restore a UCS domain, and 2.6 how to monitor it with SPAN and Cisco Intersight. Expect questions on which component reboots when, which backup type can be restored or imported, and why a monitoring session captures nothing. Facts follow the Cisco UCS Manager 6.0 Firmware Management, Administration and System Monitoring guides and the Cisco Intersight data sheet and alarms guide. B-Series blades and the 5108 chassis are end of sale since 2025-12-31; new blade deployments use the X-Series.

<!-- section: firmware-bundles-versions | objectives: 2.4.1 -->
## Firmware bundles, versions and the update/activate model

UCS Manager upgrades a domain from **bundles** downloaded from cisco.com and stored in the fabric interconnect bootflash:

| Bundle | Content |
| --- | --- |
| Infrastructure (A) bundle | UCS Manager, fabric interconnect (kernel and system) and IOM firmware |
| B-Series blade server bundle | Blade firmware: BIOS, CIMC, adapters, board controller, storage controller |
| C-Series rack-mount UCS-managed bundle | Firmware of rack servers **integrated** in the domain; not used for standalone C-Series servers |

The A bundle can run with earlier B and C bundles (**cross-version firmware support**). A **Server Pack** adds support for a new server model through a new catalog image, without upgrading the infrastructure. The **capability catalog** (the list of supported hardware) is part of the infrastructure bundle, and activating a new catalog does not reboot anything.

Most endpoints (IOMs, CIMC, BIOS, adapters) keep **two images**, and UCS Manager reports three versions:

| Version | Meaning |
| --- | --- |
| Running | The image in use now |
| Startup | The image used at the next boot; changed by **activate** |
| Backup | The image in the other slot; written by **update**. If the startup image cannot boot, the endpoint boots from it |

**Update** copies an image to the backup slot and never reboots. **Activate** sets the startup version and reboots the endpoint, unless you choose **Set Startup Version Only**. The fabric interconnects and UCS Manager have no backup slot (all their images sit in bootflash), so they are only activated.

Standalone C-Series servers are not upgraded by UCS Manager. Cisco provides the [Host Upgrade Utility (HUU)](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/lomug/4-3/b_cisco-host-upgrade-utility-user-guide-4-3/m_upgrading-the-firmware.html), an ISO booted locally or through KVM virtual media. Its **Update and Activate** action reboots the server only if **Power cycle to activate** is checked, and Cisco recommends updating BIOS and CIMC together.

> **Exam trap.** "Update" does not change what runs. A component shows the new image as its *backup* version until someone activates it, and the activation is the step that reboots.

<!-- section: upgrade-methods-impact | objectives: 2.4.1 -->
## Upgrade methods and their impact on blade and rack servers

**Auto Install** upgrades a domain from a single package in three independent stages:

1. **Install Infrastructure Firmware**: UCS Manager, fabric interconnects and IOMs together. It can be scheduled, cannot be cancelled once started, and first takes an automatic full state backup.
2. **Install Chassis Firmware**: chassis components, through chassis firmware packages.
3. **Install Server Firmware**: blade and integrated rack servers, through their **host firmware packages**; each server reboots according to its **maintenance policy**.

To bring all components to the same package version, Cisco requires Install Infrastructure Firmware first and Install Server Firmware afterwards; the stages are independent, so they can run in different maintenance windows. **Prepare for Firmware Install** stages images in the backup slots ahead of time, so the maintenance window only covers activation.

**Fabric interconnects.** Auto Install reboots the **subordinate** automatically. The **primary** reboots only after a user acknowledges it in **Pending Activities**; otherwise the upgrade waits indefinitely. Before acknowledging, check that all IOMs are up and the data paths are back, or servers are rediscovered:

```text
UCS-A# scope firmware
UCS-A /firmware # scope auto-install
UCS-A /firmware/auto-install # acknowledge primary fabric-interconnect reboot
UCS-A /firmware/auto-install* # commit-buffer
```

The **Evacuate** option (off by default) fails traffic over to the peer before each interconnect reboots. A low-impact upgrade also requires interconnects and service profiles configured for failover, so servers keep a path through the other fabric.

**Direct upgrade** handles endpoints one by one: UCS Manager, IOMs (activated with *Set Startup Version Only*, so they reboot with their interconnect rather than immediately), subordinate interconnect, then primary. Server endpoints can be upgraded directly only on **unassociated** servers; on associated servers the host firmware package wins.

**Host firmware package and maintenance policy.** The package lists BIOS, CIMC, adapter and controller versions per blade and rack model. Changing it affects every server whose profile uses it:

| Maintenance policy | Effect of saving the package change |
| --- | --- |
| None, or immediate | All associated servers reboot **at the same time**, right away |
| User ack | Nothing happens until an administrator acknowledges each server in Pending Activities; a manual reboot does **not** apply the firmware |
| User ack (or timer-automatic) with **On Next Boot** | Also applied at the next reboot, shutdown or reset of the host, if a host OS reboot goes through BIOS POST (an ESXi Quick Boot does not) |
| Timer-automatic | Applied in the scheduled maintenance window |

Before an upgrade, Cisco's checklist sets the default maintenance policy to user ack and needs 20 percent free bootflash (faults above 70 percent; Auto Install stops above 80 percent).

> **Exam trap.** Editing the *default* host firmware package is not harmless: it can reboot unassociated servers (they have no maintenance policy) and servers whose profile has no package.

<!-- section: backup-types | objectives: 2.5.1 -->
## Backup types: restore versus import

A backup saves the **management plane** only, with no traffic impact and no incremental mode.

| Type | Format | Contains | Use |
| --- | --- | --- | --- |
| Full state | Binary, encrypted | Snapshot of the whole system | **Restore** during disaster recovery; cannot be imported |
| All configuration | XML | System and logical configuration, without local user passwords | **Import** |
| System configuration | XML | Users, roles, locales | Import |
| Logical configuration | XML | Service profiles, VLANs, VSANs, pools, policies | Import |

**Preserve Identities** remains selected for all configuration and system configuration backups. An all configuration backup then keeps the identities taken from pools (vNIC MACs, vHBA WWPNs, WWNN, UUIDs) and the identities of chassis, FEXes and rack servers with user labels; a system configuration backup keeps only the chassis, FEX and rack server identities and user labels. Selected for a logical configuration backup, it keeps the pool identities.

A full state backup restores only a system on the same version (same release train), with that version's bundles still present. Backups go to **SCP** or **SFTP** (FTP or TFTP raise an insecure-configuration fault). From 4.2(3d), a **Password Encryption Key** must be set before any backup or import; from 6.0(2b), 6454, 64108 and 6536 domains also need a primary (AES) encryption key. Backups are created in Admin > All > General tab > Backup Configuration; rerunning one with the same file name overwrites the file.

**Import** loads an XML file while the system runs, in one of two actions:

- **Merge**: the file is compared with the current configuration, and the file wins on conflicts.
- **Replace**: each object in the file overwrites the matching object.

An import can still reboot a server whose vNIC changes. It cannot go from a higher release to a lower one and cannot be scheduled.

> **Exam tip.** Restore means full state and initial setup; import means XML on a running system. A question that restores a domain "from the all configuration file" describes an import, not a restore.

<!-- section: scheduled-backup-restore | objectives: 2.5.1 -->
## Scheduled backups and restoring a fabric interconnect

Two policies under Admin > All > **Backup and Export Policy** tab automate backups to a remote server, each with a **Schedule** field:

- **Full State Backup Policy**: periodic full state backups.
- **All Configuration Export Policy**: periodic all configuration exports.

A **Backup/Export Config Reminder** (1 to 365 days) sits on the same tab.

**Restoring** a full state backup happens during the **initial setup** of an interconnect:

1. Connect to the console and power on the fabric interconnect.
2. At the installation method prompt, enter `gui` and open the displayed link.
3. Choose **Express Setup**, then **Restore From Backup**.
4. Give the protocol (SCP or SFTP), server address, credentials and the full name of the full state file.

Restore on the interconnect that was **primary** when the backup was taken, to avoid VSAN or VLAN problems. In a cluster you do not restore the secondary: when it reboots, it synchronizes its configuration from the primary.

<!-- section: ucs-traffic-monitoring | objectives: 2.6.1 -->
## Traffic monitoring (SPAN and ERSPAN) in UCS Manager

UCS Manager calls SPAN **traffic monitoring**. The destination decides the session type:

| Session | Sources | Destination |
| --- | --- | --- |
| Ethernet | Uplink Ethernet port, Ethernet or uplink port channel, VLAN, service profile vNIC or vHBA, FCoE port, unified uplink, VSAN | An **unconfigured** Ethernet port |
| Fibre Channel | FC uplink port, FC or SAN port channel, VSAN, service profile vHBA, FC storage port | On 6400, 6500 and 6600 interconnects, an unconfigured **Ethernet** port, where the FC traffic arrives encapsulated (the guides disagree on whether an FC uplink port can serve as destination on other models) |

- All sources must be on the **same fabric interconnect** as the destination, so a session monitors **one fabric**. To follow a vNIC through a fabric failover, build two sessions, one per fabric, with two analyzers.
- A session is **disabled** when created and must be enabled.
- Up to **16 sessions** can be stored, and only a few can be active at the same time. The GUI guide says four, with a bidirectional session counting as two (two bidirectional or three mixed sessions); the CLI guide counts directions differently from 4.3(4a). Disable the sessions you do not use.
- A vNIC can be monitored in the **receive** direction only. A vHBA can be the source of an Ethernet session or of an FC session, not both.
- From UCS Manager 4.3(4a), a session can be **ERSPAN** (GRE toward an IP destination, through an origin interface with an IP address on each interconnect). The type cannot change after creation, and packet truncation is disabled by default.

A session is created under `scope eth-traffic-mon` (or `fc-traffic-mon`), `scope fabric a`, with `create eth-mon-session` and `create dest-interface`; sources get `create mon-src` (under `scope vnic eth0` of a service profile, for example). Then the session is enabled:

```text
UCS-A# scope eth-traffic-mon
UCS-A /eth-traffic-mon # scope fabric a
UCS-A /eth-traffic-mon/fabric # scope eth-mon-session Monitor33
UCS-A /eth-traffic-mon/fabric/eth-mon-session # enable
UCS-A /eth-traffic-mon/fabric/eth-mon-session* # commit-buffer
UCS-A /eth-traffic-mon/fabric/eth-mon-session # show
Ether Traffic Monitoring Session:
Name       Admin State       Oper State   Oper State Reason
Monitor33  Enabled           Up           Active
```

> **Exam trap.** A session that captures nothing after a vNIC moved to fabric B is working as designed: its destination is on fabric A. Monitoring both fabrics needs two sessions.

<!-- section: intersight-monitoring | objectives: 2.6.1 -->
## Monitoring with Cisco Intersight

Intersight runs as **SaaS**, a **connected virtual appliance** or a **private (air-gapped) virtual appliance**. A UCS Manager domain connects through its **device connector** (Admin > All > Device Connector), is claimed with its **device ID** and **claim code**, and runs in **Read-only** mode (the domain cannot be configured through Intersight, which still manages and monitors it: inventory and alarms keep flowing) or **Allow Control** mode (full configuration through Intersight). **Intersight Managed Mode (IMM)** is chosen instead at the initial setup of the interconnects; switching modes erases the configuration. UCS Manager needs the Intersight connection and licenses for M7 and M8 servers.

**Alarms.** Intersight turns endpoint faults into alarms:

| Intersight severity | UCS faults |
| --- | --- |
| Critical | Critical and major |
| Warning | Minor and warning |
| Informational | Informational |
| Cleared | Fault deleted at the endpoint |

Acknowledging an alarm (Account Administrator) does not change its severity or the endpoint fault. Cleared alarms stay 30 days. **Alarm suppression** mutes a server during maintenance. Endpoints need firmware 4.1(3) or later; flapping and FSM faults are not inventoried.

**License tiers.** From the M7 generation, a server needs at least **Essentials**:

| Tier | Monitoring features (data sheet examples) |
| --- | --- |
| Essentials | Health, inventory, firmware, dashboards; telemetry every 10 minutes, 90 days kept; security advisories and field notices; HCL alerts; proactive RMA; log upload to TAC |
| Advantage | Essentials plus telemetry every minute, two years kept, enriched topology, ServiceNow integration, workflows |

**Proactive RMA** (opt-out) opens a TAC case and an RMA with no human interaction for supported failures (memory, drives, fans) on devices under contract; not on a private virtual appliance.

<!-- section: key-points -->
## Key points

- Bundles: infrastructure, B-Series blade, C-Series UCS-managed; standalone C-Series servers use the Host Upgrade Utility.
- Update writes the backup slot without a reboot; activate sets the startup version and reboots unless Set Startup Version Only is chosen. Interconnects and UCS Manager are only activated.
- Auto Install: infrastructure, then chassis, then servers. The subordinate interconnect reboots automatically; the primary waits for a user acknowledgment. Prepare for Firmware Install stages images in advance.
- Direct upgrade order: UCS Manager, IOMs (Set Startup Version Only), subordinate, primary. Direct server upgrades only on unassociated servers.
- A host firmware package change reboots every associated server at once unless the maintenance policy is user ack or a maintenance window; with user ack alone, a manual reboot does not apply it (On Next Boot changes that, for reboots that go through BIOS POST).
- Full state backups (binary) are restored through initial setup on the same version; XML backups (all, system, logical configuration) are imported with Merge or Replace. Use SCP or SFTP and set the encryption keys.
- UCS traffic monitoring: one fabric per session, disabled when created, up to 16 stored and only a few active, vNIC receive direction only, ERSPAN from 4.3(4a).
- Intersight: device connector and claim code; critical and major faults become Critical alarms; Essentials is required from M7.
