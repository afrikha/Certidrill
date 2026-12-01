Gmail administration starts with DNS: the MX records decide which server receives your domain's mail. Then the Admin console's **Routing** and **Compliance** settings decide what happens to each message: where it goes, whether it's modified, rejected or held, which attachments pass, which footer is added and who reviews held messages. The exam describes a requirement ("copy every message to an archive server", "block outgoing mail containing project code names", "add a legal disclaimer to external mail") and asks which setting does it. All these settings live in **Apps > Google Workspace > Gmail**, apply per OU (some also per group) and need the **Gmail Settings** administrator privilege.

<!-- section: mx-records | objectives: 2.1.1 -->
## Configuring MX records

**Prerequisite.** The domain (or subdomain) must be **verified** in the Admin console before Gmail can be set up for it.

**The record.** Since 2023 Google uses a single MX record:

```text
Type   Host/Name   Priority   Value
MX     @           1          smtp.google.com
```

- Accounts created before 2023 may have the legacy records whose values start with `aspmx.` (`ASPMX.L.GOOGLE.COM` and the `ALT` servers). They're still supported: if mail works, nothing needs to change. The single `smtp.google.com` record works for any account.
- **Remove every other MX record** (the old provider's). Leftover records can send part of the mail to the old server or make delivery fail.
- TTL: the registrar's default (a low TTL before a cutover shortens the switch).
- Registrar formats differ: some need a trailing dot (`smtp.google.com.`), some want `1 smtp.google.com` on one line.
- Subdomain: put the subdomain label in the Host field (for example `support` for `support.example.com`); `@` or blank is the root domain.

**After DNS.** In **Account > Domains > Manage domains**, click **Activate Gmail** for the domain (Domain settings privilege). DNS changes can take up to **72 hours** to be recognized everywhere.

**Cutover plan.** Create users (and aliases and groups) **before** changing MX, otherwise mail to addresses that don't exist yet bounces. Migrate existing mail before or after the switch with a delta pass (see the migration section of the next chapter).

> **Exam trap.** Mail still arrives at the old server days after the switch: an old MX record wasn't deleted, or it had a lower priority value. Google's record must be the only MX record.

> **Exam tip.** MX records only affect **inbound** mail. Outbound authentication is SPF, DKIM and DMARC (next chapter).

<!-- section: routing | objectives: 2.1.2 -->
## Basic mail routing scenarios

**The building blocks.**

| Setting | What it does |
| --- | --- |
| **Hosts** | Defines a named route to another mail server (hostname or IP, port, TLS options). Routes are then used by the other settings |
| **Routing** | Rules for inbound, outbound and internal mail of an OU: change route, add recipients, modify headers, bypass spam, reject |
| **Default routing** | Domain-wide rules applied by envelope recipient (one address, a pattern, or all recipients), including addresses that don't exist in Workspace |
| **Recipient address map** | Rewrites a recipient address to another (old address to new address), up to 5,000 entries per map |
| **Inbound gateway** | Declares the IPs of an upstream mail filter that relays mail to Gmail (next chapter) |
| **Outbound gateway** | Sends all outgoing mail through one external server (archiving, filtering appliance) |
| **SMTP relay service** | Lets devices and on-premises servers send through Gmail (printers, applications) |

**Classic scenarios.**

| Requirement | Configuration |
| --- | --- |
| **Split delivery**: some users on Gmail, others still on a legacy server, one domain | MX to Google; a Host for the legacy server; a routing rule for **unrecognized / catch-all** recipients that changes the route to that host |
| **Dual delivery**: every message also delivered to another system (archive, legacy server during a pilot) | MX to Google; a Host for the second server; a Routing setting with **Add more recipients** using that route |
| A shared address must also reach an external partner mailbox | Routing **Add more recipients** (up to 100 recipients in "also deliver to") or a group with an external member |
| Copy all outgoing mail to a compliance archive | Routing or content compliance with **Add more recipients** (bcc), or an outbound gateway if every message must pass through the appliance |
| Catch mail sent to non-existent addresses | Default routing for unrecognized recipients: send to a mailbox, or reject |
| Old addresses after a rename or merger | Recipient address map, or email aliases on the users |
| An application server must send mail as the domain | SMTP relay service (authenticate by IP or SMTP AUTH, require TLS) |

**Message types.** Routing and compliance rules pick which messages they affect: **Inbound**, **Outbound**, **Internal - sending** and **Internal - receiving** (internal = between your verified domains and their subdomains). A rule meant for "mail from outside" that also checks internal messages is a classic bug.

> **Exam trap.** Split vs dual delivery. Split = each user's mailbox is on **one** system (the route depends on the recipient). Dual = every user receives on **both** systems. "During the pilot, users must keep receiving on Exchange too" is dual delivery.

> **Exam trap.** If every message must physically leave through an appliance, an outbound gateway is required. If you only need a copy, "Add more recipients" is simpler and doesn't make the appliance a single point of failure.

<!-- section: content-compliance | objectives: 2.1.3 -->
## Content compliance rules

**Content compliance** (Gmail > Compliance) filters messages on what they contain and applies an action. A setting has three parts.

**1. Messages to affect.** Inbound, outbound, internal - sending, internal - receiving (any combination). An optional **address list** condition checks the **recipient** of outgoing messages and the **sender** of incoming ones.

Compliance settings apply to child OUs, and a **child OU can disable** an inherited setting.

**2. Expressions** (up to 10; match **any** or **all** of them).

| Expression type | Matches |
| --- | --- |
| Simple content match | Works like a Gmail search: `project atlas` matches any message that contains both words anywhere, not the exact phrase |
| Advanced content match | Compares the exact string at a location (full headers and body, subject, body, sender header, recipient header, envelope sender or recipient, raw message) with a match type: starts with, ends with, contains, not contains, equals, is empty, matches regex, not matches regex, matches any word in a list |
| Metadata match | Message properties such as authentication results, secure transport (TLS), source IP, message size |
| Predefined content match | Built-in detectors such as credit card numbers or national identifiers, with a minimum match count and confidence threshold |

Regular expressions use RE2 syntax; test them in the setting's built-in tester.

```text
Location: Subject
Match type: Matches regex
Regex: (?i)project\s+(atlas|helios)
```

**3. Action.**

| Action | Options |
| --- | --- |
| **Modify message** | Add headers, prepend a custom subject, change route, change envelope recipient, add more recipients (bcc; up to 100, each gets its own copy), bypass spam filter (incoming only; not for Groups or unrecognized/catch-all addresses), remove attachments, require secure transport (TLS), encrypt (S/MIME) |
| **Reject message** | Optional custom rejection notice to the sender |
| **Quarantine message** | Send to a quarantine for review (default or custom) |

A setting holds up to 10 expressions, and you choose whether **any** or **all** must match. When several settings match the same message, each one applies according to Google's rules for combining settings ("How multiple settings affect message behavior"); a rejected message is never delivered, so test overlapping rules before relying on them.

**Related Compliance settings (pick the right one).**

| Requirement | Setting |
| --- | --- |
| Filter on words, regex or patterns in content | Content compliance |
| Filter on a custom word list (profanity, code names) | Objectionable content |
| Filter on attachment type, name or size | Attachment compliance |
| Only allow mail to or from approved domains | Restrict delivery |
| Require TLS with certain domains | Secure transport (TLS) compliance |
| Detect sensitive data with Workspace DLP (Gmail, Drive, Chat in one policy) | Data protection rules (Security > Data protection) |

> **Exam trap.** "Reject outgoing messages that contain a credit card number" can be a content compliance **predefined content match**. If the requirement spans Gmail and Drive with one policy, or uses DLP detectors and incident reporting, it's a **DLP rule**, covered in the governance module.

<!-- section: attachments | objectives: 2.1.5 -->
## Attachment size limits and blocked file types

**Fixed limits.**

| Limit | Value |
| --- | --- |
| Attachments on outgoing mail | 25 MB in most editions; since February 2026 admins can unlock up to 50 MB in **Enterprise Plus** only. Larger files are sent as Google Drive links; attachment compliance can't raise the limit |
| Inbound message size | 50 MB (70 MB for Enterprise Plus, per Google's receiving-limits page), measured after encoding, which adds roughly a third; can't be increased |
| Attachments per inbound message | Up to 500 |

Encoding makes a message larger than the files it carries: a 20 MB attachment can exceed what the receiving system accepts.

**Lowering the size admins accept.** Use **Attachment compliance** with a **message size** condition (in MB, body plus attachments) and a reject or quarantine action. Content filters scan only the first 1 MB of converted content, and files larger than 10 MB aren't scanned.

**Blocking file types.** Attachment compliance conditions:

- **File type**: predefined categories (documents, spreadsheets, images, compressed files, media) or custom extensions; matched by file name, with an option to also check the real file format;
- **File name**: any part of the name, case-insensitive;
- **Message size**;
- **Encrypted attachments** (for example to send unencrypted copies to an archive).

Actions: reject, quarantine, or modify (for example remove the attachment).

**What Gmail always blocks.** For security, files detected as **executables** are rejected automatically (`.exe`, `.bat`, `.js` and similar). Admins can't allow them; the user must share them through Drive. Gmail detects renamed file types and scans file names inside archives, including encrypted archives and nested unencrypted ones, but it **can't scan archives nested inside an encrypted archive** or open password-protected files.

**Safety settings vs compliance.** Gmail > **Safety > Attachments** protects against encrypted attachments from untrusted senders, attachments with scripts and anomalous attachment types (warn, move to spam or quarantine). That's phishing and malware protection; attachment compliance is your own policy.

> **Exam trap.** "Users can't send a 40 MB video to a customer" isn't fixed by a setting: the 25 MB limit is fixed, Gmail inserts a Drive link. "Reject inbound messages larger than 10 MB" is an attachment compliance rule with a message size condition.

<!-- section: footers-quarantines | objectives: 2.1.10 -->
## Compliance footers and email quarantines

**Compliance footer.** Gmail > Compliance > **Append footer**, per OU (child OUs inherit).

- Applies to outgoing messages to external recipients; check the option to also append it to **messages sent within your organization**.
- Applies to every message the user sends, including from email aliases.
- Up to 10,000 characters; editor formatting is allowed but **not HTML**; images only from a URL on a public web server (not from Drive). Plain-text messages get a plain-text footer.
- Not supported for messages encrypted with Gmail client-side encryption.
- Changes can take up to 24 hours.

Different OUs can have different footers (one per legal entity). A footer added by an outbound gateway after Gmail signs the message can break the **DKIM** signature: prefer Gmail's own footer.

**Quarantines.** A quarantine holds messages for an admin to review instead of delivering them.

| Fact | Detail |
| --- | --- |
| Where | Gmail > **Manage quarantines**; reviewers use the Admin quarantine |
| Default quarantine | One per account; used when a setting doesn't name a custom quarantine |
| Custom quarantines | Up to 201 per account; give each its own reviewers group and notification options |
| Who sets them up | You must be signed in as a **super administrator** |
| Who reviews | Members of the quarantine's **reviewers group**; without one, super admins and admins with **Access Admin Quarantine** |
| Retention | **30 days**, then deleted permanently (unrecoverable) unless released or rejected |
| Notifications | "Notify periodically when messages are quarantined" for admins; **recipients are never notified** |
| Denial consequence | Inbound and outbound separately: **Drop message** (silent) or **Send the default reject message** to the sender |
| Groups and suspended accounts | Google's page says messages sent to Groups can't be quarantined, and that a quarantined group or list message is copied once per recipient; mail to or from suspended accounts isn't quarantined |
| Deleting a custom quarantine | Not possible while a setting references it; its messages move to the default quarantine |

A message reaches a quarantine through a setting whose action is **Quarantine message**: content compliance, objectionable content, attachment compliance, spam or safety settings. If it matches several settings it lands in each named quarantine. A quarantined outgoing message stays in the sender's Sent folder.

Reviewer actions: see which setting caught the message, **release** it to the recipients, or **reject** it (optionally notifying the sender).

> **Exam trap.** A legal team must review outgoing mail flagged by a rule, and only they may see it: create a **custom quarantine** with the legal team as reviewers group and point the rule at it. The default quarantine is visible to every admin with Access Admin Quarantine.

> **Exam trap.** A quarantined message is gone after 30 days without action. If the business needs longer retention, review faster or archive with Vault; there is no setting to extend quarantine retention.

<!-- section: key-points -->
## Key points

- MX: `smtp.google.com`, priority 1, delete all other MX records; verify the domain first, then Activate Gmail; up to 72 hours.
- Hosts define routes; Routing (per OU), Default routing (by recipient, including unknown), address maps, inbound and outbound gateways, SMTP relay.
- Split delivery = route unrecognized recipients to the legacy host; dual delivery = add more recipients to a second host.
- Content compliance = messages to affect + up to 10 expressions (simple, advanced/regex, metadata, predefined; any or all) + action (modify, reject, quarantine).
- Outgoing attachments 25 MB (50 MB unlockable in Enterprise Plus since 2026; then Drive links); inbound messages up to 50 MB, not increasable; executables always blocked; use attachment compliance for size, type and name policies.
- Footer: Compliance > Append footer, per OU, no HTML, optional for internal mail.
- Quarantine: default plus custom with reviewers groups, 30-day retention, drop vs default reject message, recipients never notified.
