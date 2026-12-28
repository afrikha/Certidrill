Enrollment puts a device under Intune management: from then on it receives policies, apps and remote actions, and reports its compliance. The method depends on the platform and on who owns the device. This chapter starts with the tenant-wide settings (restrictions, limits, enrollment managers), then covers Windows automatic enrollment, personal and corporate Apple devices, the four Android Enterprise models and the two zero-touch integrations for Android.

<!-- section: enrollment-settings | objectives: 1.2.1 -->
## Tenant-wide enrollment settings

Users need an Intune license to enroll. All platforms are allowed by default except Windows Server. The settings below are in the Microsoft Intune admin center, mostly under **Devices > Enrollment**.

| Setting | What it does | Limits |
| --- | --- | --- |
| Device platform restriction | Blocks a platform, an operating system version range, a manufacturer (Android only) or personally owned devices | 25 policies at most. For iOS/iPadOS and Android, version limits only work with enrollment through Company Portal |
| Device limit restriction | Sets how many devices a user can enroll, from 1 to 15 | 25 policies at most |
| Corporate device identifiers | A CSV file of serial numbers, IMEI or, for Windows, manufacturer, model and serial number; marks the devices as corporate at enrollment | 5,000 rows or 5 MB, one identifier type per file |
| Device enrollment manager (DEM) | A non-administrator account that can enroll up to 1,000 devices | 150 accounts per tenant; no ADE, no fully managed Android |
| Terms and conditions | Text that the user accepts in Company Portal before enrolling | For reminders or per-device acceptance, use Microsoft Entra terms of use |
| Device categories | The user or the admin picks a category, usable in the `device.deviceCategory` dynamic rule | |
| Enrollment notifications | Email or push message to the user after an enrollment | Not for userless enrollments |

**How restrictions apply.** Each user gets only one restriction of each type: the assigned one with the highest priority (1 is the highest). The default restriction applies to everybody else. Enrollments with no user, such as Autopilot self-deploying mode, bulk enrollment, ADE without user affinity and dedicated Android, always follow the **default** restriction, as does co-management. A change only affects later enrollments, never devices already enrolled.

> **Exam trap.** Entra ID and Intune both limit the number of devices per user, and the lower one wins. Entra limit 20 and Intune limit 2: the user enrolls 2 devices. But the Intune limit doesn't apply to DEM accounts, Autopilot, co-management, Group Policy enrollment or Microsoft Entra join with automatic enrollment.

To require MFA during enrollment, create a Conditional Access policy that targets the **Microsoft Intune Enrollment** cloud app and set the sign-in frequency to every time. This needs Entra ID P1.

<!-- section: windows-automatic | objectives: 1.2.2 -->
## Automatic enrollment for Windows

Automatic enrollment ties enrollment to a sign-in: as soon as a user joins a corporate device to Entra ID, or adds a work account to a personal one, the device is enrolled. It needs Entra ID P1 or P2 and an Intune license.

Configure it under **Devices > Enrollment > Windows > Automatic Enrollment**:

| Setting | Value |
| --- | --- |
| MDM user scope | None, Some (selected groups) or All |
| MDM URLs | Keep the default values |
| Windows Information Protection (WIP) user scope | None |

The second scope is a leftover of a retired product, with a side effect: if a user is in both scopes and adds a work account on a **personal** device, the WIP scope wins and the device isn't enrolled. On a corporate device, the MDM scope wins.

| Situation | Enrollment method |
| --- | --- |
| New or reset corporate device, Entra joined | Automatic enrollment during OOBE, or Windows Autopilot |
| Hybrid joined computers, no user action | Group Policy |
| Computers managed by Configuration Manager | Co-management |
| Many new corporate devices, without a user | Provisioning package created in Windows Configuration Designer (bulk enrollment) |
| Personal device | Adding the work account in Settings or in Company Portal |

For **hybrid joined** computers, enable this Group Policy setting: **Computer Configuration > Administrative Templates > Windows Components > MDM > Enable automatic MDM enrollment using default Microsoft Entra credentials**. It creates a scheduled task under `Microsoft\Windows\EnterpriseMgmt`. The user must be in the MDM user scope, licensed, and have a user principal name in a verified domain.

A **provisioning package** contains a bulk token, valid for 90 days at most. The token creates an account named `package_{GUID}`, which must be allowed to join devices and be excluded from Conditional Access policies that require MFA.

**Blocking personal Windows devices** in a platform restriction still lets in the methods that Intune considers corporate: Autopilot, Group Policy, co-management, a DEM account and a provisioning package. It blocks a simple Entra join from OOBE or Settings, Autopilot device preparation, Company Portal and a work account added in an app. To let such devices in, upload their Windows corporate identifiers.

| Error | Meaning |
| --- | --- |
| `0x80180014` | Windows MDM enrollment is blocked for this user: check the platform restriction |
| `0x8018002b` | Group Policy enrollment: MDM user scope is None, or the user principal name uses an unverified domain |
| `8018000a` | The device is already enrolled or joined by another user |
| "This account is not allowed on this phone" | The user has no Intune license |

