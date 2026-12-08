An organization can only protect the devices and software it knows about, and only if they meet its policy and stay up to date. This chapter covers how a technician verifies that endpoints comply (inventory, deployment, backups, PCI DSS, HIPAA, GDPR, BYOD) and keeps them updated (Windows Update, applications, drivers, firmware, patching).

<!-- section: hardware-inventory | objectives: 3.3.1 -->
## Hardware inventory and asset management

**Asset management** tracks every device from purchase to disposal. Its inventory is the first security control: an unknown laptop is never patched, never scanned and never wiped when it leaves.

| Record for each asset | Why it matters for security |
| --- | --- |
| Asset tag and serial number | Identifies the device when it is lost, stolen or returned |
| Type, model, operating system | Tells which updates and vulnerabilities apply |
| Owner, department, location | Who to contact; who is responsible |
| Network identifiers (hostname, MAC address) | Matches the device seen on the network with the record; an unmatched device is a rogue device |
| Purchase date, warranty, end of support | Plans replacement before the vendor stops security updates |
| Lifecycle status (in stock, deployed, in repair, retired) | A retired device must have its data securely erased before disposal |

Discovery tools and management agents (Microsoft Intune, Microsoft Configuration Manager, network scans) build the inventory. A technician can read the identifiers locally:

```powershell
Get-CimInstance -ClassName Win32_BIOS | Select-Object SerialNumber
Get-ComputerInfo -Property CsManufacturer, CsModel, OsName
```

```bash
sudo dmidecode -s system-serial-number      # Linux
system_profiler SPHardwareDataType          # macOS: model, serial number
```

> **Exam trap.** Asset management is a security control, not only an accounting task: a device missing from the inventory is a device nobody patches or monitors. Disposal is part of it: wipe or destroy storage before a device leaves the organization.

<!-- section: software-inventory | objectives: 3.3.2 -->
## Software inventory

The **software inventory** lists every installed application with its version, publisher and licence on each endpoint. It answers three security questions: which computers run a version with a known vulnerability, which software is **unauthorized** (not on the approved list), and which software has reached end of support.

```powershell
winget list                     # installed applications and versions (Windows)
```

```bash
dpkg -l                         # Debian, Ubuntu
rpm -qa                         # Red Hat family
system_profiler SPApplicationsDataType    # macOS
```

Unauthorized software is removed or reviewed for approval. **Application allowlisting** goes further and lets only approved programs run (AppLocker or App Control for Business on Windows); a **blocklist** forbids known bad or unwanted programs and lets everything else run.

> **Exam tip.** Allowlisting (only approved programs run) is stronger than blocklisting (known bad programs are blocked) because new, unknown malware is not on any blocklist.

<!-- section: program-deployment | objectives: 3.3.3 -->
## Program deployment

Software reaches endpoints through a **controlled deployment**, not through users installing what they find:

- Users work with **standard accounts**, so they cannot install software system-wide by themselves.
- IT publishes approved applications through a management tool (Microsoft Intune with the Company Portal app, Microsoft Configuration Manager, Group Policy, a Mac or Linux management tool) or a **standard image** for new computers.
- Packages come from the vendor or a trusted repository and are **signed**.
- New software and new versions follow the same path as patches: **test**, deploy to a **pilot** group, then to everyone, with a way back.

> **Exam trap.** Giving a user local administrator rights so they can install one application solves today's ticket and opens every computer to any installer, including malware. Deploy the application centrally instead.

<!-- section: data-backups | objectives: 3.3.4 -->
## Data backups

Backups protect **availability** and **integrity**: they are the way back after ransomware, deletion, corruption or hardware failure.

| Type | Copies | Backup speed and size | Restore needs |
| --- | --- | --- | --- |
| Full | Everything selected | Slowest, largest | The last full backup only |
| Incremental | Changes since the last backup of any type | Fastest, smallest | The last full plus every incremental since |
| Differential | Changes since the last full backup | Grows each day until the next full | The last full plus the last differential |

Good practice:

- **3-2-1 rule**: at least three copies of the data, on two different types of media, one of them off-site.
- Keep at least one copy **offline** or **immutable** (cannot be changed or deleted for a set period): ransomware encrypts or deletes the backups it can reach.
- **Encrypt** backups and control who can read and restore them: a backup holds the same sensitive data as the original.
- **Test restores** regularly: a backup that was never restored is not proven to work.

> **Exam trap.** Synchronization (a cloud folder that mirrors a laptop) is not a backup: a deletion or an encryption by ransomware is synchronized too. A backup keeps earlier versions that the incident cannot reach.

<!-- section: regulatory-compliance | objectives: 3.3.5 -->
## Regulatory compliance: PCI DSS, HIPAA, GDPR

Some data comes with legal or contractual security obligations. Endpoints that store or process it must meet them, and the organization must be able to prove it (audits, documentation).

