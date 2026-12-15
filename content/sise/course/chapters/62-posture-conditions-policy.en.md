Topic 6.2 is the configuration core of endpoint compliance in Cisco ISE 3.5: conditions say what to check, remediation actions fix a failure, requirements bind them to an operating system and a posture type, the posture policy assigns requirements to identity groups, and client provisioning delivers Cisco Secure Client (formerly AnyConnect) with its ISE Posture module and compliance module. Concepts (statuses, agent types, flow) are in the previous chapter. Exam items give a requirement or a policy row and ask which object, field or check type meets it, or why an endpoint stays Unknown or NonCompliant. Examples use switch SW1, the PSN ISE-PSN1 at 10.10.10.21 and a remediation server at 10.10.20.15.

<!-- section: posture-objects | objectives: 6.2.1 -->
## The posture objects and the order to build them

| Object | What it holds | Menu |
| --- | --- | --- |
| Condition | One check (file, registry, antimalware, patch management...) | Policy > Policy Elements > Conditions > Posture |
| Remediation action | How the agent fixes a failed check | Policy > Policy Elements > Results > Posture > Remediation Actions |
| Requirement | Operating systems, compliance module, posture type, conditions, remediations | Policy > Policy Elements > Results > Posture > Requirements |
| Posture policy | Rules that assign requirements | Policy > Posture, or Work Centers > Posture > Posture Policy |
| Client provisioning | Resources (agent, compliance module, profiles) and the policy that assigns them | Policy > Policy Elements > Results > Client Provisioning > Resources; Policy > Client Provisioning |
| Authorization | One result per posture status | Policy > Policy Elements > Results > Authorization; Policy > Policy Sets |

The guide's agent workflow: agent profile, agent configuration, client provisioning policy, optional custom conditions, remediations and requirements, posture policy, client provisioning policy, authorization profile and policies; the user then downloads the agent from the Client Provisioning portal.

After the initial posture update, ISE creates **Cisco-defined** conditions, simple ones prefixed `pc_` and compound ones `pr_`; they cannot be edited or deleted. Default posture policies, requirements and remediations are created only once, at the initial update: deleted ones are not recreated.

> **Exam trap.** The posture policy never points at a condition: it points at requirements. The condition is the test; the requirement wraps conditions with the operating system, compliance module, posture type and remediation.

<!-- section: posture-conditions | objectives: 6.2.1 -->
## Posture conditions

| Condition | Checks and key settings |
| --- | --- |
| File | FileExistence, FileDate (including "Within" the last 1 to 300 days), FileVersion (Windows), CRC32, SHA-256, PropertyList (macOS); Windows paths ABSOLUTE_PATH, SYSTEM_32, SYSTEM_DRIVE, SYSTEM_PROGRAMS, SYSTEM_ROOT, USER_DESKTOP, USER_PROFILE (agentless posture: not the last two); Root or Home on macOS and Linux |
| Registry | Existence or value of a Windows key (Number, String, Version) |
| Application | Check By Process (Running, Not Running) or Application (Installed, Running; by name or OPSWAT category); Process only on Linux |
| Service | Windows service Running or Not Running; macOS Daemon, User Agent, or Daemon or User Agent |
| Dictionary | An attribute compared with a value |
| USB | Predefined `USB_Check`: USB mass storage present; Windows only |
| Compound | File, registry, application and service conditions with `&`, `\|`, `!` and parentheses |
| Antivirus, antispyware | Compliance module 3.x or earlier |
| Antimalware | Antivirus plus antispyware; compliance module 4.x; Windows, macOS, Linux; check type Installation or Definition |
| Patch management | Installation (all vendors), Enabled, or Up To Date with a severity: Critical Only, Important and Critical, Moderate Important and Critical, Low To Critical, All |
| Disk encryption | Windows or macOS; Specific Location, System Location or All Internal Drives; optional Encryption State |
| Firewall | Firewall product running (Enabled); the default firewall conditions are disabled by default |
| Hardware attributes | Predefined `Hardware_Attributes_Check`, compliance module 4.x |
| External data source | Endpoint UDID matched in Active Directory (the only source) |
| Script | PowerShell on Windows, shell on macOS and Linux; timeout 1 to 300 seconds; Pass or Fail on error or timeout; Administrator/Root or Logged-in User (agentless posture always runs it as Administrator, the temporal agent as the logged-in user) |
| osquery | Compliance (rules, Match All or Match Any) or Visibility (attributes for reports); Linux tables `rpm_packages`, `system_info`, `os_version`; compliance module 4.3.3394 and Secure Client 5.1.7 or later |

