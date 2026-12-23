Email carries five threats named by topic 1.1: phishing, ransomware, business email compromise (BEC), malware and spoofing. They share a channel, not a remedy. Some messages contain a file, some a link, some only a polite sentence, and some come from a perfectly genuine mailbox. This chapter teaches you to recognize what the attack relies on, to choose the control that breaks it, and to know what each control can't see.

<!-- section: five-threats | objectives: 1.1.3 -->
## Five threats, five weak points

| Threat | What the message relies on | Control that breaks it | Not enough alone |
| --- | --- | --- | --- |
| **Phishing** | A link to a fake login page | Link analysis at delivery **and** at the click; phishing-resistant MFA (chapter 12) | Training |
| **Malware** | An attachment or a download | File reputation, sandbox, protection of the endpoint | Signatures, for a new file |
| **Ransomware** | Often starts as one of the two above, then spreads and encrypts | Blocking the entry, containing the spread, **isolated and tested backups** | Email filtering |
| **Spoofing** | A false sender | SPF, DKIM and DMARC for the exact domain; impersonation detection for the rest | SPF alone |
| **BEC** | Trust and urgency: a request for money or data, often without link or file | Detection of unusual requests, and **verification through another channel** | Antivirus, sandbox, link filtering |

The categories overlap: BEC may use spoofing, and phishing may prepare BEC by stealing a mailbox. In a stem, don't look for the label. Look for the evidence: is there a file, a link, a false domain, a real account, a payment?

> **Exam trap.** A sandbox opens files. A message that says "please use our new bank account from now on" contains nothing to open, so no malware control can stop it.

<!-- section: sender-authentication | objectives: 1.1.3 -->
## What SPF, DKIM and DMARC prove

| Mechanism | What it proves | What it doesn't prove |
| --- | --- | --- |
| **SPF** | The sending server is authorized for the domain of the envelope sender, which the user doesn't see | That the visible From address is true |
| **DKIM** | A domain takes responsibility for the message by a signature that is still valid | That this domain is the one in the From address |
| **DMARC** | SPF or DKIM passed **for the domain shown in From** (alignment) | That the person, the name displayed or the content is honest |

