A configuration profile (Microsoft also says *policy*) turns a decision, such as "USB storage is blocked" or "this Wi-Fi network is preconfigured", into settings on a device. Exam questions ask for the right **profile type** for each platform, then for the right **targeting**. This chapter goes through Windows, Android, Apple and specialty devices, and ends with assignment filters and enrollment time grouping.

<!-- section: profile-types | objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4 -->
## Choosing a profile type

Create every profile in **Devices > Manage devices > Configuration > Create > New policy**, with at least the built-in role **Policy and Profile Manager**. You then choose a platform and one of these types:

| Profile type | Use it for | Platforms |
| --- | --- | --- |
| Settings catalog | Most new policies; every setting is chosen one by one | Windows, macOS, iOS/iPadOS, tvOS, visionOS, corporate-owned Android Enterprise, AOSP |
| Templates | A ready group of settings: certificates, VPN, Wi-Fi, email, kiosk, Domain Join, firmware (DFCI) | Depends on the template |
| Custom profile | A setting that Intune doesn't expose | OMA-URI on Windows; imported configuration file on Apple |

Look for a setting in the settings catalog first, then in a template, and only then write a custom profile.

In the settings catalog, a setting that you add is enforced. If you remove it from the policy, it becomes *Not configured*: Intune stops managing it. That doesn't always restore the old value: on Windows, each configuration service provider (CSP) decides what happens when a policy is removed.

**When profiles disagree.** Two configuration profiles that set different values for the same setting produce a **Conflict** in the reports, and you have to resolve it by hand. Security baselines, endpoint security policies and migrated Group Policy settings count too. If a compliance policy checks the same setting, the compliance value wins.

**When devices apply profiles.** A new assignment notifies online devices. Without a notification, a device checks in about every eight hours (about every hour for a Mac), and much more often during its first two hours after enrollment.

> **Exam trap.** Custom profiles are not a safe place for passwords and keys. An administrator with read access to device configurations can retrieve their content. Use the built-in Wi-Fi, VPN and certificate templates.

<!-- section: windows-profiles | objectives: 2.2.1 -->
## Windows: ADMX files and Group Policy analytics

The settings catalog already contains the administrative templates of Windows, Office, Microsoft Edge and OneDrive. For another vendor's product, import its ADMX files, a feature that is still in **preview**.

1. In **Configuration > Import ADMX**, upload the ADMX file and its ADML language file.
2. Upload its parent files first if it depends on others: `mozilla.admx` before `firefox.admx`.
3. Wait until the status is **Available**.
4. Create a profile with **Templates > Imported Administrative templates (Preview)**, configure it and assign it.

| Limit | Value |
| --- | --- |
| Imported files | 20 ADMX files per tenant, 1 MB each |
| Language | One ADML per ADMX, `en-us` only |
| Unsupported | Combo box settings |
| Update of a file | Delete its profiles and the ADMX, then import again |

A `NamespaceMissing` error means that a parent file wasn't uploaded, often `Windows.admx`.

**Group Policy analytics** answers "which of our Group Policy settings can move to Intune?":

1. In the Group Policy Management Console, open the GPO and choose **Save report** in **XML** format (under 4 MB).
2. Import it in **Devices > Manage devices > Group Policy analytics**.
3. Read the **MDM support** percentage, then the detail for each setting and the CSP it maps to.
4. Select **Migrate** to create a settings catalog policy from the supported settings, then assign it.

The report in **Reports > Device management > Group policy analytics** sorts settings into ready for migration, not supported and deprecated. AppLocker and firewall rules don't migrate this way: recreate them in endpoint security.

> **Exam trap.** Importing a GPO changes nothing on devices. Only the migrated policy, once assigned, applies settings. Remove the original GPO link afterwards for hybrid joined devices, otherwise two sources manage the same settings.

A few Windows cases return often:

| Need | Profile |
| --- | --- |
| Block the camera in firmware | Device Firmware Configuration Interface (DFCI), assigned to devices |
| Lock a Windows 11 PC to one app | Kiosk template, single app |
| Kiosk with several apps on Windows 11 | Not the Kiosk template: a custom OMA-URI profile |
| CSP setting absent from the catalog | Custom profile with OMA-URI, data type and value |
| Limit a profile to one edition or version range | Applicability rule in the profile |

