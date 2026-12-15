A SIEM is only as good as the data it receives. Objective 3.5 asks you to configure Splunk to ingest logging and monitoring data from cloud platforms and from other security solutions: AWS, Azure and Google Cloud audit and flow logs, and events from Cisco Secure Firewall, Multicloud Defense, Secure Endpoint, Cisco XDR and Cisco Secure Access. The exam questions are about choosing the right ingestion method (pull with an add-on, push to the HTTP Event Collector, syslog through a forwarder, files from a storage bucket), the settings each method needs (token, index, source type, credentials and permissions), and how to check that data arrives.

<!-- section: splunk-ingestion-model | objectives: 3.5.1 -->
## How data gets into Splunk

| Term | Meaning |
| --- | --- |
| Input | A configured way of collecting data: a file monitor, a network port, the HTTP Event Collector, a modular input of an add-on |
| Index | Where events are stored and searched; choose it per data source for retention and access control (`main` is the default when none is set) |
| Source type | Tells Splunk how to parse the data (timestamps, line breaking, field extractions); add-ons define source types such as `aws:cloudtrail` |
| Add-on (Splunkbase) | Package with modular inputs, source types and field mappings for one vendor or service |
| Universal forwarder | Lightweight agent that collects and forwards data; cannot search or index; the preferred way to forward |
| Heavy forwarder | Full Splunk Enterprise instance with some features off: can parse, filter and route data and run add-on inputs; the usual place to configure cloud add-on inputs |
| Indexer | Receives forwarded data (receiving port conventionally 9997 on Splunk Enterprise), parses it if not already parsed, and indexes it |

Splunk Enterprise runs on your own infrastructure; **Splunk Cloud Platform** is the service. Two Cloud differences show up in questions: network data reaches Splunk Cloud Platform only from a universal or heavy forwarder (it does not listen for raw syslog), and the HTTP Event Collector is enabled by default there. Add-on inputs on Splunk Cloud run on a heavy forwarder you manage or on the Inputs Data Manager (IDM) of the Cloud stack.

The four ingestion patterns:

| Pattern | How | Typical sources |
| --- | --- | --- |
| Pull (modular input of an add-on) | Splunk calls the source's API or reads its queue or bucket with credentials you supply | AWS (SQS-based S3, CloudWatch), Azure Event Hubs, Google Cloud Pub/Sub, Secure Endpoint and XDR APIs |
| Push to HEC | The source sends HTTP(S) requests with a token | Multicloud Defense, Secure Access security events, cloud log routers, applications |
| Syslog | A syslog server (or a forwarder) receives the messages and forwards them | Secure Firewall syslog, network devices |
| Files in object storage | Logs exported to an S3 bucket are read by an add-on | Secure Access and Umbrella logs, AWS service logs |

> **Exam tip.** Ask who initiates the connection. If the security product can only send (a URL and a token are what it asks for), configure HEC. If it exposes an API or writes to a bucket or queue, install the add-on and give it credentials with read permissions.

<!-- section: http-event-collector | objectives: 3.5.1 -->
## The HTTP Event Collector (HEC)

HEC lets applications and services send events to Splunk over HTTP or HTTPS without a forwarder, using **token-based authentication**.

| Item | Value |
| --- | --- |
| Port | 8088 by default on Splunk Enterprise (changed in the HEC global settings); 443 by default on Splunk Cloud Platform, 8088 on a free trial |
| Splunk Enterprise URI | `<protocol>://<host>:<port>/<endpoint>` |
| Splunk Cloud URI, AWS stacks | `<protocol>://http-inputs-<host>.splunkcloud.com:<port>/<endpoint>` (dash after `http-inputs`) |
| Splunk Cloud URI, Google Cloud or Azure stacks | `<protocol>://http-inputs.<host>.splunkcloud.com:<port>/<endpoint>` (dot after `http-inputs`) |
| Splunk Cloud URI, FedRAMP Moderate on AWS GovCloud | `<protocol>://http-inputs.<host>.splunkcloudgc.com:<port>/<endpoint>` |
| Endpoint for JSON events | `/services/collector/event` |
| Authentication | HTTP header `Authorization: Splunk <token>`: the keyword `Splunk`, then the token |
| Token settings | Name, source type, default index and allowed indexes, optional indexer acknowledgment |
| Creating a token | Settings > Add Data > monitor > HTTP Event Collector, on Splunk Enterprise and on Splunk Cloud Platform |
| Splunk Cloud | HEC is enabled by default; the global settings cannot be changed |
| Splunk Enterprise | Enable HEC and change its global settings (port, SSL) under Settings > Data Inputs > HTTP Event Collector > Global Settings |

Testing a token from a Linux host (the response is `{"text": "Success", "code": 0}`):

```bash
curl https://hec.example.com:8088/services/collector/event -H "Authorization: Splunk B5A79AAD-D822-46CC-80D1-819F80D7BFB0" -d '{"event": "hello world"}'
```

