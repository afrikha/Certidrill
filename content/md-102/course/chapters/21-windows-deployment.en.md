Windows deployment questions give a scenario (who unboxes the PC, which join type, whether anyone signs in) and ask which cloud method fits, which prerequisite is missing, or in which order to configure it. This chapter covers Windows Autopilot and its newer sibling, the Enrollment Status Page, the move to Windows 11, Windows 365 Cloud PCs and Windows Backup.

<!-- section: autopilot-or-preparation | objectives: 2.1.1 -->
## Autopilot profiles or device preparation policies

Both methods turn a factory Windows installation into a managed device without reimaging it. They are separate products with separate policies.

| Criterion | Windows Autopilot (deployment profile) | Windows Autopilot device preparation (policy) |
| --- | --- | --- |
| Registration of the device | Required (hardware hash or partner) | Not required |
| Join type | Microsoft Entra join or hybrid join | Microsoft Entra join only |
| Modes | User-driven, pre-provisioned, self-deploying, existing devices | User-driven, automatic (Windows 365) |
| Assigned to | A device group | A user group; the policy also names one device group |
| Progress screen | Enrollment Status Page (ESP) | Its own percentage screen, no ESP |
| Blocking apps during setup | Up to 100 | Up to 25 apps and 10 PowerShell scripts |
| Line-of-business and Win32 apps together | Not supported | Supported |
| HoloLens, Teams Rooms | Supported | Not supported |
| Windows version | Any supported version | Windows 11 24H2 or later (22H2 and 23H2 with KB5035942) |
| Report | Not real time | Near real time |

A device preparation policy only works if its **device group** is an assigned (static) security group owned by the service principal **Intune Provisioning Client** (AppId `f1346770-5b25-470b-88bd-d5744ab7952c`). The device joins that group during enrollment. An app or script is installed during setup only if it is **both** assigned to that device group **and** selected in the policy.

> **Exam trap.** The two can coexist in a tenant. On a device registered with Autopilot, the Autopilot profile wins and the device preparation policy is ignored, unless the device has been associated with the tenant (device association). Otherwise deregister the device first.

If enrollment restrictions block personal devices, a device preparation device must be known as corporate: add corporate identifiers (manufacturer, model, serial number) or use device association.

<!-- section: autopilot-modes | objectives: 2.1.2 -->
## Choosing the Autopilot mode

| Mode | Use it when | Requirements | Limits |
| --- | --- | --- | --- |
| User-driven | One user receives the PC and signs in | Network, user credentials | None on hardware; works on virtual machines |
| Pre-provisioned | A partner or technician installs apps and policies before delivery | TPM 2.0 with attestation, physical device, ESP targeted to the device | No virtual machine, even with a virtual TPM |
| Self-deploying | Kiosk, digital signage, shared device | TPM 2.0 with attestation, Microsoft Entra join | No hybrid join, no primary user |
| Existing devices | Reinstall a domain PC and bring it to Entra join | Configuration Manager task sequence and a JSON profile | User-driven only |

Autopilot Reset is not a first deployment: it returns a healthy, Microsoft Entra joined device to a business-ready state and keeps the join and the Intune enrollment.

Pre-provisioning has two phases. In the **technician flow**, press the Windows key five times on the first setup screen, let device apps and policies install, then select **Reseal**. In the **user flow**, the employee signs in and receives user apps. The profile must have **Allow pre-provisioned deployment** set to Yes. With hybrid join, only the user flow needs to reach a domain controller.

> **Exam trap.** After a self-deploying or pre-provisioned deployment, the device can't re-enroll automatically through Autopilot. Delete its Intune device record before the next deployment.

A self-deploying device on Ethernet needs no touch at all. On Wi-Fi, somebody must choose the language, the keyboard and the network.

<!-- section: autopilot-implementation | objectives: 2.1.4 -->
## Implementing Autopilot, in order

1. Configure automatic enrollment (MDM user scope) and allow users to join devices to Microsoft Entra ID.
2. Add company branding if you want to hide the change account options.
3. Register the devices.
4. Create a device group, usually dynamic, for the registered devices.
5. Create the deployment profile and the ESP, and assign them to the group.
6. Wait until the profile status is **Assigned**, then start the device.

An OEM or a Cloud Solution Provider can register devices for you. Yourself, you collect the hardware hash and import a CSV of up to 500 devices, with the Intune Administrator or Policy and Profile Manager role:

