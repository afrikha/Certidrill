Topic 2.4 asks why a VIC adapter or a firmware version does not fit the rest of the server, topic 2.5 why a UCS firmware upgrade stops, fails or changes nothing. Three versions must agree on each server: the UCS firmware, the adapter firmware and the operating system driver. This chapter uses the UCS Manager words and gives the Intersight Managed Mode (IMM) equivalent. I/O modules and fabric interconnects are in chapter 22, upgrades of switches, ACI and MDS in chapter 51.

<!-- section: vic-faults | objectives: 2.4.1 -->
## VIC adapters: what the fault says

**Normal state.** The VIC (virtual interface card) is discovered with the server, its adapter uplinks to both fabrics are up, and the vNICs and vHBAs of the profile appear on it. When it fails, the fault says whether UCS Manager sees the card, recognizes it and reaches it ([UCS Manager fault reference 4.3](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html)).

| Fault text | Meaning | Check, then fix |
| --- | --- | --- |
| "Adapter ... in server ... has unidentified FRU." (F0200, major) | A card is present, but its model, vendor or revision is not recognized | Check that the adapter is supported; update the **capability catalog** |
| "Adapter ... in server ... presence: ..." (F0203, warning) | No adapter in the slot, or no communication with it | Check that the card is seated and runs the recommended firmware |
| "Adapter ... is unreachable" (F0206, info) | Known card that does not answer: server power, I/O module, or adapter firmware or hardware | Read the POST results and compare the power state with the physical server |
| "Adapter uplink interface ... link state: ..." (F0209, major) | The network side of the adapter has no valid link to a fabric interconnect | Check the connection of the adapter and its firmware |
| "Adapter ... host interface ... link state: ..." (F0207, major) | The vNIC or vHBA side is down: all uplinks failed in end-host mode, or the server port it is pinned to failed | Follow the pinning (chapter 25); do not replace the card |

