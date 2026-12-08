A SOC analyst rarely owns these management processes, but reads every alert against them: which asset is this, what should its configuration be, was the patch installed? This chapter covers the five management concepts of the exam topics (asset, configuration, mobile device, patch and vulnerability management) using the NIST definitions: the Cybersecurity Framework (CSF) 2.0 for assets, SP 800-128 for configuration management, SP 800-124 Rev. 2 for mobile devices and SP 800-40 Rev. 4 for patch and vulnerability management.

<!-- section: asset-management | objectives: 5.1.1 -->
## Asset management

Asset management identifies and manages the assets that let the organization achieve its business purposes (data, hardware, software, systems, facilities, services, people) consistent with their relative importance to organizational objectives. The NIST CSF 2.0 places it first in the Identify function (category ID.AM), because every other control depends on it: you cannot patch, monitor or protect a system you don't know exists.

| CSF 2.0 outcome | What it means in practice |
| --- | --- |
| ID.AM-01 | Inventory of hardware managed by the organization |
| ID.AM-02 | Inventory of software, services and systems |
| ID.AM-03 | Representations of authorized network communication and internal and external data flows (network diagrams, flow maps) |
| ID.AM-04 | Inventory of services provided by suppliers (cloud, SaaS, managed services) |
| ID.AM-05 | Assets prioritized by classification, criticality, resources and impact on the mission |
| ID.AM-07 | Inventory of data and its metadata for designated data types |
| ID.AM-08 | Systems, hardware, software, services and data managed throughout their life cycles |

An asset record holds the **owner** (who accepts its risk), the **platform** (IT, OT, IoT, mobile, cloud, virtual machine), the software and versions it runs, its **criticality**, the **classification** of its data, and who administers it.

Inventories are kept current by combining several discovery methods:

| Method | How it finds assets | Limit |
| --- | --- | --- |
| Agent on the endpoint | Reports hardware and installed software in detail | Only sees devices where the agent is installed |
| Active network scan | Probes address ranges for live hosts and open ports | Misses hosts that are offline or filtered; authenticated scans are needed to list installed software |
| Passive network monitoring | Learns hosts from the traffic they send (DHCP, ARP, flows) | Sees only hosts that talk on monitored segments |
| Platform APIs | Cloud and virtualization platforms list their own resources | Covers one platform at a time |

The life cycle runs from acquisition through operation to disposal, where the media is sanitized and the record closed. A device that appears without being registered (**shadow IT**, a rogue access point) is a finding in itself.

> **Exam trap.** Asset management is the foundation of the other four concepts, not a security tool. When a stem says "the SOC cannot tell which business service a compromised IP address supports" or "an unknown host appears on the server VLAN", the missing control is asset management (inventory with owner and criticality), not a new IDS rule.

<!-- section: configuration-management | objectives: 5.1.2 -->
## Configuration management

NIST SP 800-128 defines configuration management (CM) as a collection of activities focused on establishing and maintaining the **integrity** of products and systems, through control of the processes for initializing, changing and monitoring their configurations. Security-focused configuration management (SecCM) applies it to security.

| Term (SP 800-128) | Definition |
| --- | --- |
| Configuration item (CI) | An identifiable part of a system (hardware, software, firmware, documentation) that is a discrete target of configuration control |
| Baseline configuration | A set of specifications for a system or CI, formally reviewed and agreed on at a given point in time, that can be changed only through change control procedures; the basis for future builds, releases and changes |
| Configuration Control Board (CCB) | A group of qualified people that evaluates and approves changes to the system |
| Security impact analysis | Analysis, by qualified staff, of the extent to which a change affects the security posture of the system |

SecCM has four phases:

1. **Planning**: policy and procedures, scope, the CCB, the change control process, tools, and the use of common secure configurations (benchmarks such as the National Checklist Program content or DISA STIGs).
2. **Identifying and implementing configurations**: a secure baseline is developed, reviewed, approved and implemented. It can cover configuration settings, software loads, patch levels, physical or logical arrangement and documentation.
3. **Controlling configuration changes**: every change is formally identified, proposed, reviewed, analyzed for security impact, tested and approved **before** implementation.
4. **Monitoring**: checks that systems still match the approved baseline. Monitoring finds undocumented components, misconfigurations, vulnerabilities and unauthorized changes, and can loop back to any earlier phase.

For an analyst, the baseline is what makes a change suspicious: a new local administrator, a disabled audit policy or an unrequested firewall rule that no approved change explains is a possible indicator of compromise. File integrity monitoring and compliance scans raise these alerts.

