Topic 3.2 asks you to determine the steps to investigate the common types of cases. Cisco does not list them. This chapter uses six: phishing, compromised account, malware, web attack, denial of service and insider misuse. The method does not change; the first evidence, the scoping key and the trap change with each case. Endpoint intrusions and data loss have their own chapters.

<!-- section: common-method | objectives: 3.2.1 -->
## One method, six types of cases

Whatever the case, an investigation answers the same questions, in this order:

1. **Is it real?** Validate the alert with a second source. An accurate indicator does not always mean an incident: a crash can be an error.
2. **What does it touch?** Accounts, hosts, applications, data. Search for the same signs beyond the first victim.
3. **How did it start?** Go back in time to the first event and the root cause.
4. **What was done?** Rebuild the sequence, with evidence for each step.
5. **Is it still going on?** The answer decides how urgent the containment is.

Record every action with its time, say whether it is UTC or local time, and note the error of each clock. Preserve evidence before you change a system. RFC 3227 advises collecting the most volatile evidence first (memory, processes, network state, then disk), and not shutting the machine down before the collection is complete.

| Case | First evidence | Scoping key | Classic mistake |
| --- | --- | --- | --- |
| Phishing | The original message with its headers | Message-ID, sender, URL, attachment hash | Delete the message, and never ask who clicked |
| Compromised account | Sign-in logs | Account, source address, session | Reset the password, but leave sessions and mailbox rules |
| Malware | Endpoint alert, process tree | Hash, domain, persistence name, behavior | Clean one host |
| Web attack | Web server, WAF and application logs | Source address, URL, new files, database account | Block the address, keep the flaw |
| Denial of service | Traffic volume, connection state, application load | Target, protocol, type of flood | Treat an outage as an attack without checking recent changes |
| Insider misuse | Access logs of the data concerned | Person, data, period | Alert the person, or investigate without authorization |

A good key is common to the traces of the case and rare in normal activity.

> **Exam trap.** "What should the analyst do **next**?" depends on the last step completed in the stem. If the alert is not validated, do not contain a critical server. If the scope is unknown, do not eradicate. If data is leaving now, contain before you finish the analysis.

<!-- section: phishing | objectives: 3.2.1 -->
## Phishing

| Step | Action |
| --- | --- |
| 1. Obtain the message | The original with its full headers, not a forwarded copy. Record the Message-ID |
| 2. Judge it | Headers, link destination, attachment (hash, then sandbox) |
| 3. Find the recipients | Message trace: who received it, delivered, blocked or in quarantine? Search for variants of the campaign |
| 4. Find the interactions | Who opened, clicked, ran the attachment or typed a password? Proxy, DNS, EDR and sign-in logs |
| 5. Follow the consequences | Credentials typed: open an account case. Attachment run: open a malware case. The account wrote to colleagues: a second wave; use the internal mail records, because the internet gateway may not see these messages |
| 6. Contain | Remove the message from all mailboxes, block sender, domain and URL, secure the accounts and hosts of step 4 |
| 7. Improve | Filtering, multifactor authentication, detection, feedback to the users who reported it |

```text
Received: from mail.example.net (mail.example.net [198.51.100.25])
        by mx1.example.com with ESMTPS id 4b91; Tue, 15 Dec 2026 07:41:12 +0000
Authentication-Results: mx1.example.com;
        spf=pass smtp.mailfrom=example.net;
        dkim=pass header.d=example.net;
        dmarc=pass header.from=example.net
From: "Example Corp IT Support" <helpdesk@example.net>
Reply-To: helpdesk@example.org
Subject: Your password expires today
Message-ID: <7f31c2.0741@example.net>
```

- **Proves**: the message was really sent with the authorization of `example.net`. The display name imitates Example Corp, whose domain is `example.com`, and replies go to a third domain.
- **Does not prove**: that the message is honest. RFC 8601 says that a "pass" does not render the message trustworthy: attackers can authenticate domains that they own. Only the lines added by your own servers are reliable; the sender can write the others. Each server adds its `Received` line at the top. In the line of your entry server, the first name is the one that the other host gave; the address in brackets is the one observed on the connection.
- **Next**: search the Message-ID and the sender in the message trace, then the clicks on the link.

> **Exam trap.** SPF, DKIM and DMARC answer "is this domain authorized?", not "is this sender who the user believes?". DMARC protects your own domain; it does nothing against a look-alike domain or a display name.

