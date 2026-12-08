A support technician is often the first person a user calls when something looks wrong: a strange email, a pop-up that will not close, a sign-in alert from another country. This chapter covers the threats the exam names, the basic checks you run before escalating, how to help a user run a malware scan, what makes a password strong today, why the help desk itself is a favourite target of social engineering, and how to recognize confidential, proprietary and personal data so that you handle it correctly.

<!-- section: threat-types | objectives: 5.1.1 -->
## Common threats to end users

| Threat | What it is | What the user reports | First action of the technician |
| --- | --- | --- | --- |
| **Phishing** | A fraudulent message (email, text, call) that pretends to come from a trusted sender to steal credentials or money, or to make the user open malware | "My bank asks me to confirm my password", "An invoice I did not expect has a link" | Tell the user not to click or reply; report the message with the company's reporting procedure; if the user already entered a password, change it and escalate |
| **Malware** | Software written to harm: virus, worm, trojan, ransomware, spyware, adware | Slow computer, pop-ups, changed browser home page, unknown programs, antivirus turned off, files renamed and unreadable | Disconnect the device from the network (cable and Wi-Fi) if it is spreading or encrypting files, then escalate to the security team |
| **Spam** | Unsolicited bulk messages, mostly advertising; it can also carry phishing or malware | "I get hundreds of ads a day" | Mark as junk; do not reply, and do not click "unsubscribe" in a message that looks suspicious: it confirms the address is active |
| **Unauthorized access attempts** | Someone trying to sign in to an account or device without permission | Account locked out, sign-in alert from an unknown place or device, MFA prompts the user did not start, password changed without the user's action | The user must never approve an MFA prompt they did not start; escalate; reset the password only after identity verification |
| **Spoofing** | Faking an identity: a forged email sender, a spoofed caller ID, a look-alike website or domain, a forged IP or MAC address | "The email came from my manager's name, but the reply goes elsewhere" | Compare the display name with the real address; check through a known channel (call the manager at the directory number) |

Email spoofing is fought at the mail server with sender checks (SPF, DKIM, DMARC), managed by the messaging team. For a user, the clues are a display name that does not match the address, a reply-to address that differs from the sender, and a domain with a swapped or added character.

<!-- section: investigate-escalate | objectives: 5.1.1 -->
## Basic investigation and escalation

The topic asks you to **perform basic investigation and escalate to the appropriate team**, not to remove an advanced threat yourself. A typical sequence:

1. **Gather facts**: what the user saw, when, what they clicked or opened, whether they entered a password, which device and account.
2. **Contain** within your role: disconnect an infected computer from the network, but leave it powered on so that the security team keeps the evidence in memory.
3. **Escalate** to the security team (or the team the procedure names) with the facts; do not forward a suspicious attachment by email to colleagues.
4. **Document** the ticket: symptoms, times, actions taken, who it was escalated to.

```text
Ticket 48213 - Priority: High - Category: Security
User: accounting assistant, laptop LT-0457
09:12 User clicked a link in an email "Invoice overdue" and entered her password.
09:20 Laptop disconnected from Wi-Fi and dock network cable. Left powered on.
09:22 Escalated to Security Operations (on-call analyst). Password reset requested
      through the security team per the incident procedure.
```

> **Exam trap.** "Delete the email and close the ticket" is never enough once the user clicked a link or typed a password: the credentials must be treated as compromised and the incident escalated. Shutting down or wiping the computer is not the first step either.

<!-- section: malware-scan | objectives: 5.1.2 -->
## Helping the user run a malware scan

On Windows, **Microsoft Defender Antivirus** is built in and is managed from the **Windows Security** app, page **Virus & threat protection**. Guide the user (or do it with them over a remote session):

1. Open **Windows Security** > **Virus & threat protection**.
2. Under **Protection updates**, select **Check for updates** so that the scan uses the latest security intelligence (it normally arrives through Windows Update).
3. Under **Current threats**, run a **Quick scan**.
4. If the quick scan finds something, or symptoms remain, open **Scan options** and choose a stronger scan.
5. Check **Protection history** for what was found and quarantined, then document the result in the ticket.

