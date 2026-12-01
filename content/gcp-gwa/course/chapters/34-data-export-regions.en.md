Getting data out of Google Workspace and deciding where it lives are two different jobs with different tools. Users export their own data with Google Takeout, which the admin allows or blocks; a super admin exports the whole organization with the Data Export tool; data regions pin covered data at rest to the United States or Europe; and the legal and compliance page is where a super admin accepts the contractual terms that regulations such as GDPR or HIPAA require. The exam asks which tool fits a scenario, who may run it, and which edition unlocks it.

<!-- section: takeout | objectives: 3.4.1 -->
## Managing Google Takeout for users

**Google Takeout** lets a user download a copy of the data in their own account. For a managed account the admin decides whether that is allowed.

**Where:** Admin console > **Data** > **Data import & export** > **Google Takeout**. The admin needs the **Service Settings** privilege.

The page has two independent controls:

| Control | Services it covers | Granularity |
| --- | --- | --- |
| **Shared Takeout control** ("Data export permission") | Most services, such as Drive, Gmail, Calendar and Contacts | One setting for all of them: you can't allow Takeout for Gmail but block it for Drive |
| **Individual Takeout control** | Blogger, Google Books, Google Maps, Google Pay, Google Photos, Google Play, Google Play Console, Location History, YouTube | One setting per service |

| Scope and behavior | Fact |
| --- | --- |
| Default, Google Workspace editions | Both controls **Allowed** |
| Default, Workspace for Education K-12 | Shared control **Not allowed**, individual control Allowed |
| Shared control scope | Top-level organizational unit, then override per child OU (or **Inherit**); a configuration group can be allowed or unset |
| Individual control scope | Per OU (select the services) or per configuration group; when several groups apply, you set their priority |
| Groups usable | Groups created in the Admin console, Groups for Business, the Directory API or GCDS; groups created in Google Groups can't be used |
| Propagation | Up to 24 hours |
| Suspended users | Can't use Takeout |
| Scheduled exports already set up by a user | Continue after you disallow Takeout; only the user can cancel them |
| Auditing | Exports in **Takeout log events**; setting changes in **Admin log events** |

In Education editions, admins can also let users (for example graduating students) transfer a copy of their Gmail and Drive data to another Google Account.

> **Exam trap.** Takeout is the **user's** self-service export of their own account. If the requirement is "a departing employee must not be able to download a copy of their mailbox and files", block the shared Takeout control for that OU or group; if the requirement is "export all company data", the answer is the Data Export tool, not Takeout.

> **Exam tip.** "Allow YouTube history export but block Gmail and Drive export" is possible because YouTube has an individual control. "Allow Gmail export but block Drive export" is not, because both sit behind the single shared control.

<!-- section: data-export | objectives: 3.4.2 -->
## Exporting the organization's data with the Data Export tool

The **Data Export tool** (Admin console > **Data** > **Data import & export** > **Data export**) produces a copy of the organization's data in a **Google Cloud Storage bucket**. Typical uses: archiving before canceling a subscription, moving to another platform, or a one-off backup.

**Prerequisites for the admin who starts the export:**

| Requirement | Detail |
| --- | --- |
| Role | **Super administrator** of Google Workspace or Cloud Identity |
| Account age | At least **30 days** old, unless the organization itself was created less than 30 days ago |
| 2-Step Verification | Turned on for the admin who starts the export |
| Access to the result | Google Cloud turned on for the admin accounts that will open the exported data |
| Subscription | Core service data needs an active Workspace subscription (a canceled or suspended one excludes it) |
| Large or regulated organizations | More than 1,000 users or FedRAMP authorization: contact Google Workspace support first |

**Scope.** A full export of the entire organization, including shared drives, is available in all editions. Exporting only **specific users** is not part of the standard flow: Google's Data Export page directs Assured Controls customers and advanced editions (such as Enterprise Plus and Education Plus) to a separate article for that option, where available.

