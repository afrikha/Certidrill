The second half of Gmail administration is about trust and access: which incoming mail is spam, phishing or malware, how your own outgoing mail proves it is genuine (SPF, DKIM, DMARC), how users may reach their mail (forwarding, POP, IMAP), how mail moves into or out of Gmail during a migration, and how one user can work in another user's mailbox. The exam asks which list or setting fixes a false positive, the order of DKIM steps, what a DMARC record should contain at first, which migration tool fits a source system, and when delegation is the answer. Settings are in **Apps > Google Workspace > Gmail** and need the **Gmail Settings** privilege unless stated otherwise.

<!-- section: spam-phishing-malware | objectives: 2.1.4 -->
## Spam, phishing and malware settings

Gmail filters spam, phishing and malware by default. Admin settings (Gmail > **Spam, Phishing and Malware**, and Gmail > **Safety**) adjust that filtering per OU.

**Lists that change filtering.**

| Setting | Effect | Use when |
| --- | --- | --- |
| **Email allowlist** (IP addresses) | Mail from these IPs isn't marked as spam; users may still see a warning banner | A legitimate sending server (a partner, a SaaS tool) is repeatedly marked as spam |
| **Spam > approved senders** (address list) with "Bypass spam filters" | Mail from listed addresses or domains skips spam filtering | Trusted senders identified by address or domain |
| **Blocked senders** (address list) | Rejects or otherwise handles mail from listed addresses or domains | Stop a specific sender or domain |
| **Inbound gateway** | Declares the IPs of your upstream filter so Gmail looks past them to the real sender | MX points to a third-party filtering service, not to Google |

Lists hold up to 100,000 addresses each (2,000 lists per account). When you build an approved senders list, require sender authentication (SPF or DKIM) where the option exists, and never put your own domain on it: spoofed mail claiming to be from your domain would bypass the filter.

**Inbound gateway.** When MX points to an upstream filter, Gmail sees every message as coming from the filter's IP, which breaks SPF and IP reputation. In Gmail > Spam, Phishing and Malware > **Inbound gateway**, list the gateway IPs (or turn on **Automatically detect external IP**); options include **Reject all mail not from gateway IPs**, **Require TLS for connections from the email gateways listed above**, and message tagging: **Message is spam if regexp matches** a header added by the gateway, **Regexp extracts a numeric score**, and **Disable Gmail spam evaluation on mail from this gateway; only use header value**. Gmail doesn't enforce the sender's DMARC policy on mail that arrives through the gateway.

**Other spam options.** Aggressive spam filtering, bypass spam filters for internal senders, put spam in the admin quarantine instead of users' Spam folders, hide warning banners for some senders.

**Safety settings (phishing and malware).** Gmail > Safety:

| Area | Protections |
| --- | --- |
| Attachments | Encrypted attachments from untrusted senders, attachments with scripts, anomalous attachment types |
| Links and external images | Identify links behind shortened URLs, scan linked images, warning prompt for clicks on links to untrusted domains |
| Spoofing and authentication | Domain names similar to yours, spoofing of employee names, inbound mail spoofing your domain, unauthenticated mail from your domain, groups spoofing |

For each protection, choose an action (keep in inbox with a warning, move to spam, quarantine) and optionally **Apply future recommended settings automatically**. **Enhanced pre-delivery message scanning** adds extra checks for suspicious content before delivery (it can briefly delay a message).

> **Exam trap.** A partner's newsletter server is marked as spam: add its **IP** to the email allowlist or its domain to an approved senders list that requires authentication. Don't turn off spam filtering for the OU, and don't add your own domain.

> **Exam trap.** After moving MX to a third-party filtering service, Gmail flags lots of legitimate mail and SPF results are wrong: configure the **inbound gateway** with the service's IPs. The IP allowlist only stops spam classification; it doesn't fix sender evaluation.

<!-- section: forwarding-pop-imap | objectives: 2.1.6 -->
## Gmail forwarding and POP/IMAP access

**Automatic forwarding.** Gmail > **End User Access > Automatic forwarding**: "Allow users to automatically forward incoming email". On by default. Per OU (Override / Inherit).

- Scope option: forward to **any email address**, or to **internal email addresses only** (your primary and secondary domains, including subdomains).
- When off, the forwarding option disappears from users' Gmail settings.
- A user sets one forwarding address in Gmail settings and can use filters to forward only some messages. Spam isn't forwarded.

Admin-controlled forwarding doesn't need the user setting: a **Routing** rule with **Add more recipients** or **Change route** forwards mail for an OU or a user, and it works even if users can't forward.

**POP and IMAP.** Gmail > **End User Access > POP and IMAP access**, per OU.

