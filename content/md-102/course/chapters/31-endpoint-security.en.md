Endpoint security questions describe a protection to put in place and ask for the policy type, the profile, the prerequisite or the order of steps. This chapter covers the policies under **Endpoint security** in the Microsoft Intune admin center: antivirus, disk encryption, firewall, attack surface reduction, security baselines, App Control for Business, and the integration with Microsoft Defender for Endpoint.

<!-- section: endpoint-security-node | objectives: 3.1.1, 3.1.5 -->
## The Endpoint security node

| Requirement | Policy type |
| --- | --- |
| Scan settings, cloud protection, exclusions, tamper protection | Antivirus |
| BitLocker, Personal Data Encryption, FileVault | Disk encryption |
| Firewall state per network profile, port and app rules | Firewall |
| Block risky behaviors, USB devices, exploits | Attack surface reduction |
| Onboard devices to Defender for Endpoint | Endpoint detection and response |
| Allow only trusted apps to run | App Control for Business |
| Windows Hello for Business, local administrators, Windows LAPS | Account protection |
| Hundreds of recommended settings at once | Security baselines |

The same setting can also exist in the settings catalog, a template or a baseline. Intune gives none of these sources priority: two different values create a **conflict**. Manage each setting in one place.

The least-privileged built-in role for this node is **Endpoint Security Manager**. Help Desk Operator and Read Only Operator can only view it.

> **Exam trap.** These policies configure devices. They don't mark a device as noncompliant: that takes a compliance policy, and only Conditional Access blocks access.

<!-- section: antivirus | objectives: 3.1.1 -->
## Antivirus policies

| Profile (Windows) | What it sets |
| --- | --- |
| Microsoft Defender Antivirus | Real-time and cloud protection, scans, remediation |
| Microsoft Defender Antivirus exclusions | Excluded paths, extensions and processes only |
| Windows Security experience | What users see in the Windows Security app, and **tamper protection** |
| Defender Update controls | Release channel of engine, platform and security intelligence updates |

macOS and Linux have antivirus profiles too. A Mac needs the Defender for Endpoint app first.

When several policies target a device, exclusions **merge**: the device gets every path, extension and process from every policy. Other settings with different values conflict. A separate exclusions profile therefore lets you add an exclusion for one group without copying the whole policy.

**Tamper protection** stops local administrators, Group Policy and scripts from turning protection off. It requires a device onboarded to Defender for Endpoint (Plan 1 or 2). In recent profiles, it is the *Tamper Protection (On)* value of the **Controlled Configuration (Device)** setting.

To follow up, open **Endpoint security** > **Antivirus** > **Unhealthy endpoints**, or the **Antivirus agent status** and **Detected malware** reports.

<!-- section: disk-encryption | objectives: 3.1.2 -->
## Disk encryption policies

For BitLocker without any user interaction (silent encryption), combine these settings:

| Setting | Value |
| --- | --- |
| Require Device Encryption | Enabled |
| Allow Warning For Other Disk Encryption | Disabled |
| Allow Standard User Encryption | Enabled, if users aren't administrators |
| TPM startup PIN, startup key, key and PIN | Do not allow |

The device must be Microsoft Entra joined or hybrid joined, with TPM 1.2 or later, native UEFI, Secure Boot and the Windows Recovery Environment.

> **Exam trap.** Requiring a startup PIN or key blocks silent encryption, because a person has to choose it. If devices stay unencrypted, check that another policy, such as a baseline, doesn't require one.

Two other profiles exist. **Personal Data Encryption** (Windows 11 22H2 or later) encrypts files until the user signs in with Windows Hello for Business; it complements BitLocker. **FileVault** encrypts Macs and can escrow the personal recovery key in Intune.

<!-- section: recovery-keys | objectives: 3.1.2 -->
## Recovery keys and encryption status

| Requirement | Answer |
| --- | --- |
| An administrator reads a BitLocker key | Device page > **Recovery keys** > **Show Recovery Key**; the access is audited |
| Users read the key of their own device | Company Portal website or My Account portal |
| Forbid users from doing so | Microsoft Entra device setting **Restrict non-admin users from recovering the BitLocker key(s) for their owned devices** = Yes (default: No) |
| Users read keys only from a compliant device | Conditional Access with a compliant device requirement |
| Replace a key that was disclosed | Remote action **BitLocker key rotation** |
| See which devices are encrypted or ready | **Device encryption status** report |

The rotation action needs three settings in the policy: client-driven recovery password rotation turned on, recovery information saved to Microsoft Entra ID, and that information stored **before** BitLocker is enabled.

Keys live in Microsoft Entra ID, up to 200 per device. Beyond that limit, silent encryption fails on the device. Deleting the Entra device object deletes its keys: save them first.