**Timing and life cycle:**

| Stage | Fact |
| --- | --- |
| Earliest availability | 48 hours after the export starts |
| Typical duration | About 72 hours; up to 14 days for large organizations |
| Notifications | All super admins get an email when the export is pending and when it completes |
| Canceling | Not possible from the console once started; contact support |
| Starting admin loses super admin rights | The export may be canceled |
| Default destination | A temporary Google-provided bucket (United States, Europe or no preference) |
| Retention in the Google-provided bucket | Deleted automatically **60 days** after the export began (packets can be deleted at different times) |
| Own bucket | Assured Controls and Assured Controls Plus customers can export to their own bucket and keep the data as long as they want |

**What is included:** data from Calendar, Chat, Chrome, Classroom, Contacts, Drive, Gmail, Groups, Keep, Tasks, Voice, Gemini and other listed services; customer-owned data such as shared drive content, Gmail admin quarantine messages and Chat space messages; Vault-retained data if you have Vault licenses. Licensed, suspended, archived and Vault Former Employee accounts are exported.

**What is excluded:** accounts created in the 24 hours before the export starts, and deleted data unless Vault retained or held it.

> **Exam trap.** The Data Export tool is not an eDiscovery tool. To export the mail of three custodians for a lawsuit, use **Vault** search and export; to copy everything the company owns before leaving Workspace, use **Data Export**; to let one user download their own data, use **Takeout**.

> **Exam tip.** "The super admin can't start an export" scenarios usually turn on one prerequisite: the admin account is younger than 30 days, or 2SV isn't turned on for it.

<!-- section: data-regions | objectives: 3.4.3 -->
## Choosing a geographic location for your data

A **data regions policy** stores covered Google Workspace data **at rest** in a chosen geography.

**Where:** Admin console > **Data** > **Compliance** > **Data regions**.

| Option | Meaning |
| --- | --- |
| **No preference** | Google stores data wherever it chooses (the default) |
| **United States** | Covered data at rest stored in the US |
| **Europe** | Covered data at rest stored in Europe |

**Edition gates:**

| Capability | Editions |
| --- | --- |
| Data regions policy (data at rest) | Frontline Starter, Standard and Plus; Business Standard and Plus; Enterprise Standard and Plus; Education Standard and Plus; Enterprise Essentials Plus |
| Different regions per **OU or configuration group** | Frontline Plus, Education Standard and Plus, Enterprise Plus, Enterprise Essentials Plus |
| **Data processing** in the selected region | Frontline Plus, Enterprise Plus, Enterprise Essentials Plus |
| Data regions status report | Frontline Plus or Enterprise Plus, updated 24 to 48 hours after a change |
| Advanced report with processing by region and application | **Assured Controls** customers |

Users without a supported license are **not covered**, even if their OU has a policy.

**Setting it per population:**

1. (If you need several regions) put users in OUs by department, or in configuration groups for cross-department populations. **Groups override OUs.**
2. Data > Compliance > Data regions, select the OU or group.
3. Under **Region**, choose **Data at rest** and the region; save.
4. (Enterprise Plus) under **Data processing**, check the box to also process data in that region.
5. Use **Override** on a child OU, **Inherit** to restore the parent value, or **Unset** for a group.

**Trade-offs** the exam likes:

| Statement | True or false |
| --- | --- |
| A region improves performance for users in that region | False: data regions don't improve performance or network access |
| Users outside the region may see more latency | True, especially for real-time co-editing, sharing outside the region and travel |
| Turning on data processing can make some advanced features unavailable | True |
| A direct message between users in different regions is stored in one region only | False: it's stored in both |

> **Exam trap.** A policy of "Europe" for an OU does nothing for users who don't have an eligible license. If only some users are covered by a contractual commitment, give those users an eligible edition and put them in the OU or group that carries the policy.