Some combinations are not supported, according to the [Intersight Managed Mode support page](https://intersight.com/help/saas/supported_systems/Intersight_Managed_Mode):

| Hardware found | Deciding fact |
| --- | --- |
| VIC 1400 series card in a C-Series or X-Series M7 server | M7 servers support only VIC 15000 series adapters |
| UCSX-ME-V5Q50G mezzanine card in an X210c | Needs the VIC 15000 bridge connector and the UCSX-ML-V5Q50G mLOM; it is not supported with the UCSX-ML-V5D200G mLOM |
| VIC 1400 series mLOM with a VIC 15000 series PCIe card in a C-Series M6 server | Combination not supported |

**Order matters.** The same page tells you to upgrade the server to a release that supports the VIC *before* you install the card. If the card went in first and the server was upgraded later, the server needs an **A/C power cycle** to enable the adapter.

In IMM, the warning "Adapter slot 2, configured in the policy, is not present in the server" on a LAN or SAN connectivity policy is no hardware fault: the policy does not match the server. Rediscover the server, or assign the profile to a compatible one.

> **Exam trap.** "Unidentified FRU" is about support and the catalog; "unreachable" is about power, the I/O module or the adapter itself.

<!-- section: driver-hcl | objectives: 2.4.1, 2.4.2 -->
## Firmware and driver interoperability

**Normal state.** The driver version in the operating system is the one that the UCS Hardware and Software Compatibility tool lists for this server, adapter, UCS firmware and OS. Cisco's [driver note](https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-manager/116349-technote-product-00.html) warns that another version can cause network outages, and asks to update drivers after a UCS firmware upgrade and after a major OS upgrade.

The drivers are **enic** (Ethernet) and **fnic** (Fibre Channel); their native versions on recent ESXi releases are **nenic** and **nfnic**.

| Where | Command | What it proves |
| --- | --- | --- |
| ESXi | `esxcli network nic get -n vmnic2` | Driver and version behind one vmnic |
| ESXi | `esxcli software vib list` | Installed nfnic and nenic packages |
| Linux | `cat /sys/module/enic/version` | Driver loaded in the **running** kernel |
| Linux | `modinfo enic` | Driver on disk, loaded at the **next reboot** |

If the two Linux values differ, the new driver waits for a reboot.

**Intersight HCL status.** Intersight compares each server with the Hardware Compatibility List ([status definitions](https://intersight.com/help/saas/resources/compliance_with_hcl); Essentials license or higher):

| Status | Meaning | Next action |
| --- | --- | --- |
| **Validated** | The whole combination is in the database | Look for another cause |
| **Not Listed** | The combination is not tested, or not found | Open the HCL tab and find the component that fails |
| **Incomplete** | Data is missing: unsupported server or firmware, or an OS without **UCS Tools** or the **OS Discovery Tool** | Install the tool; do not change the driver yet |
| **Not Evaluated** | The server model has no HCL support | Use the compatibility tool by hand |

The evaluation runs in a fixed order: **server hardware** (model, CPU, server firmware), then **server software** (OS vendor and version), then **adapters** (model, firmware, driver protocol and version). Each step needs the previous one to be Validated.

A driver *newer* than the recommended one also gives **Not Listed**. **Get Recommended Drivers** shows both versions.

> **Exam trap.** Incomplete means that data is missing; only Not Listed points at a component or a version.

<!-- section: update-activate | objectives: 2.4.2, 2.5.1 -->
## The new version is not running

**Normal state.** An update writes the image to the backup slot, an activation makes it the startup image, and a reboot of the endpoint runs it. The status fields tell which step is missing:

```text
UCS-A# scope adapter 1/3/1
UCS-A /chassis/server/adapter # show firmware
Adapter 1:
    Running-Vers: 4.2(3.13)
    Update-Status: Ready
    Activate-Status: Pending Next Boot
```

Here the update is finished and the activation waits for a server reboot.

| Evidence | Cause | Fix |
| --- | --- | --- |
| **Update-Status: Updating** | The image is still being copied | Wait; do not remove the hardware |
| **Activate-Status: Pending Next Boot** | Activated with *set startup only*, or no reboot since | Reboot the server in its maintenance window |
| "Activation failed and Activate Status set to failed." (F0856) | Activation failed, or the running image is not the startup image | Read the error in the **FSM** tab of the endpoint |
| "unable to boot the startup image. End point booted with backup image" (F0471) | Startup image corrupted or invalid | Download the image again and update the startup version |
| "backup image is unusable" (F0470) | Bad image in the backup slot | Download another copy and update the backup version |
| "... image with vendor ..., model ... and version ... is deleted" (F0436) | A host firmware package points to an image that is no longer there | Download the bundle again |
| Host firmware package changed, servers unchanged | The maintenance policy is **User Ack**: the change waits in **Pending Activities** | Acknowledge each server there |
| Direct activation with *set startup only* refused on a server | The adapter is in the server's **host firmware package**, which decides | Change the package, not the endpoint |

The opposite symptom, "all servers rebooted when I saved the package", means that no User Ack or maintenance window protected them.

> **Exam trap.** The fault F0471 comes with a server that *works*: it runs the backup image. The version is wrong, not the hardware.

<!-- section: auto-install-failures | objectives: 2.5.1 -->
## Infrastructure and server upgrades that stop

**Normal state.** *Install Infrastructure Firmware* upgrades UCS Manager, the I/O modules and the subordinate fabric interconnect, then waits for an acknowledgment before it reboots the primary. *Install Server Firmware* follows. The [6.0 prerequisites](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/m-guidelines-and-prerequisites.html) explain most stops:

| Symptom | Evidence | Cause and fix |
| --- | --- | --- |
| Auto Install does not proceed | Fault on the bootflash partition | More than 80 percent used: free space |
| Auto Install fails, with no hardware fault | Time differs between the fabric interconnects | Correct NTP, date and time zone |
| An endpoint refuses the upgrade | Its FSM failed after the maximum number of retries | Clear that failure first |
| Upgrade stopped after the subordinate rebooted | A pending reboot of the primary in **Pending Activities** | Not a failure: it waits indefinitely. Check the paths, then acknowledge |
| Install Server Firmware fails for the whole run | One server is inoperable or cannot take the version | Repair that server, or run without it |
| New server stays on an old version | It was added after the upgrade | Use the **Firmware Auto Sync Server** policy; it relies on the default host firmware package |
| UCS Manager reports "incompatible versions" (F0430, critical) | The subordinate runs another UCS Manager release than the primary | Upgrade the subordinate to the release of the primary |
| "IOM ... is auto upgrading firmware" (F0435) | Its version is incompatible with the fabric interconnect | Wait, then check that the fault clears |
| "Chassis controller in IOM ... firmware upgrade problem" (F0398) | The I/O module upgrade failed | Read its FSM tab; check the physical link |
| Backplane ports **Admin down** after a manual upgrade | **Admin Evac Mode** still On | Set it to Off: only Auto Install does it for you |
| Fabric interconnect at the `loader>` prompt | No working image was booted | Boot a kickstart image from bootflash or TFTP, then load the system image |

**Mixed bundles.** An infrastructure (A) bundle can run with *earlier* server (B or C) bundles, but only in the combinations of the [cross-version table](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/release/notes/b_cross-version-fw-support.html), which depend on the fabric interconnect model. The older server firmware must also support the features configured in the domain.

**Worked case.** An infrastructure upgrade "has been stuck for two hours". Fabric interconnect B, the subordinate, runs the new version; A, the primary, runs the old one. No FSM has failed, both fabric interconnects show Ready **Yes** and State **Up**, and Pending Activities lists a reboot of A. A full bootflash or a failed activation would leave a fault. The upgrade only waits for its acknowledgment. Before you give it, compare the counts taken before the upgrade on B: active interfaces, MAC addresses and `show npv flogi-table` entries. If logins are missing on B, the reboot of A would cut the only path.

<!-- section: imm-upgrades | objectives: 2.5.1, 2.4.2 -->
## Intersight upgrades, and a driver case

In IMM, the domain is upgraded from Intersight, and a **firmware policy** (server models plus bundle version) in the server profile plays the role of the host firmware package. Changing a policy in a deployed profile makes the profile **Inconsistent** until you deploy it again. A fabric interconnect upgrade also waits for a **Continue** before each one reboots.

When Intersight reports that a firmware upgrade is unsuccessful, its [troubleshooting page](https://intersight.com/help/saas/troubleshooting) lists these checks:

- the device connector is in **Allow Control** access mode (chapter 52);
- the firewall lets the endpoint reach the Cisco download hosts or the local repository, and no other upgrade is running;
- the fabric interconnect has enough free space: 90 percent in `/var/tmp`, 30 percent in `/mnt/pss`, 20 percent in `/var/sysmgr` and `/bootflash`. Old bundles are listed with `list-firmware-cache` and deleted with `clear-firmware-cache` and the identifier, on **both** fabric interconnects.

**Worked case.** After a server firmware upgrade, ESXi hosts lose some SAN paths under load. HCL status was Validated and is now Not Listed. In the HCL tab, server hardware and server software are Validated; the VIC line fails, and **Get Recommended Drivers** shows a current nfnic version different from the recommended one. The server firmware and the ESXi version are excluded: their steps are Validated. Missing UCS Tools would give Incomplete. The cause is the old nfnic driver with the new adapter firmware. Put the host in maintenance mode, install the recommended driver and reboot.

<!-- section: key-points -->
## Key points

- Adapter faults: unidentified FRU is a support or catalog problem; a host interface down is a pinning or uplink problem.
- Install a VIC only after the server runs a release that supports it; otherwise an A/C power cycle is needed after the upgrade.
- HCL order: hardware, software, adapter.
- Pending Next Boot needs a reboot; F0856 needs the FSM tab; F0471 means that the backup image is running.
- Auto Install waits indefinitely for the acknowledgment of the primary, and does not proceed above 80 percent of bootflash.
- IMM: Allow Control, free space on both fabric interconnects, and an Inconsistent profile to deploy again.
