App questions give a file or a store, a platform and an audience, then ask for the app type, the assignment or the reason for a failure. This chapter covers the preparation of Win32 packages, assignments, the Apple and Google stores, Microsoft 365 Apps and its admin center, Quiet Time policies, and troubleshooting.

<!-- section: app-types | objectives: 4.1.1, 4.1.2 -->
## Choosing the app type

| What you have | App type in Intune | Updates |
| --- | --- | --- |
| Setup .exe, or an installer with several files | Windows app (Win32), packaged as `.intunewin` | You: new version or supersedence |
| One simple .msi, .msix or .appx file | Windows line-of-business (LOB) app | You: upload the new file |
| App published in Microsoft Store | Microsoft Store app (new) | Automatic |
| Common third-party Windows app, without packaging it | Enterprise App Catalog app (Win32), needs an extra license | New catalog version or auto-update |
| .ipa file | iOS/iPadOS LOB app | You |
| Signed .pkg that installs an app in Applications | macOS LOB app | You |
| Unsigned .pkg, or with scripts | macOS app (PKG) | You |
| .dmg containing .app files | macOS app (DMG) | You |
| Public Android app | Managed Google Play app | Automatic |
| Private .apk | Managed Google Play private app, or direct LOB app on fully managed and dedicated devices | You |

The Enterprise App Catalog belongs to Enterprise App Management, part of Intune Suite (called *Advanced capabilities* in the documentation).

Microsoft Store apps can be free apps only, and the devices must reach the Store. Win32 apps from the Store are in preview.

> **Exam trap.** A Windows LOB app accepts only one command-line argument for its .msi and has no custom detection rules. If the scenario needs dependencies, requirements, a script or several files, the answer is a Win32 app.

<!-- section: win32-prepare | objectives: 4.1.1 -->
## Preparing a Win32 app

The **Microsoft Win32 Content Prep Tool** compresses the whole source folder into an `.intunewin` file. Keep the tool outside that folder.

```powershell
# -c source folder, -s setup file, -o output folder, -q quiet mode
.\IntuneWinAppUtil.exe -c C:\Apps\Reader -s setup.exe -o C:\Packages -q
```

Then create the app and fill in each step:

| Step | Content |
| --- | --- |
| Program | Silent install and uninstall commands, or a PowerShell script up to 50 KB; System or User context; return codes |
| Requirements | Architecture and minimum OS (mandatory); disk, memory, file, registry or script rules |
| Detection rules | MSI product code, file, registry, or a custom script |
| Dependencies | Other Win32 apps to install first, up to 100 |
| Supersedence | Older Win32 apps to update or replace, up to 10 |

Installation must be silent: Intune doesn't support interactive setups. An app can weigh up to 30 GB. The installation fails after 60 minutes unless you raise the limit.

If you add several detection rules, **all** must be true. A custom detection script reports the app as installed when it exits with code 0 **and** writes to STDOUT, with nothing in STDERR:

```powershell
$exe = "C:\Program Files\Reader\reader.exe"
if ((Test-Path $exe) -and ((Get-Item $exe).VersionInfo.FileVersionRaw -ge [version]"5.2")) {
    Write-Output "Installed"
    exit 0
}
exit 1
```

> **Exam trap.** A wrong detection rule is the classic cause of an app reported as failed although it is installed. For a required app, Intune also offers it again about every 24 hours.

<!-- section: dependencies-supersedence | objectives: 4.1.1, 4.1.2 -->
## Dependencies and supersedence

| | Dependency | Supersedence |
| --- | --- | --- |
| Meaning | B must be present before A | A updates or replaces B |
| Assignment needed | Only A: B installs automatically | The new app must be assigned |
| Key option | Automatically install (Yes by default) | Uninstall previous version |
| Between | Win32 apps only | Win32 apps only |

To **update** an app whose installer handles the upgrade, leave *Uninstall previous version* at No. To **replace** it with another product, set it to Yes.

For users who installed the old version from the Company Portal, turn on **Auto-update** in the *Available* assignment of the new app.

<!-- section: assignments | objectives: 4.1.2 -->
## Assigning apps

| Intent | Effect | Unenrolled devices |
| --- | --- | --- |
| Required | Installs automatically | No |
| Available for enrolled devices | Appears in the Company Portal | No |
| Available with or without enrollment | Users install it (iOS/iPadOS and Android) | Yes |
| Uninstall | Removes an app installed by Intune | No |

*Available* normally requires a **user** group. Exceptions that accept device groups: Win32 apps, and apps on Android fully managed and corporate-owned work profile devices.

