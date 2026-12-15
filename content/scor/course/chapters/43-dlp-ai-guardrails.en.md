Data loss prevention (DLP) stops sensitive data from leaving through web uploads, SaaS sharing, email or endpoint channels, and AI guardrails extend the same idea to what users type into generative AI applications and what those applications answer. Topic 4.4 asks you to configure both for secure internet access in Cisco Secure Access. Exam items give a requirement ("detect credit card numbers uploaded to personal cloud storage", "stop source code being pasted into a chatbot", "find files already shared publicly in Box", "too many false positives") and ask for the rule type, the data classification, the prerequisite (usually decryption) or the tuning option that meets it.

<!-- section: dlp-policy | objectives: 4.4.1 -->
## The Secure Access DLP policy

There is **one** DLP policy (Secure > Policy > Data Loss Prevention Policy); you add rules of several types to it:

| Rule type | What it inspects | When it acts | Typical requirement |
| --- | --- | --- | --- |
| Real Time rule | Web traffic through the Secure Access proxy (file uploads and form data, and downloads for some applications and private resources); with the Endpoint DLP module, USB, Bluetooth, network shares, printing, pasting into applications | Inline, while the transfer happens: Monitor or Block | Block uploads of customer data to unsanctioned websites |
| SaaS API rule | Files stored in sanctioned cloud tenants (Microsoft 365, Google Drive, Box, Dropbox, Slack, Salesforce, ServiceNow, AWS S3, Azure Storage...) through the provider's API | Near real time, when a file's content or sharing changes: Monitor, Quarantine, Revoke Access or Delete (per platform) | Find and fix files with sensitive data shared outside the company |
| AI Guardrails rule | Prompts, responses and files embedded in prompts exchanged with generative AI applications | Inline: Monitor or Block | Stop personal data or prompt injection in chatbot prompts |
| Email rule | Outgoing cloud email, with Cisco Secure Email Threat Defense (DLP API keys generated in Secure Access) | Monitor or Block (blocks delivery) | Prevent mail with health records from leaving |
| Discovery scan (not a rule) | All files in a connected tenant at the time of the scan | On demand | Inventory existing exposure before writing SaaS API rules |

Violations of all rule types appear in the **Data Loss Prevention Report** (unified Events view; a Discovery tab lists files found by the last scans). Limits to remember: DLP scans the plain text of files up to **50 MB** (the Discovery Scan page adds that a discovery scan extracts only the first 5 MB of plain text of each file up to 50 MB, so do not rely on one size for every rule type); archives and embedded files are extracted up to **100 files nested 10 levels** deep; files encrypted with DRM or Microsoft sensitivity label encryption cannot be inspected for content and are allowed unless another criterion (file type, label) governs them.

> **Exam trap.** Real Time rules protect data in motion through the proxy; SaaS API rules protect data at rest in sanctioned SaaS tenants and do not need traffic to pass through Secure Access. "A file already stored in OneDrive is shared with an external address" is a SaaS API rule (CASB-style), not a Real Time rule.

<!-- section: data-classifications | objectives: 4.4.1 -->
## Data identifiers and data classifications

Rules do not reference patterns directly. **Data identifiers** describe one kind of content (credit card number, passport number, ICD code, source code); **data classifications** group identifiers and are what a rule selects.

| Identifier type | How it matches | Use it for |
| --- | --- | --- |
| Built-in identifiers | Patterns, bloom filters and dictionaries with proximity terms | Standard PII, financial and health data |
| Built-in ML identifiers | A trained model classifies unstructured documents by context (bank statement, CV/resume, NDA, source code, M&A documents...); files only, not form data | Document types that have no fixed pattern |
| Custom identifiers | Your terms and regular expressions (Java syntax, limited: no `.*` or `.+`, at most 150 characters, matched on word boundaries) | Project code names, internal ID formats |
| Exact Data Match (EDM) | Hash fingerprints of records from a structured source (CSV) built with the DLP indexer and an EDM template | Your real customer or employee records, not any number that looks like one |

**Building an EDM identifier.** The EDM template is created from a CSV file that contains **sample data only**: Cisco says never to upload real data to Secure Access. You choose the field type of each column, the primary field and the minimum number of secondary fields, download the DLP indexer, create an API key with the DLP Indexer scope, then run the indexer on your own system against the real records; it validates them against the template and generates their hash fingerprints. The identifier is **Data Not Indexed** until then (fields can still be edited, but it cannot be added to a classification) and **Data Indexed** afterwards (it can join a data classification, and its field types, primary field and matching condition can no longer be edited).
| Indexed Document Match (IDM) | Hash fingerprints of the text of sensitive documents, created with the DLP indexer (Java 17 or later); a file matches above a configurable percentage | Copies or partial copies of specific contracts, designs, forms |