> **Exam trap.** Configuration management controls **how systems are set up and changed**; patch management installs vendor fixes. A patch level can be part of a baseline, and patches go through change control, but "detect that a server's settings drifted from the approved build" is configuration management (monitoring phase).

<!-- section: mobile-device-management | objectives: 5.1.3 -->
## Mobile device management

NIST SP 800-124 Rev. 2 (May 2023) uses **enterprise mobility management (EMM)**, sometimes called unified endpoint management (UEM), for the solution that deploys, configures and actively manages mobile devices. An EMM suite may include several technologies:

| Technology | Controls | Typical use |
| --- | --- | --- |
| Mobile device management (MDM) | The whole device, through an enrolled management profile or agent | Corporate-owned phones and tablets |
| Mobile application management (MAM) | Selected enterprise apps and their data; no device enrollment or enterprise profile required | Personal devices (BYOD), partners' devices |
| Mobile threat defense (MTD) | Detection of threats on the device, apps and network | Signals that feed the EMM's compliance decision |

Capabilities an EMM can enforce, as SP 800-124 Rev. 2 lists them:

- **Policy enforcement**: manage Wi-Fi, Bluetooth and NFC; restrict the camera or removable storage; detect changes to the approved baseline; block devices with an old OS or that are rooted or jailbroken.
- **Authentication**: require a passcode or biometric, auto-lock after idle time, lock remotely, wipe after too many failed attempts.
- **Data protection**: encrypt communications (often with a VPN) and stored data; wipe remotely when the device is lost or stolen.
- **App management**: restrict app stores and sideloading, allowlist apps, restrict app permissions, distribute apps from an enterprise store.

**Remote wipe** has two granularities. A **full-device wipe** deletes everything in the user partition and is typical for corporate-owned devices. An **enterprise (selective) wipe** deletes only the settings, data and apps the organization pushed, which suits an employee's personal device. NIST warns that remote wipe alone is unreliable: the native iOS and Android wipe needs the device powered on and connected, and an attacker can read data first or power the device off.

Ownership drives the choice: NIST's practice guides cover **corporate-owned, personally enabled (COPE)** devices and **bring your own device (BYOD)**, where MAM instead of MDM addresses users' privacy concerns.

> **Exam trap.** MDM manages the **device**; MAM manages **apps and their data** without enrolling the device. A stem about contractors' personal phones that must reach one corporate app, with no control over the rest of the phone, points to MAM and a selective wipe, not a full MDM enrollment.

<!-- section: patch-management | objectives: 5.1.4 -->
## Patch management

NIST SP 800-40 Rev. 4 (April 2022) defines **enterprise patch management** as the process of identifying, prioritizing, acquiring, installing and verifying the installation of patches, updates and upgrades throughout an organization. It frames patching as **preventive maintenance**: a cost of doing business, like servicing a vehicle fleet.

The steps of a patch deployment:

| Stage | Steps |
| --- | --- |
| Prepare | Prioritize; schedule through change management; acquire; **validate** authenticity and integrity, preferably automatically; test before production |
| Deploy | Distribute; validate again; install; restart the service or reboot so that it takes effect |
| Verify | Confirm the patch is installed and has taken effect |
| Monitor | Make sure it stays in place (nobody uninstalls it) |

SP 800-40 Rev. 4 asks organizations to define **risk response scenarios** in advance and to assign each asset to a maintenance group with a plan for each scenario:

| Scenario | When it applies |
| --- | --- |
| Routine patching | Patches on a regular release cycle; most patching. Often postponed, which leaves windows for attackers |
| Emergency patching | A severe vulnerability or one being actively exploited; part of incident response if assets are already compromised |
| Emergency mitigation | A crisis before a patch exists, or when the patch is flawed: temporary mitigation such as disabling a feature or blocking a port |
| Unpatchable assets | Systems that can't be patched in time (end-of-life, no update support, must run uninterrupted): isolation or other compensating controls |

Patching is not always possible immediately: no patch yet, software at end-of-life, a maintenance window to wait for, or a manufacturer that must certify updates first (medical or industrial systems).

> **Exam trap.** A patch must be **validated** (authentic, unaltered) and **verified** (actually installed and effective): those are two different steps. Installing a patch, update or upgrade is the only response that removes the vulnerability without removing functionality; isolating an unpatchable system reduces the risk but leaves the vulnerability in place.

<!-- section: vulnerability-management | objectives: 5.1.5 -->
## Vulnerability management

