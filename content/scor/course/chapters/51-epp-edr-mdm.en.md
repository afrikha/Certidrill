Topic 5.1 asks you to describe what an Endpoint Protection Platform (EPP) and an Endpoint Detection and Response (EDR) solution each do, and why a complete endpoint strategy needs both. Topic 5.2 asks you to describe endpoint device management and asset inventory systems such as Mobile Device Management (MDM). Exam items give a requirement ("block known malware before it runs", "find how a threat entered", "wipe corporate data from a lost phone", "deny network access to unregistered tablets") and ask which capability or system meets it. Cisco Secure Endpoint configuration and events are in the chapter on Cisco Secure Endpoint; this chapter gives the concepts behind them.

<!-- section: epp-vs-edr | objectives: 5.1.1 -->
## EPP, EDR and XDR

Cisco describes endpoint security as "the practice of protecting the devices that connect to a network", and the layers as follows:

| Layer | Cisco's one-line definition | Typical capabilities |
| --- | --- | --- |
| Antivirus | One preventive component that blocks known, signature-based threats | Signature scanning of files |
| EPP | Prevention at the point of entry: blocks known threats, including signature-based malware, before they execute | Antimalware (signatures, reputation, machine learning), exploit and memory protection, application control, device control, host firewall |
| EDR | Detection, investigation, and response on endpoints | Continuous recording of endpoint activity, behavioral detection, threat hunting, isolation, remediation |
| XDR | Correlated detection and response across multiple security layers | Endpoint plus network, email, cloud and identity telemetry in one investigation |

Cisco defines EDR as "a security technology that continuously monitors endpoints" to detect, investigate, and respond to threats that evade prevention-only tools. Its four core capabilities, in Cisco's words:

1. **Detection**: continuous monitoring and file analysis to flag malicious behavior.
2. **Containment**: isolating compromised endpoints to stop lateral movement.
3. **Investigation**: per-incident analysis, including sandboxing, to find how a threat entered.
4. **Elimination**: visibility into the full file lifecycle to remove the threat and remediate affected systems.

EPP answers "stop it before it runs"; EDR answers "it got in, or it is behaving badly: what happened, where else, and how do I contain it". Antivirus alone cannot stop advanced threats that evade signature-based defenses, which is why Cisco presents EPP and EDR as complementary rather than alternatives. A managed EDR (mEDR) service is the same technology operated by a vendor or partner on the customer's behalf.

> **Exam trap.** "EDR replaces antivirus" and "EPP and EDR are the same thing with different names" are both wrong. EPP is preventive and acts before execution; EDR assumes prevention will sometimes fail and provides the recording, hunting and response that prevention lacks. When a stem asks how a threat entered, which other devices have the file, or how to cut a host off the network during an investigation, the answer is an EDR capability.

<!-- section: detection-techniques | objectives: 5.1.1 -->
## Detection techniques and how they map to EPP and EDR

| Technique | How it decides | Strength | Weakness | Cisco Secure Endpoint example |
| --- | --- | --- | --- | --- |
| Signature | Matches a hash or a byte pattern of known malware | Fast, few false positives | Misses new or modified samples | TETRA (Windows) and ClamAV (Mac, Linux) offline engines; Advanced Custom Detections written in ClamAV signature formats |
| Reputation (cloud lookup) | Asks the cloud for the file's disposition by SHA-256 | Always current, light on the endpoint | Needs connectivity, unknown files get no verdict | Dispositions Clean, Malicious, Unknown |
| Machine learning and similarity | Scores file features or groups file families | Catches variants never seen before | Can produce false positives | SPERO (machine learning fingerprint), ETHOS (file grouping, not supported by Windows connector 8.6.0 and later) |
| Behavioral | Watches what a process does at run time | Catches fileless attacks, ransomware, exploitation | Acts after execution starts | Malicious Activity Protection, Behavioral Protection, Exploit Prevention, System Process Protection |
| Sandboxing | Detonates a sample in an instrumented virtual machine | Reveals intent of unknown files | Takes time (about 30 to 60 minutes for a file submitted from Secure Endpoint, depending on system load), evasive samples | File Analysis with Cisco Secure Malware Analytics |
| Retrospection | Re-evaluates files already seen when their disposition changes | Finds threats that were unknown when they arrived | Detection comes after the fact | Retrospective detections and quarantines |

**Retrospective security** is the idea that the verdict on a file can change after the file has been allowed: when the cloud later classifies an earlier "unknown" file as malicious, the console flags every endpoint that saw it, and the connector can quarantine it after the fact. The Secure Endpoint documentation notes that files are reviewed again for 7 days using Retrospective, which is why scheduled scans are optional.

**Indicators of compromise (IOCs)** are evidence that a system is already compromised (a file hash, a domain, a registry key, a sequence of process events). EPP mostly uses indicators of known-bad files to block; EDR correlates events into IOCs and maps them to MITRE ATT&CK tactics and techniques to describe the attack stage.

