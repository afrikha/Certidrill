On a physical server, the investigator seizes the machine and images the disk. In a virtualized or cloud environment there is no disk to seize, the machine may be deleted by an autoscaling rule before anyone looks, and part of the evidence belongs to a provider. CBRFIR items describe an incident on a virtual machine, a container or a cloud account and ask which issue applies, what a snapshot really contains, or what to collect first. This chapter covers these issues; reading cloud logs to find indicators is the subject of chapter 23.

<!-- section: issues | objectives: 1.7.1 -->
## What changes compared with a physical machine

NIST IR 8006, "NIST Cloud Computing Forensic Science Challenges" (2020), lists the difficulties and sorts them into nine groups: architecture, data collection, analysis, anti-forensics, incident first responders, role management, legal, standards and training. The ones that matter in an exam scenario:

| Issue | Consequence for the investigation | What reduces it |
| --- | --- | --- |
| **Short life** | An instance or container is terminated and its data goes with it | Central logs, automated capture at the alert |
| **No physical access** | No disk to remove, no write blocker, no direct look at the hypervisor | Snapshots and provider interfaces, with their own logs |
| **Shared infrastructure** | Other customers' data is on the same hardware; the provider will not hand over the host | Collect only your own resources |
| **Location** | Copies in several data centers, possibly several countries; the law that applies may differ | Know the Region; involve legal before exporting data |
| **Dependence on the provider** | Some evidence exists only on its side | Contract terms: delay, format, contact |
| **Chain of custody** | Many layers and administrators had access | Hashes, restricted account, access logs |
| **Time** | Sources in different time zones and formats | Convert everything to UTC, record each offset |
| **Identity** | A cloud account is not a person; keys can be shared or stolen | Correlate with the identity provider and the endpoint |
| **Encryption keys** | A copied disk is unreadable without its key | Preserve and grant access to the key, never delete it |

What you can collect also depends on the service model, because control decreases from one to the next:

| Model | You can collect | Only the provider has |
| --- | --- | --- |
| IaaS (virtual machines) | Disk snapshots, memory from inside the guest, operating system logs, network flow logs, API logs | Hypervisor and physical host |
| PaaS, containers, functions | Application and platform logs, configuration, container image | Operating system and memory, usually |
| SaaS | Audit logs, exports, configuration | Everything else |

> **Exam trap.** "Ask the provider for an image of the physical server" is a wrong answer: the server is shared, and the request would expose other tenants. The right answer uses what the customer controls: snapshots, logs and the guest itself.

<!-- section: hypervisor-files | objectives: 1.7.1 -->
## Virtual machines on your own hypervisor

Here you control the host, and the machine is a set of files. With VMware vSphere:

| File | Content | Forensic value |
| --- | --- | --- |
| `.vmdk` | Virtual disk | Equivalent of the disk image |
| `-delta.vmdk` | Writes made since a snapshot | Must be read together with its parent disk |
| `.vmsn` | State at the snapshot; includes memory if that option was chosen | Memory at that moment |
| `.vmss` | State of a suspended machine | Same, for a suspended machine |
| `.vmem` | Memory of the machine | Input for Volatility 3, with the `.vmsn` or `.vmss` file of the same name in the same folder |
| `.vmsd` | Information about the snapshots | Dates and tree of snapshots |

Consequences:

- **A snapshot with memory is the best capture**: disk and memory at the same instant, taken from outside, without running a program in a guest that may be compromised. A snapshot without memory lets you return only to a powered-off machine.
- **An old snapshot is evidence too**: it can show the disk before the compromise, for comparison.
- **Reverting to a snapshot destroys the current state**: the "quick repair" by the administrator removes the evidence. Copy the files first.
- **Taking a snapshot redirects later writes** to a new delta disk; note the time and the operator.
- Copy the **whole set**: a delta disk alone is unusable.

The hypervisor's own logs tell who created, copied, reverted or deleted the machine. The guest's own logs usually do not show it.

> **Exam trap.** Suspending, taking a memory snapshot and shutting down are not equivalent. Suspending or a memory snapshot saves the memory to a file; a shutdown loses it.

