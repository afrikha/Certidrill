Topic 6.3 asks you to configure posture services with the Cisco ISE 3.5 **Posture Work Center** (Work Centers > Posture), which gathers client provisioning, policy elements, the posture policy and the posture settings. This chapter covers what makes the policy run: timers, the posture lease, reassessment, the acceptable use policy, the agent posture profile, the agent workflows, updates and troubleshooting. Exam items give a symptom or a requirement and ask which setting, value or page solves it.

<!-- section: work-center-map | objectives: 6.3.1 -->
## The Posture Work Center map

The Work Center is a shortcut to the same objects found under Policy or Administration.

| Work Center page | Content | Other path to the same settings |
| --- | --- | --- |
| Client Provisioning > Resources | Agent packages, compliance modules, agent posture profiles, agent configurations | Policy > Policy Elements > Results > Client Provisioning > Resources |
| Client Provisioning > Client Provisioning Policy | Which agent configuration each endpoint gets | Policy > Client Provisioning |
| Client Provisioning > Client Provisioning Portal | Portal settings: HTTPS port, authentication method, authorized groups, FQDN | Administration > Device Portal Management > Client Provisioning Portals |
| Policy Elements | Posture conditions (file, application, anti-malware, USB...), remediations, requirements | Policy > Policy Elements > Conditions and Results > Posture |
| Posture Policy | Posture rules | Policy > Posture |
| Settings | Software updates (posture updates, client provisioning), posture lease and the other posture settings | Administration > System > Settings > Posture and Client Provisioning |

Reports are under Operations > Reports > Endpoints and Users (Posture Assessment by Endpoint...), events in Operations > Live Logs.

Several 3.5 guide features arrived in patches and are not exam content: continuous reassessment (patch 3), posture policy export and import (patch 4), sessionless posture and the lease extension after a compliant reassessment (patch 5), and the Min/Max grace period setting (patch 1).

<!-- section: general-settings | objectives: 6.3.1 -->
## General settings, timers and the posture lease

Posture General Settings (Administration > System > Settings > Posture > General Settings) are **defaults** that an agent posture profile overrides.

| Setting | Default and range | Effect |
| --- | --- | --- |
| Remediation Timer | 4 minutes; 1 to 300 | Time the user has to remediate; when it expires the agent reports and the client becomes NonCompliant |
| Network Transition Delay | 3 seconds; 2 to 30 | Transition time from Unknown to the final status, needed for the CoA; raise it when the client needs a new VLAN address |
| Default Posture Status | Compliant or NonCompliant | Status of devices that cannot run the agent (Android, iOS) and of Windows or macOS endpoints that match no client provisioning policy |
| Automatically Close Login Success Screen After | 0 to 300 seconds | 0 means the agent does not show the success screen |
| Continuous Monitoring Interval | 15 minutes (application and hardware conditions) | At least 1 minute per 3,000 postured endpoints |
| Remove Agentless Plugin after each run | Disabled | Cisco strongly recommends leaving it disabled so the plug-in is reused |
| Acceptable Use Policy in Stealth Mode | Block option | Block makes the client NonCompliant if the terms are not met |

The **posture lease** (also Work Centers > Posture > Settings > Posture Lease) is either **Perform posture assessment every time a user connects to the network** or **every n days** (1 to 365), agent only. While the lease is valid ISE reuses the last known state and does not contact the endpoint. When it **expires, ISE triggers nothing**: the session keeps its status, and posture runs again at the next authentication, which resets the lease. **Cache Last Known Posture Compliant Status** (disabled by default) keeps the last compliant result for a configured time; it is the cache that the grace period of a posture policy relies on.

> **Exam trap.** "Make compliant laptops skip posture for a week after each check" is the posture lease (every 7 days). "Recheck compliant laptops every four hours during the session" is periodic reassessment. The lease never forces a reassessment.

<!-- section: reassessment-aup | objectives: 6.3.1 -->
## Periodic reassessment and the acceptable use policy

Periodic reassessment (PRA) is configured under Administration > System > Settings > Posture > Reassessments. It runs only for clients that are **already Compliant**; the PSN sends the PRA attributes, and the agent sends PRA requests at the interval.

