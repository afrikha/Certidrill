An alert says that data may have left the organization. Topic 3.8 asks you to determine the steps of the investigation whatever the vector: cloud storage, an endpoint, a server, a database or an application. The word "potential" matters: most of the work is to establish what was accessed, what really left, by which path, and what you can't know. Chapter 26 describes the DLP controls; here, their alerts are only a starting point. Exam items show one or two log extracts and ask what they prove or which step comes next.

<!-- section: evidence-levels | objectives: 3.8.1 -->
## Four levels of evidence

People say "data was stolen" for four different situations. Each needs its own proof:

| Level | Meaning | Typical proof | Not enough to say |
| --- | --- | --- | --- |
| Exposed | Somebody **could** have read it | Public bucket, lost laptop, open share | That somebody did |
| Accessed | It **was** read | Object access log, file audit event, query log | That it left the organization |
| Staged | It was gathered for transfer | Large archive in an unusual folder | That it was sent |
| Exfiltrated | It **left** your control | Outbound volume that matches, upload log, copy to a USB drive | What was inside, if the content is encrypted |

The reverse is also true: no trace of access is reassuring only if access was logged at that time. If it wasn't, the honest conclusion is "exposed, access can't be excluded", and the organization decides with that uncertainty.

> **Exam trap.** A DLP event with the action **blocked** shows an attempt that this control stopped. It says nothing about the attempts through a path that the control doesn't see. Look for the same user and file in the other sources.

<!-- section: investigation-steps | objectives: 3.8.1 -->
## The steps, whatever the vector

1. **Validate the alert.** Which data, user, asset and time? Is it a known process: backup, migration, contract with a partner?
2. **Preserve the logs.** Export those with a short retention first, and suspend automatic deletion. Preserve the endpoint before anyone cleans it.
3. **Identify the data with its owner.** Type, number of records, people concerned, encrypted or not, and where the only authorized copies are.
4. **Trace backward.** Who had access, which account was used, from where? Was it the real user, a stolen credential, a program or an error?
5. **Trace forward.** After the access: copy, archive, transfer, share, print, removable drive. Which destination?
6. **Contain** the path: block the destination, revoke sessions and keys, remove the public or shared access, isolate the host.
7. **Quantify.** Confirmed loss, possible loss, and period.
8. **Notify and correct.** Legal and privacy teams decide on notifications (chapter 12); then fix the cause and add the missing detection.

Containment moves forward when data is **still leaving**: stop the transfer at once, and continue the analysis afterward. When the loss is over, a hasty reaction mainly destroys evidence.

NIST SP 1800-29 explains why the logs decide: knowing precisely what was taken determines the liability of the organization and who must be notified.

| Case | What changes |
| --- | --- |
| External attacker | Assume other accounts and hosts are affected; look for staging and for persistence |
| Insider, intentional | Involve human resources and legal early, keep the circle small, don't alert the person |
| Accident (wrong recipient, public link) | Speed counts: withdraw access, ask the recipient to delete and to confirm in writing |
| Lost or stolen device | Which data, was the disk encrypted, which sessions and keys to revoke; wipe remotely if it reconnects |

> **Exam trap.** In a suspected insider case, calling the user "to understand" is a mistake. It is the right step for a DLP alert that looks like a clumsy but honest action; the facts of the stem make the difference.

<!-- section: sources-per-vector | objectives: 3.8.1 -->
## Where the evidence is, vector by vector

| Vector | Shows access | Shows the exit | Blind spot |
| --- | --- | --- | --- |
| Cloud storage | Object-level events, access logs of the bucket | Bytes sent per request; changes of policy, share link, copy or snapshot to another account | Object access is often **not logged by default** |
| Endpoint | File audit, EDR | USB events, browser uploads, synchronization client, printing, DLP agent | Unmanaged device; agent stopped |
| Server | File share audit, logons, commands | Flow records, firewall, proxy | Auditing is limited to the configured folders |
| Database | Audit log: user, source, query, rows | Dump or export file, then the network | A shared service account hides the person |
| Application | Application log: user, function, record | Export function, API responses, reports by email | Many applications log errors, not reads |
| Email and SaaS | Mailbox audit, sharing log | Recipients, forwarding rules, external shares, authorized third-party applications | Personal accounts |

Two consequences for your plan. First, start with the source that is **closest to the data**, because it gives the names of the records; the network then confirms the volume and the destination. Second, one vector often leads to the next: a query on a server becomes a file on an endpoint, then an upload to the cloud.

