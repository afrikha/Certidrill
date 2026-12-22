Cisco's exam topics call it "Data Loss Protection"; the product and its documentation say **data loss prevention** (DLP). In Secure Access it is one policy that holds several types of rules, and the work consists of matching a requirement to a rule type, describing the sensitive data precisely, and choosing an action that stops the leak without stopping the business. This chapter configures data classifications, real-time rules and SaaS API rules, then shows how to tune and troubleshoot them. Decryption, on which inline inspection depends, is configured in chapter 42, AI Guardrails rules in chapter 33, and DLP for private applications is introduced in chapter 32.

<!-- section: dlp-rule-choice | objectives: 4.3.1 -->
## Choosing the rule type

Ask where the data is when the control must act.

| Situation | Rule type | Depends on |
| --- | --- | --- |
| A user uploads a file or fills in a web form | **Real Time** | Traffic through the gateway, decrypted |
| A user downloads from a supported application or a private resource | **Real Time**, direction Download | The same; for a private resource, its certificate and global decryption |
| A user copies a file to a USB drive, prints it or pastes it into an application | **Real Time** with endpoint channels | The Endpoint DLP module on the computer |
| A file is already in a cloud tenant of the organization, or its sharing changes | **SaaS API** | An authorized tenant; no traffic through Secure Access |
| You need an inventory of a tenant before writing rules | **Discovery scan** (on demand, not a rule) | An authorized tenant |
| Sensitive data in prompts to generative AI, or in the answers | **AI Guardrails** | Decryption (chapter 33) |
| Outgoing cloud email | **Email** | The integration with Secure Email Threat Defense |

Violations of all rule types are listed in the **Data Loss Prevention Report**, in one Events view; a Discovery tab shows the files found by scans. The **Event Actor**, whose operation caused the violation, can be different from the **File Owner**.

> **Exam trap.** An unmanaged computer at home shares a file from the company's OneDrive with an outsider. No traffic crosses Secure Access, so no Real Time rule can act. The SaaS API rule acts in the tenant, whatever device was used.

<!-- section: build-classification | objectives: 4.3.1 -->
## Describing the data: identifiers and classifications

A rule selects **data classifications**; a classification combines **data identifiers**.

| Identifier | Recognizes | Requirement in the stem |
| --- | --- | --- |
| Built-in | Formats and terms of common personal, financial and health data | "Any payment card number" |
| Machine learning | Types of documents, learned from examples | "Resumes, whatever their layout" |
| Custom | Your terms and patterns | "Our project code names" |
| **Exact Data Match** (EDM) | Records of your own database | "The account numbers of our customers, not others" |
| **Indexed Document Match** (IDM) | Text of your own documents, whole or partial | "Copies or extracts of this contract" |

**Building the classification.** In a group, included identifiers are combined with:

- **OR**: one match is enough, which widens detection;
- **AND**: every identifier must match, which reduces false positives.

Then add **exclusions**, for example a test card number used in your documentation. An identifier that is both included and excluded is excluded. An exclusion removes the matched content, not the whole document.

**Thresholds.** The **Threshold** of an identifier counts all occurrences, the **Unique Threshold** counts different values: a number repeated ten times counts for ten or for one. With proximity keywords, the threshold must be reached **and** at least one occurrence must be near a keyword.

**EDM, in order:**

1. Create the identifier from a small CSV file with **sample data only**, and choose the type of each field.
2. Choose the **primary field**, which must be present, and the number of **secondary fields** that must be found within 10 terms of it.
3. Download the DLP indexer and note the EDM ID.
4. Create an API key with the DLP Indexer scope and read/write permission.
5. Run the indexer on your own system, on the real file. Only hash fingerprints are sent.
6. The status goes from **Data Not Indexed** to **Data Indexed**: add the identifier to a classification, then the classification to a rule.

The field types, the primary field and the matching conditions are locked once the data is indexed. The names and the order of the fields must be the same in the sample and in the real file. When the records change, run the indexer again with the same EDM ID.

**IDM** uses the same indexer on documents. You choose the part of the scanned document that must match:

| Level | Match required |
| --- | --- |
| High | 80 % or more |
| Medium | 60 % or more |
| Low | 20 % or more |

Running the indexer again on an existing IDM **replaces** the previous index, so give it the old and the new paths together. In monitor mode, the indexer runs in the background, looks for changes every ten minutes and updates the index.

> **Exam trap.** The EDM identifier cannot be added to the classification. Its status is still Data Not Indexed: the template exists, but the indexer has not processed the real records.

<!-- section: real-time-config | objectives: 4.3.1 -->
## Configuring a Real Time rule

**Prerequisite.** Decryption must be enabled on the default access rule, or on at least one access rule for the **same identities** as the DLP rule. A Real Time rule needs at least one criterion among data classification, file label, file size and file type.

| Step | Choice | Point to remember |
| --- | --- | --- |
| Severity | Importance of the event | It reflects the risk; the action is a separate choice |
| Where to search | Content (default), file name, or either | Only content includes text extracted from images |
| Files | Labels, size, included or excluded types | Label names are case-sensitive; use the name, not the display name. Size alone applies whatever the content |
| Identities | The sources the rule applies to | Endpoint channels accept Active Directory users and groups only |
| Destinations to include | All destinations, or selected lists, applications, private resources, endpoint channels | All destinations does not include the endpoint channels |
| Destinations to exclude | Lists, applications, private resources | An exclusion always overrides an inclusion |
| Action | Monitor or Block | For endpoint channels, the user can be allowed to override with a justification |
| Notifications | Pop-up and email | Allowing an override makes the pop-up mandatory. No email for a network or tunnel identity: only its IP address is known |

