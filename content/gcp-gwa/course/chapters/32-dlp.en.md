Data loss prevention (DLP) rules, called **data protection rules** in the Admin console, scan content as users share or send it and apply an action when sensitive data is found: block, warn, quarantine, restrict, label or just log. One rule can cover several services, but each service supports different triggers and actions, and the exam tests those differences. This chapter covers the supported services, how a rule is built (detectors, conditions, scope), how it is applied per service, and how users are notified.

<!-- section: dlp-services | objectives: 3.2.1 -->
## Services that support DLP and their capabilities

**Editions**: data protection rules for Drive, Gmail and Chat are available in Frontline Standard and Plus, Enterprise Standard and Plus, and Education Fundamentals, Standard and Plus (Drive also in Enterprise Essentials Plus). Business editions do not include them: a Business edition can still use Gmail **content compliance** rules (chapter 21). DLP for Chrome needs the Chrome Enterprise Premium add-on.

| Service | Triggers | Actions | What is scanned |
| --- | --- | --- | --- |
| Drive | File created, modified or shared (files owned by users in scope, and shared drives) | Block external sharing, Warn on external sharing, Disable download/print/copy, Apply classification labels, Audit only | Google Docs, Sheets, Slides, Forms (file uploads, questions), Vids; common document, image (with OCR), archive and code files; title, body, suggested edits, file name/extension/type, labels |
| Gmail | Message sent, Message received | Sent: Block, Warn, Quarantine, Audit only, Apply classification labels, Add custom note (header/footer). Received: Audit only and Apply classification labels only | Subject, body, headers, attachments (documents, archives, images with OCR) |
| Chat | Message sent, File uploaded | Block message, Warn users, Audit only | Message text and uploaded files (OCR for images) |

The rule builder also lists **Calendar** (event created or modified) and **Chrome** (user actions such as uploads, with Chrome Enterprise Premium); the exam guide focuses on Gmail, Drive and Chat.

Behavior differences that drive exam answers:

- **Drive rules follow the file owner.** The owner's OU or group decides which rules apply, not the person opening or receiving the file. For shared drives, the shared drive's OU decides.
- **Drive scans existing files too.** Creating or changing a rule rescans the latest revision of existing files; scans can take hours to a day or more.
- **Gmail received mail** can only be logged or labeled, never blocked by DLP. To reject inbound content, use Gmail compliance settings.
- **Gmail DLP runs before content compliance and routing.** If DLP does not block or quarantine, compliance and routing rules then apply.
- **Chat**: **incoming messages** from other organizations and **linked content** are not scanned (a Drive file linked in a message is governed only by **Drive** rules on that file); messages in 1:1 chats, group chats and spaces are scanned even with history off. Chat rules target conversation scopes: externally owned spaces, spaces with guest access, spaces, group chats and 1:1 chats.
- **Gmail**: files inserted from Drive are governed by Drive rules; password-protected files are not scanned (use attachment compliance to handle encrypted attachments).
- **Not scanned in Drive**: comments, Sites content, password-protected files, audio and video.

| Requirement | Service and action |
| --- | --- |
| Stop employees from sharing files containing credit card numbers outside the company | Drive rule, Block external sharing |
| Let users share sensitive files externally but make them confirm, and log it | Drive rule, Warn on external sharing |
| Contractors may view salary sheets but must not download or print them | Drive rule, Disable download, print and copy |
| Outgoing mail with patient identifiers must be reviewed by compliance before leaving | Gmail rule, Message sent, Quarantine |
| Track (without interrupting) inbound mail that contains passport numbers | Gmail rule, Message received, Audit only |
| Prevent pasting national ID numbers into Chat spaces with external members | Chat rule on the matching conversation scope (for example externally owned spaces or spaces with guest access), Block message |

> **Exam trap.** Quarantine is a Gmail DLP action for **outgoing** mail; Drive has no quarantine and Chat only blocks, warns or audits. For inbound mail, DLP can only audit or label.

