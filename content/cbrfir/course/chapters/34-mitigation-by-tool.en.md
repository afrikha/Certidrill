An alert has been evaluated: it is real, or likely enough to act on. Topic 3.5 asks which mitigation to recommend, starting from the tool that raised it: firewall, IPS, SIEM, SOAR platform, Cisco Umbrella, Cisco Secure Network Analytics or Cisco XDR. The tool that **sees** the problem is often not the one that can **stop** it. This chapter reads one alert of each family, then chooses the lever. Choosing a product for a new need is the subject of chapter 37.

<!-- section: method | objectives: 3.5.1 -->
## Five questions before you act

1. **What did the alert prove?** An attempt, a success, or an unusual volume?
2. **Was it already stopped?** A blocked attempt needs verification, not isolation.
3. **What is the scope?** One host, one account, or a destination that ten hosts contact?
4. **Which control sits on the path?** Endpoint, switch port, firewall, DNS, email, identity.
5. **What does the action cost, and how long does it last?** Outage, lost evidence, warning given to the attacker.

NIST SP 800-61 Rev. 2 gives criteria for a containment strategy that answer the last question: potential damage, need for evidence preservation, service availability, time and resources, effectiveness (partial or full) and duration. A workaround to remove in four hours, a temporary one for two weeks and a permanent solution are different recommendations.

| Lever | Stops | Doesn't stop |
| --- | --- | --- |
| Endpoint isolation (Secure Endpoint) | All traffic of the host except the Cisco cloud and the isolation allow list, wherever the host is | Damage by a process already running on the host |
| Quarantine through Cisco ISE | The host's normal network access, neighbors included | Hosts that ISE doesn't authenticate, such as a laptop at home |
| Firewall block of an address, URL or domain | Traffic that crosses the firewall | Traffic inside the same segment |
| DNS block (Umbrella) | Connections that begin with a lookup through Umbrella | Connections made straight to an IP address |
| Account disabled, sessions revoked | Use of the stolen identity | Malware that runs under another account |
| Email quarantine | Copies still in mailboxes | The user who already opened the file |

> **Exam trap.** Containment comes before eradication, and evidence before both when time allows. If the host is running and memory matters, "isolate from the network" beats "power off", "reimage" and "delete the file".

<!-- section: firewall-ips | objectives: 3.5.1 -->
## Alerts from the firewall and the IPS

Cisco Secure Firewall sends intrusion events to syslog as message 430001. Extract of its fields:

```text
430001  FirstPacketSecond: 2026-12-10T03:14:52Z
SrcIP: 198.51.100.77, DstIP: 10.40.2.15, SrcPort: 50122, DstPort: 443, Protocol: tcp
IngressZone: outside, EgressZone: dmz, Priority: high, GID: 1, SID: 1000214, Revision: 3
Message: "LOCAL web shell request pattern (1:1000214:3)"
Classification: Web Application Attack
IntrusionPolicy: DMZ-Servers, ACPolicy: Edge-Policy, AccessControlRuleName: Web-In
```

- **What it proves**: traffic from 198.51.100.77 to the DMZ server matched a local rule (SID 1000214). The rule reads the request itself, so an HTTPS flow must have been decrypted before inspection.
- **What it doesn't prove**: that the request succeeded, or that it was stopped. The field `InlineResult: Dropped` would show a drop; since release 6.3, fields with an empty value are left out of the message, and here the field is absent.
- **Next step**: treat the packet as delivered. Check the web server logs and processes for the same minute before choosing between a rule change and an incident on 10.40.2.15.

In the Management Center, two more values help. The **impact** compares the event with your network map: *Vulnerable* (red) comes before *Currently Not Vulnerable* (yellow), whatever the rule priority. The [**inline result**](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-intrusion.html) has other values than *Dropped*. *Would have dropped*: the interfaces are passive or in tap mode, the intrusion policy is in Detection mode, or the inspection stopped because the connection timed out. *Partially dropped*: the packet may have been delivered, but its connection is now blocked. Empty: the rule isn't set to drop.

| Evaluated alert | Mitigation to recommend |
| --- | --- |
| Exploit attempt, *Dropped*, target patched | None urgent: confirm no other source or target, keep the rule |
| Exploit attempt, *Would have dropped*, target vulnerable | Check the target for compromise; deploy the sensor inline or set the policy to Prevention; patch |
| Many attempts from one address | Add the address to the global Block list: active **without a deployment** |
| Outbound connection from an inside host to a known C2 address, blocked | The block is not the end: the host is infected. Isolate and investigate it |
| Rule fires on legitimate traffic | Tune the rule for that source; don't disable the policy |
| A feed blocks a legitimate address | Add this address to a [Do Not Block list](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html): it is exempt from the feed, but access control still examines its traffic |
| DNS queries for a C2 domain blocked, but the only source shown is the internal DNS server | DNS rule with the [**Sinkhole**](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-dns.html) action: the clients then connect to the sinkhole address, and these connections show them. The sinkhole object can log, or log and block |

