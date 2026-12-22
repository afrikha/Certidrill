Topic 4.5 is the integration of the Management Center with Cisco Identity Services Engine (ISE) through pxGrid: ISE tells the firewall who and what is behind an IP address. Topic 4.6, Rapid Threat Containment (RTC), is the other direction: the Management Center tells ISE to isolate a host that violates a policy. The current guides describe this second function as correlation **remediations** through ISE Adaptive Network Control (ANC). Both topics are "Describe" level: know what each side provides, what it needs, and why it fails.

<!-- section: pxgrid-context | objectives: 4.5.1 -->
## What pxGrid gives the Management Center

**Cisco Platform Exchange Grid (pxGrid)** is a publish and subscribe service. ISE nodes with the pxGrid persona are the controller; the Management Center is a **client** that subscribes to topics. The current version, pxGrid 2.0, uses REST and WebSocket (TCP port 8910 on ISE). The Management Center is the client, not each firewall: it then sends the mappings to its managed devices.

| Data from ISE | Topic | Use in the firewall |
| --- | --- | --- |
| User sessions: user, IP address, with the session's security group tag (SGT) and endpoint data | **Session Directory Topic** | Passive authentication: rules by user or group, source SGT, endpoint profile |
| SGT-to-IP mappings, static or learned by SXP | **SXP Topic** | SGT conditions for addresses without a user session; **required for destination SGT** |
| Endpoint profile (device type) and location IP | Session data | Source conditions, with an identity policy |

A rule such as "deny IP cameras access to the Internet" then remains true when addresses change by DHCP.

Limits to remember:

- ISE reports **successful** authentications that it handled. It does not report failed logins or ISE Guest Services users.
- User and group conditions work for **Active Directory** users. Users authenticated by ISE through LDAP, RADIUS or RSA can be seen (awareness) but not controlled by user rules.
- A machine authentication gives an SGT and an endpoint profile, but no user identity.
- The ISE identity source is passive: the firewall never prompts the user. Active authentication (captive portal) is configured separately in the identity policy.

> **Exam trap.** For rules on a **destination** SGT, the guide requires the subscription to the SXP Topic, and ISE must publish its SXP bindings on pxGrid. A tag carried in the packet describes only the source.

<!-- section: ise-isepic-cloud | objectives: 4.5.1 -->
## ISE, ISE-PIC and pxGrid Cloud

| | ISE | ISE-PIC (Passive Identity Connector) | pxGrid Cloud identity source |
| --- | --- | --- | --- |
| User sessions | Yes | Yes | Yes |
| SGT and other ISE attributes | Yes | No | Used with dynamic attributes filters |
| SXP Topic | Yes | No | Not described in its guide chapter |
| ANC remediations | Yes | **No** | Not described in its guide chapter |
| Connection | Management Center directly to the ISE nodes | Same | Both sides connect to the Cisco cloud |
| Requirement | pxGrid persona | An ISE-PIC server already in use: not sold since November 2025, support ends in November 2027 | ISE 3.4 or later with the Advantage licence, dynamic attributes connector enabled in the Management Center |

pxGrid Cloud, added to the Management Center in version 10.0, suits a Management Center that cannot reach the ISE nodes directly. The ISE deployment is registered in the Cisco cloud portal, and a one-time password, valid for 60 minutes, links the identity source to it. Dynamic attributes filters then decide which **dynamic objects** the Management Center receives for its access control rules.

> **Exam trap.** ISE-PIC collects user logins and nothing more. If the requirement mentions SGTs, endpoint profiles or quarantine, ISE-PIC is the wrong answer.

<!-- section: pxgrid-setup | objectives: 4.5.1 -->
## Requirements and set-up on the firewall side

The connection is authenticated by certificates in both directions. Three certificate fields in the identity source:

| Field | Certificate | Object type |
| --- | --- | --- |
| **pxGrid Server CA** | The CA that signed the certificate of the pxGrid nodes | Trusted CA |
| **MNT Server CA** | The CA that signed the certificate of the monitoring (MnT) nodes, used for the bulk download of the sessions that are already active | Trusted CA |
| **pxGrid Client Certificate** | Certificate **and private key** of the Management Center; if it has extended key usage values, they must include client authentication | Internal certificate |

