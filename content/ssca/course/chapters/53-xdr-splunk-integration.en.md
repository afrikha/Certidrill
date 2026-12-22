The dashboards of Cisco Secure Access (chapter 52) answer questions about Secure Access. A security operations team works on incidents that cross products, and keeps logs for longer than one console does. Topic 5.4 asks you to **implement** the integration of cloud security telemetry with **Cisco XDR** and **Splunk**: which connection to create, on which side, with which credentials, and what to check when nothing arrives.

<!-- section: choose-integration | objectives: 5.4.1 -->
## Which integration for which need

| Requirement | Integration |
| --- | --- |
| Correlate Secure Access detections with those of the endpoint and email products into incidents | Secure Access to **Cisco XDR** |
| Enrich an investigation with domain and IP intelligence, and see who contacted the domain | Secure Access to **Cisco XDR** |
| Keep all logs for a year and search them | Secure Access logs in an S3 bucket, read by the **Splunk add-on** |
| Alert within the SIEM as soon as a user reaches a malware site | **Push Security Events** to Splunk |
| Be informed in Splunk when somebody changes an access rule | **Alert rule** in Secure Access, sent to Splunk |
| Show Secure Access dashboards in Splunk and act on a destination list from there | **Secure Access App** for Splunk |
| Search Splunk data during an XDR investigation | Splunk integration **in XDR** |

These integrations can be combined.

> **Exam trap.** XDR receives **detections** from Secure Access, not the full event log. "Produce the web requests of a user for the last ten months" cannot come from XDR: it needs logs that were exported and kept.

<!-- section: xdr-integration | objectives: 5.4.1 -->
## Connecting Secure Access to Cisco XDR

The link is an **API key**, generated in Secure Access and entered in the Secure Access integration in XDR. The key gives XDR four functions:

| Function | Gives XDR |
| --- | --- |
| **Investigate** | Threat intelligence, to enrich domains and IP addresses |
| **Reports** | Sightings: which of your users or networks contacted the domain |
| **Deployments** | A view of your networks and network entities |
| **Policies** | The right to add and manage destination lists and private resource groups |

Steps:

1. In Secure Access, create a dedicated API key with the permissions that the integration guide requests. Copy the secret when it is displayed.
2. In XDR, open the Secure Access integration, enter the key and the secret, and save.
3. Investigate a domain that Secure Access has seen recently: a sighting must appear.
4. Check the detections (next section).

What becomes available:

| Place in XDR | Result |
| --- | --- |
| Incidents | Detections of Secure Access take part in correlation; the source column shows Cisco Secure Access |
| Investigate | Intelligence and sightings for the observable |
| Dashboard | Cards with Secure Access data |
| Assets | Devices reported by Secure Access |
| Automation | Ready-made actions and workflows for Secure Access |

Give the key only what is necessary. A key that can only read serves investigation, but a workflow that adds a domain to a destination list needs the right to **write** policies.

> **Exam trap.** "Investigations show Secure Access data, but the workflow that blocks the domain fails with an authorization error." The integration works. The key lacks the write permission on policies.

<!-- section: xdr-verify | objectives: 5.4.1 -->
## Checking and using the data in XDR

An empty incident list does not prove that the integration is broken: perhaps nothing deserved an incident. Open the **Detections** page and filter by the source Cisco Secure Access.

| Observation | Conclusion |
| --- | --- |
| Detections present, no incident | The data arrives. Look at the incident action of the detections |
| No detection, but investigation works | The key is valid; perhaps Secure Access has produced no security detection |
| Neither | Key, secret, permissions |
| Severity **Unknown** on every Secure Access detection | Normal: it is documented for this source |

The **incident action** explains how a detection contributes:

| Value | Meaning |
| --- | --- |
| **Promote** | A rule adds it to an incident, even alone, within a daily limit |
| **Context** | It can complete an incident, but does not create one alone |
| **Exclude** | A rule keeps it out of incidents |
| **Default** | No tuning rule matches: the default rules decide |

An administrator changes this action with **incident tuning rules**: exclude rules are read first, then include rules (**Promote** or **Context**), and the first match decides. They do not apply to past detections.

**Response.** From an observable, the pivot menu offers the actions of the integrated products. For Secure Access, it allows investigation, and workflows installed from the Automation Exchange add other actions, such as an update of a destination list. The blocking itself is done by Secure Access: the destination list must be used by a **rule that blocks it**, high enough in the policy (chapter 34).