<!-- section: cloud-storage | objectives: 3.8.1 -->
## Cloud: a storage bucket

Extract of the server access log of an Amazon S3 bucket (owner shortened, last fields removed):

```text
79a5...f2be example-exports [16/Dec/2026:22:40:52 +0000] 203.0.113.90 - 5F1C09B2EXAMPLE REST.GET.OBJECT hr/payroll.xlsx
  "GET /example-exports/hr/payroll.xlsx HTTP/1.1" 403 AccessDenied 243 - 9 - "-" "curl/8.5.0"
79a5...f2be example-exports [16/Dec/2026:22:41:07 +0000] 203.0.113.90 - 8C21F0A7EXAMPLE REST.GET.OBJECT crm/clients.csv
  "GET /example-exports/crm/clients.csv HTTP/1.1" 200 - 48211034 48211034 2210 18 "-" "curl/8.5.0"
```

The fields after the time are the remote address, the **requester**, the request ID, the operation and the key. After the status and the error code come **Bytes Sent** and **Object Size**.

- **What it proves**: `clients.csv` was delivered completely (bytes sent equal object size) to 203.0.113.90 by an **unauthenticated** requester (`-`): the object was public. The request for `payroll.xlsx` was refused.
- **What it does not prove**: who is behind the address, or that this was the first access. AWS states that these logs are delivered on a best-effort basis: a request can be missing.
- **Next**: remove the public access, search for all requests with requester `-` since the object became public, and find in the control plane events who changed the policy, and when.

If the requester had been a known identity, the question would be different: is the credential stolen? You would check the usual source addresses of this identity, then revoke its keys and sessions.

By default, AWS CloudTrail records management operations such as a change of bucket policy, but not **data events** such as `GetObject`. Without data events or access logs activated beforehand, you can prove the exposure and its duration, not the reads. The same reasoning applies to the other providers: check which log was active **before** you conclude.

> **Exam trap.** Large outbound volume isn't the only sign in the cloud. An attacker can share a snapshot with, or copy a bucket to, an account at the same provider. No traffic crosses your network, so the evidence is only in the control plane log. ATT&CK describes this as Transfer Data to Cloud Account.

<!-- section: database-server | objectives: 3.8.1 -->
## Database and server: follow the rows

Two query records, normalized with the field names of the Splunk Databases data model:

```text
2026-12-17T01:12:44Z dest=crm-db01 user=svc_portal src=portal01 tables_hit=customers records_affected=1       duration=0.02
2026-12-17T01:13:02Z dest=crm-db01 user=svc_portal src=WS-0412  tables_hit=customers records_affected=412906  duration=38.4
```

The account `svc_portal` belongs to the web portal, which reads one customer at a time from `portal01`. The second query returned the whole table to a **workstation**. That is abnormal on two counts: source and number of rows. It proves that the rows reached WS-0412, not that they left the company, nor who was at the keyboard: several people may know the password of a service account.

The continuation comes from other sources. The analyst joined them on host and time in one timeline:

```text
Time (UTC)  Source       Host      Fact
01:12:20    Logon        WS-0412   User t.moreau signed in remotely from the VPN address 10.99.4.17
01:13:41    EDR          WS-0412   File created: C:\Users\Public\customers.csv, 96 MB
01:15:08    EDR          WS-0412   File created: C:\Users\Public\c.7z, 14.1 MB (archive tool started)
01:16:30    Flow record  WS-0412   198.51.100.77:443, bytes_out=14,902,113, bytes_in=61,240
01:20:12    EDR          WS-0412   Files customers.csv and c.7z deleted
```

- **Backward**: the VPN session of `t.moreau` is the entry. Is it the person or a stolen password? Check the source address, the second factor and other sessions, and contact the person by telephone.
- **Forward**: an archive of 14.1 MB, then an upload of about 14.9 million bytes to an unknown address 82 seconds later. Volume and time agree: exfiltration is **probable**. The session is encrypted, so the content isn't proven.
- **Next**: isolate WS-0412 and preserve it (deleted files may be recoverable), change the password of `svc_portal`, revoke the VPN session, search the destination on all other hosts, and treat 412,906 customers as concerned until proof of the contrary.

> **Exam tip.** Compare the size of the **archive** with the flow, not the size of the table. Compression explains why 96 MB become 14 MB: a flow that is "too small" doesn't exclude the loss of the full table. An attacker can also split the transfer into small parts or spread it over days, so add up the volumes per destination. Flow analytics can do this for you: the Suspect Data Loss alarm of Cisco Secure Network Analytics reports an inside host that sends an abnormal amount of data to outside hosts.

