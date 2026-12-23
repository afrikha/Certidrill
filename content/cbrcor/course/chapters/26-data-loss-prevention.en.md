Data loss prevention (DLP) identifies sensitive data, watches where it goes and stops the transfers that the policy forbids. Topic 2.13 asks you to apply the vocabulary: data loss, data leakage, and data in motion, in use and at rest. Topic 2.14 asks you to describe the mechanisms on hosts, networks, applications and in the cloud. The recurring question is simple: in this scenario, in which state is the data, and which control can see it? Investigating a loss that has already happened is the subject of chapter 38.

<!-- section: loss-leakage-states | objectives: 2.13.1 -->
## Data loss, data leakage and the three states

NIST SP 800-137 gives definitions that settle most vocabulary questions:

- **Data loss**: the exposure of proprietary, sensitive or classified information through data theft **or** data leakage. It is the general term.
- **Data theft**: data intentionally stolen or exposed, as in espionage or by a disgruntled employee.
- **Data leakage**: the **inadvertent** exposure of data: a lost laptop, files stored on a personal internet storage service, files copied to a USB drive to work at home.

Some vendors use loss and leakage as synonyms, and others keep "loss" for data that is destroyed or unavailable. Read the definition or the facts in the stem: intention and exposure are what count.

| State | Where the data is | Typical protection | What still threatens it |
| --- | --- | --- | --- |
| **At rest** | Disks, databases, file shares, backups, cloud storage | Encryption at rest, access control, discovery scans | Excessive permissions, a stolen account that reads it legitimately |
| **In motion** (in transit) | Crossing a network: email, upload, API call, replication | TLS, IPsec, network DLP, secure email | Interception if clear; an authorized user who sends it to the wrong place |
| **In use** | Being processed on an endpoint or server: opened, copied, printed, captured | Endpoint DLP, application controls, least privilege, screen locking | Malware in the user's session, screenshots, photos |

The same file changes state several times a day. A contract on an encrypted laptop is at rest; opened in a word processor, it is in use; attached to an email, it is in motion.

NIST SP 800-111 explains the limit that exams like: full disk encryption protects a computer that is **turned off**, if authentication is required before the system starts. Once the system has started, the operating system decrypts files for any authorized process. Files copied to another location usually leave without the protection. Equipment that leaves the company is data at rest too: sanitize its disks first, because an ordinary deletion usually leaves the content recoverable.

> **Exam trap.** Full disk encryption answers "the laptop was stolen from a car". It doesn't answer "malware read the files" or "the employee uploaded the folder". Likewise, TLS protects data against interception, not against the sender.

<!-- section: classification-detection | objectives: 2.13.1 -->
## Finding and recognizing sensitive data

DLP can't protect what nobody has defined. SP 800-137 puts data inventory and classification first, then policies for creation, use, storage, transmission and disposal, then the tools. Detection methods differ in precision:

| Method | Recognizes | Good for | Weakness |
| --- | --- | --- | --- |
| Pattern with validation | A format, such as a card number with its check digit | Card and national identity numbers | False positives on numbers of the same shape |
| Dictionary, proximity terms | Words such as "diagnosis" near an identifier | Medical or legal documents | Language, context |
| Exact data match (EDM) | Records from your own database, compared as fingerprints | "Only **our** customers' numbers" | The index must be kept up to date |
| Indexed document match (IDM) | All or part of known documents, by percentage of similarity | Contracts, plans, source documents | New documents are unknown until indexed |
| Label or tag | A classification applied to the file | Organizations with a mature classification | Wrong or missing labels |

