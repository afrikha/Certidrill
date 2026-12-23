**Cloud-Connected UC** (the exam also writes "Cloud Connected UC") shows on-premises clusters in Control Hub. The calls stay on Unified CM. What travels to the cloud is information: statistics, certificates, call traces, configuration. The core exam asks what the solution is. Here you connect a cluster, choose the right service for a need, and find why a chart is empty.

<!-- section: parts | objectives: 5.1.1 -->
## What is installed, and what it does

| Part | Role |
| --- | --- |
| **Agent** | Runs on each node. Registers the node with the cloud and installs the module |
| **Telemetry module** | Downloaded by the agent. Collects the data and sends it |
| **Cluster group** | A logical folder in Control Hub that contains one or more clusters |
| **Service Management** | The page where each service is turned on or off for each cluster |

The products are Unified CM, IM and Presence, Unity Connection and Emergency Responder. Not every service exists for every product.

The agent is a part of recent releases. On an older one, you create an **agent install file** in Control Hub and install it on the nodes. No reboot is needed. Two services restart, CDR Repository Manager and Log Partition Monitoring, and this is expected.

> **Exam trap.** Cloud-Connected UC carries no call. If it is offline, the phones of the cluster still work; only the view in Control Hub is lost. A solution that joins the *calls* of Unified CM and Webex Calling is a Local Gateway (chapter 53).

<!-- section: network | objectives: 5.1.1 -->
## Before you start: the network of the nodes

Each node opens the connection itself, from the inside to the outside. No inbound port is needed.

| Requirement | Detail | What fails without it |
| --- | --- | --- |
| HTTPS, TCP 443, outbound | To the Webex and Cloud-Connected UC domains, with **WebSocket** allowed | The node stays offline |
| No SSL inspection | The agent accepts only the real certificate of the cloud | The node stays offline |
| NTP | The clock agrees with UTC | The node is connected, but its data is **discarded** |

**Case.** A bank allows the domains on its firewall. The browser of the administrator opens the pages, but every node is offline. The firewall opens the TLS sessions to inspect them and signs them with its own certificate authority. The browser trusts this authority; the agent doesn't. Exempt these domains from inspection.

> **Exam tip.** Offline nodes point to the network or the agent. Online nodes with missing charts point to the clock, a service or a parameter of Unified CM.

<!-- section: onboard | objectives: 5.1.1 -->
## Connecting a cluster

On a release with the built-in agent, two commands are enough, **on every node**:

```text
admin: utils ucmgmt organization <organization_id>
admin: utils ucmgmt agent enable
```

The first command says which Webex organization receives the node. Then, in Control Hub:

1. The node appears with a **verification code**. Compare it with the code shown on the node.
2. If both are identical, verify the node.
3. Assign the cluster to a **cluster group**. All its nodes follow.
4. Enable the services for the cluster in **Service Management**.

**With a proxy.** Two methods exist:

| Method | When |
| --- | --- |
| Proxy addresses in the agent install file | At the installation, for proxies **without authentication** |
| Command on the node | Later, or if the proxy asks for a user name and a password |

```text
admin: utils ucmgmt proxy add http://proxy.example.com:8080
admin: utils ucmgmt proxy list
```

Repeat it on every node. If the node was already connected, pause the telemetry service in Control Hub, then resume it, so that the module uses the new proxy.

An agent install file can't be modified. If the proxy in it is wrong, create a new file.

> **Exam trap.** The company changes its proxy during the weekend. On Monday, all the nodes are offline, and the calls work. Don't reinstall the agent. Correct the proxy with the command on each node.

<!-- section: status | objectives: 5.1.1 -->
## Reading the status

| Status | Meaning | First action |
| --- | --- | --- |
| **Needs Verification** | The node is seen, but nobody confirmed the code | Compare the codes and verify |
| **Needs Assignment** | Verified, but in no cluster group | Assign the cluster |
| **No Agent running** | Installed but not running | Check the agent on the node |
| **No Publisher** | The publisher isn't found in the cluster | Verify the publisher, and its administrative web service |
| **Misconfigured** | At least one node has a problem | Open the group and read the nodes |
| **Offline** | No contact with the cloud | Network, proxy, DNS, inspection |