Set-up:

1. In ISE: a node with the pxGrid persona, and pxGrid clients approved automatically or by the administrator.
2. In the Management Center: import the certificates, then create the identity source **Identity Services Engine** with the primary host and, optionally, the secondary host.
3. Under **Subscribe To**, choose the Session Directory Topic, the SXP Topic or both. Optionally set an **ISE Network Filter** so that only some networks are reported (IPv4 blocks separated by commas, no IPv6).
4. Click **Test**, then save.
5. For user and group rules: a **realm** for Active Directory, an **identity policy** with a passive authentication rule, and this identity policy selected in the access control policy.
6. Write the access control rules and deploy.

From version 7.6, a quick configuration can also create the connection from the address of the ISE primary administration node and an ISE account in the ERS Operator group; it is for ISE only, not ISE-PIC.

Rules that use **only SGTs** need neither a realm nor an identity policy. When several sources give a tag for the same traffic, the order is: the SGT carried in the **packet**, then the SGT of the **user session**, then the **SXP** mapping. A custom SGT object is for tags that ISE did not assign; do not use it when ISE is the identity source.

| Symptom | Likely cause |
| --- | --- |
| Test fails, client account "pending" | The Management Center is not approved as a pxGrid client in ISE |
| Test fails on certificates | Wrong CA, incomplete chain, no client authentication usage, or clocks not synchronized |
| Connected, but user rules do not match | No realm, no identity policy, or users not from Active Directory |
| Some sessions disappear | ISE endpoint probes report the hosts as unreachable, or the network filter excludes them |

With two ISE hosts, the Management Center tries them in turn until one accepts the connection. The certificates of both pxGrid nodes must be signed by the same authority, and so must those of both MnT nodes. If several Management Centers connect to ISE, each needs a **unique host name**, otherwise one connection is dropped.

<!-- section: rtc-flow | objectives: 4.6.1 -->
## Rapid Threat Containment: from detection to quarantine

A firewall blocks only the traffic that crosses it. An infected laptop can still attack its neighbours on the same VLAN. ISE controls the switch port or the wireless session, so it can isolate the host at the point of access.

The sequence:

1. The host authenticates to the network through ISE and gets normal access. The switch or wireless controller sends RADIUS accounting, so ISE knows which session has which IP address.
2. A Threat Defense device detects a problem and sends the event to the Management Center: intrusion event, malware event, Security Intelligence connection.
3. The event matches a **correlation rule** in an **active correlation policy**.
4. The response assigned to that rule is an ISE **remediation**: the Management Center asks ISE, through pxGrid, to apply an action to the source or destination host.
5. ISE marks the session and sends a RADIUS **Change of Authorization (CoA)** to the switch or controller.
6. The host is authorized again and matches an ISE rule for quarantined endpoints: restrictive access list, quarantine VLAN, different SGT, or access denied.

Who does what:

| Component | Role |
| --- | --- |
| Threat Defense | Detects; blocks its own traffic according to its policies |
| Management Center | Decides (correlation) and requests the action |
| ISE | Finds the session, changes its authorization, keeps the state |
| Switch or wireless controller | Enforces the new authorization |

> **Exam trap.** The firewall never talks to the switch, and the Management Center does not send the CoA. The request goes by pxGrid to ISE, and ISE sends the CoA by RADIUS.

<!-- section: remediation-config | objectives: 4.6.1 -->
## Remediations in the Management Center

A **remediation** is a program that the Management Center runs in response to a correlation policy violation. The modules supplied:

| Module | Effect |
| --- | --- |
| **Cisco ISE Adaptive Network Control (ANC)** | Applies or clears an ANC policy that exists in ISE |
| **pxGrid Mitigation** (the guide calls it ISE EPS) | Mitigation actions: **quarantine**, **unquarantine**, **shutdown** (of the access port) |
| **Cisco IOS Null Route** | Blocks a host or network on a Cisco router |
| **Nmap Scanning** | Scans the host to learn its operating system and services |
| **Set Attribute Value** | Changes a host attribute in the network map |