Vulnerability management is the continuous program that finds vulnerabilities in the organization's assets and decides what to do about each one. Patch management is one way to carry out that decision. SP 800-40 Rev. 4 gives the life cycle:

1. **Know** when new vulnerabilities affect your assets: what you run, down to packages and libraries (asset management), and the vulnerability feeds from vendors, researchers and the National Vulnerability Database (NVD).
2. **Plan the risk response**: assess the risk to your organization and choose a response.
3. **Execute** the response: prepare, implement, verify, then continuously monitor it.

| Risk response (SP 800-40 Rev. 4) | Applied to a vulnerability |
| --- | --- |
| Accept | Rely on existing controls, or judge the impact low enough to do nothing more; by default, an organization accepts the risk of the software it runs |
| Mitigate | Patch, disable the vulnerable feature, upgrade, or add controls (firewall, segmentation) that reduce exploitation |
| Transfer | Share the consequences: cyber insurance, or move to SaaS so the provider patches |
| Avoid | Remove the attack surface: uninstall the software, decommission the asset, or disable computing capabilities that the asset can function without |

**Finding vulnerabilities.** Scanners compare what they observe with known vulnerabilities (CVE identifiers). An **authenticated** (credentialed) scan logs on and sees installed software and versions; an **unauthenticated** scan sees only what the network exposes. A **penetration test** goes further: a tester exploits weaknesses, within an agreed scope, to prove impact.

**Prioritizing.** A CVSS Base score (chapter 13) rates severity, not your risk. Combine it with exploitation status (a vulnerability known to be exploited in the wild, such as one listed in CISA's Known Exploited Vulnerabilities catalog, moves up), exposure (internet-facing or internal) and asset criticality from the inventory. The same CVE can be urgent on a public web server and low priority on an isolated lab machine. A rescan confirms remediation. SP 800-40 files "disable a vulnerable feature" under mitigate and "disable capabilities the asset does not need" under avoid: read which one a stem describes.

> **Exam trap.** A vulnerability scan **identifies** potential weaknesses; a penetration test **exploits** them to show what an attacker could do. And a scanner finding is not an incident: it describes exposure, while an incident is a violation or imminent threat of violation of security policy (chapter 52).

<!-- section: management-decisions | objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5 -->
## Which management concept answers the requirement

| Requirement or symptom in the stem | Concept |
| --- | --- |
| Know every device and application, its owner and its criticality | Asset management |
| Find devices nobody registered | Asset management (discovery) |
| Define a hardened standard build and keep servers on it | Configuration management (baseline) |
| Every change reviewed, tested and approved before it is made | Configuration management (change control, CCB) |
| Alert when a setting differs from the approved build | Configuration management (monitoring) |
| Enforce a passcode and encryption on company phones, wipe a lost one | Mobile device management |
| Protect corporate data in one app on personal phones without enrolling them | Mobile application management (EMM) |
| Install vendor fixes on a schedule, test and verify them | Patch management |
| Temporary block of a port until the vendor releases a fix | Patch management scenario: emergency mitigation |
| Discover, rank and track weaknesses across the estate, decide accept or mitigate | Vulnerability management |

The five processes feed each other: the inventory tells vulnerability management what to look for, a vulnerability becomes a patch or a configuration change that goes through change control, and the next scan verifies the result.

<!-- section: key-points -->
## Key points

- Asset management (CSF 2.0 ID.AM): inventories of hardware, software, services, data and flows, each with owner, criticality and life cycle. It comes first because nothing else works without it.
- Configuration management (SP 800-128): configuration items, approved baseline, change control with security impact analysis and a CCB, then monitoring for drift. Four phases: planning; identifying and implementing configurations; controlling configuration changes; monitoring.
- Mobile devices (SP 800-124 Rev. 2): EMM/UEM includes MDM (whole device, enrolled), MAM (apps only, no enrollment, suits BYOD) and MTD. Full wipe for corporate devices, enterprise (selective) wipe for personal ones; remote wipe alone is unreliable.
- Patch management (SP 800-40 Rev. 4): identify, prioritize, acquire, install, verify; validate authenticity before installing. Scenarios: routine patching, emergency patching, emergency mitigation, unpatchable assets (isolate).
- Vulnerability management: know your vulnerabilities, plan a risk response (accept, mitigate, transfer, avoid), execute and verify. Prioritize with severity plus exploitation, exposure and asset criticality.
- Scan identifies, penetration test exploits; a finding is not an incident.
