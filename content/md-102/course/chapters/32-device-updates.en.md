Update questions give a fleet, an update to deliver or hold back, and a deadline, then ask which policy does it. On Windows, four policy types share the work and are easy to confuse. This chapter covers them, then Windows Autopatch and hotpatch, Apple and Android updates, Delivery Optimization and the reports.

<!-- section: planning | objectives: 3.2.1 -->
## Planning updates

Intune stores the policies and their assignments, not the updates: devices download from Windows Update, from Apple or from the Android manufacturer.

| Requirement | Tool |
| --- | --- |
| Defer updates, set deadlines, restarts and active hours on Windows | Update ring |
| Keep Windows devices on version 25H2, or move them to it | Feature update policy |
| Install this month's security fix within a day | Expedite policy |
| Install security fixes without a restart | Quality update policy with hotpatch |
| Approve drivers before installation | Driver update policy |
| Let Microsoft orchestrate the rings | Windows Autopatch groups |
| Update iPhones, iPads and Macs | Settings catalog, declarative device management |
| Update Android devices | Device restrictions profile, or FOTA |
| Refuse outdated systems | Compliance policy (minimum OS version) with Conditional Access |

Feature, quality and driver update policies have more prerequisites than rings:

- The device is Microsoft Entra joined or hybrid joined **and** enrolled in Intune. A Microsoft Entra **registered** device supports update rings only.
- Windows Pro, Enterprise or Education, with a license that includes Windows Autopatch.
- Diagnostic data set to at least *Required*, and the Microsoft Account Sign-In Assistant service (`wlidsvc`) able to run.
- LTSC editions get no feature update policy: use update rings.

Before moving to a new Windows version, open the **Windows feature update device readiness report**: it sorts devices by risk (low, medium, high, replace device); the compatibility risks report names the apps and drivers concerned.

Roll out in waves: a test group, a pilot that represents every department and hardware model, then everyone. The **Policy and Profile Manager** role is enough to create the policies.

<!-- section: update-rings | objectives: 3.2.2 -->
## Update rings

An update ring sets **when** and **how** a device installs what Windows Update offers.

| Setting | Range |
| --- | --- |
| Quality update deferral | 0 to 30 days |
| Feature update deferral | 0 to 365 days |
| Deadline before forced installation | 0 to 30 days |
| Grace period before the forced restart | 0 to 7 days |
| Feature update uninstall period | 2 to 60 days |

A ring also sets active hours, notifications, Microsoft product updates, Windows drivers (Allow or Block), preview builds and the upgrade of Windows 10 devices to Windows 11. Assign rings to device groups, and give each device only one ring.

| Action on a ring | Effect |
| --- | --- |
| Pause | Stops feature or quality updates for 35 days |
| Extend | Resets the pause to 35 days |
| Resume | Ends the pause |
| Uninstall | Removes the latest feature or quality update; devices restart, and that update type is paused |
| Delete | Removes the ring; devices keep the settings already applied |

> **Exam trap.** A pause isn't permanent: after 35 days, updates start again. To hold devices on a Windows version for months, use a feature update policy.

<!-- section: feature-quality-policies | objectives: 3.2.2 -->
## Feature, quality, expedite and driver policies

A **feature update policy** names one Windows version. Devices move to it, then **stay** there until you change or remove the policy, whatever Microsoft releases. It never downgrades a device that already runs a later version.

- Set the ring's feature update deferral to **0** and don't pause it: the ring and the policy apply together. The ring still controls deadlines and restarts.
- Availability: as soon as possible, on a date, or **gradually** between two dates, in groups of at least 100 devices.
- The update can be *required* or *optional*.
- If two policies target a device, the later version wins.

An **expedite policy** installs one chosen quality update as fast as possible. It ignores the ring's deferral and can force the restart after 0, 1 or 2 days. It doesn't change how later updates install: those follow the ring again.

A **quality update policy** isn't needed to receive monthly updates. Its main use is to allow hotpatch.

A **driver update policy** approves drivers manually, or approves recommended drivers automatically after a delay of 0 to 30 days. The approval method can't be changed after creation. Give a device only one driver policy, and check that its ring allows Windows drivers.

