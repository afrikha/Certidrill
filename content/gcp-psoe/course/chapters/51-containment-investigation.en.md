When an alert turns into an incident, the order of work decides the outcome: preserve evidence before it disappears, understand scope and severity, contain without destroying what you still need, analyze the artifacts, then find the root cause and hand long-term fixes to the right teams. This chapter follows that order with the Google Cloud tools the exam names: Security Command Center (SCC), Google SecOps SIEM and SOAR, Cloud Logging, Google Threat Intelligence (GTI) with Digital Threat Monitoring (DTM), and the AI assistance built into SecOps.

<!-- section: evidence-collection | objectives: 5.1.1 -->
## Collecting evidence and forensic artifacts

| Evidence | How to collect it on Google Cloud | Watch out for |
| --- | --- | --- |
| VM disk | **Snapshot** the persistent disks (or create a disk image), then attach a copy to a forensic VM in an isolated forensics project | Do it before deleting or reimaging; snapshots preserve state at a point in time |
| VM memory and running processes | Collect from the running VM with your forensic tooling before stopping it; VM Threat Detection findings describe in-memory malware | Stopping or restarting the VM loses memory |
| Container | Export the image digest from Artifact Registry, collect the pod spec and logs; Container Threat Detection findings carry process and binary details | Pods are ephemeral: a restart or rollout destroys the evidence |
| Logs | Cloud Audit Logs, VPC Flow Logs, DNS and firewall logs, application logs; copy to a log bucket or Cloud Storage bucket with a **retention policy (Bucket Lock)** | Data Access logs exist only if they were enabled before the incident; log retention is limited by bucket settings |
| SIEM data | UDM events and detections in SecOps, exported with the case | SecOps keeps the data for the contracted retention period |
| Identity evidence | Service account key IDs, OAuth tokens issued, Workspace or Cloud Identity login logs | Record key IDs before deleting keys |

```bash
gcloud compute disks snapshot web-01-boot \
  --zone=europe-west1-b \
  --snapshot-names=ir-2026-0412-web-01-boot \
  --labels=case=ir-2026-0412

gcloud compute disks create web-01-forensic-copy \
  --zone=europe-west1-b \
  --source-snapshot=ir-2026-0412-web-01-boot \
  --project=forensics-isolated
```

Principles: keep a chain of custody (who collected what, when, hash of the artifact), work on copies, restrict the forensics project to the response team, and record every action in the case.

> **Exam trap.** "Delete the compromised VM and redeploy from a clean image" as the first step destroys the evidence. Snapshot (and capture volatile data if needed) first, then isolate, then rebuild.

<!-- section: alert-analysis | objectives: 5.1.2 -->
## Observing and analyzing incident alerts

- **SCC findings**: category, severity, resource, **finding class** (threat, vulnerability, misconfiguration, toxic combination...), the source (ETD, Container Threat Detection...), the indicator or process details, and **attack exposure** scores and attack paths for vulnerabilities and misconfigurations. Use the finding's related findings and the security graph to see what else touches the resource.
- **SecOps alerts and cases**: alerts from rules are grouped into **cases** in SOAR; the alert shows the matched events, the outcome variables (risk score, counts), the rule and its ATT&CK mapping; entities (users, hosts, IPs, hashes) are extracted and enriched.
- **Entity views**: pivot from an entity in the case to its timeline of UDM events, its aliases (IP to hostname to user) and its risk score.

Analysis questions to answer in order: is it a true positive? what is the first malicious event? which identity acted? which resources are touched? is the activity ongoing?

> **Exam tip.** SCC findings and SecOps alerts complement each other: SCC knows the cloud resource and its posture, SecOps correlates across all telemetry (endpoint, identity, network, cloud). When both are available, analyze the case in SecOps with the SCC finding ingested as an alert or used for enrichment.

<!-- section: scope-severity | objectives: 5.1.3 -->
## Analyzing scope and severity with posture and vulnerability context

| Question | Tool |
| --- | --- |
| What did the compromised identity do, where? | Cloud Logging query on `protoPayload.authenticationInfo.principalEmail`; UDM search on `principal.user` across all sources |
| Which other assets talked to the same IOC? | UDM search on the indicator; IOC Matches page |
| Is the exploited flaw present elsewhere? | **Vulnerability Assessment for Google Cloud** (agentless scanning of running Compute Engine VMs and GKE nodes and containers; Standard: enabled manually, weekly scans, Critical findings only; Premium: enabled automatically, about every 12 hours, Critical and High) and SCC vulnerability findings |
| Did the attacker weaken controls? | Compliance Manager findings and Admin Activity audit logs (policy, firewall, IAM changes) |
| How bad is it if this resource is compromised? | SCC attack exposure scores, toxic combinations, resource value of the asset |

```bash
gcloud logging read \
  'protoPayload.authenticationInfo.principalEmail="ci-deployer@prod-app.iam.gserviceaccount.com" AND logName:"cloudaudit.googleapis.com"' \
  --project=prod-app --freshness=7d --format=json
```