Reading a key requires the Entra permission `microsoft.directory/bitlockerKeys/key/read`, included for example in Cloud Device Administrator and Helpdesk Administrator.

The **Device encryption status** report (**Devices** > **Manage devices** > **Configuration** > **Monitor**) lists the TPM version, the encryption readiness and the encryption status of the operating system drive. Data can take 24 hours to appear. *Not ready* doesn't prove that a device can't be encrypted. To block unencrypted devices, use a compliance policy.

For FileVault, administrators see the key only for Macs marked as **corporate**; users find theirs on the Company Portal website, or in the Company Portal app on a phone.

<!-- section: firewall | objectives: 3.1.3 -->
## Firewall policies

| Profile | Use it to |
| --- | --- |
| Windows Firewall | Turn the firewall on per network type (domain, private, public) and set default actions |
| Windows Firewall Rules | Allow or block a port, protocol, app or address; up to 150 rules per profile |
| Windows Hyper-V Firewall Rules | Filter Hyper-V containers such as Windows Subsystem for Linux |
| macOS firewall | Enable the firewall, block incoming connections, stealth mode, per-app rules |

By default, Windows Firewall blocks unsolicited inbound traffic and allows outbound traffic. To open TCP 3389 for one subnet, create a **rules** profile: direction inbound, protocol TCP, local port 3389, remote address range. A port can be set only when the protocol is TCP or UDP.

For more than 150 rules, create several profiles: rules from all assigned profiles are combined. By contrast, two *Windows Firewall* profiles with different values for one setting conflict, and the setting isn't applied.

**Endpoint security** > **Firewall** lists the MDM devices whose firewall is off.

<!-- section: attack-surface-reduction | objectives: 3.1.4 -->
## Attack surface reduction and Zero Trust

| Requirement | Profile |
| --- | --- |
| Stop Office from creating child processes, block obfuscated scripts, protect LSASS | Attack Surface Reduction Rules |
| Allow only approved USB storage devices | Device Control |
| Apply system-wide and per-app exploit mitigations | Exploit Protection |

Attack surface reduction (ASR) rules work only when Microsoft Defender Antivirus is the **primary** antivirus, in active mode. Each rule has a mode:

- **Audit**: logs what would have been blocked.
- **Warn**: blocks, and the user can select **Unblock** to bypass the block for 24 hours. From Defender platform version 4.18.26060, Unblock needs the approval of an administrator. For a lasting exception, use an exclusion. Not every rule supports it: see the [rules reference](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-reference).
- **Block**: blocks.

The order is audit, review the reports, add exclusions, then block, one group at a time. Three *standard protection* rules can usually be blocked without testing: LSASS credential stealing, abuse of vulnerable signed drivers, and persistence through WMI.

Rules from several policies merge as long as they don't contradict each other. Exclude a file for all rules with **Attack Surface Reduction Only Exclusions**, or for a single rule with the per-rule exclusion.

The same profile contains **controlled folder access**, which stops untrusted apps from changing files in protected folders: the answer when the stem speaks of ransomware. Start in audit mode, then allow the apps that you need.

> **Exam trap.** The App and browser isolation profile relied on Application Guard, which Windows 11 24H2 no longer includes. Don't choose it for current devices.

Zero Trust principles map to Intune features as follows:

| Principle | On endpoints |
| --- | --- |
| Verify explicitly | Compliance and device risk checked by Conditional Access at each access |
| Use least privilege | Standard users, Endpoint Privilege Management, Windows LAPS |
| Assume breach | ASR rules, EDR, encryption, network and device isolation |

<!-- section: security-baselines | objectives: 3.1.5 -->
## Security baselines

A baseline is a preconfigured group of settings with values recommended by Microsoft product teams. Baselines exist for Windows, Defender for Endpoint, Microsoft 365 Apps, Microsoft Edge and Windows 365, among others. You can edit any value.

| Situation | What to do |
| --- | --- |
| Start from Microsoft recommendations quickly | Baseline, pilot group first |
| Change one or two settings | Settings catalog or a specific endpoint security policy |
| Baseline and another policy disagree | Conflict: set the value in only one of them |
| A new baseline version is published | Existing profiles don't move by themselves |

To change version, select the profile, then **Update Version**, and keep or discard your customizations. Intune creates a **new** profile without assignments. Test it, assign it, then remove the assignments of the old one. After a newer version is released, the settings of an old profile become read-only, but it keeps applying.

The least-privileged role is **Policy and Profile Manager**. The Defender for Endpoint baseline isn't meant for virtual machines or virtual desktops.