| Regulation | Applies to | Protected data | Endpoint consequences |
| --- | --- | --- | --- |
| **PCI DSS** (Payment Card Industry Data Security Standard), an industry standard enforced through contracts with card brands and banks | Any organization that stores, processes or transmits payment card data | Cardholder data (card number, cardholder name, expiry) and sensitive authentication data | Antimalware, timely patching, firewalls, strong access control, logging, protection of stored card data; audits or self-assessments |
| **HIPAA** (US Health Insurance Portability and Accountability Act) | US covered entities (health plans, healthcare providers, clearinghouses) and their business associates | Protected health information (PHI); its Security Rule protects electronic PHI (ePHI) | Administrative, physical and technical safeguards: access control, audit logs, integrity, encryption, device and media controls |
| **GDPR** (EU General Data Protection Regulation; RGPD in French) | Organizations processing personal data of people in the EU, wherever the organization is | Personal data: any information about an identified or identifiable person | Security appropriate to the risk (encryption, pseudonymization, access control, backups); breaches notified to the supervisory authority within 72 hours where required; fines up to 20 million euros or 4 % of worldwide annual turnover |

> **Exam trap.** Match the regulation to the **data**, not to the country or the industry name alone: card numbers → PCI DSS; patient health records in the US → HIPAA; personal data of EU residents → GDPR. One organization can be subject to all three.

<!-- section: byod | objectives: 3.3.6 -->
## BYOD

**Bring your own device (BYOD)** lets employees use personal phones, tablets or laptops for work. The organization does not own the device, so it secures the **work data** on it, within a written BYOD policy the user accepts. The exam names four areas:

| Area | What it means | Examples |
| --- | --- | --- |
| **Device management** | The device is enrolled in mobile device management (MDM) and must meet **compliance** rules before reaching company resources | Minimum OS version, screen lock and passcode, no jailbreak or root, encryption on; non-compliant devices are blocked |
| **Data encryption** | Work data is encrypted at rest and in transit | Device encryption (built into iOS and Android, BitLocker, FileVault), encrypted work apps, VPN or TLS |
| **App distribution** | Work apps come from a managed source and can be removed by IT | Company app catalog (Company Portal), managed Apple or Google Play apps |
| **Configuration management** | IT pushes settings instead of the user configuring them | Wi-Fi and VPN profiles, certificates, e-mail profile, restrictions such as blocking copy from work to personal apps |

Two approaches: **MDM** manages the whole device (common for company-owned devices); **mobile application management (MAM)** manages only the work apps and their data, which suits personal devices where users refuse full control. Android's **work profile** and Apple's **User Enrollment** keep work and personal data in separate containers.

When an employee leaves or loses the device, IT performs a **selective wipe** (Intune calls the device action **Retire**): it removes company data and apps but leaves personal photos and apps. A **full wipe** (factory reset) is for company-owned devices or with the user's explicit agreement.

> **Exam trap.** On a personal device, the proportionate answer protects the company data (container, selective wipe, app protection) rather than taking full control of the device. A full remote wipe of an employee's personal phone is rarely the right first choice.

<!-- section: windows-update | objectives: 3.4.1 -->
## Windows Update

Microsoft publishes the **monthly security update** on the **second Tuesday of each month** (Patch Tuesday, also called Update Tuesday), typically at 10:00 AM Pacific Time. Windows updates are **cumulative**: the latest one contains all earlier fixes, so a computer that missed several months installs only the newest.

| Release | When | Notes |
| --- | --- | --- |
| Monthly security update | Second Tuesday | Security and quality fixes; most organizations treat it as mandatory |
| Optional non-security preview | Fourth week of the month | Lets IT test next month's non-security changes early |
| Out-of-band (OOB) update | When needed | An urgent fix that cannot wait for the next monthly update |
| Annual feature update | Second half of the year | New Windows version; starts its support period |

On a single computer: **Settings, Windows Update, Check for updates**; updates can be paused for a limited time, and most need a restart to finish. `Get-HotFix` lists installed updates.

In organizations, updates are approved and scheduled centrally: **Windows Update client policies** managed with Microsoft Intune, **Windows Autopatch**, **Windows Server Update Services (WSUS)**, Microsoft Configuration Manager, or non-Microsoft tools. Devices are grouped into **rings** (test, pilot, broad) so that a faulty update reaches a few computers first.

> **Exam trap.** A pending restart means the update is not yet in effect: the computer stays vulnerable until it restarts. "Installed, restart required" is not compliant.

<!-- section: application-updates | objectives: 3.4.2 -->
## Application updates

Attackers often target applications rather than the operating system: browsers, PDF readers, office suites, collaboration and remote-access tools. Windows Update does not update most third-party applications.

