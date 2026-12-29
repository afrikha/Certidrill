A remote action (the documentation says *device action*) is an order sent once to an enrolled device: synchronize, restart, erase, rotate a key, collect logs. Questions test three things: the action that keeps or removes the right data, the role that may run it, and whether it works in bulk. This chapter ends with device query and the Troubleshoot pane.

<!-- section: basic-actions | objectives: 2.4.1 -->
## Sync, restart, retire, wipe

Open **Devices > All devices**, select the device and choose the action in the toolbar. The device must be online to receive it. Follow the results in **Devices > Device actions**.

| Action | Company data | Personal data | Enrollment | Typical case |
| --- | --- | --- | --- | --- |
| Sync | Kept | Kept | Kept | Apply a new policy now |
| Restart | Kept | Kept | Kept | Finish an update |
| Retire | Removed | Kept | Removed | Personal device, employee leaves |
| Wipe | Removed | Removed, unless you keep the enrollment state (Windows) | Removed, unless you keep the enrollment state | Lost or stolen device, reuse |
| Fresh Start | Windows reinstalled without manufacturer apps | Optional | Kept if you retain user data | Clean a PC full of preinstalled apps |
| Autopilot Reset | Reapplied | Removed | Kept, with the Entra join | Give a PC to the next user |
| Delete | Runs Retire or Wipe, depending on the platform | Depends | Removed at once from the list | Clean the inventory |

**Retire** details that questions use:

- On Android, it exists for personally owned devices with a work profile, not for corporate-owned ones: use Wipe there.
- On Windows, Win32 apps installed by Intune and Microsoft 365 Apps **stay** on the PC.
- A Microsoft Entra joined PC is disconnected from Entra ID. Without a known local administrator account, nobody can sign in. Record the local password and the BitLocker recovery key first.

**Wipe** options on Windows:

- *Wipe device, but keep enrollment state and associated user account*: removes apps and settings, keeps the user data, the accounts, the join and the enrollment. Don't use it for a stolen PC.
- *Continue to wipe even if device loses power*: stops a thief from interrupting the wipe, but can leave the PC unable to start.

On a Mac, Wipe asks for a six-digit PIN. On Zebra devices, it removes company data only.

> **Exam trap.** Neither Retire nor Wipe removes the **Autopilot registration**, or the assignment of an Apple device in Apple Business Manager (now *Apple Business*). A PC that is sold must also be deregistered from Autopilot, otherwise it returns to your tenant at first start.

A tenant can run at most **500 wipes, 1,000 retires and 1,000 deletes per day**, counting single, bulk and Graph requests. If Multi Admin Approval protects these actions, a second administrator must approve them.

<!-- section: bulk-actions | objectives: 2.4.2 -->
## Bulk actions

**Devices > All devices > Bulk device actions** sends one action to up to **100 devices**. Choose the platform, the action, then the devices.

| Windows action | In bulk? |
| --- | --- |
| Sync, Restart, Rename | Yes |
| Retire, Wipe, Delete, Autopilot Reset | Yes |
| Collect diagnostics | Yes, **25** devices at most |
| BitLocker key rotation | No |
| Local administrator password rotation | No |
| Defender scans and security intelligence update | No, not in this list |

The **Active malware** and **Unhealthy endpoints** reports have their own bulk actions: Restart, Quick scan and Full scan, for up to 100 selected devices.

> **Exam trap.** To rotate keys on 60 PCs, *Bulk device actions* is not the answer. Use a policy that rotates automatically, or a script that calls Microsoft Graph for each device.

The list of actions changes with the platform: Android has neither Sync nor Retire in bulk, and Apple devices add custom notifications. To target devices by a condition rather than by hand, run a query for multiple devices, add the results to a group, and assign a policy or a remediation to it.

<!-- section: defender-update | objectives: 2.4.3 -->
## Updating Defender security intelligence

Security intelligence (formerly *definitions* or *signatures*) tells Microsoft Defender Antivirus what to detect.

| Method | When |
| --- | --- |
| Remote action **Update Windows Defender security intelligence** | One device, now |
| **Endpoint security > All devices**, then the device | Same action, for a security administrator |
| Antivirus policy with an update interval and sources | The whole fleet, permanently |
| Microsoft Graph | Automation |

```text
POST https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/{managedDeviceId}/windowsDefenderUpdateSignatures
```

> **Exam trap.** The update action **doesn't start a scan**. *Quick scan* and *Full scan* are separate actions. After an alert, update first, then scan.

Built-in roles *Help Desk Operator* and *Endpoint Security Manager* can start scans.

<!-- section: bitlocker-rotation | objectives: 2.4.4 -->
## Rotating BitLocker recovery keys

Use **BitLocker key rotation** after a recovery key was read to a user over the phone. The device creates a new recovery password for the operating system drive and saves it to Microsoft Entra ID.

The action works only if the BitLocker policy was prepared:

| Policy setting | Required value |
| --- | --- |
| Client-driven recovery password rotation | Enabled for Entra joined devices, or for Entra joined and hybrid joined devices |
| Save BitLocker recovery information to Microsoft Entra ID | Enabled |
| Store recovery information in Microsoft Entra ID before enabling BitLocker | Required |

With client-driven rotation, the device also changes its recovery password by itself after it was used. The device must be online. *Help Desk Operator* and *Endpoint Security Manager* have the permission **Remote tasks > Rotate BitLockerKeys**.

> **Exam tip.** The rotation fails on hybrid joined PCs only? Look at the first setting: it was enabled for Entra joined devices, not for both join types.

On macOS, the equivalent is the rotation of the FileVault recovery key.