<!-- section: android-profiles | objectives: 2.2.2 -->
## Android

The enrollment type decides what you can control.

| Enrollment type | What profiles control |
| --- | --- |
| Personally owned with a work profile | The work profile, and a few password rules for the device |
| Corporate-owned with a work profile (COPE) | The work profile, plus some device-wide settings |
| Fully managed (COBO) | The whole device |
| Dedicated (COSU) | The whole device, with no user; kiosk scenarios |

The settings catalog covers the three corporate types and AOSP. For personally owned devices, use the **Device restrictions** template for the work profile.

To build a **kiosk**, open the *Device experience* settings and choose:

- **Single app**: the device starts one app and stays in it. The app must be added to Intune and assigned to the device group. On fully managed devices, only Managed Home Screen can play this role.
- **Multi-app**: users see a launcher, the **Managed Home Screen** app, with only the approved apps. Managed Home Screen and every app shown must also be added and assigned.

> **Exam trap.** Listing an app in the kiosk profile doesn't install it. Without an app assignment to the same devices, the home screen lacks the app.

Android device administrator is no longer available on devices with Google Mobile Services. An answer that relies on it is wrong for a phone bought today. For manufacturer features, use OEMConfig, covered below.

<!-- section: ios-profiles | objectives: 2.2.3 -->
## iOS and iPadOS

| Need | Where |
| --- | --- |
| Restrictions, passcode, software update | Settings catalog; Apple's declarative device management (DDM) has its own category |
| Home screen layout, lock screen message, web content filter, single sign-on extension | **Device features** template or settings catalog |
| Wi-Fi, VPN, email, certificates | Their templates, still recommended by Microsoft |
| Anything else | Custom profile: a file exported from Apple Configurator, under 1 MB |

**Supervision** is the hidden condition in many iOS questions. Several restrictions, wallpaper among them, apply only to supervised devices, and a corporate device normally gets supervised through Automated Device Enrollment. A personal iPhone enrolled by its user isn't supervised, so the setting never applies.

Certificate-based Wi-Fi needs three profiles assigned to the same group: the trusted root certificate, the SCEP or PKCS certificate, then the Wi-Fi profile that refers to both.

In a custom profile, tokens such as `{{serialnumber}}` insert device values. They are case-sensitive and Intune doesn't check them.

> **Exam tip.** Intune delivers a custom Apple profile without reading it. If two custom profiles contradict each other, no conflict is evaluated, and the value that applies is unpredictable.

<!-- section: macos-profiles | objectives: 2.2.4 -->
## macOS

The old *Endpoint protection* and *Extensions* templates no longer accept new policies. Use the settings catalog:

| Need on a Mac | Settings catalog category |
| --- | --- |
| Encrypt the disk and escrow the key | Full Disk Encryption (FileVault, FileVault Recovery Key Escrow) |
| Allow only identified apps (Gatekeeper) | System Policy Control |
| Turn on the firewall | Firewall |
| Approve a security agent's system extension | System Extensions |
| Enforce an OS version | Declarative Device Management, Software Update |
| Configure Microsoft Edge | Microsoft Edge |

Two templates stay useful. **Preference file** uploads an app's `.plist` or `.xml` with its preference domain, for example `com.microsoft.wdav` for Microsoft Defender. It applies to the whole device. **Custom** uploads a `.mobileconfig` or `.xml` file, and asks for a **deployment channel**, device or user.

> **Exam trap.** The deployment channel can't be changed after the profile is saved. If the payload was sent through the wrong channel, create a new profile.

<!-- section: specialty-devices | objectives: 2.2.5 -->
## Specialty devices

**Microsoft Teams Rooms on Windows.** Rooms have no user at the keyboard, so Autopilot uses **self-deploying mode**, Microsoft Entra join only, with an ESP and a LAPS policy. Register the consoles with a group tag that starts with `MTR-`, and build a dynamic group on it:

```text
(device.devicePhysicalIds -any _ -startswith "[OrderID]:MTR-")
```

Assign the resource account in the Teams Rooms Pro Management portal so that the room signs in by itself. Then **exclude** this group from your ordinary PC profiles: a password or lock policy meant for laptops can break a meeting room. The Teams Rooms Pro licence includes Intune.