> **Exam trap.** The workflow succeeded, the domain is in the destination list, and users still reach it. XDR did its part. Check in Secure Access that a Block rule uses this list and that no higher rule allows the traffic first.

<!-- section: splunk-two-paths | objectives: 5.4.1 -->
## Secure Access to Splunk: two paths

| | **S3 bucket and add-on** | **Push Security Events** |
| --- | --- | --- |
| Direction | Splunk **reads** the bucket | Secure Access **sends** to Splunk |
| Content | All exported log types | Security events only |
| Delay | Files every 10 minutes, then the interval of the input | Near real time |
| Format | CSV files, compressed | JSON, Splunk schema |
| Network | Outbound connection from Splunk to AWS | Splunk must be **reachable** from Secure Access over HTTPS |
| Credential | AWS access key ID and secret | HEC token |
| Use | Baseline, compliance, hunting, long retention | Alerting |

**HEC** is the HTTP Event Collector, the Splunk function that receives events over HTTP or HTTPS and authenticates the sender with a **token**.

Security events are, for example, requests to destinations in the categories command and control, malware or phishing, IPS and DLP events, zero trust requests with a reason for the block, and VPN connections that failed.

> **Exam trap.** Read the direction of the flow. "The firewall policy forbids any inbound connection to Splunk" excludes the push to HEC and leaves the S3 bucket. "The alert cannot wait for the next collection" excludes S3.

Both paths can work together. The same security event can then arrive twice: decide which path feeds the alerts.

<!-- section: s3-path | objectives: 5.4.1 -->
## Path 1: S3 bucket and add-on

**1. Choose the bucket** and enable the export in the log management of Secure Access.

| | Cisco-managed bucket | Your own bucket |
| --- | --- | --- |
| Setup | Quick: Secure Access gives the path, key and secret | You create the bucket and a policy that lets Secure Access write; for objects (`s3:PutObject`), the resource ends in `/*` |
| Retention | **30 days** at most | You decide |
| Key rotation | Every 90 days; the add-on can do it automatically | Your responsibility, never automatic |
| Limits | Read only, nothing else can be stored | No period in the name, no Object Lock |

The secret is displayed once. If it is lost, generate new keys, and update **every** tool that reads the bucket. **Regenerate Keys** and the automatic rotation of the add-on update only the add-on itself. When the key of a Cisco-managed bucket expires, the logs continue to arrive, but you can read them only with newly generated keys.

**If the export to your own bucket fails** (bucket renamed, policy changed, credentials invalid):

- Secure Access keeps the files that it could not upload for **24 hours**, then deletes them permanently. The reporting API may still give the events during the normal retention.
- After 24 hours of failure, the export is **paused**. Correct the cause, then restart it by hand with **Start Logging**.
- No email announces the failure: watch **Last sync** in the log management.

An upgrade of the log schema cannot be undone.

**2. Wait for the first files.** They arrive within two hours. Each log type has its own folder:

| Folder | Content |
| --- | --- |
| `dnslogs`, `proxylogs`, `firewalllogs` | DNS, web, firewall |
| `ztnalogs`, `ztnaflowlogs` | Zero trust: authorizations, then flows |
| `ravpnlogs` | Remote access VPN |
| `intrusionlogs`, `dlplogs`, `fileeventlogs` | IPS, data loss prevention, files |
| `auditlogs` | Configuration changes |

**3. Install the Cisco Secure Access Add-On for Splunk**, preferably on a heavy forwarder, and add the AWS account: key ID, secret, region.

**4. Create the input:**

| Setting | Value |
| --- | --- |
| Type | **Event Logs** for continuous collection, **Event Log Snapshots** for a past period |
| Bucket name and directory prefix | From the log management page |
| Event types | Those you need |
| Interval | 600 seconds, the rhythm of the files |
| Index | A dedicated index, not `default` |

**Two similar options.** The **log header**, enabled in the export, lets the add-on extract the fields, including new ones, of a type that it already collects. **Enable Automatic Discovery**, in the input, creates an input when a **new type** appears; **Select All** covers only the types present on the day of the configuration.

**Files around midnight.** The bucket has one folder per UTC day. The **Date Boundary Grace Period** (30 minutes to 2 hours; 2 hours recommended) is the time during which the add-on still reads the folder of the previous day. Files that arrive later are missed.

The add-on gives each type its own sourcetype and maps the fields to the Common Information Model.

> **Exam trap.** The AWS key reads the bucket. A Secure Access **API key** is a different credential: the add-on uses it only to rotate the keys of a Cisco-managed bucket. Entering one in place of the other gives an access error.