<!-- section: laps-rotation | objectives: 2.4.5 -->
## Rotating local administrator passwords

Windows LAPS keeps one random password per device for one local administrator account. **Rotate Local admin password** changes it immediately.

Prerequisites, in order:

1. Enable LAPS in the Microsoft Entra ID device settings (required for Entra joined devices, not for hybrid joined ones).
2. Assign a LAPS policy (Endpoint security > Account protection) to **device groups**, with **Microsoft Entra ID** as the backup directory.
3. Check that the device is corporate-owned, joined or hybrid joined, and online.

The action resets the schedule. With a 30-day password age, a manual rotation on March 10 moves the next automatic one to April 9.

| Task | Who can do it |
| --- | --- |
| Rotate the password | A **custom Intune role** with *Remote tasks > Rotate Local Admin Password*, plus read access to devices and organization |
| Read the password | Cloud Device Administrator or Intune Administrator |

> **Exam trap.** No built-in role includes the rotation permission, not even Intune Administrator according to the documentation. For least privilege, the answer is a custom role.

<!-- section: device-query | objectives: 2.4.6 -->
## Device query with KQL

Device query is part of Intune Advanced Analytics. Two versions exist:

| Point | Single device | Multiple devices |
| --- | --- | --- |
| Where | The device, then **Monitor > Device query** | **Devices > Device query** |
| Data | Read live on the device | Inventory already collected |
| Devices | Corporate-owned Windows, joined or hybrid joined, online | Corporate-owned Windows, Android Enterprise, Apple devices |
| Prerequisite | Windows push notifications allowed | On Windows, a **properties catalog** policy that collects the data |
| Entities | Includes live ones: `Process`, `WindowsService`, `WindowsEvent`, `WindowsRegistry` | Inventory only |
| Limits | 15 queries per minute, 2,048 characters, 128 KB of results | Export up to 50,000 rows |

A query starts with an **entity**, then each `|` passes the result to an operator. Which processes use the most memory on this PC?

```kusto
Process
| project ProcessName, ProcessId, WorkingSetSizeBytes
| top 10 by WorkingSetSizeBytes desc
```

Which automatic services aren't running?

```kusto
WindowsService
| where StartMode == 'AUTO_START' and State != 'RUNNING'
| project ServiceName, DisplayName, State
```

Across the fleet, how many devices run each version of the operating system?

```kusto
OsVersion | summarize DevicesCount = count() by OsVersion
```

| Operator | Effect |
| --- | --- |
| `where` | Keeps the rows that match |
| `project` | Chooses the columns |
| `summarize` | Groups and aggregates, with `count()` for example |
| `order by`, `top`, `take` | Sorts; keeps the first rows of a sort; keeps any rows up to a number |
| `join` | Combines two entities |

Only a subset of KQL is supported. For one device, the permission is **Managed devices > Query**; for multiple devices, the Help Desk Operator role is enough, or a custom role that can read the organization and the managed devices. From a single-device query, you can start a remote action at once; from a multiple-device query, you can add all the results to a group.

> **Exam trap.** "Is the service running **right now**?" means the single-device query. The multiple-device query answers from inventory and doesn't know processes or events.

<!-- section: diagnostics | objectives: 2.4.7 -->
## Diagnostics and the Troubleshoot pane

**Collect diagnostics** gathers logs, registry keys and command results from a Windows device without disturbing the user. Download the archive from the device, in **Monitor > Device diagnostics**.

| Fact | Value |
| --- | --- |
| Devices | Corporate-owned Windows, HoloLens |
| Retention | 28 days, 10 collections per device at most |
| Bulk | 25 devices |
| Autopilot failure | Automatic capture, if enabled in **Tenant administration > Device diagnostics** |
| Roles | Help Desk Operator, School Administrator |

An unenrolled phone with protected apps has no device object to open. Start from the **user**.

**Troubleshooting + support > Troubleshoot** is the user view for the help desk. Select a user, then read the tabs:

| Tab | Question it answers |
| --- | --- |
| Summary, Devices | Which devices, and are they compliant? |
| Groups, Policy | Which assignments reach this user, and which failed? |
| Applications | Which app installations failed? |
| App protection policy | Did the app check in; collect the app's diagnostics |
| Enrollment restrictions | Why can't the user enroll a device? |
| Diagnostics | Which archives exist for the user's devices? |

The *Help Desk Operator* role is enough for this pane, so the support team doesn't need Intune Administrator.

> **Exam tip.** A question that starts with a **device name** leads to Collect diagnostics. One that starts with a **user** who has several problems leads to Troubleshoot.

<!-- section: key-points -->
## Key points

- Retire keeps personal data, Wipe doesn't; Autopilot Reset keeps the join and the enrollment.
- Autopilot registration survives a wipe: deregister the device before it leaves the company.
- Bulk: 100 devices, or 25 for diagnostics; no key or password rotation.
- Updating Defender security intelligence doesn't scan.
- BitLocker rotation depends on client-driven rotation and backup to Entra ID.
- LAPS rotation needs a custom role and restarts the password age.
- Single-device query is live; multiple-device query uses inventory from the properties catalog.
- Diagnostics are kept for 28 days; Troubleshoot starts from the user.

Read more: [device actions](https://learn.microsoft.com/en-us/intune/device-management/actions/), [device query](https://learn.microsoft.com/en-us/intune/advanced-analytics/device-query), [collect diagnostics](https://learn.microsoft.com/en-us/intune/device-management/actions/collect-diagnostics), [Troubleshoot pane](https://learn.microsoft.com/en-us/intune/fundamentals/it-pro-support/help-desk-operators).