| Scan option | What it does | When to choose it |
| --- | --- | --- |
| **Quick scan** | Checks the places where threats are usually found, in little time | First check |
| **Full scan** | Scans every file and program on the device | Symptoms persist after a quick scan; takes much longer |
| **Custom scan** | Scans only the files and folders you select | A downloaded file, a USB drive |
| **Microsoft Defender Antivirus (offline scan)** | Restarts the device and scans before Windows loads, with the latest definitions | Malware that hides or resists removal while Windows runs; save open files first |

A technician can do the same from PowerShell:

```powershell
Update-MpSignature                                 # download the latest security intelligence
Start-MpScan -ScanType QuickScan                   # QuickScan, FullScan or CustomScan
Start-MpScan -ScanType CustomScan -ScanPath "E:\"  # scan one drive or folder
Get-MpThreatDetection                              # detections on this computer
```

On a Mac, the built-in **XProtect** detects known malware by signature and removes it without user action: it checks an app when it is first launched, when it changes on disk and when its signatures are updated, and Apple updates those signatures automatically, separately from macOS updates. Apple documents no manual XProtect scan: the user keeps macOS up to date, and runs the company's antimalware product if one is installed.

> **Exam tip.** The scan does not replace escalation. If the company policy says every detection goes to the security team, report it even when the scan says the threat was removed.

<!-- section: passwords | objectives: 5.1.3 -->
## Strong passwords and good password practices

Current guidance (NIST SP 800-63B-4, July 2025) favours **length** over complexity rules:

| Rule | NIST SP 800-63B-4 |
| --- | --- |
| Minimum length, password as the only factor | 15 characters |
| Minimum length, password used with MFA | 8 characters |
| Maximum length the system should accept | At least 64 characters |
| Required mix of character types | Must not be imposed |
| Forced periodic change | Must not be required; a change is forced when there is evidence of compromise |
| Blocklist | Commonly used, expected or compromised passwords are rejected, with the reason |
| Hints and security questions | Not allowed |
| Password managers | Must be allowed; paste should be allowed |

Good practices to explain to users:

- A **long passphrase** of several unrelated words is stronger and easier to remember than a short complex password.
- **One password per account**: reusing it means one breach opens every account.
- A **password manager** generates and stores unique passwords.
- Turn on **MFA** wherever it is offered.
- **Never share** a password, not even with IT: the help desk resets passwords, it never asks for them.
- Change a password **at once** if it may have been exposed (phishing, breach notice).

> **Exam trap.** "Make users change their password every 30 days" and "require uppercase, digit and symbol" are older practices. The current answer is long passwords checked against a blocklist, MFA, and a change only when compromise is suspected.

<!-- section: help-desk-target | objectives: 5.2.1 -->
## The help desk as a prime target

Attackers call the help desk because it can do what they want: reset a password, register a new MFA device, unlock an account, grant access. The technician is trained to be helpful, works under time pressure and KPIs, and talks to strangers all day. CISA describes groups that pose as employees to convince help desk staff to reset passwords and MFA tokens, and that pose as IT staff to get users' one-time codes or flood them with MFA prompts until they accept (MFA fatigue).

| Request | Correct handling |
| --- | --- |
| A caller asks for a password reset | Verify identity with the company procedure (call back the number in the directory, a code sent to the registered device, confirmation by the manager); public facts such as name, job title or employee ID are not proof |
| A caller says they are an executive and it is urgent | Same verification; urgency and authority are pressure tactics; involve your supervisor rather than skip a step |
| A caller asks to register a new phone for MFA | Treat it like a password reset, with the strictest checks; inform the user through a known channel |
| A "vendor" asks for remote access or a VPN account | Confirm with the known contact who owns the contract, and require a ticket |
| Someone asks for a staff list, network details or another user's information | Refuse politely: need-to-know only; report the attempt |

> **Exam tip.** The courteous answer and the secure answer are the same: explain that the verification protects the caller's own account, stay polite, and never bypass the procedure because the caller is angry, senior or in a hurry.