| Field | Values |
| --- | --- |
| Enforcement Type | **Continue** (access kept, no remediation required), **Logoff** (noncompliant client forced off; status Unknown at next login), **Remediate** (agent waits for remediation, then logs the client off if ignored) |
| Interval | Default 240 minutes; 60 to 1440 |
| Grace time | 5 to 60 minutes; only with Remediate |

Each PRA configuration has its own user identity groups (two cannot share one), and a configuration that uses **Any** blocks all others until it is changed or deleted. With Remediate, an ignored failure of a mandatory requirement clears the RADIUS session, and a new one must start for posture to run again; an optional requirement lets the user Continue. In the base 3.5 wording, a failed PRA makes the endpoint noncompliant and "the posture lease is reset". PRA is not supported during PSN failover: enable rescan on the client or use the posture lease. Agentless posture has no PRA.

The **acceptable use policy** (Administration > System > Settings > Posture > Acceptable Use Policy) shows a link to the network-usage terms after successful posture: **Show AUP to Agent users** (Windows only), with either a URL or an uploaded `.zip` whose top level holds `index.html`. Each AUP configuration needs a unique user identity group or combination (same **Any** rule as PRA); ISE uses the first matched group. The posture AUP does not apply to guest flows, agentless posture or devices in a grace period.

A client that cannot remediate a mandatory requirement stays NonCompliant in quarantine until a new posture session starts: a **reauthentication timer** in the NonCompliant authorization profile, a wired disconnect and reconnect, a wireless reconnect after the controller's user idle timeout, or a VPN reconnect.

> **Exam tip.** "Users who disable antimalware after login must be checked again without a new login" needs PRA with an interval (minimum 60 minutes) and the right enforcement type; with Continue the client keeps its access whatever the result.

<!-- section: agent-posture-profile | objectives: 6.3.1 -->
## The agent posture profile: discovery, synchronization and IP refresh

The **Agent Posture Profile** (Client Provisioning > Resources > Add) holds three groups of settings that the agent receives with its configuration.

**Posture protocol** (discovery and retries):

| Field | Default | Use |
| --- | --- | --- |
| PRA Retransmission Time, Retransmission Delay, Retransmission Limit | 120 seconds, 60 seconds, 4 | Retries after a communication failure |
| Discovery Host | None | An address routed through the network device, which redirects the HTTP probe to the Client Provisioning portal |
| Discovery Backup Server List | All PSNs of the node group if none chosen | PSNs the agent probes to find the one that owns the session |
| Server Name Rules | None | Wildcarded, comma-separated names of the servers the agent may connect to |
| Call Home List | None | Comma-separated `address:port` list of PSNs, used for redirectionless posture |
| Back-off Timer | 30 seconds; 10 to 600 | How long the agent keeps sending discovery probes |

For redirectionless posture, Cisco advises **Enable extra probes so non-redirection flow can work** set to Yes, a Call Home List that matches the device's RADIUS servers with the portal port after each PSN, and short lists to limit PSN and MnT load.

**Posture state synchronization** fixes the case where ISE moves an endpoint to Pending (for example after a network change) while the agent still shows Compliant. In the agent behavior settings, the **Posture Probing Backup List** names up to six PSNs, and the **Posture State Synchronization Interval** (0 to 300; 0 disables) sets how often the agent probes ISE on the bidirectional port **8449** (Client Provisioning portal settings). A dACL in compliant authorization profiles must block 8449 to the PSNs, or ISE raises a Posture Configuration Detection alarm; PRA must be enabled for the interval to work with the posture lease.

**Client IP address refresh** handles VLAN changes after CoA: **Enable agent IP refresh** (default Yes) renews the address after the switch or controller changes the VLAN; the **VLAN detection interval** (0 disables it; 5 seconds by default on macOS) sets how often the agent probes with ICMP or ARP (**Ping or ARP**: 0 ICMP, 1 ARP, 2 ICMP then ARP; **Retry detection count** 3); DHCP renew and release delays default to 0 (0 to 60 seconds).

> **Exam trap.** A VLAN-change posture design fails with the temporal agent on macOS: the temporal agent runs as a user process and cannot detect the VLAN change or renew the address. Use ACL-based enforcement (dACL), which needs no IP refresh.