```powershell
New-Item -Type Directory -Path "C:\HWID"
Set-Location -Path "C:\HWID"
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
Install-Script -Name Get-WindowsAutopilotInfo
Get-WindowsAutopilotInfo -OutputFile AutopilotHWID.csv
```

For enrolled corporate devices, the profile setting **Convert all targeted devices to Autopilot** registers them; allow 48 hours. Removing the profile later doesn't deregister them.

Two rules decide many questions:

- If several profiles target a device, the **oldest created** profile applies.
- A profile change reaches a device already deployed only after a reset.

For **hybrid join**, add the Intune Connector for Active Directory and a Domain Join configuration profile. The device needs line of sight to a domain controller, or a VPN together with the option that skips the connectivity check. Microsoft recommends Microsoft Entra join for new devices.

A device preparation deployment is shorter: automatic enrollment, device group owned by Intune Provisioning Client, user group, assignment of apps and scripts to the device group, then the policy. Its timeout is between 15 and 720 minutes.

<!-- section: device-names | objectives: 2.1.3 -->
## Device name templates

In an Autopilot profile, set **Apply device name template** to Yes.

| Rule | Value |
| --- | --- |
| Length | 15 characters or fewer |
| Characters | Letters, numbers and hyphens; not only numbers |
| Variables | `%SERIAL%` (serial number), `%RAND:x%` (x random digits) |
| Join type | Microsoft Entra join only |

`CTS-%RAND:5%` gives names such as `CTS-40718`. With a long serial number, `%SERIAL%` can break the 15-character limit: check the hardware first.

> **Exam trap.** The template doesn't apply to hybrid joined devices. There, the Domain Join configuration profile accepts only a **prefix**, without variables.

Device preparation policies apply a name template only to devices that are associated with the tenant.

<!-- section: enrollment-status-page | objectives: 2.1.5 -->
## The Enrollment Status Page

The ESP shows progress during setup and can hold the desktop until apps and profiles are in place. Create it in **Devices > Windows > Enrollment > Enrollment Status Page**. It has three phases: device preparation, device setup and account setup.

| Setting | What to know |
| --- | --- |
| Show app and profile configuration progress | Must be Yes for the other settings to appear |
| Show an error when installation takes longer than the specified time | Default 60 minutes; hybrid join adds about 40 minutes |
| Only show page to devices provisioned by OOBE | Avoids showing it to every new user of a shared PC |
| Block device use until all apps and profiles are installed | Required for the reset, bypass and app selection options |
| Block device use until required apps are installed | All, or **Selected** (up to 100 apps) |
| Install Windows quality updates | Windows 11; Yes by default in new profiles; needs device use to be blocked |

The **Selected** list doesn't install anything. The apps must also be assigned as required to the user or the device. The ESP tracks apps, certificates, VPN and Wi-Fi profiles; it doesn't wait for PowerShell scripts.

A tenant has a default ESP and up to 50 others. The highest-priority profile targeted to the **device** applies first, then the one targeted to the **user**, then the default. Pre-provisioned and self-deploying modes use only a device-targeted ESP.

> **Exam tip.** The ESP times out and the apps mix MSI line-of-business packages with Win32 apps? Both installers compete. Repackage the MSI as Win32.

<!-- section: windows-11-upgrade | objectives: 2.1.6 -->
## Upgrading to Windows 11

Start with eligibility: the **Work from anywhere** report in Endpoint analytics lists, on its Windows tab, which devices meet the hardware requirements and what is missing on the others.

Then create a **feature update policy** (Devices > Windows updates > Feature updates) that names a Windows 11 version:

- Devices must be Microsoft Entra joined or hybrid joined, enrolled, and send at least Required diagnostic data. LTSC editions are not covered.
- Ineligible devices don't install Windows 11: they stay on their current version.
- If an update ring also applies, set its feature update deferral to 0 and don't pause feature updates.
- The policy never downgrades a device, and creating it accepts the licence terms for your users.

Start with a pilot group, then use broader groups or a gradual rollout.

> **Exam trap.** Changing the **version** and changing the **edition** are different tasks. Pro to Enterprise uses subscription activation or the *Edition upgrade and mode switch* profile, never a feature update policy.

Windows 10 support ended on October 14, 2025: replace a PC that can't run Windows 11, or move its user to a Cloud PC.

<!-- section: windows-365 | objectives: 2.1.7 -->
## Windows 365 Cloud PCs

A Cloud PC is created when three things meet: a user with a Windows 365 licence, membership of a group, and a **provisioning policy** assigned to that group (Devices > Provision Cloud PCs). Nested groups are not supported, and if a user is targeted by several policies, only the first assigned one is used. Enterprise users also need Windows Enterprise, Intune and Microsoft Entra ID P1 licences.

