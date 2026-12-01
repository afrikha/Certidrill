Google endpoint management is how a Workspace administrator controls the phones and tablets that sync work data. The exam tests three decisions: which management level fits the organization (basic, advanced or a third-party tool), which policies each level can enforce, and how to keep an inventory of personal and company-owned devices and remove work data when someone leaves. Every setting lives under **Devices > Mobile & endpoints** in the Admin console and needs the Mobile Device Management administrator privilege.

<!-- section: management-levels | objectives: 5.1.1 -->
## Basic, advanced or third-party management

The level is chosen in **Devices > Mobile & endpoints > Settings > Universal > General > Mobile management**, per organizational unit (**Override** to set a child OU, **Inherit** to return to the parent's value). **Basic** management is on by default. **Advanced** applies advanced management to all supported mobile devices; **Custom** lets you choose advanced management per platform (for example advanced for Android, basic for iOS).

| Capability | Basic | Advanced |
| --- | --- | --- |
| Agentless (no app required on the device) | Yes | No: the device is enrolled through prompts |
| Device inventory, mobile reports, device audits and alerts | Yes | Yes |
| Basic passcode enforcement (screen lock) | Yes | Yes |
| Standard and strong passcode enforcement | No | Yes |
| Remote **account** wipe | Yes | Yes |
| Remote **device** wipe | No | Yes |
| Block and unblock devices | Yes | Yes |
| Hijacking protection | Yes | Yes |
| Device management rules (Frontline Standard/Plus, Enterprise Standard/Plus, Education Standard/Plus, Cloud Identity Premium) | Yes | Yes |
| Android app management | Yes | Yes |
| iOS app management | No | Yes |
| Device approvals (admin must approve before sync) | No | Yes |
| Android work profiles | No | Yes |
| Security policies | No | Yes |
| Company-owned Android and iOS devices, bulk enrollment, certificates | No | Yes |
| Managed apps and security details in reports | No | Yes |

Choose by requirement:

| Requirement in the stem | Answer |
| --- | --- |
| Personal phones, minimal friction, only a screen lock and the ability to remove the work account | Basic |
| Strong passcodes, device approvals, a work profile that separates work apps on Android, or full device wipe | Advanced |
| Manage iOS apps (distribute or remove managed apps) | Advanced (Custom if only iOS needs it) |
| Company-owned devices with factory-reset wipe and inventory by serial number | Advanced |
| Organization already standardizes on another MDM/EMM for all its devices, or needs controls Google endpoint management doesn't offer | Third-party solution through the partner integrations, Google set to the level that does not conflict |
| Edition is Business Starter, Business Standard, Education Fundamentals, Essentials or Cloud Identity Free | Only basic is available: upgrade the edition (or the user's license) for advanced |

Prerequisites of advanced management: the devices must support it, iPhones and iPads need an **Apple push certificate** (renewed every year; without it, Advanced and the iOS part of Custom can't be selected), each device can have only one Google Account under advanced management, and the user's license must include advanced management, otherwise only the basic settings apply to that user.

> **Exam trap.** Basic management already gives a remote **account** wipe, a device list, Android app management, hijacking protection, block/unblock and (in the editions that include them) device management rules and device audits and alerts. Choosing advanced "to be able to remove corporate email from a lost phone" is over-engineering; advanced is needed for a **device** wipe, strong passcodes, device approvals, iOS app management and work profiles.

> **Exam tip.** Advanced management is not available in Business Starter, Business Standard, Education Fundamentals, Essentials or Cloud Identity Free. Device audits and alerts need Business Plus or an Enterprise, Frontline Standard/Plus, Education Standard/Plus or Cloud Identity Premium edition; device management rules, company-owned iOS devices and device certificates need an Enterprise, Frontline Standard/Plus, Education Standard/Plus or Cloud Identity Premium edition (not Business Plus).

<!-- section: basic-policies | objectives: 5.1.2 -->
## Applying policies with basic management

Basic management protects work data without installing anything on the device: Google enforces policies through the account sync.

What you configure for an OU:

- **Password requirements**: under the universal or platform settings, require a passcode on managed mobile devices ("Require passwords for managed mobile devices"). Basic management enforces a basic screen lock or passcode; minimum strength (standard or strong) is an advanced setting.
- **Android managed apps**: with basic management you can still publish apps from the managed Google Play store to Android users.
- **Block a device**: from the device list, block a device so it stops syncing work data while you investigate; unblock it later.
- **Activity alerts**: set up mobile device activity alerts and review the device list periodically.

Order of operations for a new policy:

1. Select the OU (or keep the top-level OU for everyone).
2. Set **Mobile management** to Basic (or confirm it's inherited).
3. Configure the passcode and app settings, click **Save** or **Override**.
4. Allow time for propagation; a device's OS version and encryption status can take a few days to synchronize, which can briefly affect context-aware access decisions that rely on them.

> **Exam trap.** A policy set on a parent OU applies to every child OU that still inherits it. If one department must keep a different setting, override it on that child OU; don't change the parent and hope the others are unaffected.

> **Exam tip.** If a question says that users must not install an agent or profile on their personal phones but email must be protected by a screen lock, basic management is the answer.

<!-- section: device-visibility | objectives: 5.1.3 -->
## Visibility and control over company-owned and BYOD devices

**Devices > Mobile & endpoints > Devices** lists every device that accesses work data, with the user, model, OS version, ownership, management level, status (for example Approved, Blocked, Pending) and last sync. You can also reach a user's devices from **Directory > Users >** user **> Managed devices**.

Controls to know:

| Need | Control |
| --- | --- |
| No device syncs until an admin checks it | Device approvals: require admin approval for mobile devices (advanced); pending devices are approved in **Devices > Mobile & endpoints > Device approvals** |
| Stop a single device immediately without wiping it | Block the device |
| Know which devices the company owns | Company-owned inventory: import a CSV of **serial numbers** (up to 100,000 per file). Devices whose users assign ownership during setup, and zero-touch devices, are not listed in the inventory unless the admin adds them |
| Let a user declare a personal-looking device as company-owned | "User can assign device ownership to your organization" (advanced) |
| Separate work and personal data on BYOD Android | Android work profile (advanced) |
| React automatically to a condition (for example a compromised device) | Device management rules, with basic or advanced management (Enterprise, Frontline Standard/Plus, Education Standard/Plus, Cloud Identity Premium) |
| See trends and audits | Mobile reports, device log events in **Reporting > Audit and investigation > Device log events**, and device audits and alerts |

BYOD vs company-owned is about what you may remove later. On a personal Android device with a work profile, work apps and data live in the profile and the admin can remove only the profile. On a company-owned or fully managed device, the organization controls the whole device and can reset it.

> **Exam trap.** Device approvals only exist with advanced management. If the stem says "basic management" and "admins must approve every new device before it syncs", the fix is to move that OU to advanced (or Custom for the platform), not to look for an approval setting in basic.

> **Exam tip.** Context-aware access can also use device attributes collected by endpoint management (OS version, encryption, company-owned) to allow or deny access to Workspace apps. Device approvals decide whether a device syncs at all; context-aware access decides per app and per request.

<!-- section: offboarding | objectives: 5.1.4 -->
## Offboarding devices of former employees

Two remote actions exist, started by an admin from the device list (they are never triggered automatically by suspending or deleting the user):

| Action | Effect | Needs |
| --- | --- | --- |
| **Wipe account** | Removes the work account and work data, leaves personal data | Basic or advanced management |
| **Wipe device** | Removes all data and apps; resets company-owned and some enrolled devices to factory settings | Advanced management (or Windows device management for Windows) |

Platform details tested at associate level:

- **Android personal device with a work profile**: Wipe account removes the work profile with its apps and data; Wipe device is not available.
- **Android company-owned or work-only device**: both actions reset the device to factory settings.
- **iOS user-enrolled device**: Wipe account removes the work account; to also remove the management profile and managed apps, delete the device from the Admin console. Wipe device is not available.
- **iOS company-owned (supervised)**: both actions reset the device.
- **Windows 10/11 under Windows device management**: Wipe device only (no Wipe account).
- **Drive for desktop**: only an account wipe, which removes streamed Drive data and signs the user out; mirrored files stay on the computer.

The wipe is queued and runs at the device's next sync (it usually takes minutes, up to 3 hours on some devices). While pending, the status shows Approved or Wiping, then **Wiped** or **Account Wiped**; a pending wipe can be cancelled with **Cancel device wipe**.

Recommended offboarding order for a departing employee:

1. Reset the user's password and the sign-in cookies so open sessions end.
2. On a personal device: **Wipe account**. On a company-owned device under advanced management: **Wipe device**.
3. Before wiping an Android company device, make sure the admin account associated with factory reset protection is active, or select **Also remove factory reset device protection** so the device can be reused without the former owner's account.
4. Check that the status reaches Account Wiped or Wiped, then delete the device record if it should leave the inventory.
5. Continue the user offboarding (data transfer, suspension or deletion, license).

> **Exam trap.** "Remove company email from the personal phone of an employee who is leaving, without erasing their photos": the answer is **Wipe account**, not Wipe device. Wipe device on a company-owned or fully managed device resets it and erases personal data too.

> **Exam trap.** Wiping a Drive for desktop endpoint does not remove mirrored files from the computer. If a former employee's laptop used mirroring, plan another way to recover or erase that data.

<!-- section: key-points -->
## Key points

- Mobile management level: **Devices > Mobile & endpoints > Settings > Universal > General > Mobile management**, per OU; Basic is on by default; Advanced and Custom (per platform) need an Apple push certificate for iOS.
- Basic: agentless, basic passcode, account wipe, device list, block, hijacking protection, Android apps, device management rules and audits (edition-gated). Advanced adds strong passcodes, device wipe, approvals, work profiles, iOS apps, security policies, company-owned devices.
- Advanced is not in Business Starter, Business Standard, Education Fundamentals, Essentials or Cloud Identity Free; the user's license must also include it.
- Device approvals and Android work profiles are advanced-only; blocking a device works at both levels.
- Offboarding: Wipe account for BYOD, Wipe device for company-owned (advanced), mind factory reset protection, confirm Wiped or Account Wiped, then continue the user offboarding.