Severity grows with: data sensitivity, privileges of the compromised identity, number of affected projects, evidence of exfiltration or persistence, and exposure to the internet.

> **Exam trap.** Admin Activity audit logs are always on; Data Access audit logs are off by default for most services. "We cannot tell which objects were read" usually means Data Access logs were not enabled, and the scope must then be estimated from other sources (VPC Flow Logs, application logs).

<!-- section: collaboration | objectives: 5.1.4 -->
## Collaborating with engineering teams

The SOC rarely owns the systems it protects. Exam answers favor:

- **Clear handoffs inside the case**: SOAR case tasks assigned to the platform, application or identity team, with a due date and the evidence attached; the case remains the record of decisions.
- **Detection feedback loop**: the detection engineering team gets the TTPs and false-positive notes to add or tune rules (ATT&CK mapping, retrohunt).
- **Long-term remediation owned by the system owner**: fix the vulnerable image in the CI pipeline, enforce an organization policy, remove the over-privileged role; the SOC verifies (Compliance Manager, SCC finding becomes inactive).
- **Post-incident review** with root cause, timeline, what worked, and action items tracked to closure.

> **Exam tip.** "Prevent recurrence" is a preventive control owned by engineering (organization policy, pipeline gate, IAM change), not another alert rule alone.

<!-- section: isolation | objectives: 5.1.5 -->
## Isolating affected services and processes

| Affected resource | Containment action | Keeps evidence? |
| --- | --- | --- |
| Compute Engine VM | Add a quarantine network tag (or secure tag) matched by high-priority deny ingress and egress firewall rules; remove the external IP | Yes, the VM keeps running |
| Service account | **Disable** the service account; disable or delete its keys; remove its role bindings | Yes (disable is reversible) |
| User account | Suspend the user or reset sign-in sessions in Cloud Identity or Google Workspace; revoke tokens | Yes |
| GKE workload | Network policy denying all traffic for the pod's labels; cordon the node; scale the deployment only after collection | Pod keeps running until you remove it |
| Cloud Run service | Route traffic to a known-good revision; restrict ingress; remove the compromised revision's service account permissions | Revision remains for analysis |
| Cloud Storage bucket | Remove public principals (`allUsers`); enforce public access prevention | Yes |
| Endpoint (on-premises) | EDR host isolation through a SOAR integration action | Yes |

```bash
gcloud compute firewall-rules create ir-quarantine-deny-egress \
  --network=prod-vpc --direction=EGRESS --action=DENY \
  --rules=all --destination-ranges=0.0.0.0/0 \
  --target-tags=ir-quarantine --priority=100

gcloud compute firewall-rules create ir-quarantine-deny-ingress \
  --network=prod-vpc --direction=INGRESS --action=DENY \
  --rules=all --source-ranges=0.0.0.0/0 \
  --target-tags=ir-quarantine --priority=100

gcloud compute instances add-tags web-01 \
  --zone=europe-west1-b --tags=ir-quarantine

gcloud iam service-accounts disable ci-deployer@prod-app.iam.gserviceaccount.com
```

The deny rules use a priority number (100) far below the usual allow rules (1000), so they win. If responders still need access to the VM, add a narrower allow rule for the forensics source range (for example the IAP range on port 22) with a priority number lower than the deny rules, such as 50 (a lower number wins; at equal priority, deny wins).

> **Exam trap.** A firewall change applies only to **new** connections: connections established before the quarantine tag was added persist. End established sessions separately (for example stop the offending process or reset the session) when the attacker already has a live connection.

> **Exam trap.** Deleting a service account is irreversible and breaks forensics on its key usage; **disabling** it stops all authentication immediately and is reversible. Deleting a key stops that key only, not other keys or impersonation grants.

<!-- section: artifact-analysis | objectives: 5.1.6 -->
## Analyzing artifacts with Google Threat Intelligence

| Artifact | GTI analysis | What to look for |
| --- | --- | --- |
| File hash (SHA-256, SHA-1, MD5) | File report: detection verdicts, sandbox behavior, relationships | Known malware family, associated actor, dropped files and contacted domains |
| Binary not yet known | Submission for scanning and sandboxing (use private scanning for sensitive files) | Behavior: persistence, network indicators |
| IP address and domain | Reports with verdicts, resolutions, related files, WHOIS, first and last seen | Shared hosting or CDN (low value) versus dedicated attacker infrastructure |
| URL | URL scan with verdicts and final landing page | Credential phishing, redirect chains |

Pivot from one artifact to related ones (a hash to its contacted domains, a domain to other samples), then search those indicators in your own telemetry. In SecOps, enrichment of entities in the case and the GTI integration bring these verdicts into the investigation without leaving the case.

> **Exam trap.** Uploading a file to a public scanning service may expose confidential content to other users. For internal documents or proprietary binaries, use private analysis or hash lookups only.

<!-- section: root-cause | objectives: 5.1.7 -->
## Performing root cause analysis

Root cause is the **first** weakness the attacker used, not the first alert. Work backward:

1. Build a timeline from the earliest malicious event (UDM search across sources, SecOps entity timelines, audit logs).
2. Identify the initial access: leaked service account key, exploited vulnerability (SCC vulnerability finding, Vulnerability Assessment), misconfiguration (public bucket, open firewall), phished user.
3. Identify the enabling conditions: excessive IAM role, missing organization policy, logging gap. SCC attack paths and toxic combinations show how the exposure chained.
4. Confirm with evidence (log entries, process tree, key ID used).
5. Record the root cause and the controls that would have prevented or detected it earlier.

> **Exam tip.** If the earliest evidence is the attacker already authenticated with a service account key, the root cause is how the key leaked (for example a key committed to a repository), and the long-term fix is to remove user-managed keys (organization policy `iam.disableServiceAccountKeyCreation`, Workload Identity Federation), not just to rotate the key.

<!-- section: dtm-response | objectives: 5.1.8 -->
## Responding to GTI and Digital Threat Monitoring alerts

**DTM** monitors the open, deep and dark web for your organization's assets through **monitors** (keywords, domains, brands, executives) and raises alerts of types such as Compromised Credentials, Domain Discovery (newly registered lookalike domains), Documents, Forum Posts, Messages, Pastes, Shop Listings and Web Content. Alerts have severity **High, Medium or Low**.

| Status group | Statuses |
| --- | --- |
| Open | New, Read, In Progress, Escalated |
| Closed | Resolved, No Action Required, Duplicate, Not Relevant, Tracked Externally |

Response by alert type:

- **Compromised credentials**: verify the account, force a password reset and session revocation, check sign-in logs for use of the credentials, look for MFA bypass.
- **Lookalike domain**: monitor it, block it on proxies and mail gateways, add it to a SecOps data table, start a takedown through the legal or brand team.
- **Leaked documents or data on forums**: confirm authenticity, scope the source system, involve legal and privacy teams.

Workflow features: **Add Analysis** (moves the alert to Escalated), tags, bulk status edits, history, email notifications; the Mandiant Digital Threat Monitoring integration in SecOps SOAR brings DTM alerts into cases so playbooks can enrich and respond. Mark irrelevant matches **Not Relevant** and refine the monitor to reduce noise.

> **Exam trap.** A DTM compromised-credential alert is not closed by marking it Read: the credential must be invalidated and its use investigated, and the alert is then closed as Resolved.

<!-- section: ai-investigation | objectives: 5.1.9 -->
## Investigating with AI: Triage and Investigation Agent and Gemini

The **Triage and Investigation Agent** (TIN, docs title "Triage Agent") investigates an alert and returns a **true positive or false positive** disposition, a **confidence level**, a summary of its reasoning, an investigation timeline (initial assessment, enrichment, adaptive investigation) and suggested next steps. It uses dynamic searches, GTI enrichment, command-line analysis and process tree reconstruction.

| Aspect | Behavior |
| --- | --- |
| Automatic runs | On for opted-in tenants; triggered by supported `metadata.log_type` values (not by severity), plus custom criteria on UDM fields (`detection.rule_name`...) with `=` or `!=` and AND/OR |
| Start delay | 5 minutes after the alert by default, up to 20 minutes |
| Duration | About 60 seconds typically, 20 minutes maximum |
| Quota | 100 automatic and 100 manual investigations per tenant per hour; no queue: alerts over the automatic quota are skipped for that hour |
| Manual runs | **Run Investigation** on an alert in Alerts and IOCs, or from a case |
| Scope | Alerts from data ingested through SecOps SIEM only, not alerts from SOAR connectors |
| Results in cases | Case Summary integration (Enterprise and Enterprise Plus) |
| Not available | FedRAMP environments |

The **Gemini Summary widget**, added to the case view layout in SecOps SOAR, shows a generated summary of the case (what happened, the entities involved, suggested next steps) so an analyst taking over a case, or a stakeholder, catches up without reading every alert. Treat it like the agent's output: a starting point that the analyst verifies against the events.

> **Exam trap.** The agent's verdict is a recommendation with a confidence level. A high-confidence false positive can be closed by automation; a low- or medium-confidence verdict goes to an analyst, and any true positive still follows the containment process.

<!-- section: key-points -->
## Key points

- Evidence first: snapshot disks, capture volatile data, preserve logs with retention locks; never delete before collecting.
- Analyze with SCC (resource, finding class, attack exposure) and SecOps (cross-source correlation, entities, cases).
- Scope with audit logs and UDM search; check the flaw elsewhere with Vulnerability Assessment (Standard weekly Critical only, Premium about every 12 hours); Data Access logs are off by default.
- Contain reversibly: quarantine tags with high-priority (low-number) deny firewall rules that affect new connections only, disable service accounts, suspend users, network policies for pods.
- GTI pivots from hashes, IPs, domains and URLs to related infrastructure; avoid public upload of sensitive files.
- Root cause is the initial weakness; fixes are preventive controls owned by engineering.
- DTM alerts: Open (New, Read, In Progress, Escalated) and Closed statuses; act on compromised credentials before closing.
- TIN gives verdict, confidence and timeline; runs automatically by log type or manually; SIEM alerts only.
