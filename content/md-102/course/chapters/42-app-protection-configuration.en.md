These objectives come down to one question: do you control the device, or only the app that holds company data? This chapter covers app protection policies on enrolled and personal devices, the Conditional Access policies that make them mandatory, and the app configuration policies that preset apps.

<!-- section: mam-or-mdm | objectives: 4.2.1 -->
## Protecting the app or managing the device

| | App protection policy (MAM) | Device management (MDM) |
| --- | --- | --- |
| Enrollment | Not required | Required |
| Applies to | The work account inside an app | The whole device |
| Typical settings | App PIN, copy and paste, save as, selective wipe | Device PIN, Wi-Fi, certificates, app installation |
| Removal of data | Work data in the app only | Retire or wipe |
| Platforms | iOS/iPadOS, Android, Windows (limited apps) | All |

An app protection policy applies when **all** these conditions are met:

- The user has an Intune license and a Microsoft Entra account.
- The user belongs to a **user** group targeted by the policy.
- The policy includes the app.
- The app integrates the Intune App SDK, or was processed with the Intune App Wrapping Tool: see the [list of protected apps](https://learn.microsoft.com/en-us/intune/app-management/ref-protected-apps).
- The user signs in to the app with the work account.

On Android, the **Company Portal** must be installed, even if the device isn't enrolled. It acts as a broker; the user doesn't have to enroll.

Personal data in the same app stays untouched: Outlook with a work and a personal mailbox applies the policy to the first only.

> **Exam trap.** MAM without enrollment can't install apps, or deliver Wi-Fi, VPN or certificate profiles. If the scenario requires one of them, the device must be enrolled.

<!-- section: policy-settings | objectives: 4.2.1 -->
## What the policy contains

Create it under **Apps** > **Protection**, one policy per platform.

| Page | Main settings |
| --- | --- |
| Apps | All apps, Microsoft apps, core Microsoft apps, or selected public and custom apps |
| Data protection | Backup, sending and receiving data, save copies, cut and paste, encryption, printing, browser for links |
| Access requirements | PIN (4 digits minimum by default), biometrics, work credentials, recheck after inactivity |
| Conditional launch | Conditions that warn, block access or wipe work data |
| Assignments | User groups, with filters |

| Requirement | Setting |
| --- | --- |
| No copy from Outlook to a personal app | **Restrict cut, copy and paste between other apps** = Policy managed apps |
| Allow pasting from personal apps into work apps | Policy managed apps with paste in |
| Attachments saved only to OneDrive | **Save copies of org data** = Block, with OneDrive as an allowed service |
| Work links open in Microsoft Edge | **Restrict web content transfer with other apps** = Microsoft Edge |
| Block jailbroken or rooted devices | Conditional launch: **Jailbroken/rooted devices** |
| Block outdated systems | Conditional launch: **Min OS version** |
| Block, then wipe, when the app stays offline too long | Conditional launch: **Offline grace period** |
| Block a device that a threat defense app reports as risky | Conditional launch: **Max allowed device threat level** |

Two conditional launch settings are present by default. After five wrong PIN attempts, the user resets the PIN. After 24 hours offline, access is blocked until the app reaches the service. After 90 days offline, the user must reconnect and sign in again; otherwise, work data is wiped.

If two policies target the same app and user with different values, the most restrictive value generally wins.

> **Exam trap.** *Conditional launch* belongs to the app protection policy and is evaluated by the app. *Conditional Access* belongs to Microsoft Entra ID and is evaluated at sign-in. They are different features.

<!-- section: planning-levels | objectives: 4.2.1 -->
## Planning levels and targeting

Microsoft's data protection framework proposes three levels for iOS and Android:

| Level | Content | For |
| --- | --- | --- |
| 1, basic | PIN, encryption, selective wipe, Android device attestation | The minimum for everyone |
| 2, enhanced | Level 1 plus data leakage prevention and a minimum OS | Most mobile users |
| 3, high | Level 2 plus a stronger PIN and mobile threat defense | Users who handle highly sensitive data |

Without targeting, the user's policy applies to both corporate and personal devices. To separate them, create two policies assigned to the same user group, each with a **filter** on the device management type: strict for unmanaged devices, more relaxed for managed devices.

On iOS/iPadOS, an enrolled device counts as managed for an app only if the app receives the keys `IntuneMAMUPN` and `IntuneMAMOID`. Intune sends them automatically to several Microsoft apps, such as Outlook, Teams and Word. For the others, deliver them with an app configuration policy for managed devices.

> **Exam trap.** "The policy for unmanaged devices applies to an enrolled iPhone" points to missing `IntuneMAMUPN` and `IntuneMAMOID` values, not to a wrong group.

A change isn't immediate. A registered app checks in about every 30 minutes while it is in use. A user who had no policy can wait up to 12 hours.

<!-- section: windows-mam | objectives: 4.2.1 -->
## App protection on personal Windows devices

On Windows, app protection covers **Microsoft Edge** (and Windows App, in preview). It suits an employee who opens Microsoft 365 on a home PC in the browser.

- The device must **not** be managed: if it is Microsoft Entra joined or enrolled in any MDM, the policy doesn't apply.
- Main settings: receive data from, send org data to, cut and paste, printing.
- Health checks include the minimum OS version and the threat level from the Windows Security Center connector.

Windows Information Protection, the previous technology, is retired: it is never the right answer for a new deployment.

<!-- section: selective-wipe | objectives: 4.2.1 -->
## Selective wipe and monitoring

| Situation | Action |
| --- | --- |
| Lost personal phone, not enrolled | **Apps** > **App selective wipe** > **Create wipe request**, for this user and device |
| Employee leaves, several devices | **User-Level Wipe**: all apps on all devices |
| Lost corporate phone, enrolled | Device action: wipe |

The app must be **opened** for the wipe to run, and it can take up to 30 minutes. Personal data and the app itself stay. A user in the user-level wipe list keeps receiving the command until you remove them.

To see who is protected, open **Apps** > **Monitor** > **App protection status**: user, app, device, policy and last sync. If an app is missing, check the license, the group, the app list and the account used.

<!-- section: conditional-access | objectives: 4.2.2 -->
## Making protection mandatory with Conditional Access

An app protection policy alone doesn't stop anyone from reading email in an unprotected app. Conditional Access closes that gap by requiring a protected app. It needs Microsoft Entra ID P1.

| Requirement | Grant control |
| --- | --- |
| Personal phones, protected apps only | **Require app protection policy** |
| Only enrolled and healthy devices | **Require device to be marked as compliant** |
| Either one | Both controls, with **Require one of the selected controls** |
| Both | Both controls, with **Require all the selected controls** |

Work in this order:

1. Create the app protection policy, assign it, and wait until it reaches the users.
2. Create a Conditional Access policy as at least a **Conditional Access Administrator**.
3. Include the users and exclude the emergency access accounts.
4. Target resources: **Office 365**, for example.
5. Conditions: device platforms **Android** and **iOS**.
6. Grant: **Require app protection policy**.
7. Start in **Report-only** mode, check the sign-in logs, then turn the policy on.

The device must be registered in Microsoft Entra ID through a **broker app**: Microsoft Authenticator on iOS, Company Portal on Android. Registration isn't enrollment.

Add two policies to complete the protection: one that blocks **Exchange ActiveSync** clients, and one that blocks unknown or unsupported platforms.

On phones, include the **Browser** client app too. Safari can't satisfy *Require app protection policy*; Microsoft Edge can.

On Windows, create a separate policy with the platform **Windows** and the client app **Browser**. Microsoft recommends accepting either app protection or a compliant device, because a managed PC can't satisfy the first control.

> **Exam trap.** **Require approved client app** is the older control. Since June 30, 2026, policies that use it are read-only: they still apply, but you can't create or edit them. For a new policy, choose *Require app protection policy*.

<!-- section: app-configuration | objectives: 4.2.3 -->
## App configuration policies

An app configuration policy presets an app before its first launch: server address, account, language, allowed features. It configures; it doesn't protect data and doesn't install the app. The app's developer decides which keys exist.

| | Managed devices | Managed apps |
| --- | --- | --- |
| Channel | MDM, provided by the operating system | MAM, provided by the Intune App SDK |
| Enrollment | Required | Not required |
| How the app arrives | Deployed by Intune | Any way, including the public store |
| Platforms | iOS/iPadOS, Android Enterprise | iOS/iPadOS, Android, Windows (Microsoft Edge) |
| Assigned to | User or device groups | User groups |
| Format | Configuration designer, XML (iOS) or JSON (Android) | Key and value pairs, or settings catalog on Windows |

Create both under **Apps** > **Configuration** > **Create**.

| Requirement | Choice |
| --- | --- |
| Set up the email account in Outlook on enrolled devices | Managed devices |
| Allow only the work account in Outlook on corporate devices | Managed devices |
| Set the Edge home page on personal phones | Managed apps |
| Grant permissions to an Android app automatically | Managed devices, permission state **Auto grant** |
| Connect an app across the work and personal profiles | Managed devices, **Connected apps** |

For a Fabrikam field app on iOS, the XML format looks like this:

```text
<dict>
  <key>serverUrl</key>
  <string>https://field.fabrikam.com</string>
  <key>userEmail</key>
  <string>{{mail}}</string>
</dict>
```

Tokens such as `{{mail}}` or `{{userprincipalname}}` are replaced by the user's values. Key names are case-sensitive.

> **Exam trap.** On Android, a managed devices policy applies to an app from **Managed Google Play** or deployed directly by Intune, not to one that the user installed from the public store. On iOS, an app managed through declarative device management can't receive a configuration policy: keep the MDM management type.

If a setting doesn't arrive, check the channel first, then the spelling of the key, then the group. With an app protection policy, the app checks for configuration every 30 minutes; without one, every 12 hours.

<!-- section: decision-summary | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## Combining the three policies

Contoso lets 400 employees read email on their own phones, without enrollment. It wants a PIN, no copy to personal apps, no other email app, and the Focused Inbox turned off in Outlook.

| Requirement | Policy |
| --- | --- |
| PIN and restricted copy | App protection policy for iOS and Android |
| No other email app | Conditional Access with *Require app protection policy* |
| Focused Inbox turned off | App configuration policy for **managed apps** |

None of the three requires enrollment. If Contoso also asked for a company Wi-Fi profile, it would need a work profile or user enrollment.

<!-- section: key-points -->
## Key points

- App protection follows the work account, targets user groups and works without enrollment.
- On Android, the Company Portal must be present, but enrollment isn't required.
- Filters separate managed and unmanaged devices; iOS also needs `IntuneMAMUPN` and `IntuneMAMOID`.
- On Windows: Microsoft Edge, on unmanaged devices only.
- Selective wipe runs when the app is opened and leaves personal data in place.
- Only Conditional Access makes protection mandatory: *Require app protection policy*, tested in report-only mode.
- App configuration: *managed devices* through MDM, *managed apps* through the SDK.