<!-- section: compromised-account | objectives: 3.2.1 -->
## Compromised account

| Step | Action |
| --- | --- |
| 1. Validate | Compare with the usual device, place, hours and application. Contact the user by another channel than the account concerned |
| 2. Find the entry | Phishing, password spraying, reuse of a leaked password, stolen session, malware |
| 3. Contain | Disable or block the account, revoke sessions and tokens, then reset the password and check the registered MFA methods |
| 4. List the actions | Files read, messages sent, rights changed, applications authorized, logons to other systems. Include the shared mailboxes and sites that the account could open at that time |
| 5. Remove the persistence | Mailbox forwarding rules, delegations, application consents, added devices and keys, new accounts. A password reset doesn't stop a malicious application: disable it rather than delete it, because a deleted one can return with a new consent |
| 6. Widen | Same source address, user agent and time on all other accounts |

```text
Windows Security, SRV-RDS1, 2026-12-15 (UTC)
02:10:04  4625  Account Name: a.meyer   Sub Status: 0xC000006A  Source Network Address: 203.0.113.61
02:10:36  4625  Account Name: b.lindt   Sub Status: 0xC000006A  Source Network Address: 203.0.113.61
02:11:08  4625  Account Name: c.nunes   Sub Status: 0xC0000064  Source Network Address: 203.0.113.61
02:11:40  4624  Account Name: k.osei    Logon Type: 3           Source Network Address: 203.0.113.61
```

One attempt per account, every 32 seconds, from one source: this is **consistent with password spraying**, a few common passwords tried on many accounts. The log doesn't show the passwords. Say credential stuffing only if you know that the pairs of name and password come from another breach. Sub status `0xC000006A` means a wrong password, so a.meyer and b.lindt exist; `0xC0000064` means that the account name is wrong. **It proves** that the password of k.osei is known to the source. **It does not prove** what was done next. **Next**: contain k.osei, list the actions of that session, and search for 203.0.113.61 everywhere.

Sort the accounts by urgency: successful sign-ins from the attacker's address; then a correct password stopped by MFA (the password is known and must be changed); then failures; then successes from other unknown addresses. Check the protocol too: one that doesn't support MFA opens the mailbox with the password alone, so block it.

> **Exam trap.** "MFA blocked the sign-in, so close the ticket" is wrong: the attacker holds a valid password, perhaps used elsewhere. And a password reset alone does not end a stolen session, nor remove a forwarding rule.

<!-- section: malware | objectives: 3.2.1 -->
## Malware

1. **Validate.** SP 800-83 Rev. 1 recommends being as certain as feasible, but not waiting for conclusive proof: if the source is unclear, respond as if it were malware and adjust later.
2. **Identify the characteristics.** Type, persistence, domains and addresses contacted, way of spreading. Sources: EDR, sandbox report, vendor databases.
3. **Identify the infected hosts**, with several methods:

| Method | Principle | Limit |
| --- | --- | --- |
| Forensic | Search existing logs: antivirus, DNS, proxy, firewall | Fast, but old data points to hosts already cleaned, and misses others |
| Active | Look for signs of infection now: EDR query, custom IDS signature, scan | More accurate, but slower; misses hosts that are off, so repeat it |
| Manual | Ask users or local technicians to check | Labor-intensive; last resort |

4. **Contain** according to the way it spreads: isolate hosts, block domains, disable a service, stop a shared account.
5. **Eradicate and recover** on all the infected hosts together, after the entry point is closed. Otherwise a clean host is infected again.

The **time of the first infection** matters more than the time of the alert. If the alert is on Monday, but DNS logs show the first query to the control domain eleven days earlier, the backups of last week may contain the malware.

> **Exam trap.** "The antivirus deleted the file" closes the alert, not the case. Ask how the file arrived, whether it had already run, and what it installed.

<!-- section: web-attack | objectives: 3.2.1 -->
## Web attack

1. **Classify the requests**: injection, path traversal, upload, brute force on a login page.
2. **Read the responses**: status code, size, and compare with a normal request to the same URL.
3. **Search the server** for the consequences: files created in web directories, processes started by the web server account, outgoing connections, abnormal database queries.
4. **Preserve** the logs and the suspicious files (copy and hash), then take the server out of rotation or filter the vulnerable URL.
5. **Correct the flaw**, change the secrets that the application could read, redeploy from a clean source.
6. **Search the other servers** that run the same component, and the logs before the first alert.

