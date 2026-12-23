A firewall knows where data goes. It doesn't know that the file contains 40,000 customer records. This chapter covers the two other solutions of topic 2.1: **data loss prevention (DLP)**, which recognizes sensitive content and controls its movement, and **endpoint controls**, which protect the machine where the data is opened. The task is to choose the point where the control must act, from the application and flow data. Chapter 11 presents endpoint protection in general, chapter 22 the decryption that network DLP needs.

<!-- section: content-or-machine | objectives: 2.1.3 -->
## Two different questions: the content or the machine

| | DLP | Endpoint protection and EDR |
| --- | --- | --- |
| Question | Is this **content** allowed to go there? | Is this **program or behavior** malicious? |
| Stops | An employee who sends a customer list to a personal mailbox, by mistake or on purpose | Malware, an intruder's tools |
| Misses | An intruder who encrypts the file first; data that no classification describes | A normal user who copies a normal file |
| Response | Record, warn, block, remove a sharing link, quarantine a file | Block, stop the process, isolate the machine |

**Device control** is a third function: it allows or refuses USB devices, whatever the file. [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) describes it as a restriction of media use, for example to devices that the organization provides. It answers "no personal USB drives". It doesn't answer "ordinary files may be copied, customer records may not", which needs DLP on the endpoint.