<!-- section: social-engineering | objectives: 5.2.2 -->
## Phishing, impersonation and other social engineering

Social engineering manipulates people rather than systems. It plays on **urgency, fear, authority, curiosity and helpfulness**.

| Technique | Channel | Example |
| --- | --- | --- |
| Phishing | Email to many people | "Your mailbox is full, sign in here" |
| Spear phishing | Email aimed at one person or team, with personal details | A message to a payroll clerk naming her manager |
| Whaling | Spear phishing aimed at executives | A fake legal notice sent to the CEO |
| Vishing | Phone call | "This is IT, read me the code you just received" |
| Smishing | Text message | "Your parcel is held, pay the fee here" |
| Impersonation and pretexting | Any channel, with an invented story | A caller posing as a new employee, an auditor or a technician |
| Tech support scam | Pop-up or unsolicited call | "Your PC is infected, call this number" then a request for remote access |
| Tailgating | Physical | Following an employee through a badge door |
| Shoulder surfing | Physical | Reading a password typed in an open space |

```text
From: "IT Service Desk" <helpdesk@example-support.example>
Subject: ACTION REQUIRED: mailbox disabled in 2 hours
Your mailbox exceeded its quota. To keep your messages, confirm your
password now: https://example.com.login-verify.example/reset
```

Red flags in this message: an outside domain behind a familiar display name, urgency, a request for a password, and a link whose real domain is `login-verify.example`, not `example.com`.

Microsoft warns that it never makes unsolicited contact to request access to a device: allow a remote connection only when you started the contact with your own IT team or the vendor.

<!-- section: data-confidentiality | objectives: 5.3.1 -->
## Confidential, proprietary and personal data

Company policies (data classification, acceptable use, privacy) tell employees which data needs protection and how. The technician sees a lot of user data while fixing devices and must recognize it.

| Category | Definition | Examples |
| --- | --- | --- |
| **Confidential** | Information restricted to authorized people because disclosure would harm the company, its staff or its customers | Salaries, HR files, contracts, unpublished financial results, passwords and security settings |
| **Proprietary** | Information the company owns and that gives it a competitive advantage (the exam topics spell it "propriety") | Source code, product designs, formulas, pricing models, customer lists |
| **PII** (personally identifiable information) | Information that can distinguish or trace a person's identity, or that is linked or linkable to a person (NIST SP 800-122) | Name with date and place of birth, social security or passport number, biometric records; linked medical, educational, financial and employment information |

Handling rules a technician applies:

- **Need to know**: open only the files and mailboxes the ticket requires; ask the user before viewing their documents, and ask them to close confidential windows before a remote session.
- **Tickets and chats**: never write a password, a full card number or unnecessary personal details in a ticket; mask them.
- **Devices**: lock the screen when leaving (Windows logo key+L, Control+Command+Q on a Mac), keep a clean desk, follow the disposal procedure for drives and printouts.
- **Tools**: no company data on personal devices or in unapproved cloud or AI services.
- **Incidents**: report a suspected disclosure at once; laws such as the GDPR set deadlines for notifying the authorities, so delay matters.

> **Exam trap.** PII is not only a full identity record: a personal email address, a phone number or an employee ID linked to a name also identifies a person. When in doubt, handle the data as protected.

<!-- section: key-points -->
## Key points

- Phishing steals credentials or delivers malware; spam is unsolicited bulk mail; spoofing fakes a sender, caller, site or address; unauthorized access shows as lockouts, unexpected MFA prompts and unknown sign-ins.
- Basic investigation: gather facts, contain within your role (disconnect, leave powered on), escalate to security, document.
- Windows Security > Virus & threat protection: update, Quick scan, then Full, Custom or offline scan; check Protection history. macOS XProtect works automatically.
- Passwords: long (15 characters alone, 8 with MFA), unique, in a password manager, with MFA; no forced periodic change or composition rules.
- The help desk is a prime target: verify identity through the company procedure before any reset, whatever the caller's rank or urgency.
- Confidential (restricted), proprietary (owned, competitive value), PII (identifies a person): need to know, masking, lock screen, report exposures at once.