DMARC adds two things: a **policy** that the domain owner publishes (`none`, `quarantine` or `reject`), and **reports** that show who sends mail with the domain. Its specification, RFC 9989, states its limits: it fights the spoofing of an **exact domain**. Similar-looking domains and false display names are outside its scope. **Impersonation protection** covers them: it compares the sender with the people and domains to protect, [partners included](https://learn.microsoft.com/en-us/defender-office-365/anti-phishing-policies-about).

One aligned result is enough, SPF **or** DKIM. The reverse also happens: a provider that passes both for its own domain still fails DMARC for yours.

| Visible sender | DMARC of the impersonated company |
| --- | --- |
| `ceo@example.com`, sent by an unauthorized server | Fails: the policy can act |
| `ceo@example-mail.example`, a similar domain that the attacker registered | Not concerned: the attacker can even pass DMARC for their own domain |
| "Anna Ruiz, CEO" with an unrelated address | Not concerned: only the display name is false |
| `anna@example.com`, sent from Anna's stolen account | **Passes**: the server and the domain are genuine |

**Two directions, two projects.** Publishing DMARC for your domain protects those who **receive** mail that claims to come from you. Checking DMARC on incoming mail protects **your** users, only against domains that publish a policy. A stem about "fraudulent mail sent to our customers in our name" calls for the first.

**Going to a strict policy** is a gradual change. Start with `none` and read the reports to find the forgotten senders, such as a billing service or a marketing provider. Give each of them an aligned signature, verify it in new reports, then move to `quarantine`, then `reject` if it suits the domain. Sign with DKIM: forwarding usually breaks SPF, while DKIM generally survives it. RFC 9989 warns that `reject` causes problems for domains whose users write to mailing lists, and that receivers must not reject mail on that policy alone: the published policy is a request that enters into their decision.

Two cases suit `reject` well. Automatic notices, signed with DKIM, can leave from their own **subdomain** with a strict policy, while the employees' domain keeps another one. A domain that **never sends mail** can publish an SPF record that authorizes no server, and `reject`.

> **Exam trap.** "All our mail passes DMARC, so this payment request is safe" confuses the domain with the intention. DMARC says that the mail comes from the domain, not that the person wrote it.

<!-- section: control-placement | objectives: 1.1.3 -->
## Where to stop the message

| Place | What it sees | Strength | Limit |
| --- | --- | --- | --- |
| **Gateway in the mail path** | Mail that crosses it | Blocks **before** delivery | Internal mail that doesn't cross it; a false positive delays business |
| **Protection connected to the mailbox service by API** | Mailboxes, including internal mail where the product supports it | Removes a message **after** delivery, without changing the mail path | The user may read the message first |
| **Click-time link protection** | The destination at the moment of the click | Catches a page that became malicious after delivery | Rewritten or scanned links only |
| **Web or DNS security** | The connection to the malicious site | Works for links received outside email too | A page on a legitimate site |
| **Endpoint** | The file that runs | Last chance | Managed devices only |
| **The mail service itself** | Accounts, forwarding rules, logins | Reveals a stolen mailbox | Someone must look, or automate it |

Gateway and API are complements, not rivals: one prevents, the other corrects. Cisco Secure Email Threat Defense brings both modes into one console. Choose with the verb of the requirement:

- "must **never reach** the mailbox": in the mail path;
- "must be **removed** if it proves malicious later": access to the mailboxes;
- "**without changing** the mail routing": API;
- "phishing **between colleagues**": a control that sees internal mail.

**Failure modes.** A gateway in the path can become a single point of failure: plan redundancy, and decide whether mail waits or passes when analysis isn't available. An API protection fails more quietly: mail still arrives, unanalyzed, so an alert on its state is necessary. Exceptions also fail in silence: a partner on an allow list whose mailbox is stolen brings the attacker in without analysis.

<!-- section: bec-account-takeover | objectives: 1.1.3 -->
## BEC and stolen mailboxes

BEC succeeds because the request looks normal. The design needs three layers of different kinds:

1. **Technical, on the message**: detection of impersonated names, similar domains, first contact, and changes in the usual relationship between two people.
2. **Technical, on the account**: phishing-resistant MFA, detection of unusual logins, and a block or an alert on **automatic forwarding** to outside addresses.
3. **Organizational, on the payment**: any new bank account or urgent transfer is confirmed through **another channel**, with a number already on file, never the one in the message. Two people approve large transfers.

The third layer is the only one that still works when the message comes from the supplier's real mailbox, answers a real conversation and passes every check. MITRE ATT&CK gives the same advice for financial theft: approve payments through a system designed for it, not by email.

When **your own** mailbox is stolen, a new password isn't enough. ATT&CK notes that a forwarding rule keeps sending mail to the attacker after the password change. End the sessions, check the registered factors, remove the rules, and search for the messages the account sent to colleagues.

> **Exam trap.** The victim's DMARC policy doesn't protect against a supplier whose account has been stolen. The control that remains is the verification of the request.

<!-- section: malware-ransomware | objectives: 1.1.3 -->
## Malware and ransomware: before and after the click

An unknown attachment can wait for the result of a **sandbox**: safer, but slower. The design states which file types wait, for how long, and what happens at the end of the time. Cisco Secure Email Gateway, for example, can [quarantine a message during the analysis](https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010001.html), with a retention period and a default action when it ends. As a verdict can change, a **retrospective** function should find a file already delivered.

Ransomware is a chain, and email is only one of its entries. NIST IR 8374 covers all of it, from identification to recovery. Place at least one control at every step:

| Step | Design control |
| --- | --- |
| Entry | Email and web filtering, patching, strong login for remote access |
| Execution | Behavior prevention on the endpoint, allowlisting, no administrator rights for users |
| Spread | Segmentation, isolation of the device |
| Encryption and theft | Limited access to shared files, detection of mass changes or transfers |
| Recovery | Backups kept offline or out of reach of ordinary accounts, and **restoration tested** |

Backups answer the encryption, not the **theft**: an attacker who has copied the data can still threaten to publish it.

> **Exam trap.** A replica that synchronizes at once isn't a backup against ransomware: it copies the encrypted files too. Look for isolated copies of earlier states.

<!-- section: worked-example | objectives: 1.1.3 -->
## Worked example: a changed bank account

A manufacturer paid an invoice to a fraudster. The security team rebuilt the event:

```text
08:12  Message from the supplier's usual address, in an existing thread
       SPF pass, DKIM pass, DMARC pass; no link, no attachment
08:40  Accounting replaces the supplier's bank details
11:05  Transfer executed
Day 3  The supplier reports that its mailbox had been stolen
```

Requirements for the new design:

- **R1**: a change of bank details can't lead to a payment on the strength of a message alone.
- **R2**: a message recognized as malicious after delivery is removed from all mailboxes.
- **R3**: phishing sent from a stolen internal mailbox to colleagues is analyzed.
- **R4**: mail routing isn't changed this year.

| Option | Result |
| --- | --- |
| A. DMARC at `reject` for the company's domain | Fails R1, R2 and R3. The supplier's domain wasn't spoofed |
| B. New gateway in the mail path, with sandbox | Fails R4, and R1: there was nothing to open |
| C. API protection of the mailboxes, internal mail included | Meets R2, R3 and R4. May flag an unusual request, but doesn't guarantee R1 |
| D. C, plus confirmation of any bank change by a call to the number on file, and approval by a second person | Meets all four |

**What remains open in D.** A message can be read before it is removed, so endpoint protection and phishing-resistant MFA stay necessary. The procedure fails if an executive may skip it "because it is urgent", which is exactly what the attacker will write. A DMARC project is still useful, for another requirement: protecting customers against mail that uses the company's exact domain.

<!-- section: decision-table | objectives: 1.1.3 -->
## Requirement to control

| Requirement or evidence | Choose |
| --- | --- |
| Criminals send mail to our customers with our exact domain | DMARC for our domain, with aligned DKIM, moving to a strict policy |
| Know every service that sends in our name | DMARC reports, policy `none` |
| Messages from a domain that differs by one letter | Detection of similar domains, not DMARC |
| The link was harmless at delivery, malicious at noon | Click-time analysis |
| Unknown attachment, no signature | Sandbox, with retrospective verdicts |
| The attacker still receives copies after the password change | Removal of forwarding rules, end of sessions |
| Payment request from a genuine mailbox | Verification through another channel |
| Resume work after encryption of the file servers | Isolated, tested backups |

<!-- section: key-points -->
## Key points

- Identify what the message relies on: a file, a link, a false domain, a stolen account, or only trust.
- SPF authorizes servers, DKIM signs for a domain, DMARC ties them to the visible From domain. None proves that the person or the request is honest.
- DMARC covers the exact domain: not similar domains, not display names, not a stolen genuine mailbox.
- A gateway prevents delivery; API protection sees the mailboxes and removes messages later.
- BEC needs an organizational control: verification through another channel, with known contact details.
- After a mailbox theft: sessions, factors and forwarding rules, not only the password.
- Backups restore data after ransomware if they are isolated and tested; they don't undo a theft of data.