> **Exam trap.** A Microsoft baseline isn't a certified CIS or NIST configuration. The CIS baseline in Intune is an audit-only preview.

<!-- section: defender-integration | objectives: 3.1.6, 3.1.7 -->
## Connecting Intune to Defender for Endpoint

To block risky devices, configure in this order:

1. In the Microsoft Defender portal, turn on **Intune connection** (**Settings** > **Endpoints** > **Advanced features**). In Intune, under **Endpoint security** > **Microsoft Defender for Endpoint**, turn on the platforms to evaluate.
2. **Onboard** the devices.
3. Create a compliance policy with **Require the device to be at or under the machine risk score** (Clear, Low, Medium or High).
4. Create a Conditional Access policy that requires a compliant device.

| Devices | Onboarding method |
| --- | --- |
| Windows enrolled in Intune, connection active | EDR policy, package type **Auto from connector** |
| Windows, no connection between the tenants | EDR policy with an onboarding package downloaded from the Defender portal |
| macOS | Deploy the Defender app, its configuration profiles and the onboarding file, as a custom profile |
| Android, iOS/iPadOS | Deploy the Defender app, with an app configuration policy |

The **EDR Onboarding Status** tab shows which devices are onboarded and can deploy a preconfigured policy to all Windows devices.

**Security settings management** applies antivirus, firewall, ASR and EDR policies to devices onboarded to Defender but **not enrolled** in Intune, including Windows Server and Linux. Of the ASR profiles, only Attack Surface Reduction Rules works this way, not Device Control. These devices appear as managed by **MDE**. An enrolled device receives its policies through Intune and ignores this channel.

> **Exam tip.** *EDR in block mode* is for devices whose primary antivirus is a third-party product: Defender Antivirus is passive, yet EDR can still remediate. It requires Defender for Endpoint Plan 2.

<!-- section: threats-incidents | objectives: 3.1.6 -->
## Investigating threats and triaging incidents

An **incident** groups related alerts, devices, users and evidence. In the Defender portal, open **Investigation & response** > **Incidents & alerts** > **Incidents**, sort by severity, then for each incident:

1. Assign an owner and set the status to *In progress*.
2. Read the attack story, the alerts and the device timeline.
3. Contain the threat with a response action.
4. Classify it (true positive, informational or expected activity, false positive) and set it to *Resolved*. For a false positive, undo the quarantine in the Action center and create an **Allow** indicator for the file.

| Requirement | Response action |
| --- | --- |
| Cut a device off the network but keep the Defender connection | Isolate device |
| Protect against an unmanaged device | Contain device |
| Let only Microsoft-signed programs run | Restrict app execution |
| Run commands remotely | Live response |
| Collect logs for analysis | Collect investigation package |

Plan 1 offers only a few of these actions, such as isolation and an antivirus scan. Live response and automated investigation need Plan 2.

When the security team requests a fix from vulnerability management, it appears in Intune under **Endpoint security** > **Security tasks**. The Intune administrator accepts the task, applies the fix and completes the task: accepting changes nothing on the devices.

<!-- section: app-control | objectives: 3.1.8 -->
## App Control for Business

App Control for Business (formerly Windows Defender Application Control, WDAC) decides which code may run on Windows. Two formats exist:

| Format | When |
| --- | --- |
| Built-in controls | Trust Windows components and Store apps, plus two options: apps with a good reputation, apps from **managed installers** |
| Enter XML data | Custom rules, or a supplemental policy that extends a base policy |

A **managed installer** tags the apps it installs, so that the policy can trust them. On the **Managed installer** tab, set the Intune Management Extension as a managed installer **before** deploying apps: apps installed earlier aren't tagged.

Recommended order: managed installer, apps, policy in **Audit only**, event review, then enforcement.

> **Exam trap.** Enabling the managed installer has no effect alone: a policy must trust it. And the *Application control* profile under Attack surface reduction uses AppLocker; it isn't App Control for Business.

To remove a custom policy, first deploy a version that allows everything, then delete it. A deleted policy can stay active until the device restarts.

<!-- section: key-points -->
## Key points

- Sources have no priority over each other: different values conflict, but antivirus exclusions and compatible ASR rules merge.
- Silent BitLocker: require encryption, disable the warning, allow standard users, no startup PIN or key.
- Users can read their own BitLocker keys by default; a Microsoft Entra device setting forbids it.
- ASR rules: Defender Antivirus active, audit first, then block.
- A new baseline version creates a new unassigned profile.
- Device risk: connection, onboarding, compliance policy, Conditional Access, in that order.
- Unenrolled but onboarded devices receive endpoint security policies through security settings management.
- App Control: managed installer first, audit, then enforce.