Then search the token's index for the event. HEC can accept HTTP as well as HTTPS; on Splunk Enterprise, HTTPS is turned on with the Enable SSL check box of the global settings. A token can be disabled without affecting the other tokens, so giving each source its own token (a common practice, not a Splunk requirement) lets you cut off a leaked token alone; the allowed indexes of a token limit where its events can go.

> **Exam trap.** HEC tokens are sent as `Authorization: Splunk <token>`, not as a Bearer token or a user name and password. And HEC is not the forwarder protocol: forwarders send to the indexer's receiving port, HEC clients to the HEC port.

<!-- section: cloud-provider-addons | objectives: 3.5.1 -->
## Ingesting AWS, Azure and Google Cloud logs

**AWS: Splunk Add-on for Amazon Web Services.** It collects CloudTrail, CloudWatch and CloudWatch Logs, Config and Config Rules, Inspector, Kinesis, S3, VPC Flow Logs, Transit Gateway Flow Logs, Security Hub findings, IAM Access Analyzer, billing and more. Credentials: an AWS account (access key ID and secret access key) on the add-on's Configuration > Account tab, optionally an IAM role to assume (Configuration > IAM Role, role ARN `arn:aws:iam::<aws_resource_id>:role/<role_name>`).

For logs written to S3 (CloudTrail, Config, VPC flow logs, ELB, CloudFront and S3 access logs), the recommended input is **SQS-based S3**:

1. Enable S3 event notifications for the bucket, sent to an SNS topic subscribed by an SQS queue.
2. Create a **dead-letter queue** for the SQS queue (required, for invalid messages).
3. Grant the account or role the permissions it needs: on SQS GetQueueUrl, ReceiveMessage, SendMessage, DeleteMessage, ChangeMessageVisibility, GetQueueAttributes and ListQueues; on S3 GetObject (or GetObjectVersion if versioning is on); KMS Decrypt for encrypted objects.
4. Create the input, choose the decoder; source types follow it: `aws:cloudtrail`, `aws:config`, `aws:cloudwatchlogs:vpcflow`, `aws:s3:accesslogs`, `aws:elb:accesslogs`.

The input is stateless: several inputs can read the same queue for scale and fault tolerance without duplicating events. Objects written before notifications existed never reach the queue; ingest history with a generic S3 input.

**Azure: Splunk Add-on for Microsoft Cloud Services.** Azure diagnostic settings stream each log family to an **Event Hub**; the add-on's Event Hub input reads it. Prerequisites: an application registered in Microsoft Entra ID and connected to the add-on, the **Azure Event Hubs Data Receiver** role for that application, the Event Hub namespace (FQDN), the Event Hub name and a consumer group. Source types: `azure:monitor:aad` (Entra ID sign-in, audit, provisioning and risk logs), `azure:monitor:activity` (Activity log), `azure:monitor:resource` (resource logs), `mscs:azure:eventhub` (default, anything else). The number of inputs that consume an Event Hub must be less than or equal to its number of partitions. The add-on page lists, as a limitation, that several heavy forwarders or IDMs reading from one Event Hub are not supported; it also says that from add-on 5.0.0, Event Hub inputs in several Splunk environments can collect from the same Event Hub when each input sets **Enable Blob Checkpoint Store** with an Azure storage account and container (Splunk warns of a small chance of duplicate events, and of duplication if the option is later disabled). Without the Blob Checkpoint Store, keep all the inputs of one Event Hub on one heavy forwarder or IDM.

**Google Cloud: Splunk Add-on for Google Cloud Platform.** It collects Pub/Sub messages (including Cloud Logging logs exported to a Pub/Sub topic), Cloud Monitoring metrics, BigQuery billing, Cloud Storage buckets, resource metadata and Security Command Center logs. Add a Google Cloud service account credential (its key, downloaded from the Google Cloud console) or an external account, then a Pub/Sub input with the credentials, project, subscriptions and index; the account needs the Pub/Sub Viewer and Pub/Sub Subscriber roles.

**Data Manager** (Splunk Cloud Platform) automates the same onboarding for AWS, Azure, Google Cloud and CrowdStrike: it generates the setup scripts or templates for the cloud side and ingests through HEC.

> **Exam trap.** The SQS-based S3 input reads only objects announced in the queue: without S3 event notifications to SNS and SQS, and without a dead-letter queue, nothing arrives. It is also forward-looking: logs already in the bucket need a generic S3 input.

<!-- section: cisco-security-sources | objectives: 3.5.1 -->
## Ingesting Cisco security solutions

The **Cisco Security Cloud app** for Splunk integrates Cisco security products through modular inputs, each writing to a chosen index: Cisco Duo, Secure Firewall, Secure Malware Analytics, Secure Endpoint, Secure Network Analytics, Cisco XDR, Multicloud Defense, Email Threat Defense, Vulnerability Intelligence, AI Defense, Secure Client NVM, Isovalent Runtime Security and Identity Intelligence. It runs on a standalone search head or across a search head cluster.