An antimalware **Definition** check compares the client with the latest definition version ISE learned from posture updates, or allows definitions a number of days older (default 0) than the product's latest file date or the current system date. A script passes on exit code 0 and fails above 0; the agent runs it only if the ISE certificate fingerprint is trusted in `AnyConnectLocalPolicy.xml` (not checked for the temporal agent and agentless posture). The osquery condition is a base 3.5 feature; Windows support for it came in 3.5 patch 5, so keep osquery to Linux for the exam.

| Compliance module | Conditions |
| --- | --- |
| 4.x or later | Antimalware, disk encryption, patch management, USB |
| 3.x or earlier | Antivirus, antispyware, disk encryption, patch management |
| Any version | File, service, registry, application, compound |

> **Exam trap.** Antimalware needs compliance module 4.x; antivirus and antispyware are 3.x conditions. Cisco recommends separate posture policies for 3.x and 4.x when both may be installed.

<!-- section: remediation-requirements | objectives: 6.2.1 -->
## Remediation actions and requirements

| Remediation | What the agent does |
| --- | --- |
| Antivirus, antispyware | Updates definition files |
| File | Downloads a required file (file remediations cannot be edited) |
| Script | Runs an uploaded script, Automatic or Manual (Linux: automatic only) |
| Launch program | Starts one or more applications |
| Link | Opens a URL for manual remediation |
| Patch management | Installs missing patches through the patch product |
| WSUS | Installs updates from a WSUS server by severity; used with the dummy condition `pr_WSUSRule` |
| Windows Update | Enforces the automatic update setting |

**Message Text Only** in a requirement informs the user without any action; it is the only remediation of the temporal agent, and Agent Stealth greys out manual remediation.

A **requirement** has a name, operating systems, a compliance module (4.x or later, 3.x or earlier, Any Version), a posture type (Agent, Agent Stealth, Temporal Agent, or agentless), conditions and remediations. Posture-type limits bite here: the temporal agent needs compliance module 4.x, sees only the Installation patch check and has no disk encryption Encryption check; agentless has no remediation, no Enabled or Up To Date patch checks and no location-based disk encryption check.

Each requirement is used in the policy as:

| Type | Behavior |
| --- | --- |
| Mandatory | Must pass; failure after the remediation timer makes the endpoint NonCompliant |
| Optional | The user can Continue and still be Compliant |
| Audit | Silent, for reporting only |
| Visibility | Listed in the 3.5 guide: compliance data reported every five to ten minutes |

> **Exam tip.** "See which laptops would fail before enforcing" is **Audit**; "users may skip it" is **Optional**; only **Mandatory** failures make an endpoint NonCompliant.

<!-- section: posture-policy | objectives: 6.2.1 -->
## The posture policy

A posture policy rule matches **identity groups**, **operating systems**, **compliance module**, **posture type** and optional **other conditions** (dictionary attributes), then lists **requirements**. Cisco's best practice is one requirement per rule. The default policies (antimalware, application visibility, firewall for Windows and macOS, and Default_USB_Block_Win) are **disabled by default**.

The rule's **Policy Options** set the **grace period**: disabled by default, 1 to 90 days (or 1 to 2,160 hours, 1 to 129,600 minutes), with **Delayed Notification** at 0 to 95 % (default 0 %, immediate prompt). It applies only to a device found NonCompliant that was **previously Compliant with an unexpired cached result**; it does not apply to the temporal agent or the Linux agent; with several failed policies the device gets the longest grace period; no acceptable use policy is shown meanwhile.

Dictionary conditions created in the posture policy are not offered in authorization policies, and a client provisioning or posture rule that uses a certificate attribute needs an authorization rule using the **same** attribute.

> **Exam trap.** The posture type in the rule must match the agent: the profile pushed by client provisioning sets the mode, the agent reports it in its initial posture request, and ISE matches the policy on that mode. Cisco's stealth workflow therefore creates both the requirement and the posture policy rule with posture type Agent Stealth.

<!-- section: client-provisioning | objectives: 6.2.1 -->
## Client provisioning

Settings (Administration > System > Settings > Client Provisioning, or Work Centers > Posture > Settings > Software Updates > Client Provisioning): **Enable Provisioning**, **Enable Automatic Download** (Cisco recommends manual downloads, since the feed brings every resource) and the **Update Feed URL** (default `https://www.cisco.com/web/secure/spa/provisioning-update.xml`).