- Enable **automatic updates** where the application supports them (browsers update themselves; restart the browser to apply).
- Use a management tool or package manager to update in bulk: `winget upgrade` lists available upgrades on Windows and `winget upgrade --all` installs them; `softwareupdate --list` on macOS; the distribution's package manager on Linux.
- **Remove** applications that are not needed: unused software still carries vulnerabilities.

```bash
sudo apt update && sudo apt upgrade     # Debian, Ubuntu: refresh package lists, then upgrade
sudo dnf upgrade                        # Red Hat family
```

> **Exam tip.** A fully patched operating system with an outdated browser or PDF reader is still vulnerable. Software inventory tells you which versions are installed; application updates close the gap.

<!-- section: device-drivers | objectives: 3.4.3 -->
## Device drivers

A **driver** lets the operating system control a piece of hardware (graphics, network, storage). Drivers run with high privileges, often in the kernel, so a vulnerable or malicious driver can give an attacker full control.

- Get drivers from **Windows Update** or the **hardware manufacturer**, never from download sites or links in e-mails.
- Prefer **signed** drivers; Windows requires kernel-mode drivers to be signed, and Microsoft maintains a blocklist of known vulnerable drivers.
- If a new driver causes problems: **Device Manager**, device **Properties**, **Driver** tab, **Roll Back Driver**.

```text
C:\>pnputil /enum-drivers
```

`pnputil /enum-drivers` lists the third-party driver packages installed on Windows, with their provider, version and date.

> **Exam trap.** A driver from an unofficial "driver updater" site is a classic malware vector. The safe sources are Windows Update and the manufacturer's support site.

<!-- section: firmware | objectives: 3.4.4 -->
## Firmware

**Firmware** is the software stored on the hardware itself: the computer's UEFI (or legacy BIOS), and the firmware of SSDs, network cards, routers, switches, access points, printers and IoT devices. Firmware runs before the operating system, so malware there survives a reinstallation of the OS.

- Update firmware from the **manufacturer** (through Windows Update for many PCs, the vendor's tool, or the device's admin page), and check the file's **hash** when the vendor publishes it.
- Do not interrupt a firmware update: a power loss can leave the device unusable. Plug laptops in.
- Protect the firmware: an administrator password on UEFI settings, **Secure Boot** on (only signed boot loaders start), the TPM enabled for disk encryption.
- Network and IoT devices are often forgotten: they need the same follow-up, and replacement when firmware updates stop.

On Linux, `fwupdmgr get-updates` lists firmware updates published for the computer through the Linux Vendor Firmware Service.

> **Exam tip.** A SoHo router running years-old firmware is a common exam scenario: the answer is to update its firmware from the vendor (and change default credentials), not to replace the endpoint antivirus.

<!-- section: patching | objectives: 3.4.5 -->
## The patching process

**Patch management** is the repeatable process that applies all of the above. Its usual order:

1. **Inventory** hardware and software (you cannot patch what you do not know).
2. **Monitor** vendor advisories and vulnerability sources for new patches.
3. **Assess and prioritize**: severity, whether the flaw is actively exploited, how exposed and how critical the affected systems are.
4. **Test** the patch on representative systems.
5. **Deploy** in rings (pilot group, then everyone), in a maintenance window, with a **rollback** plan and a backup.
6. **Verify** that every device installed it (reports, rescan) and follow up on failures.
7. **Document** the change and update the inventory.

Emergency patches for actively exploited flaws shorten testing, never verification. When a system **cannot be patched** (no fix yet, end of support, a medical or industrial device that must not change), apply **compensating controls**: isolate it on its own network segment, restrict access with firewall rules, disable the vulnerable service, monitor it closely, and plan its replacement.

> **Exam trap.** "Install patches as soon as they are released on every production server" skips testing; "wait several months to be sure" leaves systems exposed. The expected answer is prioritized, tested, staged deployment, fastest for critical and actively exploited flaws.

<!-- section: key-points -->
## Key points

- Inventory first: hardware (serial, owner, end of support, disposal) and software (versions, unauthorized software). Allowlisting beats blocklisting; deploy software centrally.
- Backups: full, incremental (changes since last backup), differential (changes since last full); 3-2-1, one offline or immutable copy, encrypted, restores tested. Synchronization is not backup.
- PCI DSS → card data; HIPAA → US health information (ePHI); GDPR → personal data of people in the EU (72-hour breach notification to the authority where required).
- BYOD: MDM compliance, encryption, managed app distribution, pushed configuration; MAM or work profile for personal devices; selective wipe of company data.
- Windows monthly security update on the second Tuesday, cumulative; restart pending = not protected; rings via Intune, Autopatch, WSUS or Configuration Manager.
- Update third-party applications too; drivers and firmware only from Windows Update or the manufacturer.
- Patching: inventory, monitor, prioritize, test, deploy in rings with rollback, verify, document; compensating controls for what cannot be patched.