<!-- section: endpoint | objectives: 3.8.1 -->
## Endpoint: removable drive and upload

```text
2026-12-15 17:51:36  WS-0388  EventID 6416  A new external device was recognized by the System.
  Device Name: Example USB Disk Device     Class Name: DiskDrive
2026-12-15 17:54:02  WS-0388  EventID 4663  An attempt was made to access an object.
  Account Name: j.perrin   Object Name: E:\tenders_2027.xlsx   Accesses: WriteData (or AddFile)
  Process Name: C:\Windows\explorer.exe    Task Category: Removable Storage
```

- **What it proves**: a drive was connected, and the session of `j.perrin` wrote `tenders_2027.xlsx` on a removable volume. Event 4663 records an access right that was **used**, not only requested.
- **What it does not prove**: that the content is the confidential file of the same name, or that the drive left the building.
- **Next**: compare with the original file (size, hash if the EDR kept it), check whether removable drives are authorized for this person, list the other files written, and involve human resources before any interview if the facts suggest intent.

Windows writes these events only if the audit is active. The Audit Removable Storage subcategory covers every object on such a drive. For ordinary folders, event 4663 appears only when the folder's audit list (SACL) asks for it: a server without this setting can't tell you who read a file.

For uploads, correlate three facts: which process read the sensitive file, which process opened the connection, and how many bytes left. A browser and a synchronization client are normal programs, so the **destination and the account** decide: the company's tenant or a personal one?

<!-- section: application | objectives: 3.8.1 -->
## Application: normal requests, abnormal quantity

```text
203.0.113.45 - user8841 [18/Dec/2026:03:10:01 +0000] "GET /api/v1/invoices/100231 HTTP/1.1" 200 1840
203.0.113.45 - user8841 [18/Dec/2026:03:10:01 +0000] "GET /api/v1/invoices/100232 HTTP/1.1" 200 1792
203.0.113.45 - user8841 [18/Dec/2026:03:10:02 +0000] "GET /api/v1/invoices/100233 HTTP/1.1" 200 1855
```

Every request is valid and authenticated; the anomaly is the sequence. If thousands of consecutive numbers follow, a program is collecting the invoices. The status 200 with a normal size suggests that the application **returned** them. The log doesn't say whether these invoices belong to `user8841`.

Join the list of identifiers with the owner of each invoice in the application's database. If they belong to other customers, the application doesn't check authorization per object: suspend the session, limit the rate, and have the code corrected, because another account could do the same. The list of identifiers with status 200 is also the exact list of the records lost.

> **Exam trap.** Blocking the address contains this collection, but not the flaw. The root cause is the missing authorization check, so the lasting correction is in the application.

<!-- section: conclude | objectives: 3.8.1 -->
## Quantify and conclude

| Finding | Conclusion to write | Next step |
| --- | --- | --- |
| Data public for 9 days, no access log | Exposed; access can't be excluded | Close, assess with the privacy team as a possible breach |
| Object log complete, only known identities | Exposed, no unauthorized access found | Close, document the evidence, fix the policy |
| Full download by an unknown requester | Exfiltration confirmed | Count the records, start the notification process |
| Archive created, no outbound transfer, host isolated in time | Staged, transfer not observed | Check USB and other paths before you close |
| Matching volume, encrypted | Exfiltration probable | Treat as a loss for the scope of the archive |
| File sent was encrypted, key safe | Left, but unreadable at this time | Confirm the key was never in the same place |

Give the numbers as a range: **confirmed** (412,906 rows returned to the host), **possible** (other tables this account could read), and the **period** covered by the logs. Name the gaps. Management and the privacy team need them to decide.

<!-- section: key-points -->
## Key points

- Exposed, accessed, staged and exfiltrated are four levels, each with its own proof.
- Sequence: validate, preserve the logs, identify the data with its owner, trace backward, trace forward, contain, quantify, notify and correct. If data is still leaving, contain first.
- Begin with the log closest to the data for the records, then use the network for the destination and the volume.
- Cloud: object reads are often not logged by default, and a copy to another account crosses no monitored network.
- Database: look at the source host and the number of rows; a service account hides the person.
- Compare the archive size with the outbound flow; an encrypted flow proves volume, not content.
- Endpoint: event 6416 shows the device, event 4663 the access that was used; both need auditing.
- Application: valid requests in an abnormal sequence point to a missing authorization check.
- No log means "can't be excluded", never "nothing happened".