| Source | Method | What you configure |
| --- | --- | --- |
| Secure Firewall | Syslog, eStreamer or API | Syslog: TCP or UDP, a unique port, the source type. eStreamer: the management center host, port, a PKCS12 client certificate created on the management center and its password, event types (connection, intrusion, file, intrusion packet) |
| Multicloud Defense | HEC (push) | The input in the app, then the Splunk destination on the Multicloud Defense side (the app guide still says Cisco Defense Orchestrator, now Cisco Security Cloud Control) |
| Secure Endpoint | API (pull) | API host, client ID and API key, event types (threat detected, threat quarantined, retrospective detection...), groups, polling interval (default 300 seconds) |
| Cisco XDR | API (pull) | Region, then client ID and secret or OAuth; incidents imported, optionally promoted to Enterprise Security findings |
| Secure Access (and Umbrella) | Cisco Secure Access Add-On for Splunk: S3 pull or HEC push | S3: a Cisco-managed bucket (AWS access key and secret provided by Cisco, plus Secure Access API credentials so the add-on can rotate them) or your own bucket, and its region; HEC: security events and alerts pushed to a token |

For Secure Firewall syslog, follow Splunk's best practice for network data: send over **TCP** rather than UDP (UDP does not guarantee delivery), and terminate syslog on a **syslog server** (syslog-ng or Splunk Connect for Syslog) or a forwarder rather than on the indexer. A forwarder's network input in `inputs.conf`:

```text
[tcp://1514]
sourcetype = syslog
index = netfw
```

The stanza forms are `[tcp://<remote server>:<port>]` and `[udp://<remote server>:<port>]`; without a remote server the input accepts any host. On many UNIX systems, listening on a port below 1024 requires running Splunk as root.

> **Exam tip.** Cisco products that call out to Splunk (Multicloud Defense, Secure Access security events) need a HEC token and URL; products that Splunk polls (Secure Endpoint, XDR, Secure Firewall API, the Secure Access S3 bucket) need credentials stored in the Splunk app or add-on.

<!-- section: verify-troubleshoot | objectives: 3.5.1 -->
## Verifying and troubleshooting ingestion

Verify each new source with a search on its index and source type over the last minutes:

```text
index=aws sourcetype=aws:cloudtrail
| stats count by eventName
```

| Symptom | Check |
| --- | --- |
| HEC client gets an authentication error | Header must be `Authorization: Splunk <token>`; token enabled; correct URI and port (8088 Enterprise, 443 Cloud, dash or dot form for the stack's cloud) |
| HEC events accepted but not found | The token's default or allowed index; searching the wrong index |
| SQS-based S3 input collects nothing | S3 notifications to SNS and SQS, dead-letter queue, SQS and S3 permissions, KMS Decrypt |
| Azure Event Hub input idle | Data Receiver role, consumer group, diagnostic settings sending to that Event Hub, another forwarder already reading it without the Blob Checkpoint Store |
| Syslog from the firewall missing or partial | Firewall destination, port and protocol; UDP losses; firewall between source and forwarder; Splunk Cloud needs a forwarder |
| Events present but fields not extracted | Wrong source type: use the add-on's source type |
| Any add-on input failing | The add-on's own log files and troubleshooting page (for the AWS add-on, its logs are searched in the `_internal` index) |

> **Exam trap.** "The data is in Splunk but dashboards are empty" is rarely an ingestion failure: check the index and source type the app or dashboard expects before reconfiguring the input.

<!-- section: key-points -->
## Key points

- Inputs, indexes, source types; universal forwarder (collect and forward), heavy forwarder (parse, run add-on inputs); Splunk Cloud receives network data only through forwarders.
- HEC: token authentication with `Authorization: Splunk <token>`, `/services/collector/event`, port 8088 (Enterprise, Cloud free trial) or 443 (Cloud); Cloud URI `http-inputs-<host>` on AWS, `http-inputs.<host>` on Google Cloud or Azure, `splunkcloudgc.com` for FedRAMP; tokens created under Settings > Add Data; enabled by default on Splunk Cloud.
- AWS add-on: SQS-based S3 input (S3 notifications to SNS and SQS, dead-letter queue, read permissions), source types `aws:cloudtrail`, `aws:cloudwatchlogs:vpcflow`.
- Azure: Event Hub input with an Entra ID app, Event Hubs Data Receiver role, consumer group, inputs no more than partitions, several Splunk environments only with the Blob Checkpoint Store (add-on 5.0.0 and later); Google Cloud: Pub/Sub input with a service account (Pub/Sub Viewer and Subscriber).
- Cisco Security Cloud app: Secure Firewall (syslog, eStreamer, API), Multicloud Defense (HEC), Secure Endpoint and XDR (API); Secure Access add-on: S3 bucket or HEC.
- Syslog: TCP, syslog server or forwarder; verify with `index=... sourcetype=...` searches and the add-on's logs.