| Conflict | Result |
| --- | --- |
| Required and Available | Both |
| Required and Uninstall | Required |
| User Available and user Uninstall | Uninstall |

An exclusion wins only between groups of the same kind.

> **Exam trap.** If you include a user group and exclude a device group, Intune doesn't evaluate the relationship between them, and the exclusion doesn't apply. To leave out personal devices, use an assignment filter.

For a Win32 app, an assignment can also set a start time, an installation deadline, a restart grace period (24 hours by default) and the Delivery Optimization priority. With a deadline, the content is downloaded first and installed at that time.

Removing an assignment doesn't normally uninstall the app: assign it as *Uninstall*. The exception is Android Enterprise dedicated, fully managed and corporate-owned work profile devices, where the app is removed.

<!-- section: platform-stores | objectives: 4.1.8 -->
## Apple Business Manager and Managed Google Play

For volume-purchased Apple apps:

1. In Apple Business Manager (now *Apple Business* in the Intune documentation), acquire app licenses for a location, even for free apps.
2. Download the **location token**, also called VPP token.
3. Upload it under **Tenant administration** > **Connectors and tokens** > **Apple VPP tokens**, and turn on automatic app updates if needed.
4. Synchronize, then assign the apps.

The token is valid for **one year**, and only one device management solution and one Intune tenant can use it.

| License | Apple Account on the device | Count | Choose it for |
| --- | --- | --- | --- |
| Device (default) | Not required | One per device | Corporate, shared and kiosk devices |
| User | Required | One per user, up to five devices | User enrollment, books |

> **Exam tip.** "No prompt, no Apple Account" means device licensing on a **supervised** device.

To recover a license, assign the app as *Uninstall*, or remove the assignment and use **Revoke license**.

For Android Enterprise, connect the tenant to **Managed Google Play** once, select apps in the store view inside Intune, then select **Sync**. Three types exist: store apps, private apps and web links. A private app published from Intune needs an APK with a package name that is unique in Google Play, and can never become public.

A direct .apk upload works only on fully managed and dedicated devices. If both versions are assigned, the direct one is installed.

<!-- section: m365-apps-deployment | objectives: 4.1.4, 4.1.6 -->
## Deploying Microsoft 365 Apps

The **Microsoft 365 Apps** type for Windows needs no package: choose the apps, the architecture, the update channel, languages, shared computer activation and the removal of MSI versions in the designer, or paste XML data. Microsoft 365 Apps **for business** requires XML. On a Mac, the suite installs with Microsoft AutoUpdate.

- Remove the existing MSI versions of Office, otherwise the installation fails.
- Only one Microsoft 365 Apps deployment is delivered to a device.
- Turn on shared computer activation for PCs used by several people.

| Situation | Method |
| --- | --- |
| Ordinary deployment to enrolled PCs | Microsoft 365 Apps type |
| Autopilot, with the suite tracked by the Enrollment Status Page (ESP) | **Win32 app** containing the Office Deployment Tool (ODT) |
| Precise configuration, local source, removal of apps | ODT with an XML file from the Office Customization Tool |

Why Win32 for Autopilot? The Intune Management Extension installs Win32 apps one after another, but it doesn't manage the Microsoft 365 Apps type. The two can run at the same time during the ESP, and one fails. For the same reason, don't mix LOB (.msi) and Win32 apps in an Autopilot deployment; Autopilot device preparation supports the mix.

To build the package, put `setup.exe` (the ODT) and the XML files in one folder, run the Content Prep Tool, and use these commands:

```text
Install:   setup.exe /configure install.xml
Uninstall: setup.exe /configure uninstall.xml
```

```text
<Configuration>
  <Add OfficeClientEdition="64" Channel="MonthlyEnterprise">
    <Product ID="O365ProPlusRetail">
      <Language ID="MatchOS" />
      <ExcludeApp ID="Access" />
    </Product>
  </Add>
  <RemoveMSI />
  <Display Level="None" AcceptEULA="TRUE" />
</Configuration>
```

The other ODT modes are `/download`, which fetches the files to a local source, and `/customize`, which changes only application preferences. To add languages to an existing installation, use the product `LanguagePack` without specifying the architecture: the ODT keeps the installed one.

> **Exam trap.** The two methods don't work together on one device. Choose the Win32 package **or** the Microsoft 365 Apps type, and add the chosen app to the blocking apps of the ESP.

<!-- section: m365-apps-management | objectives: 4.1.5, 4.1.7 -->
## Policies and the Microsoft 365 Apps admin center