Built-in classifications include **PII**, **PCI**, **GDPR** and **HIPAA**; use them as they are or copy and customize them.

**Reducing false positives.**

- **Tolerance**: some built-in identifiers exist in Lenient (one occurrence is enough), Moderate and Strict (most occurrences) versions.
- **Threshold**: the default threshold of identifiers without tolerance is 1; a threshold of 10 acts only when a file has 10 instances.
- **Proximity terms**: require the identifier to match within a few terms of words such as "bank" or "account" (Cisco pages give 10 terms in one place and 20 in another).
- **Exclusions**: exclude a term, regex or identifier inside the classification; when an identifier is both included and excluded, exclusion wins. Exclusion applies to the matched content, not to the whole document.

> **Exam trap.** EDM and IDM detect **your** data by fingerprint; built-in identifiers detect anything that looks like a type of data. "Alert only when a real customer account number from our CRM is uploaded" is EDM; "protect copies of this merger agreement" is IDM.

<!-- section: real-time-rules | objectives: 4.4.1 -->
## Configuring a Real Time rule

**Prerequisites.** The proxy can only inspect what it decrypts: HTTPS inspection (decryption) must be enabled on the default Access policy rule or on at least one access rule for the same identities as the DLP rule. For private resources, also define the resource, give Secure Access its certificate and enable global decryption. A Real Time rule must define at least one criterion among data classifications, file labels, file size and file type. Rules are configured by a full Admin.

The wizard follows this order:

1. **General settings**: name, description, severity.
2. **Data classifications**, searched in the file **content** (default, includes text extracted by OCR), the **file name**, or either.
3. **Files control**: file labels (up to 10 case-sensitive names from document properties, including Microsoft sensitivity label names, not display names) or files without labels; file size; file types to include or exclude (Executables group, Password Protected category).
4. **Identities** to which the rule applies (Endpoint DLP uses AD users and groups only).
5. **Destinations to include**: *All Destinations* (file uploads and form data, or only vetted DLP-supported applications) or selected destination lists, applications (direction Upload, Download or both where supported), private resources and groups, and endpoint channels.
6. **Destinations to exclude**: an exclusion always overrides an inclusion.
7. **Action**: **Monitor** or **Block**; for endpoint channels, optional *Allow override with business justification*. An option to block all password-protected files sent to the rule's destinations affects all file types and users; it is in controlled availability (enabled by Secure Access Support).
8. **Secure ICAP**: if an on-premises DLP server is connected through Secure ICAP (an `icaps://` endpoint, which requires your own signed root CA in Secure Access), violation payloads are sent to it by default; you can disable that per rule (an option in controlled availability: Secure Access Support enables it).
9. **Pop-up notifications** on the endpoint (forced on when override is allowed).
10. **Email notifications** to users when a violation occurs.

Real Time DLP also scans outbound traffic isolated by remote browser isolation. For private resources it scans HTTP/HTTPS and non-HTTP protocols such as SMB and FTP, in both directions, but not form data and not CSV or TXT files; and an access rule with the destination "Any" private destination is not sent to the DLP engine, only rules naming private resources or groups.

> **Exam trap.** A rule on All Destinations with lenient identifiers or broad regexes produces excessive false positives and can block users on many sites. Cisco advises narrow regexes, thresholds and proximity terms for such rules; running the rule in Monitor before Block shows the impact first.

<!-- section: ai-guardrails | objectives: 4.4.1 -->
## AI guardrails

An **AI Guardrails rule** is a DLP rule (Add Rule > AI Guardrails Rule) for generative AI applications. Its steps mirror a Real Time rule: general settings and severity, **AI guardrails data classifications**, files control, identities (with exclusions that override inclusions), destinations, action **Monitor** or **Block**, pop-up and email notifications.

**Destinations** are AI applications chosen by category. For each application you select the direction: **Prompt** (from the user to the AI application), **Response** (from the application to the user) or **Prompt & Response**; Microsoft Copilot is supported in the Prompt direction only.

**AI guardrails data classifications** cover three areas:

| Guardrail | Protects against | Example requirement |
| --- | --- | --- |
| Security | Prompt injection: prompts that make the model delete data, expose sensitive data or grant unauthorized access | Block jailbreak and injection attempts sent to an internal assistant |
| Safety | Harmful or inaccurate content, such as dangerous instructions | Block responses with instructions to override machine safety controls |
| Privacy | PII in prompts or responses: account numbers, medical records, passport or card numbers | Monitor prompts that contain customer identifiers |

