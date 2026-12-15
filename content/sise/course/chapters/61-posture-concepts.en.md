Endpoint compliance asks whether a device is in an acceptable **state** (antimalware running and current, disk encrypted, patches installed, firewall on) before and while it uses the network, and lets the access policy act on the answer. In Cisco ISE the answer comes from the posture service, delivered to computers by client provisioning, or from an MDM or UEM server for mobile devices. Topic 6.1 asks you to describe these pieces: what posture checks and how the flow runs, the posture statuses, the agent options, the compliance module and the role of client provisioning. The next two chapters configure conditions, requirements and policies (6.2) and the Posture Work Center settings (6.3).

<!-- section: compliance-sources | objectives: 6.1.1 -->
## Endpoint compliance in ISE

| Source | Devices | What it reports | How access changes |
| --- | --- | --- | --- |
| ISE posture service | Windows, macOS and Linux computers (agentless: Windows and macOS only) | Results of posture requirements: files, registry, applications, services, antimalware, patch management, disk encryption, firewall, USB, scripts | `Session:PostureStatus` (Unknown, NonCompliant, Compliant) in authorization rules; CoA after each assessment |
| MDM or UEM integration | Phones and tablets enrolled in the MDM | MDM dictionary: `DeviceRegisterStatus`, `DeviceCompliantStatus`, `DiskEncryptionStatus`, `JailBrokenStatus`... | Rules on the MDM attributes; unregistered devices are redirected to the MDM portal to enroll |

When an MDM server returns no value, ISE fills in defaults: `NonCompliant`, `UnRegistered`, `Off` for disk encryption, and `Unbroken` for jailbroken status. ISE polls the MDM server for non-compliant devices every **240 minutes** by default (15 to 1440; 0 disables polling) and re-authorizes active sessions of devices found non-compliant.

> **Exam trap.** Profiling and posture answer different questions. Profiling says **what** the endpoint is (IP phone, printer, iPad), from network attributes; posture says whether a Windows or macOS computer **complies** with the security policy, from checks run on the endpoint. "Block laptops without disk encryption" is posture; "give printers a restricted dACL" is profiling.

<!-- section: posture-flow | objectives: 6.1.1 -->
## The posture service and its flow

Posture is a service of the Policy Service nodes. Its parts:

- **Posture policy and requirements** on ISE: which checks apply to which users and operating systems (topic 6.2).
- **Posture agent**: the ISE Posture module of **Cisco Secure Client** (formerly AnyConnect), the temporal agent, or agentless posture. ISE serves as the staging server that deploys Secure Client, its profiles and the OPSWAT library updates.
- **Compliance module**: the OPSWAT library the agent uses to recognize antimalware, patch management and encryption products.
- **Client provisioning**: the policy and portal that hand the right agent, compliance module and profile to each endpoint.
- **Posture updates** from Cisco: predefined checks, rules, antimalware support charts and operating system data.

The flow with redirection, which Cisco recommends for all Cisco network access devices:

1. The endpoint authenticates (802.1X, MAB or VPN). Its posture status is **Unknown**, so the matching rule returns a redirect to the **Client Provisioning portal** (authorization profile Web Redirection type **Client Provisioning (Posture)**, a redirect ACL and the portal).
2. The browser is redirected; client provisioning detects the operating system and offers the agent download, according to the client provisioning policy (or the already installed agent finds the PSN).
3. The agent downloads the requirements that apply to it, checks the conditions, offers remediation for failed mandatory requirements and reports the result.
4. ISE records the posture status and sends a **CoA**; the NAD re-authorizes the session.
5. The new authorization matches the **Compliant** rule (full access) or the **NonCompliant** rule (remediation resources only).

The endpoint must reach the PSN on the Client Provisioning portal port (**TCP 8443** by default) and on **TCP 8905**, which the agent probes and which serves agent and wizard installation. Client provisioning without URL redirection exists for other cases (the guide cites third-party devices that do not support CoA; the agent then finds the PSN from its profile), but the 3.5 guide states that client provisioning on Catalyst 9800 controllers **requires URL redirection**.

> **Exam trap.** The redirect ACL decides which traffic is sent to the portal; it does not grant access. While the status is Unknown, the endpoint still needs DNS, DHCP and the PSN, and remediation servers if remediation must work, through the access ACL or dACL of the same authorization profile.

<!-- section: posture-status | objectives: 6.1.1 -->
## Posture statuses and authorization

The posture service classifies an endpoint as unknown, compliant or noncompliant, and Cisco's guidance is to build **three authorization profiles and three rules**, one per status, distinguished with `Session:PostureStatus`:

| Status | Meaning in the 3.5 guide | Typical result |
| --- | --- | --- |
| Unknown | No matching posture policy (the guide says "may be" Unknown), or a matching policy but no assessment reported yet | Redirect to client provisioning, limited access |
| Compliant | A matching policy exists and the endpoint meets all its mandatory requirements | Privileged (full) access |
| NonCompliant | A matching policy exists and the endpoint fails at least one mandatory requirement | Limited access to remediation resources |

