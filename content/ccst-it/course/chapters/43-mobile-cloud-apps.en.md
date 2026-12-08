This chapter groups three short exam topics: phones and tablets (restart, charging, connectivity, email, apps, mobile device management), virtualization and cloud vocabulary (providers, virtual machines and hypervisors, service models) and application issues (where apps may be installed from, and how to troubleshoot email, collaboration and productivity apps). In each case the exam expects the first sensible action, and the right team to escalate to.

<!-- section: restart-charging | objectives: 4.3.1 -->
## Restarting a phone and charging problems

A **restart** clears most temporary problems (frozen app, no network, Bluetooth that does not pair):

- **Android**: press the power button for a few seconds, then tap **Restart** (some models use the power and volume buttons together).
- **iPhone**, normal restart: turn it off and back on. If it does not respond, **force restart**: press and quickly release **volume up**, press and quickly release **volume down**, then press and hold the **side button** until the Apple logo appears.

A force restart does not erase data. A **factory reset** does: it is never the first step, and on a company phone it is done (or approved) by IT.

**Phone not charging**, in order:

1. Check the **cable** and the **power adapter** (try another known-good set and another outlet).
2. Remove **debris** (lint) from the charging port, then plug the cable in firmly.
3. Read the alerts: "accessory not supported" points to a dirty or damaged port, a defective cable, or a charger not made for charging the device.
4. Check the **temperature**: when the battery is too warm, charging above 80 % can pause until it cools.
5. **Optimized Battery Charging** (iPhone) can also hold the charge at 80 % until the user usually needs the phone: this is normal behavior, not a fault.

> **Exam trap.** A phone that stops at 80 % overnight is usually following **Optimized Battery Charging** or protecting a warm battery. Replacing the battery or the phone is not the first answer.

<!-- section: mobile-connectivity | objectives: 4.3.1 -->
## Mobile connectivity

| Symptom | First checks |
| --- | --- |
| No network at all | **Airplane mode** off; restart; for cellular, check the SIM or eSIM and the line's status with the carrier |
| One Wi-Fi network fails, others work | **Forget** the network and join again (new password, changed security type); right SSID |
| Connected to Wi-Fi, no internet | Captive portal of a guest network (open the browser to accept the terms); same checks as a PC (address, gateway, DNS) |
| Bluetooth headset does not connect | Bluetooth on, device in pairing mode, remove the old pairing and pair again |
| Company apps fail off-site | VPN connected and allowed by the MDM profile |

If nothing else works, **reset the network settings**: this removes saved Wi-Fi networks and passwords, cellular, VPN and APN settings, but not the user's data.

- iPhone: **Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings**.
- Android (Pixel; labels vary by manufacturer): **Settings > System > Reset options > Reset Wi-Fi, mobile & Bluetooth**.

On a managed phone, Wi-Fi, VPN and email profiles installed by the MDM come back from the MDM, not from the user.

> **Exam trap.** "Reset network settings" and "erase all content and settings" are very different: the first keeps photos, apps and data; the second is a factory reset.

<!-- section: mobile-email-apps | objectives: 4.3.1 -->
## Email setup, mobile apps and collaboration software

**Email.** A company Microsoft 365 or Exchange mailbox is usually added through the Outlook app or the phone's built-in mail app with the user's work account (often with **MFA**), or pushed by the MDM. A generic mailbox needs the server names, the user name and the ports:

| Protocol | Role | Ports (TLS) |
| --- | --- | --- |
| **IMAP** | Reads mail and keeps it **on the server**: the same folders on every device | 993 (implicit TLS), 143 (STARTTLS) |
| **POP3** | **Downloads** mail to one device, often deleting it from the server | 995 (implicit TLS), 110 (STARTTLS) |
| **SMTP** submission | **Sends** mail | 587 (STARTTLS), 465 (implicit TLS) |

A user who reads mail on a phone and later cannot find it on the PC is probably using **POP3**: IMAP or Exchange keeps devices in sync.

**Mobile apps.** Install them from **Google Play** or the **App Store**, or from the company's **MDM portal** for work apps. When an app misbehaves: update it, force stop and reopen it, check its permissions (camera, microphone, notifications, location), clear its cache (Android, in the app's storage settings), and reinstall it if needed. A phone with a very old OS version may no longer receive app updates.

