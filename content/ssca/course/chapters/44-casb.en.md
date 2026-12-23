Employees adopt cloud applications faster than the IT team can approve them, and an approved application can still be used with a personal account. A **cloud access security broker** (CASB) shows which applications are in use, says how risky they are, then controls them. In Cisco Secure Access, the functions are spread over a report, application lists, rule options, profiles and connections to your SaaS tenants. Questions give a requirement and ask which function meets it, or why a control has no effect.

<!-- section: casb-functions | objectives: 4.4.1 -->
## Mapping requirements to functions

| Requirement | Function | Where it acts |
| --- | --- | --- |
| Find out which cloud applications people use | **App Discovery** report | Traffic already seen by Secure Access |
| Block an application or a whole category | Internet access rule with applications or an **application list** | On the traffic |
| Allow an application, but block uploads, downloads, posts or deletes | **Advanced application controls** in the rule | On the traffic, decrypted |
| Block every application of a category that is too risky or lacks a certification | **App risk profile** in the rule | On the traffic |
| Allow the company tenant of a SaaS application, not the others | **Tenant control profile** in the rule | On the traffic, decrypted |
| Find and block third-party applications that users connected to Microsoft 365 or Google | **Third-Party Apps** report | Through the tenant's API |
| Find malware in files already stored in a SaaS tenant | **Cloud Malware protection** | Through the tenant's API |
| Find sensitive data stored in a SaaS tenant | SaaS API DLP rule (chapter 43) | Through the tenant's API |

The last column separates two families. **Inline** functions act on traffic that crosses Secure Access: a device that connects directly to the internet escapes them. **API-based** functions connect to a tenant that you own and authorize. They see its files and authorizations whatever the network path, but nothing in a tenant that belongs to somebody else.

> **Exam trap.** A personal cloud storage account cannot be scanned through an API, because you are not its administrator. To stop company files from going there, use an inline control.

<!-- section: app-discovery | objectives: 4.4.1 -->
## Discovering applications

The **App Discovery** report lists the cloud applications found in the organization's traffic: DNS requests, web traffic through the secure web gateway, and firewall events. Two conditions apply:

- **Logging** must be enabled for the traffic.
- Data is processed **once a day**: a new application can take up to 24 hours to appear.

Byte counts (inbound, outbound, total) come from the web gateway: DNS protection alone gives requests, not volumes.

Each application has a **label**, the state of your review:

| Label | Meaning |
| --- | --- |
| **Unreviewed** | Nobody has set a label. An application cannot return to this state |
| **Under Audit** | Review in progress |
| **Approved** | May be used |
| **Not Approved** | Should not be used |

Review: open the unreviewed applications, filter on **High** and **Very High** risk, sort by DNS requests, then examine and label the first ones.

```text
App Discovery (label: Unreviewed)
Application     Category       Weighted Risk  Identities  DNS Requests  Outbound Traffic
StorageApp-X    Cloud Storage  Very High      42          18,300        96 GB
NoteTaker-Y     Collaboration  Medium         310         25,100        1 GB
QuizGame-Z      Games          High           3           40            0 GB
```

Start with the first line: very high risk and a large outbound volume suggest that files are leaving. The third application is risky but hardly used.

The details page adds how the risk was calculated and the **security attributes**, such as compliance (GDPR, HIPAA, FedRAMP).

> **Exam trap.** A label blocks nothing by itself. An application labeled **Not Approved** stays reachable until a rule blocks it, directly, through an application list, or through an app risk profile that uses the label.

<!-- section: risk-score | objectives: 4.4.1 -->
## Reading and changing the risk score

The score has five values, from **Very Low** to **Very High**:

| Score | Origin |
| --- | --- |
| **Weighted** | Calculated from the business risk, the usage risk, the vendor's compliance and, if available, the community risk |
| **Custom** | Set by your administrator; it replaces the weighted score |
| **Community** | The median of the custom scores set by all customers |

Like the label, a changed score does not block or allow anything unless a rule uses it.

<!-- section: control-apps | objectives: 4.4.1 -->
## Controlling applications in a rule

An **internet access rule** (logic: chapter 34) accepts individual applications, whole categories, or an **application list** that several rules can share. When a new application joins a category, configurations that contain the **whole category** receive it automatically.