<!-- section: dlp-detectors | objectives: 3.2.2 -->
## Content detectors, conditions and actions

Rules are created under **Rules** in the Admin console (Create rule > Data protection, or from **Rules > Templates**: predefined rules for financial, health or personal data you can use as-is or customize). Privileges: **View DLP rule** and **Manage DLP rule**.

The rule wizard:

1. Name and description.
2. **Apps and triggers** (Drive, Gmail, Chat, Calendar, Chrome).
3. **Scope**: entire organization, or OUs and groups to include or exclude (a group overrides a conflicting OU).
4. **Conditions** (content to detect).
5. **Actions** (per service) and optional **alerting**: incident severity Low, Medium or High (DLP incident dashboard), Alert center notification to super admins or specific addresses.
6. **Status**: Active (enforced right away) or Inactive (saved, no effect; activate later under Security > Access and data control > Data protection > Manage rules).

Changes apply within 24 hours, usually sooner.

**Content types** a condition can target (Drive): all content, body, title, suggested edits, file name, file extension, file type, classification label, file encryption status. Gmail adds subject, headers and attachments.

**Match types**

| Match type | Use |
| --- | --- |
| Matches predefined data type | Google's predefined detectors: credit card numbers, U.S. Social Security numbers, passport numbers, email addresses, IBAN and many country-specific identifiers |
| Contains text string / contains word | Exact words or project code names |
| Matches regular expression | Your own formats, such as employee IDs |
| Matches words from word list | A list of terms (for example confidential project names) |

**Refinements to limit false positives**

- **Likelihood threshold** for predefined types (for example High).
- **Minimum unique matches** and **minimum match count** (for example, block only when at least 5 different card numbers appear).
- **Proximity**: match only near a keyword or pattern, defined in a custom content detector.
- Combine conditions with **AND, OR, NOT** (nested).
- **OCR** (turned on per app) extends scanning to images and images in PDFs, best effort.

**Custom content detectors** (regex, word list) are created once and reused in several rules; changing a detector used by a Drive rule triggers a rescan.

A rule with **no condition** applies to all content of its trigger (all shared or modified Drive files, all sent Chat messages).

```text
Example regular expression for an internal employee ID such as EMP-104522:
\bEMP-\d{6}\b
```

**Conflicting rules**: when several rules match, the **stricter action wins**: in Gmail Block > Quarantine > Warn; in Chat Block > Warn > Audit only; in Drive a block overrides a warning. In Gmail, content changes rank below delivery actions, and rules with the same action apply in alphabetical order of the rule resource name. Gmail footers from several matching rules are all added.

| Requirement | Design |
| --- | --- |
| Too many false positives on credit card numbers in Drive | Raise the likelihood threshold and set a minimum match count |
| Detect an internal format no predefined type covers | Custom regex detector |
| Catch a list of 40 confidential project code names | Word list detector |
| Detect a document only when "SSN" appears near a 9-digit number | Proximity condition with a custom detector |
| Test a new rule's impact without disturbing users | Audit only action, then review the rule log events; or keep it Inactive while reviewing |

> **Exam trap.** A rule created as Inactive has no effect at all. To measure impact without blocking, create it **Active with Audit only**, then review the Rule log events and the DLP incident dashboard.

<!-- section: dlp-apply | objectives: 3.2.3 -->
## Applying rules to specific services and users

**Scope and service choice**

- One rule can include several apps when the condition and intent are the same (for example "credit card numbers" for Drive, Gmail and Chat), but the actions are chosen **per app**.
- Scope by **OU and group**: include the departments that handle the data, exclude a team that legitimately processes it (for example Payroll).
- Drive scope is evaluated on the **file owner** and on the shared drive's OU: to protect a shared drive's content, put the shared drive in an OU in scope.
- Gmail: rules apply to **group mail** only when the rule scope is the entire organization; outgoing group mail is scanned only for external delivery and supports only Block.
- Drive rules can add **Context-Aware Access** conditions (for example disable download only from unmanaged devices), and Block sharing rules can add sharing conditions.