> **Exam tip.** Match the verb in the stem to the layer. "Prevent", "block before execution", "known malware" point to EPP. "Continuously record", "hunt", "trace", "root cause", "isolate", "retrospective" point to EDR. "Correlate endpoint with email, network and cloud" points to XDR.

<!-- section: secure-endpoint-epp-edr | objectives: 5.1.1 -->
## Cisco Secure Endpoint as EPP and EDR

Cisco Secure Endpoint (formerly AMP for Endpoints) combines both layers in one lightweight connector managed from a cloud console:

| Function | EPP side (prevent) | EDR side (detect, investigate, respond) |
| --- | --- | --- |
| Files | Cloud lookups, offline TETRA or ClamAV, blocked application lists, quarantine | File Trajectory (life cycle of a file across the organization), retrospective detections, File Analysis sandboxing |
| Processes and memory | Exploit Prevention, System Process Protection, Script Protection and Script Control, Malicious Activity Protection (ransomware) | Behavioral Protection events with observed activity, Device Trajectory (parent and child processes on one host) |
| Network | IP block lists and the Cisco Intelligence Feed with device flow correlation, Host Firewall | Network events in Device Trajectory, Network Profile of a file |
| Response | Outbreak Control lists (simple and advanced custom detections, application control) | Endpoint isolation, Orbital live queries, Inbox triage of compromises |

Some features depend on the license package: Orbital requires the Advantage package or higher, and Host Firewall is available with the Advantage and Premier packages. Cisco's product page places one-click isolation of an infected host in the Essentials package. A few operating limits from the user guide are worth knowing:

- The offline TETRA engine is a full antivirus replacement and should never be enabled if another antivirus product is installed.
- Orbital cannot be enabled while an endpoint is isolated.
- A SHA-256 added to a Simple Custom Detection or Blocked Applications list takes effect on a connector only when the cached disposition of that file expires (by default 1 hour for unknown and malicious files, 7 days for clean files); the chapter on Cisco Secure Endpoint gives the details.

> **Exam trap.** Cisco XDR is not an endpoint agent. Secure Endpoint is the endpoint product that provides EPP and EDR; Cisco XDR consumes its telemetry together with that of other products. A stem that asks for the solution installed on laptops to quarantine malware is answered by Secure Endpoint, not by XDR.

<!-- section: mdm-uem | objectives: 5.2.1 -->
## Endpoint device management: MDM and UEM

Cisco's ISE documentation describes MDM servers as systems that "secure, monitor, manage, and support mobile devices". When the same platform also manages laptops and desktops it is called **Unified Endpoint Management (UEM)**; Cisco ISE lists "Unified Endpoint Management and Mobile Device Management servers" together. Cisco Meraki Systems Manager is Cisco's cloud-managed example: a "complete endpoint management solution" for Android, Chrome OS, iOS, macOS and Windows devices that handles mobile device management, application distribution and security status enforcement from the Meraki dashboard.

| MDM function | What it does | Example requirement |
| --- | --- | --- |
| Enrollment | Brings a device under management | "New company iPads must be managed out of the box" |
| Configuration profiles | Push Wi-Fi, VPN, certificates, passcode rules, restrictions | "Every phone must use the corporate SSID with certificates" |
| Application management | Install, update or remove managed apps | "Deploy the expense app to sales devices only" |
| Compliance (security) policies | Evaluate device traits (Systems Manager names location, root or jailbreak status, cellular data limits and app lists) and act on violations | "Flag phones that are jailbroken" |
| Inventory | Report hardware, OS version, installed apps, location | "List all devices still running an old OS" |
| Remote actions | Lock, clear passcode, selective wipe, erase | "Remove corporate data from a lost BYOD phone without touching personal photos" |

Meraki Systems Manager offers several enrollment methods; which one fits depends mostly on who owns the device:

| Method | Devices | Fits |
| --- | --- | --- |
| Apple Automated Device Enrollment (ADE, formerly the Device Enrollment Program) or Apple Configurator | iOS, iPadOS and macOS devices the organization owns | Corporate-owned devices, enrolled and supervised in bulk |
| Android Device Owner mode or work profile | Android devices | Device Owner for corporate-owned devices; a work profile separates corporate apps on a personal device |
| Manual: the user opens enroll.meraki.com and enters the network ID shown in the dashboard (Windows and macOS can also install the Meraki agent) | iOS, iPadOS, Android, macOS, Windows | User-driven enrollment, typical for BYOD |
| Systems Manager Sentry enrollment SSID | Devices joining a Sentry-enabled Meraki wireless network | Forces enrollment before network access |

**Selective wipe** removes only managed apps and profiles; **erase** restores the device to factory settings. On a personally owned device the correct answer is almost always the selective wipe. Systems Manager security policies tag each device **Compliant** or **Violating** for each policy; those tags scope profiles and apps (for example, give an app only to compliant devices), and scheduled security reports can be emailed. Creating a policy by itself does not enforce or block anything: enforcement comes from what the tags are used for.