```text
203.0.113.77 - - [15/Dec/2026:03:12:44 +0000] "GET /catalog?id=1042%27 HTTP/1.1" 500 1187 "-" "Mozilla/5.0"
203.0.113.77 - - [15/Dec/2026:03:14:02 +0000] "POST /profile/photo HTTP/1.1" 200 312 "-" "Mozilla/5.0"
203.0.113.77 - - [15/Dec/2026:03:14:20 +0000] "GET /uploads/photo_88.php HTTP/1.1" 200 54 "-" "Mozilla/5.0"
```

- **Proves**: a quote added to a parameter caused a server error, an upload was accepted, and a `.php` file in the photo folder answered 18 seconds later.
- **Does not prove**: what was uploaded (this log format has no request body), or what the file did.
- **Next**: copy and hash `photo_88.php`, look at the processes and connections of the web server account since 03:14, and find every request to `/uploads/*.php`, from any address.

> **Exam trap.** Hundreds of requests with 403 or 404 are noise from a scanner. One 200 on a file that should not exist is the event to investigate. Severity follows the success, not the volume.

<!-- section: dos-insider | objectives: 3.2.1 -->
## Denial of service and insider misuse

**Denial of service.** The first question is whether it is an attack: check recent changes, a failed component, a marketing campaign, and compare with the baseline. Then find **what is exhausted** (link, connection table, application), because it decides who can act: provider, network team or application team. Preserve a traffic sample, and keep watching the other alerts: the flood may be a distraction. With little traffic, compare the request log with the restarts of the service: a few requests can crash a process. Don't scan the source addresses: they may be spoofed, and a response proves nothing. Chapter "Security playbooks" gives the full playbook.

**Insider misuse.** The person has legitimate access, so the technical action often looks normal. What makes it suspicious is the context: volume, hour, data unrelated to the job, a resignation.

| Step | Action |
| --- | --- |
| 1. Authorize | Involve the legal department and human resources **before** targeted monitoring. SP 800-86 requires a formal request and approval before you record all the traffic of one user |
| 2. Restrict | Limit the case to the people who need it. An administrator who may be involved must not have access |
| 3. Preserve discreetly | Export logs, mailbox and access history to a place that the person cannot reach |
| 4. Compare | With the person's role, history, colleagues and the tasks or tickets assigned at that moment; look for an innocent explanation (new project, manager's request) |
| 5. Establish the facts | Which data, when, to which destination. Verify who really used the account: it may be a stolen one |
| 6. Contain with HR | Coordinate the removal of access with the interview or departure |

Write facts, not opinions: "copied 4,120 files from `\\FS1\Bids` to a USB device between 18:02 and 18:47", not "stole the bids".

> **Exam trap.** The SOC does not confront the employee and does not decide on sanctions. The next step after a credible suspicion is to preserve evidence and involve legal and human resources.

<!-- section: changing-type | objectives: 3.2.1 -->
## When a case changes type

Cases follow one another. Keep one timeline and link the tickets, so that nobody closes the first part while the second is active.

| You are investigating | You discover | New branch |
| --- | --- | --- |
| Phishing | A user typed a password | Compromised account |
| Phishing | The attachment ran | Malware, endpoint investigation |
| Compromised account | A rule forwards mail outside | Possible data loss |
| Malware | Files copied to a storage service | Data loss; notification duties |
| Web attack | New logons from the web server to internal hosts | Lateral movement, wider incident |
| Insider misuse | The logon came from an unknown country | Compromised account |

Close a case only when the root cause is known, or documented as unknown with a reason; the scope has been searched, not assumed; the persistence has been removed; and the lessons have an owner.

> **Exam tip.** For "put the steps in order", place validation first, scope before eradication, evidence before restoration, and lessons learned last.

<!-- section: key-points -->
## Key points

- Same questions for every case: is it real, what does it touch, how did it start, what was done, is it still going on?
- Phishing: original message, recipients, interactions, consequences. An SPF, DKIM or DMARC "pass" does not make a sender honest.
- Compromised account: block and revoke sessions, reset, then look for rules, consents and other accounts from the same source. A password stopped by MFA is still a stolen password.
- Malware: characteristics, all infected hosts (forensic, active, manual methods), entry point, then eradication everywhere.
- Web attack: the response and the files on the server show success; volume does not.
- Denial of service: rule out a change or a legitimate peak, then find what is exhausted.
- Insider: authorization, legal and human resources, discretion, facts, and the possibility of a stolen account.