| Option | Effect |
| --- | --- |
| Enable POP access for all users | Users can download mail with POP clients |
| Enable IMAP access for all users + **Allow any mail client** | Any IMAP client; required for clients that don't support OAuth |
| Enable IMAP access + **Restrict which mail clients users can use (OAuth mail clients only)** | Only the OAuth client IDs you list (Apple Mail on iOS and Mac have predefined IDs); not for clients using domain-wide delegation |

- Since **May 1, 2025**, Workspace accounts no longer support less secure apps or username-and-password sign-in: clients must use **OAuth**.
- Turning POP or IMAP off stops existing client access, and the settings disappear from users' Gmail. Mobile users must use the Gmail app; contacts and calendar sync on iOS then need mobile management.
- Changes can take up to 24 hours.

> **Exam trap.** "Users must not send copies of mail to personal accounts" means turning off **automatic forwarding** (or limiting it to internal addresses) **and** considering POP/IMAP, since a POP client is another way to pull mail out. A DLP rule doesn't stop a forwarding rule.

> **Exam tip.** "Allow only Apple Mail and Outlook for IMAP" is the OAuth client restriction with their client IDs, not a context-aware access policy.

<!-- section: email-authentication | objectives: 2.1.7 -->
## SPF, DKIM, DMARC and Google-recommended practices

Receiving servers check three DNS-published mechanisms. Google requires senders to personal Gmail accounts to use SPF or DKIM, and **bulk senders (more than 5,000 messages a day to Gmail accounts) to use SPF, DKIM and DMARC**.

| Mechanism | Proves | DNS record |
| --- | --- | --- |
| SPF | The sending IP is authorized for the envelope sender's domain | TXT at the domain |
| DKIM | The message was signed by the domain and not altered | TXT at `selector._domainkey` |
| DMARC | The visible From domain aligns with SPF or DKIM; tells receivers what to do on failure and where to report | TXT at `_dmarc` |

**SPF.** One SPF record per domain; include every service that sends as your domain.

```text
example.com.  TXT  "v=spf1 include:_spf.google.com include:mailer.example-crm.com ~all"
```

`~all` (soft fail) is the usual start; `-all` (hard fail) once every sender is listed. Two separate SPF TXT records invalidate SPF.

**DKIM, in this order.**