Endpoint Protection Service (EPS) is the older ISE function; the guide says that **ANC policies replace EPS remediations** and that existing EPS policies must be migrated.

Building the response, with the mitigation module as example:

1. Create an **instance** of the module (it groups remediations).
2. In the instance, add a remediation: **Mitigate Source** or **Mitigate Destination**, the action, and optionally an **Allow List** of addresses that must never be isolated (domain controllers, DNS servers, the ISE nodes).
3. Create a **correlation rule**: event type (intrusion, malware, connection, discovery, user activity and others) and conditions, for example an intrusion event with a high impact on an internal host.
4. Add the rule to a **correlation policy**, assign the remediation as its **response**, and **activate** the policy. Activation takes effect at once.

Choose source or destination with care: the target must be the **inside host** in the events that the rule matches. When malware on a laptop scans the servers, it is the source; when a server on the Internet sends an exploit to a laptop, the laptop is the destination. ISE can act only on a host that has a session with it.

A rule can have a **snooze period** (it does not trigger again during this time) and **inactive periods** (for example, a maintenance window).

> **Exam trap.** A correlation rule alone does nothing, and a correlation policy that is not activated does nothing either. If intrusion events exist but no correlation event appears, check that the rule is in a policy and that the policy is active.

<!-- section: rtc-verify | objectives: 4.6.1 -->
## Verifying and troubleshooting containment

The first missing link is the cause:

| Step | Where to look | If it is missing |
| --- | --- | --- |
| Security event | Intrusion, malware or connection events | Detection policy, not containment |
| Correlation event | Correlation events | Rule conditions, policy not active, snooze or inactive period |
| Remediation status event | Remediation status (name, policy, rule, exit message) | Response not assigned, or an error in the exit message (pxGrid connection, ISE-PIC used) |
| Session marked in ISE | ISE live logs and sessions | No session for this IP address: the switch does not send accounting, or the host does not authenticate through ISE |
| Restricted access | ISE live logs | No ISE authorization rule for quarantined endpoints, or CoA refused by the switch |

Frequent mistakes:

- **The remediation succeeds but the host keeps its access.** ISE marks the session as quarantined, but only an ISE authorization rule that tests this state changes the access.
- **The host stays blocked after cleaning.** Remove the quarantine with an unquarantine action, by clearing the ANC policy, or in ISE: a quarantine has no time limit. A shutdown is stronger: the port is disabled for everything behind it and is not available for wireless sessions, and it must be enabled again on the switch.

Automate containment only for reliable detections: start with an alert as response, check the false positives, then add the remediation.

> **Exam tip.** "Isolate the infected host from its neighbours automatically, without a new agent" is containment through ISE. "Isolate it wherever it is, even at home" is host isolation by Cisco Secure Endpoint: ISE only controls hosts connected to the network it authenticates.

<!-- section: key-points -->
## Key points

- pxGrid: ISE publishes, the Management Center subscribes. Session Directory Topic for users and their SGT, SXP Topic for SGT-to-IP mappings and destination SGT.
- ISE-PIC gives user logins only: no ISE attributes, no SXP, no ANC. pxGrid Cloud needs ISE 3.4 and the dynamic attributes connector.
- Certificates: pxGrid Server CA, MNT Server CA (trusted CAs), and a client certificate with its key. The client must be approved in ISE.
- User rules need a realm and an identity policy; rules with only SGTs do not. Tag priority: packet, session, SXP.
- Containment: security event, correlation rule in an active policy, remediation, pxGrid to ISE, CoA to the switch, restricted authorization.
- Modules: ISE ANC, pxGrid Mitigation (quarantine, unquarantine, shutdown), IOS Null Route, Nmap Scanning, Set Attribute Value. ANC replaces EPS.
- ISE needs a session for the host's IP address and an authorization rule for the quarantined state.
