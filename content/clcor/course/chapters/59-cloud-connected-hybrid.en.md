Many companies keep their telephony on premises and still want something from the cloud: a view of all their clusters, a **Join** button on the meeting room screen, or encryption keys that never leave the building. Cisco has two answers with similar names. **Cloud-Connected UC** manages the on-premises servers from Control Hub. **Webex Hybrid Services** connect what stays on premises to what users do in Webex. In both cases, the calls of the on-premises phones stay under Cisco Unified Communications Manager (Unified CM). The exam topics write "Cloud Connected UC"; it is the same service.

<!-- section: two-families | objectives: 5.9.1, 5.10.1 -->
## Two families, two questions

| | Cloud-Connected UC | Hybrid Services |
| --- | --- | --- |
| Question | How do I **watch and manage** my on-premises servers? | How do my **users** combine both worlds? |
| Who sees the benefit | The administrator | The user, or the security officer |
| Installed on premises | An agent on **each node** of the UC servers | A connector or a node, different for each service |
| Goes to the cloud | Management and measurement data (telemetry) | Depends: calendar data, messages, media |
| Where it is managed | Control Hub | Control Hub |

> **Exam trap.** Neither one moves the phones to Webex Calling. If the question says "one view of three clusters, without moving users", the answer is Cloud-Connected UC. A migration is another project.

<!-- section: ccuc-architecture | objectives: 5.9.1 -->
## Cloud-Connected UC: how it works

It covers Unified CM, IM and Presence, Unity Connection and Emergency Responder. Its path:

```text
Unified CM node -> agent -> telemetry module -> (HTTP proxy) -> TCP 443 -> Webex cloud -> Control Hub
```