The telemetry module has its own status. **Stopped by user** isn't a fault: an administrator paused it. While it is paused, the cloud functions stop, including its automatic updates by schedule.

To remove a cluster, delete it in Control Hub: the agent and the module are uninstalled. A cluster **group** can be deleted only when it is empty. Move its clusters to another group first: they stay connected.

<!-- section: services | objectives: 5.1.1 -->
## Which service for which need

| Service | What it gives | Typical requirement |
| --- | --- | --- |
| **Analytics** | Charts: volume, quality, failed calls, trunk use, device types | "See the call quality of six clusters in one place" |
| **Operational Metrics** | The data for troubleshooting one call | "Search a failed call and see its signaling" |
| **Certificate Management** | Expiry, renewal and distribution of certificates | "Be warned before a certificate expires" |
| **Deployment Insights** | Reads the configuration of the cluster | Needed for **User/Contact Sync** (chapter 44) |
| **Borderless CTI** | Control of an on-premises phone by the Webex App | "Outside the office, the Webex App still controls the desk phone" |
| **Directory Service** | Brings users from the Webex directory to Unified CM | "Unified CM no longer reads Active Directory" |

The services are independent. Analytics may be perfect while the call search is empty, because **Operational Metrics** is off.

> **Exam trap.** Analytics shows trends; troubleshooting shows one call. "How many calls failed this month in Dallas?" is Analytics. "Why did the call of 10:42 fail?" is troubleshooting, with Operational Metrics.

<!-- section: analytics | objectives: 5.1.1 -->
## Analytics: the parameters that fill the charts

The module sends what Unified CM records. If the cluster records nothing, the charts have nothing to show.

| Service parameter of Unified CM | Value | Chart that needs it |
| --- | --- | --- |
| **CDR Enabled Flag** | True | All the call charts |
| **CDR Log Calls with Zero Duration Flag** | True | Failed calls |
| **Call Diagnostics Enabled** | Enabled | Quality, because it creates the call management records |

The three are set for each server that runs the CallManager service. A flag that is true on one node only gives half of the calls.

A hospital reads this in its first week:

```text
Cluster HQ-CUCM       status Online     Analytics enabled
Call volume           18,240 calls
Call quality          Good 17,328   Poor 912
Call failures         No data
```

The volume and the quality are present: CDR and call diagnostics work. Only the failures are missing. A failed call has a duration of zero, and Unified CM doesn't record these calls by default. The parameter to change is **CDR Log Calls with Zero Duration Flag**.

| Symptom | Cause to check first |
| --- | --- |
| No chart at all, nodes online | Service disabled, or clock different from UTC |
| Volume but no quality | **Call Diagnostics Enabled** |
| Volume but no failure | Zero-duration flag |
| Users and numbers hidden | The data collection agreement wasn't accepted in Control Hub |
| Calls of one phone without a user name | **Owner User ID** is empty on this phone |
| Charts present, call search empty | **Operational Metrics** disabled |

> **Exam trap.** The parameters aren't retroactive. After the change, new calls appear. The calls of last month stay missing, because their records never existed.

<!-- section: troubleshooting | objectives: 5.1.1 -->
## Finding one call and its signaling

The troubleshooting page finds one call. To show its SIP messages, the cloud must also collect the traces of the nodes. The full list of conditions:

1. **Operational Metrics** is enabled for the cluster.
2. All the nodes are onboarded to the **Webex Serviceability Connector**.
3. The CallManager trace level is **Detailed**, with **Enable SIP Call Processing Trace** selected.

Then open the call and choose **Collect logs**. When the analysis is ready, you can follow the signaling.