<!-- section: agent-workflows | objectives: 6.3.1 -->
## Stealth, temporal and agentless workflows

| Workflow | ISE configuration specifics |
| --- | --- |
| Agent Stealth | Agent posture profile with **Stealth Mode** Enabled; agent configuration with the ISE Posture and Network Access Manager modules; requirements and rules with posture type Agent Stealth; the agent reports its mode so ISE matches the stealth policy |
| Temporal Agent | Requirement and rule with posture type Temporal Agent (compliance module 4.x, Message Text Only); client provisioning result set to the temporal agent package; Client Provisioning (Posture) redirection; downloaded from the portal, it removes itself |
| Agentless | Requirements and rules with posture type Agentless; client provisioning result set to the agentless plug-in; authorization profile with Agentless Posture; endpoint credentials under Administration > System > Settings > Endpoint Scripts; PowerShell on TCP 5985 (Windows), SSH on TCP 22 (macOS) |

For all three, the authorization policy still has the Unknown, NonCompliant and Compliant rules of the previous chapter.

> **Exam tip.** Agentless posture starts from RADIUS accounting: on a reauthentication it does not run unless the network device sends an Accounting Start.

<!-- section: updates-troubleshooting | objectives: 6.3.1 -->
## Posture updates and troubleshooting

**Posture updates** (Administration > System > Settings > Posture > Updates, or Work Centers > Posture > Settings > Software Updates > Posture Updates) bring Cisco-defined checks and rules, the antivirus and antispyware support charts, and operating system data:

- **Web**: Update Feed URL (Set to Default restores Cisco's URL), then Update Now; the first update takes about 20 minutes.
- **Automatically check for updates starting from initial delay**: an initial delay (hh:mm:ss) and an interval in hours, after an initial manual update.
- **Offline**: upload `posture-offline.zip` from Cisco (only `.zip` archives) where ISE cannot reach Cisco.com.

Microsoft patch data for patch management conditions reaches the feed several weeks after Microsoft's monthly release.

Troubleshooting tools:

| Tool or report | Path | Use |
| --- | --- | --- |
| Posture Troubleshooting | Operations > Troubleshoot > Diagnostic Tools > General Tools | Filter by username, MAC address, posture status, failure reason, time range; see which checks failed |
| Posture Assessment by Endpoint | Operations > Reports > Endpoints and Users | Conditions passed and failed per endpoint |
| Posture Script Condition, Posture Script Remediation | Same | Exit status of scripts (for example a certificate verification failure) |
| Agentless Posture | Same | Stages of the agentless flow |
| Compliance view | Context Visibility > Endpoints > Compliance | Last known status, installed and running applications |
| Debug logs | Posture and Client Provisioning components | Written to `ise-psc.log` |

> **Exam trap.** Context Visibility keeps the last known posture status after the session ends, until the endpoint is updated, deleted or purged. A Compliant status there does not prove an active compliant session; check the Live Logs and the session.

<!-- section: key-points -->
## Key points

- Work Centers > Posture: Client Provisioning, Policy Elements, Posture Policy, Settings; same objects as under Policy and Administration.
- General settings are defaults overridden by agent profiles: remediation timer 4 minutes (1 to 300), network transition delay 3 seconds (2 to 30), Default Posture Status for devices that cannot run the agent and unmatched endpoints.
- Posture lease: every connection or every 1 to 365 days; expiry triggers nothing. Cache Last Known Posture Compliant Status feeds the grace period.
- PRA: Compliant clients only, unique identity groups, Continue, Logoff or Remediate, interval 240 minutes default (60 to 1440), grace time 5 to 60 minutes for Remediate.
- Agent posture profile: discovery host, backup server list, Call Home List, back-off 30 seconds; state synchronization on port 8449 with up to six PSNs; VLAN detection and IP refresh.
- Workflows: stealth (Stealth Mode, ISE Posture and NAM modules), temporal (portal download, self-removing), agentless (endpoint credentials, ports 5985 and 22, accounting needed).
- Updates: web, automatic or offline zip; troubleshoot with the Posture Troubleshooting tool, reports and `ise-psc.log`.