1. The **agent** is on every node. On older versions, it is installed as a COP file (Cisco's package format for these servers). Recent versions include it, and it only has to be enabled.
2. The agent contacts the cloud and downloads the **telemetry module**. Later updates of the module come from the cloud.
3. The module collects data and sends it out.

All connections start **from the inside**, in HTTPS on TCP 443. No port is opened toward the servers. Four network conditions explain most failures:

- The names of the Cisco domains must resolve, and the firewall or proxy must allow them.
- **TLS inspection must be off** for this traffic. A proxy that opens the encryption breaks the connection.
- A proxy with a password is configured on the command line.
- **NTP must be correct.** The cloud discards data when the clock of the node is wrong.

A cluster in mixed mode (secured phones) can be connected as well as a cluster in non-secure mode. FIPS mode, a restricted cryptographic mode, isn't supported.

<!-- section: ccuc-onboarding | objectives: 5.9.1 -->
## Connecting a cluster

On a version that includes the agent, two commands give it the organization and start it:

```text
admin:utils ucmgmt organization <organization_id>
admin:utils ucmgmt agent enable
```

Repeat them **on every node**: a cluster isn't connected as a whole. Installing the agent needs no restart of the node. In Control Hub, three steps follow:

1. **Verify** each new node. Compare the code of the node (on Unified CM, it is on the sign-in page) with the one in Control Hub: they must be the same.
2. Put the cluster in a **cluster group**, for example by region.
3. **Enable the services**, cluster by cluster. A connected node without a service shows its status and little else.

**Pausing** the services of a node stops every cloud operation on it, updates included. Deleting the cluster in Control Hub uninstalls the agent from its nodes.

| Status or symptom | Look at | Probable cause |
| --- | --- | --- |
| Needs verification | Control Hub | The code hasn't been confirmed |
| No publisher | Publisher of the cluster | Its platform web service is stopped |
| Offline | Proxy, DNS, firewall, TLS inspection | The outbound connection is broken |
| Online, but no analytics | Service status and call records | Service off, or records not produced |

<!-- section: ccuc-services | objectives: 5.9.1 -->
## The services, and what each one needs

| Service | What it gives | Condition |
| --- | --- | --- |
| **Analytics** | Call volume, call quality, use of devices, over all clusters | Call records on Unified CM |
| **Operational Metrics** | Lets Control Hub show failed Unified CM calls and analyze them | Webex Serviceability Connector, to collect the logs of a call, and detailed traces with SIP on the call processing nodes |
| **Certificate Management** | All certificates in one place, alerts before expiry, renewal | Service enabled for the cluster |
| **Deployment Insights** | Information about the on-premises deployment | Service enabled for the cluster |

A **Directory Service** can also import users from a cloud directory, through Webex, into Unified CM and Unity Connection. For Unified CM, you choose how to recognize a user: the user ID equals the Webex email address, the mail ID equals it, or the user ID equals its part before `@`. If nothing corresponds, a new account is created.

**Analytics counts only what Unified CM writes.** Three service parameters decide:

| Parameter | Value | Without it |
| --- | --- | --- |
| **CDR Enabled Flag** | True | No call detail records: no volume |
| **CDR Log Calls with Zero Duration Flag** | True | Calls that never connected are missing |
| **Call Diagnostics Enabled** | Enabled | No quality measurements (CMR) |

A **CDR** says who called whom, when and how long. A **CMR** is the quality report of the phone at the end of a call.

Quality uses the **severely concealed seconds**: seconds in which the phone had to invent more than 5 % of the sound. The result is a ratio:

```text
Call of 200 s, 10 severely concealed seconds: 10 / 200 x 100 = 5 %
Call of 200 s,  2 severely concealed seconds:  2 / 200 x 100 = 1 %
```

For calls of 20 seconds or more, Cisco grades below 3 % as good and above 7 % as poor. The first call is only acceptable, the second one is good. For shorter calls, the limits are 20 % and 30 %.

In the call volume, a **failed** call is one whose cause code isn't a normal end. A **dropped** call is a failed call that had started (duration above zero), so it is already counted in the failed calls.

> **Exam trap.** "The dashboard shows call volume, but no call quality." The agent and the network work, because volume arrives. The missing piece is **Call Diagnostics Enabled** on Unified CM.

<!-- section: hybrid-overview | objectives: 5.10.1 -->
## Hybrid Services at a glance

| Need | Service | What runs on premises |
| --- | --- | --- |
| Accounts from Active Directory | Directory Connector (chapter 58) | Software on Windows |
| Calendar and **Join** button, Exchange on premises | **Hybrid Calendar** | Calendar Connector on Expressway-C |
| The same, with Microsoft 365 or Google | **Hybrid Calendar**, cloud-based | Nothing |
| Webex App users exchange messages with users of IM and Presence | **Hybrid Message** | Message Connector on Expressway-C |
| Webex room devices call through Unified CM | **Hybrid Calling for Webex Devices** | Expressway pair and Webex Device Connector |
| Room devices registered on premises receive cloud features | **Webex Edge for Devices** | The devices, linked to Webex |
| Encryption keys kept by the customer | **Hybrid Data Security** | Virtual machines, a database |
| Meeting media kept inside the company | **Video Mesh** | Media nodes |
| Logs collected for Cisco support | **Serviceability Connector** | Expressway or a virtual machine |

The method for a question: first find **what** the customer wants to keep or connect (people, calendar, messages, calls, keys, media, logs). The service follows.

Old documents describe a "Call Connector" for users' phones. That service is retired: don't choose it in a new design.

<!-- section: expressway-connectors | objectives: 5.10.1 -->
## Connectors on Expressway

Chapter 14 gave Expressway-C the role of a gate for remote users. Here, it only **hosts connectors**, small programs managed by the cloud. Cisco recommends a dedicated Expressway-C for this role.

1. In Control Hub, a full administrator registers the Expressway-C.
2. The **Management Connector**, already present on Expressway, takes charge: it registers the host, installs the other connectors and reports their state.
3. The administrator configures and starts the **Calendar Connector** or the **Message Connector**.
4. The service is enabled for the users.

The connection to the cloud is outbound, on TCP 443. Expressway must **trust the certificate authorities** that signed the cloud's certificates, otherwise registration fails. For redundancy, use a cluster of Expressways. Upgrades of the connectors are scheduled in Control Hub. If an upgrade causes a fault, roll the connector back to its previous version on Expressway-C.

**Hybrid Calendar** reads the invitation. When a user types `@webex` or `@meet` as the location, it completes the invitation with the meeting details: by default, `@webex` gives the Personal Room of the user, and `@meet` a Webex App space. A room device then shows a **Join** button at the right time.

- With **Exchange on premises**, the Calendar Connector uses an impersonation account: one service account, authorized by Exchange to act in the calendars of the users.
- With **Microsoft 365** or **Google**, the service talks from cloud to cloud. No Expressway is necessary. When this service is turned on beside a Calendar Connector, the Microsoft 365 users move to it automatically, except those in a **resource group**.

**Hybrid Message** serves a company that moves slowly from on-premises messaging to the Webex App. One-to-one messages and presence pass between the two groups.

> **Exam trap.** "Hybrid" doesn't mean "Expressway". Calendar with Microsoft 365, Directory Connector, Hybrid Data Security and Video Mesh work without an Expressway connector host.

<!-- section: devices | objectives: 5.10.1 -->
## Room devices: two opposite cases

| | Hybrid Calling for Webex Devices | Webex Edge for Devices |
| --- | --- | --- |
| The device is registered to | **Webex** | **Unified CM** or Expressway |
| It lacks | A company extension and the PSTN | Cloud management and cloud features |
| The service brings | Calls through Unified CM | Analytics, configuration and other features of Control Hub |
| Path of the calls | Webex, then the Expressway pair, then Unified CM | Doesn't change: on premises |

In the first case, calls cross the Expressway pair, with mutual TLS (both sides show a certificate) between Webex and Expressway-E. The certificate of Expressway-E must come from a public authority, and the company must prove that it owns its domain. If the pair also serves remote users or other companies on port 5061, use another port for mutual TLS, such as 5062: clients without a certificate would fail. The **Webex Device Connector**, a small program on a computer or a server, copies the configuration from Unified CM to Webex. It reaches Unified CM through AXL, the configuration API (chapter 37).

In the second case, a linked device accepts only one calendar source: enabling Hybrid Calendar turns off the calendar of TelePresence Management Suite (TMS).

<!-- section: security-media | objectives: 5.10.1 -->
## Keys, media and logs

**Hybrid Data Security.** Webex already encrypts messages and files, and the keys are in a key management server (KMS) of the cloud. With this service, the KMS, the search index and the compliance functions run in the **customer's** data center. Identity and the **encrypted** content stay in the cloud.

- It needs a cluster of virtual machines, a database (PostgreSQL or Microsoft SQL Server) and an ISO file with the configuration.
- Order: ISO file, virtual machines, mounting of the ISO file, registration of the nodes, trial, production.
- In the trial, the keys of a space depend on its **creator**. If the service is then deactivated for good, everybody loses the content of the spaces created by pilot users.
- For a space of another organization, the company's KMS requests the key from the other KMS.
- **Back up the database and the ISO file.** If they are lost, so are the keys, and users can no longer read the old content. A new deployment protects only new content.

> **Exam trap.** Hybrid Data Security doesn't bring messages back to the company's servers. It brings back the **keys**.

**Video Mesh.** A meeting with ten people in the same building normally sends ten connections to the internet. A Video Mesh node, installed on premises and registered to Webex, mixes the media locally. If participants are outside, the node sends to the cloud only what is necessary. If the node is full or fails, new participants go to the cloud: this is **overflow**. A **private meeting** never overflows to the cloud, only to other Video Mesh clusters. The benefits are less internet bandwidth and less delay. It is made for meetings, not for calls between Webex Calling phones.

**Serviceability Connector.** Cisco support often asks for logs. This connector collects them and sends them to the support case. It doesn't raise the trace level by itself: the logs must already be enabled.

**Concrete case.** A bank has three Unified CM clusters, Exchange on premises and thirty Webex room devices. It asks for four things:

| Request | Answer |
| --- | --- |
| "We learn about expired certificates from users" | Cloud-Connected UC, Certificate Management |
| "Rooms must show a **Join** button" | Hybrid Calendar, with the Calendar Connector on Expressway-C |
| "The regulator wants us to hold the keys" | Hybrid Data Security |
| "The large meetings fill our internet access" | Video Mesh |

<!-- section: key-points -->
## Key points

- Cloud-Connected UC manages on-premises servers; calls stay on premises. Agent on each node, outbound TCP 443, no TLS inspection, correct NTP.
- Connect: enable the agent, verify the nodes, create a cluster group, enable the services.
- Analytics needs CDR for volume and CMR for quality.
- Expressway-C hosts the Management, Calendar and Message Connectors. Microsoft 365 and Google calendars need no connector.
- Device in Webex that needs Unified CM: Hybrid Calling. Device on Unified CM that needs the cloud: Webex Edge for Devices.
- Hybrid Data Security keeps the keys, Video Mesh keeps the media, Serviceability Connector sends the logs.