Secure Access provides the AI guardrails data identifiers: you can build your own AI guardrails classifications from them, but you **cannot create custom AI guardrails identifiers**. The **AI Governance** tab of the Security Insights dashboard shows discovered GenAI applications, AI guardrail violations by type (prompt injection attempt, sensitive data in prompt, jailbreak attempt, unauthorized model access, ethical violation) and blocked AI requests, with links to the App Discovery Report and the DLP Report.

Related controls sit elsewhere:

| Requirement | Control |
| --- | --- |
| Allow only approved GenAI applications, block the others | Internet access rule with application lists or app risk profiles (App Discovery shows which ones are used) |
| Keep users on the corporate ChatGPT tenant | Tenant control profile |
| Block downloads of AI model files from prohibited suppliers, copyleft licenses or able to execute code | AI supply chain blocking in the security profile |
| Inspect MCP traffic between AI agents and tools | AI semantic inspection in the security profile |
| Stop sensitive data in prompts and responses | AI Guardrails rule in the DLP policy |

Inspection of prompts, files and MCP traffic needs decryption, because they travel inside HTTPS.

> **Exam trap.** Blocking a chatbot entirely is an access rule decision; letting people use it but stopping what they paste into it is an AI Guardrails rule. AI guardrails inspect content in both directions, so "the model's answer must not return customer PII" is still an AI Guardrails rule, with Response selected.

<!-- section: saas-api-email | objectives: 4.4.1 -->
## SaaS API DLP, email DLP and troubleshooting

**SaaS API rules** need the tenant authorized first (Secure Access does not store the tenant credentials). Supported platforms include AWS S3, Azure Storage, Box, Confluence, Dropbox, GitHub, Google Drive, Jira, Microsoft 365 (SharePoint, OneDrive, Outlook outgoing messages only), Salesforce, ServiceNow, Slack and Webex. A rule selects classifications or file labels, platform and tenant, files, users, resource labels, resources, optional **exposure** (shared publicly, with external users, domain-wide, with internal users, with specific users or domains, as each platform allows) and an action: **Monitor**, **Quarantine** (file moved to a quarantine folder, shares revoked, a tombstone text file left in its place), **Revoke Access** (removes public links and shares) or **Delete** (offered only on some messaging platforms, not on storage platforms such as OneDrive or Google Drive; Cisco's text and table disagree on which), depending on the platform. A discovery scan should start about 24 hours after the tenant is authorized, so that all users are enumerated.

| Symptom | Likely cause |
| --- | --- |
| Real Time rule never triggers on HTTPS uploads | No decryption for those identities, or the endpoint does not trust the certificate |
| Rule triggers on harmless documents | Lenient identifiers, threshold 1, no proximity terms, rule on All Destinations |
| Password-protected or DRM files pass | Content cannot be extracted; use the Password Protected file type category or labels |
| Rule with an executable type and a classification never fires | Binary executables cannot be extracted, so the classification cannot match |
| Private resource traffic not scanned | Access rule uses "Any" private destination, missing certificate, global decryption off, or the file is CSV or TXT (not scanned for private resources) |

<!-- section: key-points -->
## Key points

- One DLP policy; rule types Real Time (inline proxy and endpoint), SaaS API (data at rest in sanctioned tenants), AI Guardrails (prompts and responses), Email (with Secure Email Threat Defense); discovery scans inventory a tenant.
- Rules use data classifications built from identifiers: built-in, ML, custom regex, EDM (structured records), IDM (documents).
- Tune with tolerance (Lenient, Moderate, Strict), threshold (default 1), proximity terms and exclusions (exclusion wins).
- EDM: template from sample data only; the indexer hashes the real records on your side; only a Data Indexed identifier can join a classification.
- Real Time and AI Guardrails actions: Monitor or Block; start with Monitor.
- Decryption is the prerequisite for inline DLP and AI guardrails.
- Limits: 50 MB files (discovery scans read the first 5 MB of plain text), 100 nested files, 10 levels; private-resource DLP skips CSV and TXT files.
- AI guardrails: security (prompt injection), safety, privacy; directions Prompt, Response, Prompt & Response (Copilot prompt only); no custom AI guardrails identifiers.
- Approved-app control is an access rule; tenant restriction is a tenant control; AI model downloads are AI supply chain blocking; MCP is AI semantic inspection.