1. Wait **24 to 72 hours** after turning on Gmail before generating the key (earlier attempts can fail).
2. Admin console > Gmail > **Authenticate email** (super admin): select the domain, **Generate New Record**, choose **2048-bit** (1024-bit only if the DNS provider can't store a long TXT record), keep the selector prefix `google` unless another service already uses it.
3. Publish the TXT record at the DNS host.
4. Back in Authenticate email, click **Start authentication**; never before the record is published.
5. Status becomes "Authenticating email with DKIM". DKIM can take up to 48 hours to start working.
6. Verify: send to another Gmail or Workspace account (not yourself) and check `dkim=pass` in **Authentication-Results** of the original message.

```text
google._domainkey.example.com.  TXT  "v=DKIM1; k=rsa; p=MIIBIjANBgkqh...IDAQAB"
```

Each domain (including secondary domains) needs its own key. An outbound gateway that adds a footer after signing can break DKIM.

**DMARC.** Publish after SPF and DKIM are working, start by monitoring, then tighten.

```text
_dmarc.example.com.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com"
_dmarc.example.com.  TXT  "v=DMARC1; p=quarantine; pct=25; rua=mailto:dmarc-reports@example.com"
_dmarc.example.com.  TXT  "v=DMARC1; p=reject; rua=mailto:dmarc-reports@example.com"
```

`p=none` (report only) then `p=quarantine` (optionally on a percentage with `pct`) then `p=reject`. The `rua` aggregate reports show which sources fail before you enforce.

**Other recommended practices.** Turn on the Safety protections (spoofing, attachments, links) with "apply future recommended settings", use the security center's recommendations, keep MTA-STS/TLS where partners require it, and train users to use **Report phishing**.

> **Exam trap.** The order is: generate the DKIM key in the Admin console, publish the TXT record, **then** Start authentication. Clicking Start authentication first, or creating a TXT record with a key you invented, fails.

> **Exam trap.** A marketing platform sends as your domain and its mail fails DMARC: add the platform to SPF (`include:`) and set up DKIM signing for it; don't relax DMARC to `p=none` for good.

<!-- section: migration | objectives: 2.1.8 -->
## Migrating email to and from Gmail

**Into Gmail: choose by source.**

| Source | Tool |
| --- | --- |
| Microsoft Exchange Online (Microsoft 365): mail, calendar, contacts, tasks | **Data import** (Admin console > Data > Data import & export > Data import; super admin), up to 1,000 users per import |
| IMAP providers (Yahoo, iCloud Mail, Zoho, hosting providers) | **Data import** with IMAP: up to 100 users per import; needs each user's IMAP password or app password |
| Another Workspace account or a personal Gmail account | **Data import**, through the Gmail API (no IMAP needed): up to 1,000 users per import from a Workspace source, 1 for an individual Google account |
| Exchange Online plus OneDrive, SharePoint Online and Teams, larger organizations (1,001 users or more) | **Advanced data import** |
| On-premises Microsoft Exchange | **Google Workspace Migration for Microsoft Exchange (GWMME)**, run by the admin on a Windows machine; the legacy data migration service stopped accepting on-premises Exchange migrations on May 31, 2025 |
| One user moving their own old account | Gmail **Import mail and contacts**, run by the user |

**Plan.** Data import doesn't create accounts: create users first, map source users to Workspace accounts (a CSV for many users), run the initial import, switch MX, then run a **delta import** to copy what arrived in between (for Exchange Online it also retries failed items). Delegation, filters and signatures generally need to be reconfigured.

**Out of Gmail.**

| Need | Tool |
| --- | --- |
| A user exports their own data | Google Takeout (if allowed for the OU) |
| Export all organization data (offboarding the organization, moving provider) | **Data Export** (Data > Data import & export > Data export; super admin) |
| Export specific users' mail for legal or archival needs | **Vault** export |
| Another provider pulls mail | That provider's IMAP-based migration (IMAP must be enabled for the users) |

> **Exam trap.** "Migrate 400 mailboxes from an on-premises Exchange 2016 server" isn't the Data import tool (it works with Exchange Online and IMAP): use **GWMME**. "Migrate from Microsoft 365" is Data import.

> **Exam tip.** When users must keep receiving mail during a long migration, combine the migration tool with **dual delivery** (previous chapter) or migrate in waves with a final delta pass.

<!-- section: delegation | objectives: 2.1.9 -->
## Delegating Gmail access

**Admin setting.** Gmail > **User settings > Mail delegation**, per OU: check **Let users delegate access to their mailbox to other users in the domain**.

Options:

- **Allow users to customize this setting**: users choose what sender information delegated messages show;
- **default sender information**: show the account owner **and** the delegate who sent it ("sent by"), or the account owner only;
- **Allow users to grant their mailbox access to a Google group**: the option must be enabled for the delegator's OU **and** for each group member's OU.

**Facts and limits.**

| Fact | Value |
| --- | --- |
| Who can be a delegate | Users of the same organization only (any domain or OU of it) |
| Delegates per account | Up to 1,000 unique delegates; a group counts as one |
| Concurrent access | About 40 delegates at the same time under typical use |
| What a delegate can do | Read, send, delete and reply to messages on behalf of the owner |
| What a delegate can't do | Use search autocomplete in the delegated mailbox (the limit Google's delegation page documents); delegation never shares the owner's password |
| Who adds delegates | The user, in Gmail Settings > Accounts > Grant access to your account; admins can manage delegates with the Gmail API |
| Turning the setting off | Disables all delegation relationships without deleting them; turning it back on makes them immediately active again |
| Propagation | Up to 24 hours |

**Delegation vs alternatives.**

| Requirement | Answer |
| --- | --- |
| An assistant reads and answers the manager's mail | Delegation |
| A team works a shared address with assignment and status | Collaborative Inbox (group) |
| A departing employee's mail must stay readable by the manager | Delegate the mailbox to the manager while the account is still active, or export the mail with Vault |
| Mail for a departed employee's address must reach a colleague | Email alias on the colleague, a routing rule, or a group |

> **Exam trap.** Delegation can't be granted to an external consultant's address: delegates must be in the same organization. Share specific messages, add a routing copy, or give the consultant a Workspace account.

> **Exam trap.** A user can't find **Grant access to your account** in Gmail settings: mail delegation is off for the user's OU, or the change hasn't propagated yet (up to 24 hours).

<!-- section: key-points -->
## Key points

- False positives: IP allowlist (server), approved senders with authentication (address or domain); never your own domain. Upstream filter in front of Gmail: inbound gateway.
- Safety settings: attachments, links and images, spoofing and authentication; apply future recommended settings; enhanced pre-delivery scanning.
- Automatic forwarding is on by default (End User Access); can be limited to internal addresses. POP and IMAP per OU; OAuth only since May 1, 2025; restrict IMAP to listed OAuth clients.
- SPF one record with `include:_spf.google.com`; DKIM: generate (2048-bit, `google` selector), publish TXT, Start authentication; DMARC `p=none` then quarantine then reject. Bulk senders need all three.
- Migration: Data import (Exchange Online, IMAP, Workspace, Gmail), Advanced data import (Microsoft 365 workloads), GWMME (on-premises Exchange); out: Takeout, Data Export, Vault.
- Delegation: Gmail > User settings > Mail delegation; same organization only; 1,000 delegates, about 40 concurrent; groups allowed if enabled for every OU involved.