The library conditions are `Compliance_Unknown_Devices` (PostureStatus equals Unknown), `Compliant_Devices` (equals Compliant) and `Non_Compliant_Devices`. The default policy set ships three rules for them, **disabled by default**: `Unknown_Compliance_Redirect` and `Noncompliant_Devices_Redirect` (result `AnyConnect_Temporal_Onboard` in the guide's default policy table; a later example in the same guide shows `Cisco_Temporal_Onboard`) and `Compliant_Devices_Access` (result `PermitAccess`), each also requiring `Network_Access_Authentication_Passed`.

> **Exam trap.** The guide says an endpoint with **no** matching posture policy may be set to Unknown, not Compliant: an Unknown rule that redirects would then hold users who have no requirement at all. Give them a posture policy, or an authorization rule that does not test posture. The **Default Posture Status** setting (Compliant or Noncompliant) is what non-agent devices assume.

Two refinements keep compliant devices from being assessed at every connection:

- **Posture lease**: assess every time the user connects, or every *n* days (1 to 365), agent only. While the lease is active, ISE uses the last known state without contacting the endpoint; when it expires, ISE does not trigger a re-authentication or reassessment by itself: the next authentication runs posture again.
- **Periodic reassessment (PRA)**: the agent checks again at an interval while connected, so a compliant endpoint that drifts is caught during the session. A **grace period** (up to 90 days) gives a noncompliant endpoint access while it remediates, when ISE finds a previously compliant state in its unexpired cache; it does not apply to the temporal agent.

<!-- section: agent-types | objectives: 6.1.1 -->
## Agent options

| Posture type | How it runs | Remediation | Limits |
| --- | --- | --- | --- |
| **Agent** | Secure Client ISE Posture module, stays on the client, interacts with the user | Yes | The full-featured, persistent option |
| **Agent Stealth** | Stays on the client, runs as a service with no user interface | No manual remediation (needs user interaction) | Some conditions and remediations are grayed out in requirements |
| **Temporal Agent** | Downloaded from the Client Provisioning portal, run, then removes itself after compliance processing | No custom remediation; message text only | Does not support the macOS daemon checks, patch management Up To Date and Enabled checks, or the disk encryption Encryption check; needs compliance module 4.x or later; no VLAN-controlled posture on macOS (use ACL-controlled posture) |
| **Agentless Posture** | ISE connects to the endpoint as an administrative user (PowerShell on TCP 5985 for Windows, SSH on TCP 22 for macOS), pushes and runs a plug-in | No remediation | No grace period, periodic reassessment or acceptable use policy; Windows 10 and 11 and listed macOS releases; the endpoint IP address must be in RADIUS accounting; no redirect ACL or CWA needed |

Agentless posture is enabled in the authorization profile (a profile used only for it). ISE does not start the agentless flow on a re-authentication unless the NAD sends an Accounting Start. The **AMP Enabler** profile of client provisioning pushes endpoint protection software; it is not a posture check.

> **Exam tip.** Match the requirement to the agent: "contractors, no permanent software" → temporal agent or agentless; "no pop-ups for users" → Agent Stealth; "remediate automatically and reassess during the session" → the persistent Agent; "disk encryption must be checked" → not the temporal agent (no disk encryption Encryption check).

<!-- section: compliance-module | objectives: 6.1.1 -->
## The compliance module

The compliance module is the list of vendor names, product versions and attributes provided by **OPSWAT** that posture conditions rely on; it is available on Cisco.com and delivered with the agent by client provisioning. A posture requirement names the compliance module version it targets, which limits the conditions it can use:

| Compliance module | Conditions supported |
| --- | --- |
| 4.x or later | Antimalware, disk encryption, patch management, USB |
| 3.x or earlier | Antivirus, antispyware, disk encryption, patch management |
| Any version | File, service, registry, application, compound (non-OPSWAT conditions) |

> **Exam trap.** Antivirus and antispyware conditions belong to the 3.x module; with 4.x they are replaced by antimalware. A USB condition needs 4.x, and the temporal agent must be used with 4.x or later, never with 3.x or "Any Version".

<!-- section: client-provisioning-role | objectives: 6.1.1 -->
## The role of client provisioning

Client provisioning delivers resources to endpoints after they connect: posture agents and compliance modules for computers, and native supplicant profiles for BYOD phones and tablets. Three pieces work together:

| Piece | Role |
| --- | --- |
| Resources | Agent packages and wizards from the Cisco site or local disk, agent configurations (package, compliance module, modules, profiles), agent posture profiles, native supplicant profiles |
| Client provisioning policy | Rules by identity group, operating system and other conditions that decide which resource each endpoint receives |
| Client Provisioning portal | The page endpoints are redirected to, where the agent is downloaded; employees cannot open it directly |

Client provisioning must be enabled globally; ISE downloads resources from the update feed (`https://www.cisco.com/web/secure/spa/provisioning-update.xml` by default). An agent configuration ties together an agent package, a compliance module and the Secure Client modules to install (ISE Posture, VPN, Network Access Manager and others) with their profiles. The client provisioning URL must be present in the authorization result for the agent to pop up: ISE refuses posture requests from clients that were not redirected, so a correct client provisioning policy is useless if the Unknown rule does not redirect.

<!-- section: key-points -->
## Key points

- Endpoint compliance sources: ISE posture (computers) and MDM or UEM integration (mobile devices; defaults NonCompliant and UnRegistered, polling 240 minutes).
- Profiling = what the device is; posture = whether it meets the security policy.
- Flow: Unknown → redirect to the Client Provisioning portal → agent assesses → CoA → Compliant or NonCompliant rule. Ports 8443 (portal) and 8905; Catalyst 9800 requires URL redirection.
- Statuses: Unknown (no policy or not yet assessed), Compliant, NonCompliant; three profiles and three rules on `Session:PostureStatus`; default posture rules are disabled.
- Posture lease (1 to 365 days, agent only, expiry does not trigger reassessment), periodic reassessment, grace period.
- Agent (remediation), Agent Stealth (no UI, no manual remediation), Temporal Agent (removes itself, message-only remediation, no disk encryption check, module 4.x), Agentless (PowerShell 5985 or SSH 22, no remediation, IP in RADIUS accounting).
- Compliance module = OPSWAT: 4.x antimalware and USB; 3.x antivirus and antispyware; any version for file, registry, application, service, compound.
- Client provisioning = resources + policy + portal; the agent works only for redirected sessions.
