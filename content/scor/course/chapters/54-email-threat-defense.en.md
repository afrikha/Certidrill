Topic 5.7 asks you to configure email security features with "Cisco Security Email Threat Defense", Cisco's wording for the product named **Cisco Secure Email Threat Defense**: an integrated cloud-native security solution for Microsoft 365 that analyzes mail, gives verdicts, and remediates messages in the mailboxes. The v1.1 appliance and gateway topics (Secure Email Gateway, formerly ESA) are no longer exam content. Exam items describe a mail flow or a requirement ("move phishing to a folder users cannot open", "let the phishing simulation vendor through", "stop analyzing intranet links", "a Cisco gateway sits in front of Microsoft 365") and ask for the deployment mode, setting, policy action or rule that meets it.

<!-- section: deployment-modes | objectives: 5.7.1 -->
## Message sources and deployment modes

Secure Email Threat Defense needs a copy of the mail (to analyze it) and, for remediation, access to the mailboxes. Two families of deployment exist:

| Mode | How mail reaches it | What it can do |
| --- | --- | --- |
| Journal message source, Microsoft 365 (also called Supplemental) | A Microsoft 365 journal rule sends a copy of every message to the tenant's journal address | Analyze after delivery; remediate in mailboxes through Microsoft 365 permissions |
| Journal message source, Cisco SEG | A Cisco Secure Email Gateway sends the messages to the message intake address | Same, with the gateway as source |
| Gateway Mode (formerly SMTP or Inline message source; Advantage license for new customers) | Mail is routed through Secure Email Threat Defense by SMTP | Analyze before delivery: deliver to the inbox or junk, quarantine, or drop; also analyze and drop outgoing threats |

Gateway Mode mail flows, configured per domain:

| Gateway mail flow | Path |
| --- | --- |
| Primary Gateway (the default) | Internet, then Secure Email Threat Defense (the domain's MX record points to the regional host, for example `mx.us.etd.cisco.com`), then the mailboxes |
| Primary with Additional Gateway | Secure Email Threat Defense first, then another gateway, then the mailboxes |
| Secondary Gateway | Another gateway first, which relays to Secure Email Threat Defense; the relay must add the `X-CSE-ClientIP` header with the original sender's IP |
| Gateway Test Mode | A BCC copy is analyzed and marked with delivery actions but **not delivered**, to test policy and reporting |

Relayed connections are accepted over TLS 1.2 only, with at most 10 messages per connection. When Secure Email Threat Defense delivers to Microsoft 365 in Gateway Mode, the Microsoft side needs an inbound connector from the partner (rejecting mail not sent over TLS), a transport rule that sets the spam confidence level to -1 for mail from Secure Email Threat Defense, and rules that act on the `X-CSE-Quarantine` and `X-CSE-Junk` headers (hosted quarantine, or SCL 9 for the Junk folder).

Gateway Mode setup has three parts: the initial setup (choose Gateway mode and the visibility), the mail flow, and the Microsoft 365 integration. The guide orders the last two differently: the overview page lists "Set up Your Mail Flow" before "Integrate with Microsoft 365", while the Initial Gateway Mode Setup page says to integrate with Microsoft 365 (if you authenticated to Microsoft) and then set up the mail flow. Learn what each part does rather than one fixed order.

For a Microsoft 365 journal source, setup adds a journal rule in the Microsoft Purview portal that journals messages for everyone to the journal address. The undeliverable journal reports address must be a mailbox you do not want analyzed, because it is not journaled. If a gateway is in place, Cisco recommends an outbound connector so that journals go directly from Microsoft 365 to Secure Email Threat Defense.

> **Exam trap.** Journal (Supplemental) mode cannot stop a message before it reaches the inbox: it remediates after delivery by moving or deleting it. A requirement to drop or quarantine before delivery needs Gateway Mode. Gateway Test Mode never delivers mail, so it cannot protect anything by itself.

<!-- section: visibility-seg | objectives: 5.7.1 -->
## Visibility and remediation permissions, and the gateway header

| Visibility setting | Permissions requested | Result |
| --- | --- | --- |
| Microsoft 365 Authentication, Read and Write | Microsoft Graph `Mail.ReadWrite` (plus `Calendars.ReadWrite` and directory read permissions) | Visibility plus on-demand and automated remediation, quarantine folders, EML downloads |
| Microsoft 365 Authentication, Read | `Mail.Read` | Visibility only: no remediation (messages can still be reclassified) |
| No Authentication | None | Visibility only; available when a Cisco SEG is the message source |

Connecting to Microsoft 365 requires an account with Global Admin rights; Secure Email Threat Defense does not store or use that account. With Read and Write, the remediation policy must still be turned on in the configuration after setup, and auto-remediation for domains not in the list is unchecked by default. Remediation works only on mailboxes in Exchange Online: in a hybrid migration, on-premises mailboxes are not remediated, without notification.

When a gateway sits in front of Microsoft 365, declare it: **Yes, Secure Email Gateway is present**, with the header that carries the real sender IP (the Cisco SEG default header is `X-IronPort-RemoteIP`, or a custom header). Without it, every message appears to come from the gateway, which can cause false positive convictions. Cisco's suggested settings with a gateway: SEG present with its header, unwanted message analysis (Spam and Graymail) off, Threats moved to quarantine.

> **Exam trap.** "All mail is convicted as coming from the same IP address" after deployment behind a gateway is the missing SEG header setting, not a Microsoft 365 permission problem. Read mode is never the answer when the requirement is to move or delete messages.

<!-- section: verdicts | objectives: 5.7.1 -->
## Verdicts, confidence and retrospective verdicts

| Verdict | Meaning |
| --- | --- |
| BEC | Business email compromise: impersonation of colleagues or trusted contacts, using social engineering to cause financial damage to the organization |
| Scam | Financial harm to individuals: lottery, extortion, fake payment confirmations |
| Phishing | Mimics a legitimate service to acquire credentials, card numbers or other sensitive data |
| Malicious | Contains, serves or supports the delivery of malicious software |
| Spam | Unsolicited bulk mail |
| Graymail | Mail the user consented to at some point (newsletters, promotions) but may no longer want |
| Neutral | Legitimate mail |

BEC, Scam, Phishing and Malicious are the **threat** verdicts. Threat verdicts carry a confidence: **High**, or **Medium** shown as a **Suspect** indicator (for example "Suspect Phishing") when the evidence is not enough for a high-confidence verdict. Cisco expects most Suspect messages to be legitimate, spam or graymail and does not recommend automatically quarantining all of them. A **retrospective verdict** is applied after the initial analysis window, for example by Talos Deep URL Analysis; it is marked with a blue icon on the Messages page, triggers remediation later, and sends email notifications (on by default).

> **Exam tip.** Match the story to the verdict: an urgent wire-transfer request from a look-alike "CFO" address is BEC; a "you won the lottery" or extortion email is Scam; a fake login page link is Phishing; an attachment that installs malware is Malicious.

<!-- section: global-settings | objectives: 5.7.1 -->
## Global settings: analysis, bypass and URL rules, calendar and DLP

The Configuration pages are split into **Mail flow configuration**, **Connection handling** (Gateway Mode allow and block rules for hostnames, FQDNs and IP addresses at the connection level), **Global settings**, **Policy configuration** and **Custom actions**.

| Global setting | Facts |
| --- | --- |
| Content analysis | Directions of messages and attachments analyzed (incoming, internal, outgoing); messages default to all directions for a Microsoft 365 source and incoming for Gateway Mode; attachments default to incoming |
| Unwanted message analysis | Spam and Graymail analysis, checked by default for accounts created after November 4, 2025; option Apply policy to Microsoft Safe Sender messages (unchecked by default; see the contradiction below) |
| Message bypass rules | Phish Test rules (sender address, domain, IPv4 or CIDR) and Security Mailbox rules (recipient addresses); up to 50 criteria per rule and 20 active rules; matching messages bypass all analysis |
| URL rules | Bypass URL is the only action: listed domains, wildcards or IP addresses are not analyzed while the rest of the message is; no paths; changes take up to 20 minutes |
| Calendar event remediation | Removes calendar events convicted as threats; needs calendar read and write permission |
| Data loss prevention | Uses Cisco Secure Access DLP (Advantage license): create an API key with the DLP as A Service scope in Secure Access, enter its client ID and secret, then add an email rule to the Secure Access DLP policy |

Message bypass rules are for exactly two scenarios: employee phishing simulations and the security mailbox where users report suspicious mail. Cisco recommends matching Phish Test senders on the vendor's dedicated IP addresses or CIDR blocks, because sender addresses and domains are easy to spoof. A Security Mailbox rule applies only if **all** recipients of the message are in the rule.

> **Exam trap.** Do not use a message bypass rule to fix a false positive from a business partner: it removes all scanning. Use a policy exception for that, and keep bypass rules for phishing simulations and the security mailbox.

<!-- section: policy | objectives: 5.7.1 -->
## Base policy, policy exceptions and custom actions

The **base policy** sets the default action per verdict category (Threats, Spam, Graymail) and direction:

| Base policy | Actions | Defaults |
| --- | --- | --- |
| Journal sources | Move to Trash, Move to Junk, Move to Quarantine, No Action | Threats: Move to Quarantine; Spam: Move to Junk; Graymail: No Action |
| Gateway Mode, incoming | Options listed: Deliver to Inbox, Deliver to Junk, Drop | Threats: Deliver to Quarantine; Spam: Deliver to Quarantine; Graymail: Deliver to Junk (the defaults use a value the options list omits) |
| Gateway Mode, retrospective verdicts | Mailbox moves | Threats and Spam: Move to Quarantine; Graymail: Move to Junk |
| Gateway Mode, outgoing threats | Drop, Deliver | Drop |

The quarantine is a folder users cannot access. For journal sources, mailbox actions are not applied when Microsoft 365 has already remediated the message. Internal message settings also apply to the sender's copy in Sent Items. Gateway Mode adds subject modifications (`[Spam]`, `[Graymail]`, `[Marketing]`, `[Bulk]`, `[External]`, `[Malicious]`, `[Potentially harmful]`) and message modification templates (header or footer banners, up to 8 templates).

**Policy exceptions** override the base policy for specific senders (email address, domain, IP address, CIDR) or recipients (address, domain, Microsoft 365 groups, security groups, distribution groups; not dynamic distribution groups). They are evaluated in ranked order, domains match exactly (subdomains are not included automatically), and they can take precedence over Microsoft Safe Sender handling (next paragraph). They replace the deprecated message rules (Allow List and Verdict Override rules), which were scheduled for removal on May 18, 2026.

Microsoft Safe Sender flags are respected for Spam and Graymail verdicts but not for threat verdicts, and a Safe Sender match does not stop analysis: the message still gets a verdict (only a message bypass rule stops analysis). If a policy exception that sets an action for the verdict category also matches, the exception's action applies instead of the Safe Sender allowance.

The user guide contradicts itself on three related points, so no single rule can be stated for them:

| Point | One page says | Another page says |
| --- | --- | --- |
| Exchange allow lists | Base Policy: for journal sources, if the sender is on an Exchange allow list, mailbox actions are not applied (no verdict restriction) | Microsoft Allow Lists and Safe Senders: allow lists are honored for Spam, Graymail, BEC and Scam, not for Malicious or Phishing |
| Apply policy to Microsoft Safe Sender messages | Content Analysis: with the box checked, Safe Sender messages with Spam or Graymail verdicts are not remediated | Microsoft Allow Lists and Safe Senders: deselect the box for Secure Email Threat Defense to honor users' allow lists |
| Deliver to Quarantine in Gateway Mode | Base Policy: default for incoming Threats and Spam | Base Policy, same table: not among the listed options |

**Custom actions** (up to 100) match conditions (SPF, DKIM, DMARC, Header, Mail from, RCPT to, Message Verdict, QR Code; AND or OR) and apply Drop, Add X-Header, Modify Header or Strip Header; Drop wins over delivery when actions conflict, and custom headers should not start with `X-CSE`, which the product uses itself. On delivered Gateway messages, Secure Email Threat Defense stamps `X-CSE-Verdict` (bec, scam, phishing, malicious, spam, graymail) and, for threat verdicts, `X-CSE-Confidence` (high or medium), which downstream mail-flow rules can use; header stamping is not available for Supplemental (journal) businesses.

> **Exam trap.** A Safe Sender entry does not let phishing or malware through: Safe Sender flags are not respected for threat verdicts. Reclassifying a message changes only that message's verdict and sends feedback to Talos; to change what happens to future mail from a sender, create a policy exception.

<!-- section: investigate-remediate | objectives: 5.7.1 -->
## Investigating and remediating messages

The **Messages** page searches mail for strings or indicators such as hashes or URLs over the last day, week, month or a custom range within 90 days, and filters it (sender, verdict, confidence, direction, attachments or links, reclassified or moved messages, DLP Monitor or DLP Block). The **message report** shows the timeline (received, rule, verdict, action), the verdict and the **techniques** that contributed to it, sender information with SPF, DKIM and DMARC authentication errors, recipients, links, attachments, an email preview, Conversation View and EML downloads.

| Task | How |
| --- | --- |
| Remediate selected messages | In Read and Write mode: reclassify (BEC, Scam, Phishing, Malicious, Spam, Graymail, Neutral, or keep verdict) and request Move to Junk, Trash, Inbox or Quarantine, Delete, or Do Not Move; up to 100 messages at a time, bulk up to 50,000 |
| Delete permanently | Super-admin and admin only; messages go to a folder users cannot access and cannot be restored to inboxes |
| Protect executives from impersonation | High Impact Personnel list (up to 500 people): deviations from their display name and address show as a technique in convictions |
| Share with other tools | Cisco XDR integration and ribbon, the Message Search API on developer.cisco.com, the Cisco Security Cloud App for Splunk |

Delivery failures in Gateway Mode: a 4xx response is retried up to 5 times (5, 10, 20, 40 and 80 minutes), then a non-delivery report goes to the sender; a 5xx response produces a non-delivery report immediately. All retries of a queued message use the destination host name that was active when it was first queued: a change of the Primary mail server host name applies only to new messages.

<!-- section: key-points -->
## Key points

- Secure Email Threat Defense is cloud-native, for Microsoft 365. Journal (Supplemental) mode remediates after delivery; Gateway Mode (Primary, Primary with Additional, Secondary, Test) acts before delivery; Test Mode never delivers.
- Visibility: Read and Write (remediation), Read (visibility only), No Authentication (Cisco SEG source, visibility only). Declare a gateway and its sender IP header (`X-IronPort-RemoteIP` by default for Cisco SEG).
- Verdicts: BEC, Scam, Phishing, Malicious (threats, High or Medium "Suspect" confidence), Spam, Graymail, Neutral; retrospective verdicts trigger later remediation.
- Journal base policy defaults: Threats to Quarantine, Spam to Junk, Graymail no action. Gateway outgoing threats: Drop.
- Bypass rules only for phishing simulations and the security mailbox; URL rules bypass only listed URLs; policy exceptions for sender and recipient overrides; Safe Senders never override threat verdicts.
- Custom actions match SPF, DKIM, DMARC, headers, envelope and verdict; verdict headers `X-CSE-Verdict` and `X-CSE-Confidence`. DLP comes from Cisco Secure Access.