| Requirement | Tool |
| --- | --- |
| Office settings that follow the user, even on an unmanaged device | **Cloud Policy** |
| Office settings on enrolled Windows devices, per user or device | Settings catalog |
| Channel, rollout waves, pause and rollback of updates | **Cloud update** |
| Versions, builds and add-ins on devices | **Inventory** |
| Share of devices with the latest security update | **Security update status** |
| Create an installation XML file | **Office Customization Tool** |

The admin center is at `config.office.com`. Cloud Policy is also available in Intune, under **Apps** > **Policy** > **Policies for Office apps**. The least-privileged role is **Office Apps Administrator**.

**Cloud Policy** contains user settings only and targets users: device objects in a group are ignored. If a user receives several configurations, the priority decides, and **0** is the highest. Cloud Policy wins over Group Policy. Office checks for policies every 90 minutes, or every 24 hours if the user has none, and applies them when the app restarts. Microsoft 365 Apps for business supports only the privacy settings.

**Cloud update** wins over the other update tools and also covers personal devices signed in with a work account. The [update channels](https://learn.microsoft.com/en-us/microsoft-365-apps/updates/overview-update-channels) differ mainly in the rhythm of new features:

| Update channel | New features | Rollback in cloud update |
| --- | --- | --- |
| Current Channel | As soon as ready | No |
| Monthly Enterprise Channel | Second Tuesday of each month | Yes |
| Semi-Annual Enterprise Channel | Since July 2026 (version 2606), the same monthly updates as Monthly Enterprise Channel | Yes, managed as Monthly Enterprise Channel |

> **Exam trap.** Rollout waves, exclusion windows, pause and rollback exist only for the Monthly Enterprise Channel.

<!-- section: quiet-time | objectives: 4.1.3 -->
## Quiet Time policies

Quiet Time mutes Outlook and Teams notifications on iOS/iPadOS and Android outside working hours. Create the policy under **Apps** > **Quiet Time** > **Policies** and assign it to **user** groups.

| Type | Use |
| --- | --- |
| Date Range | A closure or a holiday, from a start to an end date |
| Days of the week | Evenings and weekends: all day or certain hours |
| Non-working time | Teams only, for frontline workers off shift; requires integration with the Working Time API |

With *Days of the week*, **Allow user to change settings** lets users override the schedule. After you edit an existing policy, users can wait 24 hours before they see the change.

> **Exam trap.** Quiet Time silences notifications; it doesn't block access to email or Teams.

<!-- section: monitor-troubleshoot | objectives: 4.1.9 -->
## Monitoring and troubleshooting

| Question | Where to look |
| --- | --- |
| How many devices failed for one app? | The app > **Overview**, then **Device install status** |
| Why does it fail for one user? | **Troubleshoot + support**, then the app and its installation details |
| Which apps are present on devices? | **Apps** > **Monitor** > **Discovered apps** |
| What happened on the PC? | Intune Management Extension logs |

Statuses are *Installed*, *Not installed*, *Failed*, *Install pending* and *Not applicable*. The last one means that a requirement rule, such as the architecture, isn't met: it isn't an error. On personal devices, Discovered apps lists managed apps only.

For a Win32 app, use **Collect logs** in the installation details, or read `C:\ProgramData\Microsoft\IntuneManagementExtension\Logs`:

- `AppWorkload.log`: download, applicability, detection and installation of apps.
- `IntuneManagementExtension.log`: check-ins and policies.
- `AgentExecutor.log`: PowerShell scripts.

| Symptom | Likely cause |
| --- | --- |
| Installed, but reported as failed | Detection rule |
| Works by hand, fails from Intune | Setup isn't silent, or runs in the wrong context |
| Fails for standard users only | User context although administrator rights are needed: use System |
| Office error 1603 | MSI version present, or a 32-bit version installed when deploying 64-bit |
| Nothing happens | Device not in the group, extension not installed, or an hourly check still to come |

<!-- section: key-points -->
## Key points

- Several files, rules, dependencies or scripts: Win32 app, packaged with the Content Prep Tool.
- Detection script: exit code 0 **and** output on STDOUT.
- Dependencies install without an assignment; a superseding app needs one.
- Required beats Uninstall; exclusions work only between groups of the same kind.
- Apple device licensing needs no Apple Account; the location token lasts one year.
- Microsoft 365 Apps tracked by the ESP: Win32 package with the ODT.
- Cloud Policy targets users and priority 0 wins; cloud update offers waves and rollback on Monthly Enterprise only.
- Quiet Time mutes Outlook and Teams on mobile devices and does nothing else.