> **Exam tip.** "Store EU employees' data in Europe and US employees' data in the US" requires per-OU or per-group policies, so Enterprise Plus (or Frontline Plus, Education Standard/Plus, Enterprise Essentials Plus). "Keep the data processed in Europe as well" points to Enterprise Plus (or Frontline Plus, Enterprise Essentials Plus) with the data processing option. With a region other than No preference, the alert center's User-reported phishing alert might not trigger.

<!-- section: legal-compliance | objectives: 3.4.4 -->
## Configuring legal and compliance settings

Contractual commitments that regulations require are accepted in the Admin console, by a **super administrator**, at **Account** > **Account settings** > **Legal and compliance** > **Security and Privacy Additional Terms**.

| Requirement | Setting | Notes |
| --- | --- | --- |
| GDPR, UK GDPR, Swiss FDPA: Google acting as data processor | **Cloud Data Processing Addendum (CDPA)**, formerly the Data Processing Amendment: Review and Accept | Opting in is harmless if your agreement already includes it |
| Billing address outside EMEA but subject to EU/UK GDPR or Swiss FDPA | **Indicate that EU Data Protection Law applies to you** > Certify if Applicable, then identify your **supervisory authority** | Can be uncertified later |
| Data protection officer or EU/UK representative | Register the DPO or local privacy representative contact | Separate guide linked from the same page |
| HIPAA (US healthcare: protected health information) | **HIPAA Business Associate Amendment (BAA)**: Review and Accept, answering the questions that confirm you are a covered entity | Only an administrator can accept; not legacy free edition users |
| Data location commitment | **Data regions** policy (previous section) | Edition-gated |
| Retention or preservation of records (for example financial-services record keeping) | **Vault** retention rules and holds | Chapter on Vault |
| Prevent leakage of regulated data (card numbers, health identifiers) | **DLP rules** | Chapter on DLP |

Accepting the BAA does not make the configuration compliant by itself: the organization must use only the services the BAA covers for protected health information and restrict the others (for example turn off additional Google services that aren't covered for the users who handle PHI).

Google also publishes compliance guides for other frameworks (CJIS, FedRAMP, IL4, FINRA). Workspace editions offer **Assured Controls** (an add-on for the highest Enterprise edition) for customers who must control where data is stored and processed and which Google staff can access it.

> **Exam trap.** The CDPA and the HIPAA BAA are accepted in **Account settings > Legal and compliance**, not under Security or Data > Compliance. And only a **super admin** can accept them: a delegated admin with every service privilege still can't.

> **Exam tip.** Map the regulation to the control: HIPAA → BAA plus limiting services to covered ones; GDPR → CDPA (and the EU certification if billed outside EMEA); data residency → data regions; record keeping → Vault; leakage prevention → DLP.

<!-- section: key-points -->
## Key points

- **Takeout**: user self-export. Data > Data import & export > Google Takeout. One **shared** control for Gmail, Drive, Calendar, Contacts and most services; **individual** controls for Blogger, Books, Maps, Pay, Photos, Play, Play Console, Location History, YouTube. Allowed by default except K-12 Education (shared control off). Up to 24 hours to apply; existing scheduled exports keep running.
- **Data Export**: whole-organization export to a Cloud Storage bucket. Super admin, account at least 30 days old, 2SV on. Ready no sooner than 48 hours, typically 72 hours, up to 14 days. Google-provided bucket deleted after 60 days. Can't be canceled from the console. Specific-user exports only in advanced editions.
- **Data regions**: US, Europe or no preference for data at rest; Data > Compliance > Data regions. Per OU or group only in Frontline Plus, Enterprise Plus, Education Standard/Plus and Enterprise Essentials Plus; data processing in region needs Frontline Plus, Enterprise Plus or Enterprise Essentials Plus. Unlicensed users aren't covered; no performance gain.
- **Legal and compliance**: Account > Account settings > Legal and compliance, super admin only. CDPA for GDPR, HIPAA BAA for healthcare, EU certification and supervisory authority when billed outside EMEA.