**Collaboration software** (Webex, Microsoft Teams, Slack, Zoom) on a phone: most tickets are **permissions** (microphone, camera, notifications denied when the app first asked), **notifications** silenced by a focus or do-not-disturb mode, the **wrong audio device** (call goes to a Bluetooth headset), or a sign-in that MFA or the MDM blocks.

> **Exam tip.** Colleagues cannot hear the user in a mobile meeting app: check the app's **microphone permission** and the selected audio output (Bluetooth headset) before suspecting the network.

<!-- section: mdm | objectives: 4.3.1 -->
## Basic understanding of MDM

**Mobile device management (MDM)** lets the organization manage phones, tablets and computers centrally: Microsoft Intune, Cisco Meraki Systems Manager, Jamf and others. The device is **enrolled** once; the MDM then:

- pushes **configuration profiles**: Wi-Fi, VPN, email account, certificates, restrictions (camera, app installation, copy and paste between work and personal apps);
- installs and updates **company apps**;
- checks **compliance** (passcode set, OS version, encryption, not jailbroken or rooted); a non-compliant device can lose access to company email and files;
- runs remote actions: **lock**, **locate**, reset the passcode, **wipe**.

| Remote action | Effect | Use |
| --- | --- | --- |
| **Wipe** (full) | Factory reset: all personal and company data, apps and settings removed | Company-owned device lost or stolen, or reassigned |
| **Retire** (selective wipe) | Company apps, data, email profiles, Wi-Fi, VPN and certificates removed; the device leaves management; **personal data stays** | Employee leaves the company with a personal (BYOD) phone |

On personal devices, the company manages only a separate work space: the Android **work profile**, or Apple's user enrollment. IT cannot see or erase the user's personal photos and messages there.

> **Exam trap.** For a departing employee's **personal** phone, the answer is **Retire** (selective wipe), not a full wipe that would erase the user's personal data. For a lost **company** phone, a full **Wipe** is appropriate.

<!-- section: ios-android | objectives: 4.3.2 -->
## Device OS: iOS and Android

| | iOS (iPhone) and iPadOS | Android |
| --- | --- | --- |
| Maker | Apple only, on Apple hardware | Google (open source base), used by many manufacturers (Samsung, Google Pixel…) |
| Updates | From Apple: **Settings > General > Software Update** | Schedules vary by device, **manufacturer** and mobile **carrier** (Google publishes the Pixel schedule): check with the manufacturer or carrier |
| App store | **App Store** | **Google Play** (and manufacturer stores) |
| Apps from other sources | No "unknown sources" switch: apps come from the App Store, the organization's MDM, or alternative app distribution, which Apple offers only in Brazil, Japan and the European Union (web downloads only in the EU) | Possible: Google recommends Google Play but allows apps from other (unknown) sources, which put the device and personal data at risk |
| Built-in protection | App review, sandboxing | **Google Play Protect** scans apps, including those installed from outside Google Play |
| Settings vary | Same menus on every iPhone of a given iOS version | Menus and names vary by manufacturer and Android version |

> **Exam trap.** On Android, menu paths differ between manufacturers: give a user the setting's name and confirm it on their screen, rather than a Pixel path for a Samsung phone. The OS version, not the manufacturer, decides whether updates are still available on iPhone.

<!-- section: cloud-providers | objectives: 4.4.1 -->
## Cloud providers: AWS, Azure and Google Cloud

The three large public cloud providers offer the same building blocks under different names:

| Need | Amazon Web Services (AWS) | Microsoft Azure | Google Cloud Platform (GCP) |
| --- | --- | --- | --- |
| Virtual machines | Amazon EC2 | Azure Virtual Machines | Compute Engine |
| Object storage (files, backups) | Amazon S3 (buckets) | Azure Blob Storage | Cloud Storage (buckets) |
| Identity and access | AWS IAM | Microsoft Entra ID and Azure role-based access control | Cloud IAM |
| Web management | AWS Management Console | Azure portal | Google Cloud console |
| Provider status | AWS Health Dashboard | Azure status and Azure Service Health | Google Cloud Service Health |