| Resource (Add) | Use |
| --- | --- |
| Agent resources from Cisco site | Agent packages, compliance modules, temporal agent, supplicant wizards |
| Agent resources from local disk | Cisco Provided Packages (headend package, compliance module) or Customer Created Packages (customization, localization, profiles, AMP Enabler profile) |
| Agent Posture Profile | Agent behavior, IP refresh and posture protocol settings, built in ISE |
| Agent Configuration | Agent package plus compliance module, modules to install (ISE Posture, VPN, Network Access Manager...) and their profiles |
| Native Supplicant Profile | Supplicant settings for personal devices |

**Client provisioning policy** rules have a **Behavior** (Enable, Disable, Monitor), identity groups, operating systems, other conditions and a result. An endpoint is matched against the rules **sequentially, top to bottom**: a broader rule placed above a specific one (for example an ARM64 rule) matches first. A computer's result is an agent configuration: agent, **Is Upgrade Mandatory** (only for the agent; profile, compliance module and customization updates are always mandatory), profile, compliance module. Windows on ARM64 needs its own package and policy, without temporal or agentless posture.

If no client provisioning policy matches a Windows or macOS endpoint, ISE applies the **Default Posture Status** (Compliant or NonCompliant), the setting also used for mobile devices that cannot run the agent.

> **Exam trap.** The agent pops up only when the authorization result carries the client provisioning redirection: ISE requires it so random clients cannot request posture. A perfect client provisioning policy does nothing if the pre-posture profile does not redirect.

<!-- section: posture-authorization | objectives: 6.2.1 -->
## Authorization for posture

One result per status, using `Session:PostureStatus` (library conditions `Compliance_Unknown_Devices`, `Non_Compliant_Devices`, `Compliant_Devices`): Unknown and NonCompliant are redirected or limited to remediation resources, Compliant gets full access (for example PermitAccess). The redirect profile uses **Web Redirection (CWA, MDM, NSP, CPP)** with **Client Provisioning (Posture)**, a redirect ACL and the portal; the switch receives the `url-redirect` and `url-redirect-acl` AV pairs. The switch ACL's deny entries are not redirected; a Cisco posture example exempts DNS, DHCP, the PSN portal and discovery ports and the remediation server, then redirects web traffic:

```text
SW1(config)# ip access-list extended ACL_POSTURE_REDIRECT
SW1(config-ext-nacl)# deny udp any any eq domain
SW1(config-ext-nacl)# deny udp any eq bootpc any
SW1(config-ext-nacl)# deny tcp any host 10.10.10.21 eq 8443
SW1(config-ext-nacl)# deny tcp any host 10.10.10.21 eq 8905
SW1(config-ext-nacl)# deny udp any host 10.10.10.21 eq 8905
SW1(config-ext-nacl)# deny ip any host 10.10.20.15
SW1(config-ext-nacl)# permit tcp any any eq www
```

That Cisco example (an ISE 3.1 tech note) also permits TCP 443; the Catalyst 9300 IOS XE 17.15 guide says HTTPS interception for the central web authentication redirect is not supported, so this course redirects TCP 80 only.

The switch also needs `aaa server radius dynamic-author` with the ISE nodes as clients, for the CoA after assessment.

Where the device cannot redirect, **redirectionless posture** uses the posture profile's **Call Home List** to find the PSN, and a pre-posture dACL that permits DNS, DHCP and the PSNs and denies the rest, matched by `Session:PostureStatus NOT_EQUALS Compliant`. Cisco still recommends redirection where supported.

> **Exam tip.** Agentless posture needs no redirect ACL: the authorization profile enables **Agentless Posture** and must be used only for it, and the device must send RADIUS accounting with the endpoint's IP address.

<!-- section: key-points -->
## Key points

- Build order: agent profile, agent configuration, client provisioning, conditions, remediations, requirements, posture policy, authorization. Cisco-defined conditions: `pc_`, `pr_`, read-only.
- Compliance module 4.x: antimalware, disk encryption, patch management, USB; 3.x: antivirus, antispyware; any: file, registry, application, service, compound.
- Patch checks: Installation, Enabled, Up To Date. Script: exit 0 passes, 1 to 300 seconds, trusted fingerprint.
- Requirements: Mandatory, Optional, Audit. Temporal agent: Message Text Only, module 4.x, Installation-only patch checks.
- Posture policy: defaults disabled; grace period off by default, up to 90 days, only for a cached previously Compliant device, not for the temporal agent.
- Client provisioning: Enable, Disable, Monitor; Is Upgrade Mandatory only for the agent; no match means Default Posture Status.
- Authorization: redirect Unknown and NonCompliant with Client Provisioning (Posture); CoA needs `aaa server radius dynamic-author`; redirectionless posture uses the Call Home List and a dACL.