| Result of a call | Meaning |
| --- | --- |
| **Failed** | The cause codes of the call record show a signaling failure |
| **Dropped** | A failed call with a duration above zero: a media failure |
| **Ungraded** | The quality isn't known yet, for example for a very recent call |

If the search finds the call but the collection of logs fails, the first condition is good. Look at the second and the third.

<!-- section: certificates | objectives: 5.1.1 -->
## Certificates of all the clusters

**Certificate Management** shows the certificates of all the clusters in one page, with alerts by email before the expiry. It also acts:

| Certificate | Action |
| --- | --- |
| Self-signed | **Renew**. The node creates a new one |
| Signed by a certificate authority | **Generate CSR**, download it, have it signed, then **Upload** the result |
| Trust certificate | **Distribute** it to several clusters, replace it or remove it |

A **profile** describes the rules of the company, for example certificates signed by an authority. A certificate that doesn't follow its profile receives a warning.

**Case.** The `tomcat` certificate of a node is signed by the authority of the company and expires in ten days. The administrator looks for a renewal in one click. The cloud can't sign in the name of the company: generate the CSR, give it to the authority, and upload the signed certificate.

The actions run as jobs. Check their result in the **Jobs** tab.

<!-- section: directory-direction | objectives: 5.1.1 -->
## Users: watch the direction

Two functions move users between Unified CM and the cloud, in opposite directions:

| | Directory Service | User/Contact Sync |
| --- | --- | --- |
| Direction | Webex → Unified CM | Unified CM or its LDAP server → Webex |
| Source of the truth | A cloud directory such as Microsoft Entra ID | The on-premises system |
| Use | The company removes its on-premises LDAP server but keeps Unified CM | Webex must know the users and contacts of the premises |

With Directory Service, Entra ID feeds the Webex identity service, and Webex feeds each cluster on which you activate it. Choose the mapping carefully:

- the **User ID** of Unified CM equals the email address in Webex;
- the **User ID** equals the address without its domain;
- the **Mail ID** of Unified CM equals the address in Webex. The existing User ID is then kept.

If the mapping doesn't find the existing account, a **new** user is created. **Mismatched** users exist in Unified CM but not in Webex. They become inactive, then are deleted. Read the dry run result before you enable the synchronization: a long list of new and mismatched users suggests a wrong mapping.

Without a group filter, all the users are synchronized. If you select groups, select the nested ones too: they aren't included with their parent. A later change of the agreement, such as the removal of a group, isn't applied by the periodic synchronization. Disable Directory Service for this cluster, then provision it again.

> **Exam trap.** "Unified CM users must appear in Webex" and "Entra ID users must appear in Unified CM" are two different functions. Read which side already has the users.

<!-- section: migration-role | objectives: 5.1.1 -->
## Its place in a migration

Cisco advises to connect the clusters **early**, before the first user moves:

- the statistics show the real use of trunks and phones, so you size the Local Gateway and leave unused devices behind;
- the firmware change of the phones can start from Control Hub, without a manual job on Unified CM (chapter 44);
- users and contacts can be synchronized during the coexistence;
- the quality is measured before the migration, so you can compare after it.

Two figures to read correctly: the **peak utilization** of a trunk is its peak calls divided by its maximum concurrent calls. And in the endpoint adoption, a phone that never registered and a phone that registered without any call are two separate categories. Add them to count the unused phones.

Cloud-Connected UC isn't required for calls between the two systems.

<!-- section: key-points -->
## Key points

- Cloud-Connected UC sends information, never calls. The nodes open HTTPS connections to the outside, without SSL inspection.
- Organization and agent commands on every node, verification code, cluster group, then services.
- A proxy with authentication, or a proxy that changes, is configured by command on each node.
- Analytics needs CDR, zero-duration records for the failures, and call diagnostics for the quality.
- One call with its signaling needs Operational Metrics, the Serviceability Connector and detailed traces.
- Self-signed certificates are renewed. Certificates of an authority need a CSR.
- Directory Service goes from the cloud to Unified CM. User/Contact Sync goes the other way.