**HoloLens 2.** Microsoft no longer makes the device, but the exam still names it. It runs Windows Holographic for Business and uses Windows profiles: Wi-Fi, VPN, device restrictions, kiosk and custom OMA-URI. Assign a VPN profile to devices, since only the device scope is supported. To allow or block apps, use App Control for Business (formerly WDAC) through a **custom profile**. HoloLens 2 supports Autopilot in self-deploying mode.

**Zebra.** Zebra handhelds enroll as Android Enterprise, usually dedicated. Scanner and other hardware settings come from **OEMConfig**:

1. Approve the Zebra OEMConfig app in managed Google Play and assign it to the devices.
2. Create a profile, platform Android Enterprise, type **OEMConfig**, and select the app.
3. Fill in the settings that the manufacturer publishes in its app.

| OEMConfig fact | Detail |
| --- | --- |
| Size | 500 KB per profile |
| Several profiles on one device | Only with the *Legacy Zebra OEMConfig* app (Android 11 and earlier); elsewhere, plan one profile per device |
| Same settings group in two profiles | Conflict: neither is deployed |
| Order between profiles | Not guaranteed; use Zebra's transaction steps in one profile |

> **Exam trap.** The *MX profile* type belongs to the retired device administrator management. For a Zebra device enrolled in Android Enterprise, the answer is OEMConfig.

AR/VR headsets and large displays can require Intune Plan 2 or another subscription; HoloLens needs only Plan 1.

<!-- section: targeting | objectives: 2.2.6 -->
## Targeting: groups, filters and enrollment time grouping

Assign to **user groups** what must follow the person (email, user certificates) and to **device groups** what must stay on the hardware (kiosk, firmware). Avoid dynamic device groups as *excluded* groups: a new device can receive the profile before its membership is calculated.

An **assignment filter** narrows an assignment by device properties. It is evaluated at check-in, so there is no wait for group membership. Create it in **Tenant administration > Assignment filters**, then select it in the assignment in *Include* or *Exclude* mode:

```text
(device.deviceOwnership -eq "Corporate") and (device.manufacturer -eq "Microsoft")
```

| Mode | Device matches | Device doesn't match |
| --- | --- | --- |
| Include | Profile applies | Profile doesn't apply |
| Exclude | Profile doesn't apply | Profile applies |

If a device gets the same profile through several assignments, **Exclude wins over no filter, and no filter wins over Include**. Two filters in the same mode combine with OR. A tenant can have 200 filters, of 3,072 characters each. Filters for *managed apps* work only with app protection and app configuration policies.

**Enrollment time grouping** solves another problem: the first minutes. You name one static security group in the enrollment policy, and the device becomes a member while it enrolls, so its apps and profiles are ready at once.

| Requirement | Value |
| --- | --- |
| Group | Assigned (static) security group, one per enrollment policy |
| Owner of the group | Service principal Intune Provisioning Client |
| Platforms | Windows device preparation, corporate Android Enterprise, Apple Automated Device Enrollment |
| Devices | New enrollments only |

| Situation | Answer |
| --- | --- |
| "All users", but only corporate devices | Assignment filter |
| Device must be configured as soon as it enrolls | Enrollment time grouping |
| Group also used by Conditional Access or licensing | Dynamic membership group |

<!-- section: key-points -->
## Key points

- Settings catalog first, template second, custom profile last.
- Conflicting configuration profiles are reported, not resolved; compliance settings take precedence.
- ADMX import: 20 files, `en-us`, parents first. Group Policy analytics: XML export, then Migrate, then assign.
- Android kiosk apps must also be assigned; multi-app kiosks need Managed Home Screen.
- Supervised iOS settings do nothing on unsupervised devices.
- macOS FileVault, firewall, Gatekeeper and system extensions are in the settings catalog.
- Teams Rooms: self-deploying mode and exclusion from PC policies. HoloLens 2: Windows profiles. Zebra: OEMConfig.
- Exclude beats no filter, which beats Include; enrollment time grouping needs a static group owned by Intune Provisioning Client.

Read more: [settings catalog](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/), [assignment filters](https://learn.microsoft.com/en-us/intune/fundamentals/filters/overview), [enrollment time grouping](https://learn.microsoft.com/en-us/intune/device-enrollment/setup-time-grouping), [OEMConfig](https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-oemconfig-android).