Two settings reduce noise: the **threshold** (one card number in an email may be a customer's mistake, 500 are an export) and the **proximity** of confirming words. A threshold can count every occurrence or only different values: one number repeated twelve times is not twelve cards. In Cisco Secure Access, for example, IDM thresholds correspond to 80 %, 60 % or 20 % of similarity.

> **Exam tip.** If a rule on nine-digit numbers blocks order references, the best answer is a more precise identifier, a threshold or proximity terms. If it must recognize the company's real customer list, it is exact data match.

<!-- section: host-dlp | objectives: 2.14.1 -->
## DLP on the host

An agent on the endpoint sees data **in use**, before encryption and even when the laptop is offline or away from the company network.

| Mechanism | Effect |
| --- | --- |
| Device control | Blocks USB storage, or allows reading only, or allows approved devices only |
| Content inspection of local actions | Monitors or blocks copies to USB, Bluetooth or network shares, printing, clipboard and uploads, depending on the product |
| Discovery on the endpoint | Finds sensitive files stored on the machine |
| User notification | Warns the user or asks for a justification; reduces mistakes |
| Disk or removable media encryption | Protects lost devices; a complement to DLP, not a replacement |

Cisco Secure Endpoint illustrates device control with four permissions for USB storage: block; read only; read and write only; read, write and execute. Rules are evaluated from top to bottom and the first match applies, so an exception for an approved encrypted drive goes **above** the general block. "Read only" prevents data from leaving by USB, but users can still copy a file from the drive to the computer and run it: against malware on USB drives, blocking is stronger.

The endpoint DLP of Cisco Secure Access, through Cisco Secure Client, illustrates content inspection: USB drives, network shares, Bluetooth, printers and, on Windows and macOS, text pasted into specified applications. A transfer is allowed, blocked, monitored or allowed with a justification, and the protection continues offline.

Limits: no agent, no control. Personal devices, IoT, some servers and unsupported systems escape. An administrator of the machine may stop the agent, and nothing stops a photo of the screen.

> **Exam trap.** Device control decides by **device**, not by content. "Block every USB drive" is device control; "block only files with patient data" needs content inspection.

<!-- section: network-dlp | objectives: 2.14.2 -->
## DLP on the network

Network DLP inspects data **in motion** at a passage point: web proxy, secure web gateway, email gateway, firewall. It covers every device that sends traffic through that point, with or without an agent.

- **Inline**, it can block, quarantine or encrypt. **Passive**, on a copy of the traffic, it can only alert.
- On the web, it must see the content, so **HTTPS inspection** is a prerequisite. Cisco's troubleshooting guide for Secure Access lists the usual causes of a miss: HTTPS inspection off, destination in the do-not-decrypt list, traffic over QUIC that bypasses the gateway, encrypted file, threshold too high.
- For email, the gateway sees the message, its recipients and attachments. In Cisco Secure Email Gateway, a violation gets a risk factor from 0 to 100, compared with a severity scale (critical is 90 to 100 by default). The primary actions are deliver, drop or quarantine, and delivery may add encryption. If several policies match, only the first one in the list applies, even if a later one gives a higher risk factor. The gateway scans outgoing messages only, and many of its classifiers need context near the number, such as an expiration date or the name of the card issuer.

SP 800-53 lists exfiltration prevention under boundary protection, SC-7(10). It names DLP tools with other techniques: traffic profiles that detect abnormal volumes, monitoring for beaconing, adherence to protocol formats, and regular **exfiltration tests**.

This event uses fields of the Secure Access DLP log:

```text
timestamp            2026-12-14 16:22:09
event type           Real Time
severity             ALERT
identity             LAPTOP-F217
name                 customers-q4.xlsx
application          Dropbox
action               BLOCK
rule                 Block card data to file sharing
data classification  Built-in PCI Classification
data identifier      Credit Card Number - Strict
file size            1482113
```

- **Proves**: a file whose content matched the card number identifier was sent from this laptop to Dropbox, and this request was blocked.
- **Does not prove**: that the numbers are real cards, that the user acted on purpose, or that the file didn't leave another way. A block is an event, not the end of the story.
- **Next**: search for the same hash, file name and user in the other channels (email, USB, other sites) during the following hours, check the match, then contact the user or the manager according to the procedure.

> **Exam trap.** Network DLP is blind to a password-protected archive and to a laptop that sends directly from home without the proxy or VPN. The answers are, respectively, a rule for files that can't be inspected (block, quarantine or justify; an email gateway can recognize a protected attachment without reading it), and endpoint or cloud-delivered DLP.

<!-- section: application-dlp | objectives: 2.14.3 -->
## DLP in applications

The application knows what a network tool can only guess: who the user is, which record is displayed, and why. Controls inside it act before the data takes the form of a file.

| Mechanism | Example |
| --- | --- |
| Least privilege on functions | Only two roles can export the customer table |
| Object-level authorization | On each request, the server checks that the record belongs to the user |
| Masking and tokenization | The call center sees the last four digits; the database stores a token |
| Limits on queries and exports | 100 records per query, approval above; SP 800-53 (AC-23) mentions limiting the number and frequency of queries and notifying staff of atypical ones |
| Database activity monitoring | Alert when a service account reads a full table for the first time |
| Output control | APIs return only the necessary fields, errors reveal no data, and a result that is not as expected, such as far too many records, is refused (SP 800-53, SI-15) |
| Audit log | User, record, search criteria, action, volume, sent to the SIEM |
| Tainting | An invented contact in the data receives a message: a copy left, but this doesn't show when, how or by whom (SP 800-53, SI-20) |

These are the best answers when the data is structured and the user is **authorized**. An employee with legitimate access who consults 4,000 files one by one produces no email and no upload; only the application or the database sees it.

Limits: each application must be configured or modified, and data that has been exported is outside its control. A direct connection to the database with the application's service account also avoids its controls: accept this account only from the application server. For system tests, use anonymized data, not a copy of production. Old applications often have neither roles nor logs; then restrict access, monitor the database and control exports on the host.

> **Exam trap.** Masking on the **screen** doesn't protect the API that sends the complete value to the browser. The masking must happen on the server.

<!-- section: cloud-dlp | objectives: 2.14.4 -->
## DLP in the cloud

Files in SaaS are shared with a link, from any device, without crossing the company network. Two mechanisms complete each other:

| | Inline (real time) | API (out of band) |
| --- | --- | --- |
| Works on | Traffic toward the service, through a proxy or SSE platform | Files already stored in the organization's authorized tenant |
| State | In motion | At rest |
| Can | Block an upload **before** it happens, also toward unapproved services | Find old files, detect a new public share, revoke sharing, quarantine, delete |
| Can't | See traffic that doesn't pass through it, or existing files | Prevent the first exposure: it acts after the change; see personal accounts or unconnected services |
| Prerequisite | HTTPS inspection, traffic steering | Administrator authorization of the tenant |

In Cisco Secure Access, these are Real Time rules, which also cover files sent to external devices, and SaaS API rules. The second type reassesses a file when its content **or its sharing** changes, and a discovery scan examines existing files.

| Requirement | Choice |
| --- | --- |
| Employees send documents to personal storage accounts | Inline, with a distinction between corporate and personal tenants, for example a proxy that adds the list of permitted tenants to the decrypted sign-in requests |
| Which confidential files are already shared by public link? | API scan, then revoke sharing |
| A contractor's unmanaged device opens corporate SaaS | Conditional access and browser-based or view-only access; API control of sharing |
| Storage buckets with personal data in IaaS | Discovery and classification in storage, posture management, and a block on public access: in AWS, at account level, it overrides the policy of each bucket |

The provider secures its platform, but the customer remains responsible for its data, identities and sharing settings. A public link created by an employee is a leak by the customer, not a failure of the provider.

> **Exam trap.** "**Prevent** the upload" points to inline inspection. "**Find** what is already exposed" points to the API. If the stem contains both, recommend both.

<!-- section: rollout | objectives: 2.13.1, 2.14.1, 2.14.2, 2.14.3, 2.14.4 -->
## Choosing the mechanism and deploying it

| Scenario | State | Best mechanism |
| --- | --- | --- |
| Copy to a USB drive on a disconnected laptop | In use | Host |
| Patient list in an email to a wrong recipient | In motion | Email gateway: quarantine or encrypt |
| Upload from a tablet without an agent, through the company proxy | In motion | Network, with HTTPS inspection |
| Authorized user reads too many records | In use | Application, database monitoring, UEBA |
| Old file shared with "anyone with the link" | At rest | Cloud API |
| Unknown sensitive files on a file server | At rest | Discovery scan |

A successful deployment follows an order:

1. Define owners, categories and legal requirements with the business, including rules on monitoring employees.
2. Discover where the data is.
3. Start in **monitor** mode on a few high-value categories.
4. Tune identifiers, thresholds and exceptions with the owners.
5. Warn users, then **block** the clear cases.
6. Measure, extend to other channels and test with fictitious data.

DLP reduces mistakes very well and slows down a determined thief. It completes least privilege, encryption, egress filtering and behavior analytics; it replaces none of them. Its alerts contain sensitive data themselves: restrict access to the console, mask excerpts and limit retention.

> **Exam tip.** "Legitimate business emails were blocked on the first day" means that the monitor phase was skipped. Return to monitoring for this rule, tune it, then enforce; don't disable DLP.

<!-- section: key-points -->
## Key points

- Data loss covers intentional theft and inadvertent leakage (SP 800-137).
- At rest: storage. In motion: network. In use: processed on an endpoint. Choose the control that can see that state.
- Full disk encryption protects a powered-off device; TLS protects against interception, not against the sender.
- Host DLP sees actions offline and before encryption but needs an agent; network DLP covers devices without agents but needs decryption and a passage point.
- Application controls handle authorized users: roles, masking, query limits, audit logs.
- Cloud: inline prevents an upload, API finds and corrects what is stored or shared.
- EDM recognizes your records, IDM your documents; thresholds and proximity reduce false positives.
- Classify, discover, monitor, tune, warn, block. A blocked event still needs a check of the other channels.