With **All destinations**, choose what is scanned:

- **File uploads and form data** of every site: widest coverage, and Cisco warns of excessive false positives.
- File uploads and form data of **vetted applications** only: narrower and more precise.

For an application, the direction is Upload, Download or both; some applications do not support all three.

```text
Field                  Rule A                          Rule B
Classification         Payment data (AND, 2 ident.)    Customer records (EDM)
Search in              Content                         Content
Identities             All users                       Support team
Destinations included  All, vetted applications        Personal cloud storage
Destinations excluded  payments.example.com            -
Action                 Monitor                         Block
```

Rule A measures: it reports possible card data everywhere except on the payment site. Rule B is precise enough to block, because it recognizes only records of the company.

**Endpoint channels.** The global settings of the DLP policy decide what the module does when it is in error or its cloud scan fails: **fail-close** blocks the operation, **fail-open** allows it, for all channels or for each one. The same page sets up to three languages for text recognition in images. A change can take about 30 minutes to reach the computers.

> **Exam trap.** The DLP rule covers the finance group, but decryption is enabled only in the access rule of the sales group. Uploads by finance over HTTPS are never inspected. Correct the access rule, not the classification.

<!-- section: saas-api-config | objectives: 4.3.1 -->
## Configuring a SaaS API rule

Authorize the tenant first: only platforms with an authorized tenant can be selected. Secure Access does not keep the credentials, so they are entered again for a new authorization. One rule covers **one platform and one tenant**, and needs a data classification or a file label.

A file is scanned when its **content** or its **sharing** changes, and the action is applied at once. A change of the permissions of a **folder** does not start a scan of the files inside. For Microsoft Outlook, only outgoing messages are scanned, and Outlook cannot share a rule with OneDrive or SharePoint.

**Exposure** restricts the rule to files that are shared in a given way: publicly, with the whole domain, with internal users, with external users, or with specific users or domains. The choices depend on the platform.

| Action | Effect | Where |
| --- | --- | --- |
| Monitor | Records an event | All platforms; the only action for AWS S3, Azure Storage, GitHub, Jira, Confluence and Outlook |
| Revoke Access | Removes the sharing you select; the file stays | **Google Drive and Dropbox**: external users, internal users, public link, link for the whole organization. **OneDrive and SharePoint**: the two links only. **Box**: the public link only |
| Quarantine | Moves the file to a quarantine folder of the administrator who authorized the tenant and leaves a text file in its place | These five platforms; also Teams, Salesforce and ServiceNow, in their own way |
| Delete | Removes the item | Some messaging platforms only |

A file restored from quarantine that still violates the rule is quarantined again: correct the file, or exclude the user or domain, before restoring it.

**Discovery scan.** A SaaS API rule reacts to changes, so old files that nobody touches need a scan. It inspects the files modified in the date range you choose. Start it about 24 hours after the authorization, so that all users are known. Only one scan runs at a time.

> **Exam trap.** "External partners must lose access, but the owner must keep working on the file" is **Revoke Access** on Google Drive or Dropbox. Quarantine takes the file away from its owner too. For OneDrive, the documented options remove links, not the access of a named partner.

<!-- section: dlp-tuning | objectives: 4.3.1 -->
## Tuning and troubleshooting

Start with **Monitor**, read the events, tune the classification, then change the action to Block.

| Too many false positives because | Adjustment |
| --- | --- |
| A format is too common | Combine identifiers with AND, raise the threshold, or require proximity terms |
| Known harmless values match | Exclude them in the classification |
| Only your own data matters | Replace the built-in identifier by EDM or IDM |
| The rule scans every form of every site | Vetted applications, or selected destinations |

| Missed detection | Reason |
| --- | --- |
| Nothing is detected on HTTPS sites | No decryption for these identities, a Do Not Decrypt entry or a bypass (chapter 42) |
| Encrypted or password-protected files pass | Their content cannot be read: files protected by rights management or by an encrypting sensitivity label are allowed by default. Use the file type **Password Protected**, the label, or a search in the file name |
| A rule on executables with a classification never triggers | No text can be extracted from **binary** executables (`.exe`, `.jar`): use the file type alone. Scripts such as `.sh` are text and can match |
| A machine learning identifier finds nothing in a web form | These identifiers do not work on form data |
| CSV or TXT files of a private resource are not scanned | Not supported for private resources |
| The end of a very large file is not seen | Only the first 50 MB of text is scanned (5 MB in a discovery scan) |
| An archive is only partly inspected | Limits of 100 embedded files and 10 levels |

> **Exam trap.** A rule with a classification **and** a file type needs both to match. To block every password-protected archive, do not add a classification: its content can never match.

<!-- section: key-points -->
## Key points

- Real Time: data in motion through the gateway or endpoint channels. SaaS API: files in an authorized tenant, without traffic through Secure Access. Discovery scan: existing files, on demand.
- Classification = identifiers combined with OR or AND, minus exclusions; exclusion wins.
- EDM for your records, IDM for your documents; both are indexed on your side, and only a Data Indexed EDM can be used.
- Real Time needs decryption for the same identities as the DLP rule.
- Exclusions of destinations override inclusions; All destinations does not include endpoint channels.
- Fail-close blocks and fail-open allows when the endpoint module is in error or its cloud scan fails.
- SaaS API scans when a file or its sharing changes, not when folder permissions change.
- Revoke Access keeps the file in place, and removes named users on Google Drive and Dropbox only; Quarantine moves the file.
- Monitor first, tune, then Block.