> **Exam trap.** "Install the security update today on all devices, without changing the rings" means an expedite policy, not a deferral of 0. "Stay on 24H2" means a feature update policy, not a longer deferral.

<!-- section: autopatch | objectives: 3.2.3 -->
## Windows Autopatch

Windows Autopatch creates and orchestrates the rings for you. It covers Windows quality and feature updates, drivers, Microsoft 365 Apps, Microsoft Edge and Teams.

| Prerequisite | Value |
| --- | --- |
| License | Microsoft 365 Business Premium, or an eligible A3, E3, F3 or higher plan |
| Identity and management | Microsoft Entra ID P1 and Intune, or co-management with the update and configuration workloads moved to Intune |
| Devices | Corporate-owned, checked in with Intune in the last 28 days; personal devices are excluded |

To start, create an **Autopatch group**:

1. Go to **Tenant administration** > **Windows Autopatch** > **Autopatch groups** and create a group.
2. Define the deployment rings, up to 15. **Test** and **Last** always exist.
3. Add Microsoft Entra **device** groups. Autopatch spreads their devices across the rings by percentage, or you assign a group to a ring directly.
4. Choose the update types and the release settings, then create.

Autopatch creates the matching Intune policies and Entra groups itself; don't edit them by hand. Devices are registered from the group membership; the **Autopatch groups membership report** shows the devices that aren't ready or aren't registered.

> **Exam trap.** Autopatch groups accept device groups, not user groups. A device that belongs to two Autopatch groups is in conflict, and you must resolve the overlap yourself.

<!-- section: hotpatch | objectives: 3.2.3 -->
## Hotpatch

Hotpatch updates patch running code in memory, so the security fix is effective without a restart.

| Month | Update | Restart |
| --- | --- | --- |
| January, April, July, October | Baseline (cumulative update) | Yes |
| The eight other months | Hotpatch | No |

Requirements: Windows 11 24H2 or later, an eligible license (for example Windows Enterprise E3 or E5, Microsoft 365 F3, Business Premium), **virtualization-based security (VBS)** turned on, and the latest baseline installed. Arm64 devices must also disable CHPE binaries.

Hotpatch is on by default for eligible devices. Two controls exist:

- The tenant setting, for devices without a quality update policy.
- **When available, apply without restarting the device ("hotpatch")**, in a quality update policy. It wins over the tenant setting.

An ineligible device isn't left without protection: it receives the normal cumulative update and restarts. Hotpatch doesn't change the deferrals or deadlines of the rings. To undo a hotpatch, uninstall it, then install the standard cumulative update: automatic rollback doesn't exist.

> **Exam tip.** Hotpatch reduces restarts to four a year; it doesn't remove them. If devices restart every month, check VBS, the Windows version, the license and the latest baseline.

<!-- section: apple-updates | objectives: 3.2.4 -->
## iOS/iPadOS and macOS updates

Use the **settings catalog**, category **Declarative Device Management (DDM)**. It requires iOS/iPadOS 17 or macOS 14 and later. The older MDM update policies are deprecated and Apple has removed their commands in version 27.

| Requirement | Settings |
| --- | --- |
| Install a precise version before a date | **Software Update**: target OS version, target date and time |
| Always install the latest version a few days after release | **Software Update Enforce Latest**: delay in days, install time |
| Hide new versions for a while, set automatic downloads, limit who can install | **Software Update Settings** |

The target time is the device's **local** time. Users are notified and can install earlier; at the deadline, the device installs the update. If it was off, it installs it soon after it starts again.

> **Exam trap.** *Succeeded* on this policy means that the device received the declaration, not that it installed the update. Check the OS version in the Apple update reports.

When devices move past the target version, the old policy reports an error, because it now asks for a downgrade. Remove it or raise the version.

<!-- section: android-updates | objectives: 3.2.5 -->
## Android updates

For fully managed, dedicated and corporate-owned work profile devices, create a **Device restrictions** profile and set **System update** (General category):

| Value | Behavior |
| --- | --- |
| Device default | The manufacturer's behavior |
| Automatic | Installs without user interaction |
| Postponed | Waits 30 days, then prompts the user |
| Maintenance window | Installs during a daily time slot; suited to kiosks |