**Where the result shows up**

| Need | Tool |
| --- | --- |
| Review matches and actions | Rule log events (Reporting > Audit and investigation) and the security investigation tool |
| Triage by severity | DLP incident dashboard (severity set in the rule) |
| Be notified when a rule fires | Alert center notification in the rule |

| Requirement | Answer |
| --- | --- |
| HR may email payslips externally, nobody else may | Gmail rule on sent messages, scope entire organization minus the HR group (or OU) |
| Block external sharing of financial files, but only for the Finance OU's own files | Drive rule scoped to the Finance OU (owners) |
| A file owned by Sales, edited by Finance, contains card numbers | The Sales owner's rules apply, not Finance's |
| Same detector across Drive, Gmail and Chat with different actions | One rule with three apps: Drive block, Gmail quarantine, Chat warn |

> **Exam trap.** Moving the *editor* of a file into the restricted OU does nothing: Drive DLP looks at the file **owner** (or the shared drive). Move the owner, transfer ownership, or move the shared drive.

<!-- section: dlp-notifications | objectives: 3.2.4 -->
## Customizing DLP notification messages

Users see a message when a rule blocks, warns or quarantines. For Gmail and Chat, admins can add **custom text** to the default message to explain the policy and the next step.

| Service | Where the custom message appears |
| --- | --- |
| Gmail | Block, Warn and Quarantine alerts shown in Gmail web and mobile during compose (synchronous scan); for asynchronous block or quarantine, the sender receives a non-delivery report with the message |
| Chat | Block message ("Your message couldn't be sent") and Warn ("Check your message") dialogs, with your custom text |
| Drive | Warning shown when the user tries to share externally (cancel or share anyway) |

Gmail behavior details:

- Synchronous scanning (Gmail web and mobile) shows the warning or block before sending; a later asynchronous scan can still block a message that showed no dialog.
- Mail sent through third-party apps over SMTP is scanned asynchronously: **Warn behaves like Block**, and senders learn it from an NDR.
- The **Add custom note** action inserts a custom header or footer in matching messages, for example "Contains personal data: do not forward".

Good custom messages state what was detected (without repeating the data), why it matters, and who to contact or which approved channel to use (for example "Use the secure portal to send customer card data. Questions: the privacy team").

| Requirement | Answer |
| --- | --- |
| Users blocked in Chat must be told to use the approved file transfer tool | Custom message on the Chat rule's Block action |
| Senders whose mail is quarantined must be told compliance will review it | Custom message on the Gmail Quarantine action |
| Every outgoing message with health data must carry a confidentiality notice | Gmail rule with Add custom note (footer) |

> **Exam tip.** Notification text belongs to the rule's action; alerts to admins belong to the rule's alerting step (severity and Alert center). A stem that asks to inform **users** points to the custom message, one that asks to inform **admins** points to alerting.

<!-- section: key-points -->
## Key points

- DLP (data protection rules) covers Drive, Gmail, Chat (and Calendar, Chrome with Chrome Enterprise Premium), in Enterprise, Frontline and Education editions; Business editions use content compliance instead.
- Drive: block or warn on external sharing, disable download/print/copy, label, audit; rules follow the file owner or shared drive; existing files are rescanned.
- Gmail: sent mail can be blocked, warned, quarantined, labeled, footered or audited; received mail only audited or labeled; DLP runs before content compliance.
- Chat: block, warn, audit on sent messages and uploaded files; inbound external messages and linked content are not scanned.
- Conditions: predefined types, text, regex, word lists, with likelihood, match counts, proximity, AND/OR/NOT and OCR. Stricter action wins.
- Custom user messages on Block, Warn and Quarantine; admin alerts via severity and Alert center. Rules take up to 24 hours.