| Network choice | Join type | Who manages the network |
| --- | --- | --- |
| Microsoft hosted network | Microsoft Entra join only | Microsoft; no Azure subscription |
| Azure network connection (ANC) | Entra join or hybrid join | You; the Cloud PC is attached to your virtual network |

An **ANC** needs a subscription, a resource group, a virtual network and a subnet, plus the domain, the organizational unit and join credentials for hybrid join. Windows 365 receives Reader on the subscription, network interface contributor on the resource group and network user on the virtual network. The health check must succeed before you can use the connection, and it is repeated regularly. Add alternate ANCs in the policy: the first healthy one is used.

**Images** come from the Microsoft gallery (updated monthly, with or without Microsoft 365 Apps) or from you. A custom image must be a generalized generation 2 image of Windows Enterprise, single session, with a 64 GB OS disk and no recovery partition. It must never have been joined or enrolled. The limit is 20 per tenant.

The **name template** has 5 to 15 characters and must contain `%RAND:y%` with y of at least 5, for example `CPC-%RAND:8%`.

> **Exam trap.** Editing the image or network in a provisioning policy doesn't change existing Cloud PCs. **Reprovision** them, which deletes the user's data and apps on the Cloud PC.

**Cloud PC configurations**, assigned to user groups, set local administrator rights, point-in-time restore and disaster recovery. They replace the **User settings (legacy)** policies, which still apply but can no longer be created or edited.

The provisioning policy can also select a device preparation policy (preview) so that apps are installed before the first connection. Windows 365 Frontline is now called **Windows 365 Flex** in the documentation: dedicated Cloud PCs used in shifts, or shared ones.

<!-- section: windows-backup | objectives: 2.1.8 -->
## Windows Backup

Windows Backup (Windows Backup for Organizations, renamed *Windows settings backup and restore* in recent pages) saves Windows **settings** and the **list of Microsoft Store apps** with the work account. It doesn't save files: that is the job of OneDrive.

| Half | Where | Scope |
| --- | --- | --- |
| Backup | Settings catalog policy, **Enable Windows backup** | Assigned to groups; Entra joined or hybrid joined devices. On by default from Windows 11, version 26H2, if the policy isn't configured |
| Restore | Devices > Enrollment > Windows > **Windows Backup and Restore**, set *Show restore page* to On | Whole tenant; off by default |

The restore page appears during setup when a user signs in to a **Microsoft Entra joined** device through a user-driven deployment and has at least one backup. It doesn't appear with self-deploying mode, the technician flow, Autopilot Reset or shared devices.

On Windows 11 24H2 and 25H2 with a recent update, a user who has a backup and missed that page can also restore at the **first sign-in after enrollment**. This second chance works on Entra joined and **hybrid joined** devices. For devices that are already enrolled, a settings catalog policy, **Enable Windows Restore**, turns restore on: the tenant setting only applies at enrollment.

> **Exam trap.** A hybrid joined PC can be backed up, but the restore page during setup requires Microsoft Entra join; only the restore at first sign-in accepts hybrid join. That suits a migration: back up the old hybrid PC, restore on the new Entra joined one.

Order for a Windows 11 refresh at Contoso: assign the backup policy to the old PCs, wait for a backup (every eight days, or started by the user), enable the restore page, then deliver the new PCs with user-driven Autopilot.

<!-- section: key-points -->
## Key points

- Hybrid join, kiosks or technician staging means Autopilot profiles; no registration and Entra join means device preparation.
- Pre-provisioned and self-deploying modes need a physical device with TPM 2.0 attestation; user-driven works on virtual machines.
- Autopilot profiles go to device groups, the oldest profile wins, and changes need a reset.
- Name templates: 15 characters, Entra join only; hybrid join uses a prefix in the Domain Join profile.
- ESP: 60 minutes by default, up to 100 selected apps, which must also be assigned as required.
- Feature update policy for the Windows 11 version; edition upgrade profile or subscription activation for the edition.
- Hybrid joined Cloud PCs always need an Azure network connection; a new image needs reprovisioning.
- Backup is a policy, on by default from version 26H2; restore during setup is a tenant setting that is off by default.

Read more: [compare Autopilot solutions](https://learn.microsoft.com/en-us/autopilot/device-preparation/compare), [Enrollment Status Page](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/setup-status-page), [Windows 365 provisioning policy](https://learn.microsoft.com/en-us/windows-365/enterprise/create-provisioning-policy).