> **Exam trap.** Wiping a BYOD phone completely to remove corporate mail is the wrong answer when a selective (corporate) wipe exists. Likewise, an MDM compliance policy reports and tags; it is the network access control or the app scoping that turns "Violating" into a block.

<!-- section: mdm-ise | objectives: 5.2.1 -->
## MDM integration with Cisco ISE

Cisco ISE queries a connected MDM or UEM server and uses its attributes in authorization policies. The supported use cases are device registration (unregistered endpoints are redirected to an MDM-hosted page), device remediation (restricted access while the device is fixed), augmenting endpoint data with MDM attributes, polling the MDM server for compliance, and issuing remote actions through the MDM server from the ISE Endpoints page.

The integration flow:

1. A user associates a device with an SSID.
2. ISE calls the MDM server's API and receives the user's device list and its posture status.
3. A device not in the list is unregistered: ISE redirects the user to the MDM server's page.
4. The user registers (enrolls) the device; the MDM server redirects back to ISE.
5. ISE rechecks posture, notifies the user if the device is noncompliant, and issues a Change of Authorization (CoA) when it becomes compliant.

| Setting or action | Value |
| --- | --- |
| Compliance polling interval (External MDM Servers page) | Default 240 minutes (four hours), range 15 to 1440 minutes, 0 disables polling; not to be confused with the SNMP polling interval of a network device, set in seconds (default 3600) |
| MDM server availability check | Every five minutes |
| Attributes used in policies | Device registration and compliance status, disk encryption, PIN lock, jailbroken status, MDM server reachability, plus IMEI, model, OS version, serial number |
| Remote actions from ISE | Full Wipe (depending on the MDM vendor, removes the corporate apps or resets the device to factory settings), Corporate Wipe (removes apps configured in the MDM server policies), PIN Lock |

The ISE 3.3 guide lists verified vendors such as Microsoft Endpoint Manager Intune, JAMF Casper Suite, VMware Workspace ONE, IBM MaaS360, Ivanti, Citrix XenMobile, BlackBerry and Absolute.

> **Exam tip.** ISE does not manage the phone: it asks the MDM. A requirement such as "allow only enrolled, encrypted, non-jailbroken tablets on the corporate SSID" is met by integrating ISE with the MDM and writing authorization rules on the MDM attributes, with CoA when compliance changes.

<!-- section: asset-inventory | objectives: 5.2.1 -->
## Asset inventory systems

You cannot protect, patch or investigate an endpoint you do not know exists. The CIS Critical Security Controls (v8.1) start with exactly this: **Control 1, Inventory and Control of Enterprise Assets**, and **Control 2, Inventory and Control of Software Assets**; Control 7 (Continuous Vulnerability Management) and Control 10 (Malware Defenses) depend on them.

| Inventory source | What it knows | Blind spot |
| --- | --- | --- |
| MDM or UEM | Managed devices: hardware, OS version, installed apps, owner, compliance | Devices never enrolled |
| EDR connector console | Every device running the connector, its policy and group, connector version, detections | Devices without the connector |
| Network access control (Cisco ISE) | Every endpoint that authenticates or is profiled on the network | Devices that never touch the controlled network |
| Asset database or CMDB | Ownership, business role, lifecycle | Only as good as its feeds |

Good practice correlates these sources: a device seen by ISE but absent from the MDM or EDR console is an unmanaged asset to investigate. MDM and EDR also feed each other in Cisco's portfolio: the Secure Endpoint iOS connector is deployed through Meraki Systems Manager or another MDM, and the Android connector reports network telemetry only when deployed by an MDM in a work profile or fully managed device mode.

> **Exam trap.** Asset inventory is not vulnerability scanning. Inventory answers "what do we have and who owns it"; vulnerability management answers "which of those assets have exploitable flaws". The second needs the first.

<!-- section: key-points -->
## Key points

- EPP prevents at the point of entry (known threats, before execution); EDR continuously monitors, then detects, contains, investigates and eliminates; XDR correlates across endpoint, network, email and cloud.
- Detection techniques: signature, cloud reputation (Clean, Malicious, Unknown), machine learning (SPERO), behavioral engines, sandboxing (Secure Malware Analytics), retrospection.
- Cisco Secure Endpoint (formerly AMP for Endpoints) is both EPP and EDR; Cisco XDR is not an endpoint agent.
- MDM/UEM: enrollment, profiles, apps, compliance, inventory, remote lock and wipe. Selective wipe for BYOD, erase for factory reset. Meraki Systems Manager tags devices Compliant or Violating; a policy alone does not enforce.
- ISE with MDM: redirect unregistered devices to the MDM, authorize on MDM attributes, CoA on compliance change; polling default 240 minutes; Full Wipe (result depends on the MDM vendor), Corporate Wipe, PIN Lock from ISE.
- Asset inventory comes first (CIS Controls 1 and 2); correlate MDM, EDR and ISE views to find unmanaged devices.