All three run datacenters grouped in **regions** (a geographic area) and **availability zones** (separate datacenters within a region). Microsoft 365 is a software service that runs in Microsoft's cloud and uses Microsoft Entra ID for sign-in; Google Workspace plays the same role on Google Cloud.

> **Exam tip.** When many users report the same cloud service failing at once, check the provider's **status page** before troubleshooting each device: a provider outage is escalated and communicated, not fixed at the help desk.

<!-- section: virtualization | objectives: 4.4.2 -->
## Virtual machines and hypervisors

A **virtual machine (VM)** is a computer emulated in software: it has its own virtual CPU, memory, disk (a file on the host) and network adapter, and runs its own operating system (the **guest**) on a physical computer (the **host**). The **hypervisor** shares the host's hardware between the VMs and isolates them from each other.

| | Type 1 (bare metal) | Type 2 (hosted) |
| --- | --- | --- |
| Runs on | Directly on the hardware | As an application on a host OS (Windows, macOS, Linux) |
| Examples | VMware ESXi, Microsoft Hyper-V, KVM | Oracle VirtualBox, VMware Workstation, Parallels Desktop |
| Typical use | Datacenters and cloud providers | A technician's or developer's computer: testing, old applications, another OS |

Support points:

- Virtualization must be enabled in the host's **UEFI/BIOS** (Intel VT-x or AMD-V); otherwise the hypervisor cannot start VMs.
- The host needs enough **RAM**, **CPU** and **disk** for itself and every running VM: a slow VM often means an overloaded host.
- **Snapshots** (Hyper-V calls them **checkpoints**) save a VM's state to return to it after a failed test; NIST SP 800-125 notes that snapshots can serve as backups, but with limits: follow the organization's backup policy rather than relying on snapshots alone.
- VM network modes: **NAT** (the VM shares the host's address), **bridged** (the VM gets its own address on the physical network), **host-only** or internal (the VM talks only to the host or other VMs).
- **Containers** share the host's kernel and package only an application and its dependencies: lighter than VMs, but not a full separate OS.

> **Exam trap.** Hyper-V is a **type 1** hypervisor even when it is enabled on a Windows 11 Pro PC: Windows itself then runs on top of it. VirtualBox on the same PC is **type 2**.

<!-- section: cloud-models | objectives: 4.4.3 -->
## Recognizing cloud models to direct the incident

The service model says **who manages what**, and therefore who must fix it:

| Model | The provider manages | The customer manages | Examples | Incident goes to |
| --- | --- | --- | --- | --- |
| **SaaS** (software as a service) | Everything up to the application | Users, their data, the application's settings | Microsoft 365, Webex, Google Workspace, Salesforce | The team that administers the service, which opens a case with the vendor if the service itself fails |
| **PaaS** (platform as a service) | Hardware, OS, runtime | The application code and its data | Azure App Service, Google App Engine, AWS Elastic Beanstalk | The application or development team |
| **IaaS** (infrastructure as a service) | Hardware, network, virtualization | OS, patches, applications, data | Amazon EC2, Azure Virtual Machines, Compute Engine | The server or cloud infrastructure team |
| On-premises | Nothing | Everything | The company's own servers | Internal infrastructure teams |

Deployment models: **public** cloud (shared provider infrastructure, such as AWS, Azure, GCP), **private** cloud (used by one organization), **hybrid** (public and private or on-premises together), **community** (shared by organizations with common needs).

Whatever the model, the customer always manages its **users, access and data**: a user who cannot sign in to a SaaS app because of a forgotten password or a missing license is still handled by the company's own help desk and identity team.

> **Exam trap.** A web application that the company's developers built and run on a PaaS returns errors: the incident goes to the **application team**, not to the cloud provider. The provider is involved only when its status page shows an outage of the platform.

<!-- section: app-sources | objectives: 4.5.1 -->
## Marketplace or approved application installation: untrusted and unknown sources

Install applications only from **trusted sources**:

- the official stores: **Microsoft Store**, Mac **App Store**, **App Store** on iPhone, **Google Play**;
- the organization's **approved** catalog: the MDM company portal, a software center, or a package deployed by IT.

An app from an **untrusted or unknown source** (a download link in an email, a pop-up that says the PC is infected, a "free" version of paid software, a file shared on a forum) may contain **malware**, steal credentials, or break licensing rules. The operating systems warn against them:

| Platform | Protection |
| --- | --- |
| Windows | **Microsoft Defender SmartScreen** warns before running an unrecognized app; **User Account Control** asks for administrator approval to install |
| macOS | **Gatekeeper** blocks apps that are not from the App Store or an identified developer; **Open Anyway** is a deliberate override |
| Android | Apps from unknown sources are possible but risky; **Google Play Protect** checks apps from Google Play and from other sources, and can remove harmful ones |
| iOS | No sideloading switch; apps come from the App Store, the MDM, or alternative app distribution in Brazil, Japan and the EU only |

What the support technician does: steer the user to the approved version or the company catalog, open a **request** for software that is not approved yet (security and license review), and never disable SmartScreen, Gatekeeper or Play Protect to make an installation work. Standard users without administrator rights cannot install most desktop software: that is **least privilege**, not a fault to bypass.

> **Exam trap.** A user wants a free PDF editor found on a website. The right answer is the approved catalog or a software request, not granting temporary administrator rights or clicking through the SmartScreen warning.

<!-- section: productivity-apps | objectives: 4.5.2 -->
## Email, collaboration and productivity applications

| Symptom | Likely cause and first action |
| --- | --- |
| Outlook (classic, Windows) crashes or hangs at start | An add-in: start it in **safe mode** (`outlook.exe /safe`); if it works, disable add-ins and re-enable them one at a time |
| Messages stay in the Outbox | Offline mode, network, attachment too large, or a sending authentication problem |
| No new mail arrives, others receive theirs | Mailbox full, an inbox rule moving messages, junk email folder, or offline mode |
| A Microsoft 365 app keeps failing | **Quick Repair** first, then **Online Repair** (Windows: the Microsoft 365 entry in installed programs, **Change**) |
| "Unlicensed product" or repeated sign-in prompts | The user's license or account: check the license assignment, sign out and in |
| "File locked for editing by another user" | Someone has the file open; with OneDrive or SharePoint, co-authoring lets both edit. Excel 2016, 2019 and 2021 (LTSC) do not support co-authoring: one user opening the file in them locks it for the others, so use Excel for the web or a Microsoft 365 version |
| Teams, Webex or Zoom: others cannot hear or see the user | App's selected microphone, speaker and camera; OS privacy permissions; another app holding the camera |
| Meeting app works at home, not in the office | Firewall or proxy blocking the media ports: escalate to the network team |

General order: confirm the scope (one user or many), check the service's status page, update the app, restart it, then repair or reinstall. Many problems are account issues (license, password expired, MFA), which belong to the identity team, not to the app.

> **Exam tip.** If several users of the same SaaS app fail at the same moment, check the provider's service health first; if only one user fails, look at that user's device, app version, account and license.

<!-- section: key-points -->
## Key points

- Phone frozen: restart or force restart (iPhone: volume up, volume down, hold side button); factory reset is a last resort and IT-approved.
- Not charging: cable, adapter, debris, temperature; Optimized Battery Charging holding at 80 % is normal.
- Reset network settings removes Wi-Fi, cellular, VPN and APN settings, not data.
- IMAP keeps mail on the server (993); POP3 downloads to one device (995); SMTP submission sends (587 or 465).
- MDM: enrollment, profiles, compliance, lock, wipe; Retire removes company data only (BYOD).
- iOS updates from Apple; Android updates from Google or the manufacturer; Android allows apps from unknown sources, at a risk; alternative iPhone app distribution only in Brazil, Japan and the EU.
- AWS EC2/S3/IAM, Azure Virtual Machines/Blob Storage/Entra ID, GCP Compute Engine/Cloud Storage/Cloud IAM; check provider status pages.
- Type 1 hypervisor on hardware (ESXi, Hyper-V, KVM); type 2 on a host OS (VirtualBox, Workstation, Parallels).
- SaaS: service admins and vendor; PaaS: application team; IaaS: server or cloud team; users and data always stay the customer's.
- Install only from official stores or the approved catalog; never bypass SmartScreen, Gatekeeper or Play Protect.