<!-- section: apple-personal | objectives: 1.2.3 -->
## Personal Apple devices

Nothing Apple works in Intune without the **Apple MDM push certificate**. Download the signing request from Intune, create the certificate in the Apple Push Certificates Portal, upload the `.pem` file. It's valid for 365 days, with a 30-day grace period.

> **Exam trap.** **Renew** the push certificate with the same Apple ID. If you create a new one instead, every Apple device must enroll again. That's why the Apple ID must belong to the company, not to an employee.

| Method | Platform | Characteristics |
| --- | --- | --- |
| Account-driven user enrollment | iOS/iPadOS 15 or later | The user signs in from the Settings app with a Managed Apple ID; work data goes on a separate volume. Most private |
| Web-based device enrollment | iOS/iPadOS 15 or later | Starts in Safari, no Company Portal needed; recommended for device enrollment |
| Device enrollment with Company Portal | iOS/iPadOS | Same control over the device, started from the app |
| Device enrollment | macOS | The user installs Company Portal and approves the management profile |

User enrollment with Company Portal is deprecated for new enrollments. For iOS/iPadOS, choose the method in an **enrollment type profile** (**Devices > Enrollment > Apple > Enrollment types**), assigned to user groups and applied by priority.

**Just-in-time registration** registers an iPhone or iPad in Entra ID when the user first signs in to a work app, without Company Portal. It needs Microsoft Authenticator, assigned as required, and a **Device features** profile with the Microsoft Entra ID single sign-on extension.

**What user enrollment gives up.** The device isn't supervised; Intune can't read the serial number, the IMEI or the full list of apps. Remote actions are limited to retire, delete, remote lock and sync: there is no wipe and no passcode reset. VPN is per app only, and Apple volume-purchased apps need user licenses.

Account-driven enrollment needs **service discovery**: a JSON file on the web server of the domain used in the sign-in names, at `https://contoso.com/.well-known/com.apple.remotemanagement`, served as `application/json`.

```json
{
  "Servers": [
    {
      "Version": "mdm-byod",
      "BaseURL": "https://manage.microsoft.com/EnrollmentServer/PostReportDeviceInfoForUEV2?aadTenantId=YourAADTenantID"
    }
  ]
}
```

<!-- section: apple-corporate | objectives: 1.2.5 -->
## Corporate Apple devices with Apple Business Manager

**Automated Device Enrollment** (ADE) enrolls company-owned iPhones, iPads and Macs at first power-on, with no IT contact. The devices must be known to Apple Business Manager, which the Intune documentation now calls **Apple Business**, or to Apple School Manager. The order matters:

1. Make sure that the Apple MDM push certificate is active.
2. In Intune, add an enrollment program token and download the public key (`.pem`).
3. In Apple Business, add an MDM server, upload the public key, download the **server token** (`.p7m`).
4. In Apple Business, assign the devices to this MDM server.
5. In Intune, enter the Apple ID and upload the token.
6. Create an enrollment policy (profile) and assign it to the devices, or set it as the default for the token.
7. Sync, then hand out the devices.

A policy must be assigned **before** a device is turned on; otherwise enrollment fails. The token is renewed every year. A device that is already in use must be wiped first, and changing the policy later requires a new factory reset.

| Setting in the enrollment policy | Use |
| --- | --- |
| User affinity | With: a device for one person. Without: shared or kiosk device; Company Portal isn't usable. Microsoft Entra shared mode: frontline staff who sign in and out |
| Authentication method | Setup Assistant with modern authentication (recommended) or Company Portal. The legacy method ended in October 2026 |
| Supervised | Unlocks the strictest restrictions; automatic with ADE from iOS/iPadOS 13 |
| Locked enrollment | The user can't remove the management profile |
| Shared iPad | Several users with separate spaces; needs no user affinity and supervision |
| Await final configuration | Keeps the user in Setup Assistant until the critical configuration policies are installed; doesn't wait for apps |

**Apple Configurator** is the alternative for devices that aren't in Apple Business: it needs physical access to each device.

> **Exam trap.** Two yearly renewals, two objects. The **push certificate** is needed to manage every Apple device, personal ones included. The **ADE token** only brings corporate devices from Apple Business into Intune: "personal iPhones can't enroll" is never solved by renewing the ADE token.

<!-- section: android-profiles | objectives: 1.2.4 -->
## Android Enterprise enrollment profiles

First connect the tenant to **managed Google Play** (Intune Administrator). Disconnecting it unenrolls the Android Enterprise devices: retire them first.

| Model | Owner and use | User affinity | Factory reset to enroll |
| --- | --- | --- | --- |
| Personally owned with a work profile | Employee; work apps in a separate container | Yes | No |
| Corporate-owned with a work profile (COPE) | Company; one person, work and personal use | Yes | Yes |
| Fully managed (COBO) | Company; one person, work only | Yes | Yes |
| Dedicated (COSU) | Company; kiosk, scanner, shared device | No | Yes |