<!-- section: cloud-snapshots | objectives: 1.7.1 -->
## Disk snapshots in the public cloud

In a cloud, the usual acquisition is a snapshot of each virtual disk through the provider's interface. It works while the instance runs and leaves the guest untouched, but it has limits:

| Limit | Detail |
| --- | --- |
| **No memory** | A cloud disk snapshot holds the disk only. Memory must be captured from inside the running guest, by an agent or an acquisition tool |
| **No cached data** | An Amazon EBS snapshot contains what was written to the volume when it was requested, not what the application or the operating system still held in cache |
| **All disks** | One snapshot per volume: include data disks, not only the system disk. EBS can snapshot all the volumes of an instance together |
| **Local disks** | Data on local, temporary disks is not covered. Azure ephemeral OS disks do not support snapshots; the data of AWS instance store volumes is lost when the instance is stopped or terminated |
| **Encryption** | A snapshot of an encrypted EBS volume is encrypted with the same key. To share it with a forensic account, the key must be a customer managed key and must be shared too. If the snapshot uses the AWS managed key, first associate a customer managed key with it, or copy it with such a key |
| **Deletion** | An administrator account that is compromised can delete snapshots |

Protect the copy: move or share it to a **separate account or subscription** reserved for the security team, and make it immutable. In AWS, EBS snapshot lock prevents deletion: in **governance** mode, users with the right permissions can unlock it; in **compliance** mode, after the optional cooling-off period, nobody can unlock it or shorten it before it expires. The lock doesn't protect the KMS key: if that key is deleted, the evidence is unreadable. The forensic account should therefore copy the shared snapshot with **its own key**, because the owner can withdraw access to the original one. In Azure, Microsoft's reference design copies the disk snapshots to **immutable blob storage** with a legal hold, computes their hash, and stores the hash in a key vault of a dedicated SOC subscription.

To analyze, create a new volume from the snapshot, attach it to a forensic workstation in the isolated account, and mount it read-only. Never start the suspect instance again to look at it.

> **Exam trap.** Stopping the instance "to be safe" before collection is the classic error: memory is lost, and with AWS instance store the local data too. AWS does recommend stopping an instance before a snapshot of its root volume, but for a consistent **backup**; in an investigation, capture memory first.

<!-- section: cloud-logs | objectives: 1.7.1 -->
## Provider logs: what exists by default

The control plane log records the calls to the provider's interface: who created, stopped, copied or deleted what. It survives the instance, so it is often the only witness.

| | AWS | Microsoft Azure | Google Cloud |
| --- | --- | --- | --- |
| Control plane log | CloudTrail management events | Activity log | Admin Activity audit logs |
| Available without configuration | Event history: **90 days**, per Region | **90 days** | **400 days**; cannot be disabled |
| Longer retention | Trail to an S3 bucket, or event data store | Diagnostic setting to a workspace, storage account or event hub | Sink to another destination |
| Access to data (objects read, functions called) | Data events: **not logged by default** | Resource logs: **not collected by default** | Data Access audit logs: **disabled by default**, except BigQuery |

The most frequent finding of a cloud investigation follows from the last row: you can prove that a key was created, but not which files were read, because nobody had enabled data logging. What was not recorded cannot be recovered afterwards.

```json
{
  "eventTime": "2026-12-21T02:09:41Z",
  "eventSource": "cloudtrail.amazonaws.com",
  "eventName": "StopLogging",
  "awsRegion": "eu-west-3",
  "sourceIPAddress": "198.51.100.23",
  "userIdentity": { "type": "IAMUser", "userName": "backup-svc" },
  "requestParameters": { "name": "org-trail" },
  "eventCategory": "Management"
}
```

- **What it proves**: at 02:09:41 UTC, the credentials of `backup-svc` were used from `198.51.100.23` to stop the trail `org-trail`.
- **What it does not prove**: who held the credentials, or what happened next.
- **Next step**: disable the credentials, restart the trail, then fill the gap with the event history, which does not depend on trails and still holds 90 days of management events, and with flow logs and application logs. Treat data access after 02:09 as **unknown**, not as absent.