> **Exam trap.** Look at the direction. Blocking the external address answers an inbound attempt. When an **inside** host calls out, the block hides the symptom while the malware stays: the recommendation concerns the host.

<!-- section: secure-network-analytics | objectives: 3.5.1 -->
## Alerts from Secure Network Analytics

Secure Network Analytics (formerly Stealthwatch) builds a baseline from flow records. Its security events add index points to **alarm categories**, such as Recon, Command & Control, Exploitation, Data Hoarding and Exfiltration. The details of an alarm compare the observation with the baseline:

```text
Security event   Suspect Data Loss          (contributes to Exfiltration, Concern Index)
Source           10.20.6.31                 (Inside Hosts)
Target           Multiple outside hosts
Alarm details    Observed 41.6G bytes. Expected 1.1G bytes, tolerance of 50 allows up to 6.3G bytes.
```

- **What it proves**: this inside host, acting as a client, uploaded far more than its usual volume to outside hosts.
- **What it doesn't prove**: theft. Cisco's own description goes from "someone using external backup services" to malicious exfiltration. Flows have no payload, so the content is unknown.
- **Next step**: a Top Peers (outbound) report on the host, to find who received most of the data and whether that is expected.

| Security event | Meaning | Response once confirmed |
| --- | --- | --- |
| Suspect Data Hoarding | An inside host downloads an unusual volume from other **inside** hosts | Contain before the data leaves; check the account used |
| Suspect Data Loss | An inside host uploads an unusual volume to **outside** hosts | Block the destination, isolate the host, assess the data |
| Beaconing Host | One-directional communication with an outside host, longer than the limit for a normal flow | Check whether the peer is common in your network; may be a harmless update or heartbeat |
| Bot Infected Host - Successful C&C Activity | The host communicated with a known C2 server | Isolate; query flows for other hosts with the same peer |
| Mail Relay | A host with much email traffic sends more than it receives: possible open relay | Check the SMTP configuration; require authentication, limit the networks that may relay |
| Worm Propagation | A host that was scanned and contacted now scans others on the same port | Quarantine the hosts, block the port between segments |

Secure Network Analytics doesn't sit in the traffic path, so it can't drop packets. Its response management can ask **Cisco ISE**, through pxGrid, to apply an Adaptive Network Control (ANC) policy such as quarantine. ISE needs an active session for the host and an authorization rule that uses the ANC policy. Without this rule, the policy restricts nothing; with it, the result can be a limited access list instead of a full denial.

> **Exam trap.** Hoarding is inside to inside; data loss is inside to outside. The first gives you a chance to act before exfiltration, so "wait for the Exfiltration alarm" is the wrong answer.

<!-- section: umbrella | objectives: 3.5.1 -->
## Alerts from Cisco Umbrella

Umbrella answers DNS queries and blocks malicious domains before the connection exists. A report shows that a laptop asked for `cdn-sync.example.net` every ten minutes, category Command and Control, result **Blocked**.

- **What it proves**: something on the laptop, or behind the address that Umbrella identifies, tries to resolve a C2 domain.
- **What it doesn't prove**: that the malware is harmless now. It may hold a second domain or a hard-coded address.
- **What to do next**: identify the host and the process (endpoint telemetry), isolate it, search for other hosts that asked for the same domain, and look at the days **before** the domain was classified, when the answer was Allowed.

If a malicious domain isn't blocked yet, add it to a block destination list that every policy applies, not only that of the affected user. The [order of the policies](https://www.cisco.com/c/en/us/support/docs/security/umbrella/224847-troubleshoot-common-protected-roaming.html) decides: in the office, a network policy placed higher applies instead of the policy of the roaming computers. Two limits decide many questions:

- **Direct IP connections** ask no name: the DNS block does nothing, so block the address on the firewall.
- **Another resolver** bypasses the policy. Allow port 53 outbound only to the Umbrella resolvers, and block it to any other destination; DNS over HTTPS needs its own control.

> **Exam tip.** A blocked DNS request is a **detection of an infected host**, not a closed incident. The best answer usually combines the block that already exists with an investigation of the source.

<!-- section: siem-soar | objectives: 3.5.1 -->
## Alerts from the SIEM and the SOAR platform

A **SIEM** correlates and alerts. Some products can also start a response, but a SIEM isn't in the path: another product carries out the mitigation, by hand or through a **SOAR** playbook. A correlated alert deserves a check of its parts: twenty failed logons, one success and a new mailbox rule from the same address in ten minutes support "account compromised". The answer is on the identity side: revoke sessions, reset the password, check MFA methods, remove the rule. Isolating the user's laptop doesn't help when the attacker signs in from elsewhere.