<!-- section: push-path | objectives: 5.4.1 -->
## Path 2: Push Security Events

1. **In Splunk**, create an HEC token, for example in the add-on, and choose its index. The address must use HTTPS and be reachable from Secure Access.
2. **In Secure Access**, add a **webhook**: destination URL of the collector and Basic authentication. The **token goes in the password field**; the user name can be any text.
3. Add the third-party integration **Push Security Events**: format **Splunk**, the webhook, the event types.
4. In Splunk, look for the validation event, then for real events.

```text
Webhook
Name                    Splunk-SOC
Destination URL         https://hec.example.com:8088/services/collector/event
Authentication method   Basic
Username                secure-access
Password                (HEC token)

Push Security Events
Format                  Splunk
Security events         DNS, HTTP, firewall, IPS, DLP, ZTNA, RAVPN
```

The other format, **Cloud Events**, is intended for other receivers. An organization can have ten webhooks and three push integrations, and a message carries up to ten events. Rules and other objects appear as **identifiers** (numbers or UUIDs): the Secure Access API translates them into names.

**Alert rules** can use the same webhook and token. A rule can report the creation, deletion, modification or reordering of access rules: a good complement, since a push of security events does not show configuration changes.

<!-- section: splunk-app | objectives: 5.4.1 -->
## App, add-on and XDR side by side

| Component | Role | Credential |
| --- | --- | --- |
| **Add-On** | Collects and normalizes the data | AWS key, HEC token |
| **App** | Dashboards and actions | Organization ID, Secure Access API key and secret |
| **Splunk integration in XDR** | XDR searches Splunk for observables, only in data that follows the Common Information Model (CIM add-on needed); workflows can send incidents to Splunk | Splunk account details; HEC token for the export |

In the app, dashboards for DNS, web, firewall, DLP, VPN and ZTA use the events that the **add-on** collected: you must tell the app which indexes contain them. The **Overview** page uses the Reporting API, so it works without the add-on. Its alert actions query the API: **Investigate Destinations**, **Destination Report** and **Add To Destination List**. The last one needs a key that can read and write both **Destination Lists** and **Destinations**, and applies only to the organization selected in the **Dashboard Settings**.

| Role in the app | Rights |
| --- | --- |
| `cs_admin` | Application settings, status and severity of incidents |
| `cs_supervisor` | Status and severity of incidents only |
| `cs_user` | View the dashboards |

> **Exam trap.** The app is installed, its API key is valid, and some dashboards are empty. Install and configure the **add-on**, then select its index in the app. An app displays; an add-on collects.

<!-- section: troubleshooting | objectives: 5.4.1 -->
## Troubleshooting

Follow the event: logged, exported, collected, indexed.

| Symptom | Check |
| --- | --- |
| One rule's traffic is absent from Splunk and from Activity Search | Logging disabled on the rule |
| Only blocked or risky requests of a rule are present | **Log Only Security Events** on the rule |
| **Last sync** has not moved since the bucket policy was changed | Export paused after 24 hours: correct the policy, then **Start Logging** |
| Files in the bucket, nothing in Splunk | AWS key, region, prefix, event types of the input |
| Collection stopped on the day of a key rotation | New key not entered in the add-on |
| Events present, fields not extracted | Log header not enabled |
| The bucket works, but the push does not | HEC reachable over HTTPS, token in the **password** field |
| Ordinary web requests are absent from the push | Normal: security events only |
| The API key is refused since the site changed its public address | Network restrictions of the key |
| Times are shifted compared with the console | The log files in S3 are in UTC |

> **Exam tip.** Begin with Activity Search. If the event is not there either, the problem is before the export, and no change in Splunk will help.

<!-- section: key-points -->
## Key points

- XDR for detections, incidents and response; Splunk for complete logs, long retention and custom searches.
- XDR is linked by an API key: Investigate, Reports, Deployments, Policies. Blocking needs the write permission and a rule that uses the list.
- Verify in XDR with the Detections page; severity **Unknown** is normal for Secure Access.
- S3 and add-on: Splunk reads, all logs, every 10 minutes. Push: Secure Access sends to HEC, security events only, near real time.
- Cisco-managed bucket: 30 days, keys rotated every 90 days. Own bucket: you decide, but 24 hours of failure pause the export until a manual restart.
- HEC token in the webhook's password field, over HTTPS.
- The add-on collects, the app displays and acts.
- Troubleshoot in order: rule logging, export, collection, index.