CloudTrail **log file integrity validation**, when enabled, delivers a signed digest file every hour. It lets you show that a log file was not changed or deleted after delivery, which supports the chain of custody. A hash that doesn't match means that the log file was modified after delivery. If the signature of a digest file is invalid, nothing can be asserted about the log files it references.

Flow logs summarize network traffic, one record per flow and interval:

```text
2 123456789012 eni-1235b8ca123456789 10.0.2.15 203.0.113.80 49812 443 6 512400 734003200 1797819245 1797819303 ACCEPT OK
```

In the default format the fields are version, account, interface, source, destination, source port, destination port, protocol, packets, bytes, start, end, action and status. This record shows about 700 MB sent from `10.0.2.15` to `203.0.113.80` over TCP 443 in under a minute. It does not show the content: flow logs hold no payload. VPC flow logs also omit some traffic, including queries to the Amazon DNS server and calls to the instance metadata address `169.254.169.254`. They don't show a theft by snapshot sharing either, because the copy stays inside the provider's platform: look in CloudTrail for `ModifySnapshotAttribute`, then `SharedSnapshotCopyInitiated` or `SharedSnapshotVolumeCreated`.

<!-- section: collection-order | objectives: 1.7.1 -->
## Order of collection for a suspect cloud instance

RFC 3227 asks for the most volatile data first and advises against shutting down before the end of the collection. Applied to an instance:

1. **Record** the instance identifier, image, network interfaces, attached disks, role and tags, with the time in UTC.
2. **Prevent automatic removal**: take it out of the autoscaling group and enable termination protection. Termination protection alone doesn't stop Auto Scaling from replacing an "unhealthy" instance: if it stays in the group, suspend the `ReplaceUnhealthy` process.
3. **Isolate the network** while the instance keeps running: replace its security groups with a restrictive one that allows only the forensic access. In AWS, connections already tracked are not cut by this change. A network ACL, which is stateless, cuts them, but it applies to the whole subnet.
4. **Capture memory** from inside the guest, and write it outside the instance.
5. **Snapshot every disk**, then check that each snapshot is complete.
6. **Revoke** the credentials and sessions that the instance held, as soon as the capture no longer needs them (at once if they are being abused elsewhere), and review their use in the control plane log.
7. **Export the logs** before their retention ends.
8. **Hash, copy to the forensic account, lock**, and record each action and operator.
9. Only then stop, rebuild or delete.

| Resource | Particularity |
| --- | --- |
| Container | Its writable layer disappears with it. Capture it, or the memory of its node, before the orchestrator restarts it; keep the image and its digest for comparison |
| Serverless function | No machine to image: code version, configuration, role and invocation logs are the evidence |
| Managed database | Snapshot and audit log; no access to the operating system |
| Deleted instance | Control plane log, central logs, flow logs, remaining snapshots and disks |

ATT&CK describes the attacker's side with the technique **Delete Cloud Instance**: removing an instance to remove evidence. An instance created, used and deleted within an hour by a rarely used account deserves an investigation even though nothing remains to image.

> **Exam tip.** Preparation decides the result: logging enabled in every Region, retention longer than the usual detection delay, a forensic account with roles ready, and a tested capture script. When the question asks what to improve **after** a cloud incident, the answer is usually one of these.

<!-- section: key-points -->
## Key points

- Main issues: short-lived resources, no physical access, shared hardware, several locations and laws, dependence on the provider, chain of custody, time synchronization.
- From IaaS to PaaS to SaaS, the customer can collect less and less; plan it in the contract.
- On your own hypervisor, a snapshot **with memory** captures disk and memory. A cloud disk snapshot never contains memory.
- Reverting a snapshot, stopping or terminating an instance destroys evidence. Isolate, capture memory, snapshot all disks, then stop.
- Store copies in a separate account, immutable, with their hashes. Keep the encryption keys.
- Control plane logs: AWS event history 90 days, Azure activity log 90 days, Google Admin Activity 400 days. Data access logs are off by default almost everywhere.
- Flow logs show who, when and how much, never the content.
- Missing logs mean "unknown", not "nothing happened".