From the App Discovery report, **Control this app** adds an application to application lists. Only the lists that a rule already uses are offered. An application without a control link cannot be blocked this way.

Secure Access inspects 3 to 10 packets before it identifies an application: a few packets can pass even with a Block rule.

**Advanced application controls** keep the application open and block activities:

- **Upload**, **Download**, **Post/Share** and **Delete**, depending on the application.
- They appear only if the destinations name an application that supports them, individually or in an application list. A whole category is not enough.
- They work only in a rule whose action is **Allow**, not with **Block**, **Warn** or **Isolate**.
- **Decryption** must be enabled in the rule's security profile, the site must not be on its Do Not Decrypt list, and its domain must not bypass the web proxy (chapter 42).
- The user sees an error in the application, not a block page.

```text
Order  Action  Source       Destination                     Options
1      Allow   Marketing    WeTransfer                      -
2      Allow   Any          Dropbox, Google Drive           Block: Upload
3      Block   Any          Cloud Storage, P2P (categories) Block page
```

Everybody can open files in Dropbox and Google Drive but cannot add any. Other cloud storage and P2P applications are blocked, except WeTransfer for Marketing. With rule 3 first, rules 1 and 2 would never apply.

> **Exam trap.** "Users must read files in the application but must not send any" is not a **Block** rule with upload controls. It is an **Allow** rule with uploads blocked, and decryption.

<!-- section: app-risk-profile | objectives: 4.4.1 -->
## App risk profiles

An application list names applications. An **app risk profile** describes them, so that a rule follows their characteristics. It combines these criteria, joined by **And** or **Or**:

| Criterion | Examples |
| --- | --- |
| **Label Status** | Not Approved, Under Audit |
| **Application Risk Score** | High, Very High |
| **Business Risk Factors** | Usage type, web reputation, financial viability, data storage |
| **Attribute categories** | Compliance, vulnerabilities, data security, email authenticity, access control, auditability |

In the internet access rule, the **App Risk Profile** option appears only when the destination is **Any Internet Destination** or includes an internet application. The profile **restricts** the rule's destinations to the applications that match it, and the page lists them.

```text
App risk profile "Risky storage"        Rule
Logic operator:  Or                     Action:       Block
Label Status:    Not Approved           Destination:  Cloud Storage (category)
Risk Score:      High, Very High        App risk profile: Risky storage
```

A cloud storage application with a Low score but labeled **Not Approved** is blocked: with **Or**, one condition is enough. With **And**, it would not match this rule.

The result is **dynamic**. When an application obtains a certification, or when you change its label or custom score, it can leave the profile, and the rule stops blocking it.

> **Exam trap.** "Applications blocked last week are open today, and nobody changed the policy." Look at the label, the custom score and the attributes of these applications, not only at the rules.

<!-- section: tenant-controls | objectives: 4.4.1 -->
## Tenant controls

Many SaaS applications use the same domains for all their customers. A rule that allows Microsoft 365 therefore allows every Microsoft 365 tenant, including one that an employee created to take files away. A **tenant control profile** limits users to the tenants you name:

| Application | Identifier in the profile |
| --- | --- |
| Microsoft 365, version 1 | Tenant domain or ID; optional directory ID |
| Microsoft 365, version 2 | Tenant ID and policy GUID |
| Google Workspace | Domains |
| Slack | Workspace ID, and requester ID for some editions |
| Dropbox | Team name and team ID |
| ChatGPT | Workspace ID |
| GitHub | Enterprise ID, for an enterprise with managed users |
| YouTube | Channels and, optionally, categories |

**How it works.** Microsoft documents its mechanism, tenant restrictions: a proxy adds an HTTP header to the sign-in requests, with the permitted tenants (version 1) or the reference of a policy managed in Microsoft Entra (version 2). Microsoft then refuses the sign-in to other tenants. Consequences:

- The traffic must cross the web gateway, with **decryption** enabled in the rule's security profile. Microsoft 365 Compatibility does not disturb the control: the Microsoft sign-in domains are still decrypted.
- The **provider** refuses, not Secure Access. In Activity Search, a tenant control event is therefore shown as **Allowed**.