**Freeze periods** block system updates on chosen dates, for example during year-end sales.

These settings don't let you pick a firmware version. For that, use **firmware over-the-air (FOTA)**, through a manufacturer service:

| Devices | Solution |
| --- | --- |
| Zebra | Zebra LifeGuard Over-the-Air, connector in **Tenant administration** > **Connectors and tokens** > **Firmware over-the-air update** |
| Samsung | Samsung Knox E-FOTA, with its own license |

Zebra LifeGuard supports fully managed and dedicated devices and requires Intune Plan 2 or an equivalent subscription. Both solutions need the manufacturer's apps deployed as **Required** and the connector configured before the first deployment.

> **Exam trap.** On a personally owned work profile, Intune can't control system updates. Require a minimum OS version or security patch level in a compliance policy instead.

<!-- section: delivery-optimization | objectives: 3.2.6 -->
## Delivery Optimization

Delivery Optimization lets Windows devices share downloaded content with each other: Windows updates, Store apps, Intune Win32 apps and Microsoft 365 Apps. In Intune, configure it with the **Delivery Optimization** template or the settings catalog, not with the update ring.

| Download mode | Peers |
| --- | --- |
| HTTP Only (0) | None |
| LAN (1), the default | Devices behind the same public IP address; on Windows 11, only those of the same subnet by default |
| Group (2) | Devices of the same group: AD site, domain, Entra tenant or a chosen GUID |
| Internet (3) | Any device on the internet |
| Simple (99) | None, without the cloud service, for closed networks |
| Bypass (100) | Deprecated in Windows 11: don't use it |

| Situation | Setting |
| --- | --- |
| Several branches share one internet exit | Group mode, with the AD site as group ID source, or restrict peers to the subnet |
| No peer-to-peer at all | HTTP Only |
| Downloads saturate the link during office hours | Bandwidth limits by business hours |
| Cache content on a local server | Microsoft Connected Cache, cache server host name |

By default, content stays in the cache for three days, files under 50 MB aren't shared, and devices on a VPN don't share. The [settings reference](https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization-reference) lists every default value.

```powershell
# Bytes from peers, from HTTP and from the cache server for current jobs
Get-DeliveryOptimizationStatus
# Overall performance summary of the device
Get-DeliveryOptimizationPerfSnap
```

<!-- section: monitoring | objectives: 3.2.7 -->
## Monitoring updates

| Question | Where to look |
| --- | --- |
| Did the ring's settings apply? | The ring > device and per-setting status |
| Where is each device in the move to 25H2? | **Reports** > **Windows updates** > Windows Feature Update Report |
| Why did a feature update fail? | **Devices** > **Monitor** > Feature update failures |
| Which quality update does each device run? | Windows Update Distribution Report |
| Which devices received a hotpatch? | **Reports** > **Windows quality updates** > Hotpatch quality updates report |
| Which iPhones and Macs failed? | **Devices** > **Monitor** > Apple software update failures |

The feature update report combines data from the update service and from the devices. For the device part, turn on the use of Windows diagnostic data, off by default (**Tenant administration** > **Connectors and tokens** > **Windows data**). Without it, the report is incomplete.

> **Exam trap.** *Succeeded* on a ring means that the settings were applied, not that updates are installed. For installed updates, use the update reports.

A safeguard hold also explains a missing offer: Microsoft withholds a feature update from devices with a known compatibility problem. Fix the driver or app rather than force the update.

<!-- section: key-points -->
## Key points

- Ring = deferrals, deadlines, restarts. Feature policy = one Windows version. Expedite = one urgent fix. Driver policy = driver approval.
- A pause lasts 35 days; a feature update policy holds a version until you change it.
- With a feature update policy, set the ring's feature deferral to 0.
- Autopatch groups: device groups, Test and Last rings always present, up to 15 rings.
- Hotpatch: Windows 11 24H2, VBS, eligible license, and still four restarts a year.
- Apple: settings catalog and DDM; Android: System update setting, or FOTA for a precise firmware.
- Delivery Optimization: LAN by default, Group to follow sites, HTTP Only to stop sharing.