What to automate depends on the confidence of the alert and on the cost of an error:

| Alert confidence | Cost of a wrong action | Recommendation |
| --- | --- | --- |
| High | Low (block a hash or domain with no internal use) | Automatic |
| High | High (domain controller, production server) | Playbook prepares, a person approves |
| Low | Low | Enrich automatically, then decide |
| Low | High | Investigate; no containment by playbook |

In Splunk SOAR, a **Prompt** block stops the playbook until a user or role answers, within a required response time. Splunk advises against unauthenticated external prompts to approve sensitive actions such as quarantining hosts.

A playbook that failed halfway is a classic item: the ticket exists, but the action "block IP" returned an error. The host is then **not contained**. Do the step by hand first, repair the integration afterwards.

> **Exam trap.** If an automated response isolated a legitimate server, don't recommend switching off the automation. Release the server, then correct the condition: exclude critical assets, add an approval or raise the confidence required. In Cisco XDR, an automation rule [without conditions](https://www.cisco.com/c/en/us/support/docs/security/xdr/223102-configure-endpoint-isolation-automated.html) runs for every incident.

<!-- section: xdr | objectives: 3.5.1 -->
## Incidents in Cisco XDR

Cisco XDR groups the detections of several products into an incident and offers a response playbook in four phases. Each task may have a workflow that calls the integrated products:

| Phase | Tasks | Executed by, for example |
| --- | --- | --- |
| Identification | Review and confirm the incident, document and notify | Analyst |
| Containment | Isolate device assets | Secure Endpoint, or another supported EDR |
| | Disable user assets | Cisco Duo, Microsoft Entra ID |
| | Block domains and URLs | Umbrella, Secure Access |
| | Block file hashes (SHA-256) | Secure Endpoint |
| | Quarantine email messages | Secure Email Threat Defense |
| Eradication | Remove malicious content, reimage, identify and mitigate vulnerabilities | Teams, partly workflows |
| Recovery | Validate hosts, release assets, users and domains, monitor, close | Workflows and analyst |

The **priority score** (0 to 1000) combines the detection risk with the value of the assets: it gives the order of work, not the proof. An incident can group an email, a file and a C2 connection: one phishing message received by 30 people needs quarantine of all copies, the hash and domain blocked, and isolation only of the hosts where the file **ran**.

XDR acts through its integrations. If the host has no supported endpoint agent, the isolation task has nothing to act on: use ISE or the switch port. And a quarantine that nobody removes becomes an outage: that is what the recovery tasks are for.

<!-- section: choose | objectives: 3.5.1 -->
## Choosing the mitigation

| Evaluated alert | Best recommendation |
| --- | --- |
| Ransomware behavior on one workstation, encryption in progress | Isolate the endpoint now; then block the hash and search for it elsewhere |
| IoT camera scans the internal network, no agent possible | Quarantine through ISE, or segment it |
| Exploit attempts on a server that can't be patched this week | IPS rule set to drop in line, restricted access, close monitoring |
| Stolen VPN credentials in use | Disable the account, end the session, require MFA |
| C2 by IP address, no DNS query | Firewall block for all, isolation of the source host |
| Malicious attachment delivered to 200 mailboxes, opened by 3 | Quarantine the 200 messages, isolate and examine the 3 hosts |
| Volumetric DDoS that fills the internet link | Upstream filtering by the provider: your firewall is behind the full link |

After any action, **verify**: no new connection to the destination, no new host with the indicator, the business service still works. Then write down when and by whom the measure will be removed.

<!-- section: key-points -->
## Key points

- Evaluate first: attempt or success, already blocked or not, scope, control on the path, cost and duration of the action.
- 430001: without `InlineResult: Dropped`, don't assume that the packet was stopped. *Would have dropped* means that it wasn't, often because of passive, tap or Detection mode.
- Blocked outbound C2, on the firewall or in Umbrella, still means an infected inside host.
- Secure Network Analytics sees flows without payload and responds through ISE ANC. Data hoarding is inside to inside, data loss is inside to outside.
- Umbrella acts on names: a direct IP connection or another resolver bypasses it.
- The SIEM alerts, the SOAR playbook makes other products act; ask for approval when a wrong action is expensive. A failed action means no containment.
- Cisco XDR responds through integrated products: Secure Endpoint isolates, Umbrella or Secure Access blocks domains, Duo or Entra ID disables users.
- Match the lever to the threat: identity for stolen credentials, endpoint for malware, ISE for devices without an agent, provider for a volumetric DDoS.