The profile is selected in the security controls of an internet access rule. A rule without a specific profile uses the default **Global Tenant Controls** profile.

**Personal accounts.** Restricting Microsoft 365 tenants does not stop consumer accounts such as Outlook.com. Version 1 has a separate toggle, **Block Personal Microsoft 365 accounts**. For Google, control exists only at the level of the domain, not of individual Gmail accounts.

**Partners and guests.** Microsoft refuses every tenant that is not in the profile, even one where your users are invited as guests: add the partner's tenant to the permitted ones.

**YouTube.** A direct link to a video that is not permitted opens the block page. A click on a suggested video gives only an error in the player.

> **Exam trap.** For "company tenant yes, other tenants no", neither an application block nor a domain list works: both tenants share the same domains. Use a tenant control profile with decryption.

<!-- section: connected-tenants | objectives: 4.4.1 -->
## Functions that connect to your tenants

These functions start with the same step: a full administrator **authorizes** the tenant in Secure Access, through the platform's own sign-in page. No traffic has to be redirected. For Microsoft 365, the account must be a licensed Global Admin and audit logging must be enabled. An application cannot be added to an authorized Microsoft 365 tenant: revoke the authorization, then authorize all the applications together.

**Third-party applications.** With one consent (OAuth), a user can give an external application access to protected resources, such as files. The **Third-Party Apps** report covers Microsoft 365 and Google Drive and shows:

| Column | Meaning |
| --- | --- |
| **Access Scope** | The permissions granted |
| **Authorization Risk** | Low, Medium or High, calculated from these permissions |
| **App Risk** | The risk score of the application |
| **Status** | Allowed, Blocked, Failed to Block, In progress |

**Block** overrides existing authorizations and prevents new ones. Google does not allow a permanent block through its API: Secure Access looks for new authorizations every 7 minutes. After a **Failed to Block** status, retry, then check the authentication of the tenant.

**Cloud Malware protection** scans files in platforms such as Microsoft 365, Google, Box, Dropbox, Slack, Webex, Salesforce, AWS S3 and Azure Storage:

- New and changed files are scanned as soon as the tenant is authorized. Existing files are scanned in a second phase, which starts a week later.
- **Monitor** exists for every platform. **Quarantine** exists for Microsoft 365, Google, Box, Dropbox, ServiceNow and Salesforce; in the storage platforms, it moves the file to a folder of the administrator who authorized the tenant and removes the collaborators. **Delete** exists for Webex and Slack.
- In Outlook, only the primary inbox is covered, with **Monitor** only.

> **Exam trap.** The web gateway scans a file while a user transfers it. It does not see a malicious file that a partner placed directly in a shared folder. Cloud Malware protection does.

<!-- section: troubleshooting | objectives: 4.4.1 -->
## When a control has no effect

| Symptom | Check |
| --- | --- |
| A new application is not in App Discovery | Wait up to 24 hours; logging; the traffic crosses Secure Access |
| Uploads still work | Action **Allow**; decryption; Do Not Decrypt list; proxy bypass; a higher rule matches first |
| Users sign in to another tenant | Decryption; tenant control profile of the matching rule |
| Tenant controls block, but the log says Allowed | Normal: the provider refuses |
| The App Risk Profile option is missing | The destination contains no internet application |
| The advanced controls are missing | No named application that supports them in the destinations |
| A blocked third-party application comes back in Google | Normal between two scans; block it in the Google administration for a permanent effect |

<!-- section: key-points -->
## Key points

- CASB in Secure Access = App Discovery, application rules, app risk profiles, tenant controls, and API connections (Third-Party Apps, Cloud Malware protection, SaaS API DLP).
- Inline functions need the traffic; API functions need an authorized tenant that you own.
- Labels and risk scores inform. Only a rule blocks.
- Advanced application controls: **Allow** action and decryption; the error appears inside the application, without a block page.
- An app risk profile narrows the destinations of a rule by label, score, business risk and attributes; its effect changes with the applications.
- Tenant controls separate the company tenant from others on shared domains. They need decryption, the provider refuses the sign-in, and events are logged as **Allowed**.
- Third-party applications hold OAuth permissions: review their scope and risk.