**Application control** is a fourth: only approved programs can start, even if nothing recognizes the others as malicious ([SP 800-167](https://csrc.nist.gov/pubs/sp/800/167/final)). It suits servers whose programs rarely change.

Storage encryption is a fifth. It protects a lost or stolen computer, not a file that a logged-in user sends.

> **Exam trap.** "The laptops have EDR, so data can't leak" is wrong. A browser that uploads a spreadsheet to a file-sharing site is normal behavior for EDR. Look at the subject of the requirement: **records, files, content** point to DLP; **malware, process, ransomware** point to endpoint protection.

<!-- section: where-dlp-acts | objectives: 2.1.3 -->
## Where DLP acts

Data moves through the network, rests in a store, or is in use on a computer. Each state has its control point:

| Control point | Sees | Doesn't see | Needs |
| --- | --- | --- | --- |
| **Network DLP** (web gateway, proxy, firewall) | Uploads and forms that cross it | USB, printing; traffic from outside that avoids the gateway | Clear text, so decryption for HTTPS |
| **SaaS DLP through the provider's API** | Files stored in the company's cloud tenant, and their sharing, whatever the device | Personal accounts and services without a connection | Authorization on the tenant |
| **Endpoint DLP** | Copy to USB, printing, clipboard, network shares, uploads and pastes in a browser, on or off the network | Computers without the agent | Agent and policy on the device |
| **Email DLP** | Outgoing messages and attachments | Webmail in a browser | Integration with the mail service |

The combination follows from the paths, not from the product list. Count the ways out that the requirement mentions, then check that each one has a control. Uploading a file and pasting its text into a web form are [two separate actions](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about): a rule for the first doesn't stop the second.

The API control works **after** the event: it reacts when a file or its sharing changes. If the stem says "must never be uploaded", choose an inline control. If it says "find what is already shared publicly", only the API control looks at files at rest in the tenant.

**Connected applications** are another path. A user allows an outside application to read the files of the tenant, and it copies them from cloud to cloud, past every gateway and laptop. Require [an administrator's approval](https://attack.mitre.org/techniques/T1528/) for such permissions.

> **Exam trap.** A user at home shares a file from the company's cloud storage, on a private computer. No company gateway and no agent is on this path. Only the control in the tenant can act.

<!-- section: read-flow-data | objectives: 2.1.3 -->
## From application and flow data to the choice

Flow data shows the path and the volume, application data gives the service and the process, and an inventory tells whether the computer is managed. Together they locate the control:

```text
No  Source                     Application or channel        GB in 30 days  Managed  Content known?
1   Claims staff, office       Personal cloud storage        38             Yes      No (TLS)
2   Claims staff, home         USB storage                   12             Yes      No
3   Contractors                Claims web application        55 downloaded  No       Customer files
4   Claims file share          Approved cloud storage        420            Server   Customer files
5   Claims database server     198.51.100.77, port 443       90             Server   No (TLS)
```

- **Line 1.** The network shows the destination, not the content. Block the application if it has no business use; otherwise decrypt it and apply DLP to uploads.
- **Line 2.** No network device sees this copy: the figure comes from an endpoint agent. Endpoint DLP or device control is the only choice.
- **Line 3.** The computers aren't managed, so no agent can be required. Prevent the data from reaching them: a published browser session or virtual desktop without download, copy or print, or a web view that shows only the necessary fields.
- **Line 4.** The transfer is approved. The risk is the later sharing: SaaS DLP through the API.
- **Line 5.** A server that sends data to an unknown address isn't a DLP question first. Investigate, and remove the outbound path (chapter 21).

> **Exam trap.** Volume alone doesn't prove a leak. A backup is large and legitimate; a file of 2 MB can hold every customer. Flow data tells you **where to look**; DLP tells you **what it was**.

<!-- section: protect-in-the-application | objectives: 2.1.3 -->
## Protecting the data inside the application

DLP at the exit is a late barrier. Five measures nearer to the source reduce what can leave:

| Measure | Requirement it meets | Limit |
| --- | --- | --- |
| **Don't store or show it**: mask, shorten or replace values | Staff need the last four digits only | The full value must be kept somewhere if the business uses it |
| **Use fictitious data in tests** ([SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), SA-3) | Developers need realistic formats, not real persons | Replace the values before the copy leaves production |
| **Encrypt fields in the application**, with keys kept apart from the database | A copy of the database reveals nothing | The application, and whoever controls it, can decrypt |
| **Encrypt the disk or the database files** | A stolen disk is unreadable | No help against queries on a running system |
| **Limit queries**: number, size, alerts on unusual access | One account can't export the whole customer table | Needs a baseline of normal use |

The OWASP guidance on [cryptographic storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) states the principle: the layer to encrypt depends on the threat. Hardware encryption helps when a server is stolen, not when it is attacked remotely.

> **Exam trap.** "The database is encrypted at rest" doesn't answer "a stolen application account downloaded all records". The database decrypts for every authorized query. The answers are rights, query limits and monitoring.

<!-- section: policy-and-failure | objectives: 2.1.3 -->
## Policy, limits and failure modes

**Describe the data precisely.** Precise identification allows blocking; a broad pattern suits monitoring.

- A **pattern**, such as sixteen digits, finds card numbers and many other things.
- [**Exact data match**](https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits) compares the content with the values of your own table.
- A [**document fingerprint**](https://learn.microsoft.com/en-us/purview/sit-document-fingerprinting) recognizes a standard form or template, whatever was filled in.
- A **label**, set by the author, suits texts without common features.

**Introduce the action in steps**: agree with the data owner on the data and the approved destinations, monitor, tune, warn the user, then block. The final state can be a [block that the user may override](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp) with a recorded reason. A first day in blocking mode stops legitimate work, and the business asks for the control to be removed.

| Limit or failure | Effect | Design answer |
| --- | --- | --- |
| Traffic isn't decrypted, or the site is an exception | Network DLP reads nothing | Endpoint DLP for the same data; destination control |
| Password-protected archive | The content can't be read | Separate rule for protected files: block or review |
| Agent absent or stopped | The computer has no local control | Posture check before access to the data |
| The analysis service can't be reached | Fail open lets the copy pass, fail closed stops the work | Decide by data class; the endpoint module of Secure Access has this setting |
| Photo of the screen, dictated data | No technical control sees it | Less data on screen, rights, training |
| Alerts without an owner | Nobody reacts | Data owner and process named in the policy |

DLP events can contain extracts of the data that you protect. Restrict who can read them, and involve the privacy team, because the control observes employees.

**Endpoint response.** When malware runs on a computer that holds customer files, isolation cuts its network traffic while the management connection remains. It limits theft that is under way. It doesn't bring back what has left, and it stops a user or a server from working: for a production server, plan the decision in advance (chapter 31).

<!-- section: decision-table | objectives: 2.1.3 -->
## Decision table

| Requirement in the stem | Choice | Why not the neighbor |
| --- | --- | --- |
| Customer records must not be copied to USB; other files may | Endpoint DLP | Device control ignores the content |
| No personal USB device at all | Device control | DLP lets harmless files pass |
| Block uploads of records to web sites, computers managed | Network DLP with decryption, or endpoint DLP | The API control acts after the upload, in your tenant only |
| Find files already shared publicly in the company's tenant | SaaS DLP through the API | A gateway sees only what crosses it |
| Partner's computers, no installation, no file left behind | Browser session or virtual desktop without download | Agents can't be installed |
| A stolen laptop reveals nothing | Storage encryption | DLP needs a running system |
| A stolen copy of the database reveals nothing | Field encryption, keys elsewhere | EDR on laptops never sees the copy |

<!-- section: worked-example | objectives: 2.1.3 -->
## Worked example: an insurance company

**Requirements.**

- **R1.** Customer records can't be copied from company laptops to USB, at the office or at home. Other files may be copied.
- **R2.** Customer records can't be uploaded to personal cloud storage from company laptops.
- **R3.** Files already in the company's cloud storage with a public link are found, and the link is removed.
- **R4.** Contractors process claims on their own computers. Nothing can be installed there, and no customer file may remain there.
- **R5.** Ransomware on a laptop is stopped, and the laptop can be isolated remotely.

| Option | Result |
| --- | --- |
| A. DLP on the web gateway, with decryption | R2 is met when the traffic crosses the gateway. USB isn't network traffic: **fails R1**. Old files aren't examined: **fails R3** |
| B. EDR and device control that blocks all USB storage | R5 is met. Other files can't be copied: **fails R1**. **Fails R2 and R3**, because content isn't analyzed |
| C. Endpoint DLP on all computers, plus EDR | **Fails R4**: contractors can't install the agent. **Fails R3**: an agent doesn't search the cloud tenant |
| **D. On laptops: EDR and endpoint DLP for USB, web gateway DLP on and off the network. In the tenant: API control. For contractors: isolated browser session without download** | **Meets the five** |

**Choice: D.** Each exit has its control: USB on the laptop, uploads at the gateway, sharing in the tenant, and no file at all for contractors. One classification, an exact match with the customer table, serves the three DLP points, so that the same record gets the same decision.

**What remains open.** A contractor can photograph the screen: show only the fields needed. A claims system administrator can still query the database, which calls for query limits and alerts.

**Order of work.** Start with the public links, because the exposure already exists. Then EDR, then DLP in monitoring mode, then blocking for the exact matches only.

<!-- section: key-points -->
## Key points

- DLP judges the content and its destination; endpoint protection judges programs and behavior; device control judges the USB device; application control decides which programs start; storage encryption protects a lost machine.
- Network DLP needs traffic that crosses it and can be read. Endpoint DLP covers USB, printing and clipboard, also outside the office. The API control covers files and sharing in the company's tenant.
- Unmanaged computers: keep the data off them.
- Flow data shows where to look, not what the file contained.
- Encryption at rest doesn't stop an authorized query: use field encryption, rights and query limits.
- Precise data identification with the owner first, then monitor, warn and block.
- A database server with an unknown destination is an incident and an egress problem before it is a DLP question.