Devices without Google services enroll through the separate Android Open Source Project (AOSP) options. Android device administrator has ended on devices with Google services: block it in the platform restriction.

Profiles are created under **Devices > Enrollment > Android**. Each one produces a **token**, shown as a string and a QR code:

- **Fully managed**: a default profile and token exist already.
- **COPE and dedicated**: create a profile. A dedicated token has an expiration date, up to 65 years away.
- A **staging** token, for COPE and fully managed devices, lets a third party prepare the device before the user signs in. Until that sign-in, only a policy or app assigned to all devices with an **assignment filter** reaches the device; groups work afterwards.
- Revoking or replacing a token blocks new enrollments only; the devices already enrolled aren't affected.

| Way to enter the token | Note |
| --- | --- |
| QR code | Tap the first screen repeatedly to open the reader |
| Token entry | Enter `afw#setup` at the Google sign-in prompt; not for COPE on Android 11 or later |
| NFC | Not for COPE on Android 11 or later |
| Zero-touch, Knox Mobile Enrollment | No action from the user, see the next section |

To target devices by profile, use `device.enrollmentProfileName` in a dynamic group. For apps and policies needed in the first minutes, use **enrollment time grouping**: the profile adds the device to a **static** security group at enrollment. The group must have **Intune Provisioning Client** as its owner. It also exists for ADE and for Autopilot device preparation, but not with a staging token.

**Web enrollment** is the current method for personally owned work profiles: the user starts in a browser, without Company Portal. It's the default in new tenants. In an older tenant, you turn it on for all users at once, and you can't turn it off again.

**Restrictions and failures.** Because the ownership check isn't reliable for personally owned work profiles on recent Android versions, restrict them with a platform restriction assigned to groups rather than with the "Personally owned: Block" value.

| Symptom | First check |
| --- | --- |
| Device limit reached | Intune device limit, Entra maximum number of devices |
| The work profile can't be created | An existing work profile on the device, or a model that doesn't support it |
| Enrollment stops before the end | The device must be encrypted; date and time must be correct; don't restart it during setup |
| Sign-in blocked during corporate enrollment | A Conditional Access policy that requires a compliant device in browsers: exclude the **Microsoft Intune** app |
| Several users affected | **Troubleshooting + support** and the report on incomplete user enrollments |

<!-- section: android-zero-touch | objectives: 1.2.6 -->
## Knox Mobile Enrollment and Google zero-touch

Both services enroll corporate Android devices as soon as they're turned on. They change how the token reaches the device, not the management model: you still need an Intune enrollment profile.

| | Samsung Knox Mobile Enrollment | Google zero-touch enrollment |
| --- | --- | --- |
| Devices | Samsung Knox devices | Devices of any brand bought from an authorized zero-touch reseller |
| Where to configure | Knox Admin Portal | Zero-touch portal, or linked from Intune |
| How devices are added | By the reseller, or with the Knox Deployment App | By the reseller |
| Intune models | Fully managed, dedicated, COPE | Fully managed, dedicated, COPE |

For Knox, create a profile with Microsoft Intune as the EMM and paste the token in the custom JSON data:

```json
{ "com.google.android.apps.work.clouddpc.EXTRA_ENROLLMENT_TOKEN": "YourEnrollmentToken" }
```

For zero-touch, there are two ways:

- **Link the zero-touch account from Intune.** Simple, but Intune creates a default configuration that uses the **fully managed** token and replaces the default of the portal.
- **Create the configuration in the zero-touch portal.** Choose Microsoft Intune as the device policy controller and paste the JSON "DPC extras" that contain your token. This is the way for dedicated and COPE devices.

> **Exam trap.** Northwind links its zero-touch account in Intune, and its warehouse scanners arrive as fully managed devices that ask for a user. The link isn't broken: for dedicated devices, don't link, and create the configuration in the zero-touch portal with the dedicated token.

<!-- section: key-points -->
## Key points

- Restrictions: one per type and per user, the highest priority wins; userless enrollments always follow the default one.
- Windows: MDM user scope for joined devices, Group Policy for hybrid joined ones, a provisioning package for bulk; keep the WIP scope on None.
- Blocking personal Windows devices keeps Autopilot, Group Policy, co-management, DEM and packages working.
- Apple: push certificate first, renewed every year with the same Apple ID; ADE token renewed every year too.
- Personal iPhone: account-driven user enrollment for privacy, web-based device enrollment for more control. Company iPhone: ADE.
- Android: work profile for BYOD, COPE for mixed use, fully managed for work only, dedicated for kiosks; every corporate model needs a reset device.
- Knox is for Samsung, zero-touch for devices from an authorized reseller; linking zero-touch in Intune means fully managed by default.
