The Professional Cloud Security Engineer exam checks that you can design and operate the security controls of a Google Cloud organization: identities and access, network boundaries, data protection, security operations and compliance. Questions rarely ask what a product does. They describe a company, often a regulated one, its organization and a security requirement, then offer several controls that would all reduce the risk. The one that wins is the control that meets the requirement exactly, with least privilege, the least operational overhead or the least disruption. This chapter explains the format, a reading method, the product names in use in November 2026 and the pairs of controls the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice and multiple select |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD (plus tax); online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; 3+ years of industry experience, including more than 1 year designing and managing solutions on Google Cloud, recommended |

The five sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Configuring access | about 25 % | 11 to 14 |
| 2. Securing communications and establishing boundary protection | about 22 % | 21 to 23 |
| 3. Ensuring data protection | about 23 % | 31 to 33 |
| 4. Managing operations | about 19 % | 41 and 42 |
| 5. Supporting compliance requirements | about 11 % | 51 |

Two question types exist. **Multiple choice** has four options and one correct answer. **Multiple select** ends with "Choose two." or "Choose three." and offers more options than answers. Google doesn't publish partial credit, so Certidrill scores multiple select questions all or nothing. There are no labs, no drag-and-drop and no Yes/No series.

> **Exam tip.** Two hours for up to 60 questions gives about 2 minutes each. Security stems are short but the options are long and close to each other: read every option to the end, because the difference is often one word (a role name, "organization" instead of "project", "deny" instead of "allow"). Mark the questions you doubt and keep 15 minutes to come back to them. An unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes a company in two to five sentences, its Google Cloud organization, a security requirement and a constraint, then asks "What should you do?". Read it in this order:

1. Read the last sentence and the qualifier first: least privilege, Google-recommended practice, least operational overhead, minimal disruption, without changing the application.
2. Identify the **layer** the requirement belongs to: identity (who signs in), authorization (what they may do), network (from where), data (how it is protected), detection (how you find out).
3. Eliminate each option that acts on the wrong layer, even if it is a good control.
4. Between the survivors, apply the qualifier: the narrowest role, the scope closest to the resource, a managed control rather than a script.

| Words in the stem | What they usually select |
| --- | --- |
| "least privilege" | A predefined or custom role on the narrowest resource, granted to a group, never a basic role (Owner, Editor, Viewer) |
| "must not be able to, even with Owner" | An IAM deny policy or an organization policy constraint, not a smaller allow policy |
| "for every project, including future ones" | A control at the organization or folder level: organization policy, folder-level role, aggregated sink |
| "no service account keys" | Attached service accounts, service account impersonation, Workload Identity Federation |
| "employees sign in with their corporate identity provider" | SAML SSO with Cloud Identity, or Workforce Identity Federation when users must not be synchronized |
| "prevent data exfiltration from managed services" | VPC Service Controls, not firewall rules or IAM alone |
| "control the encryption key", "be able to revoke access" | CMEK in Cloud KMS; Cloud EKM when the key must stay outside Google |
| "temporary elevated access with approval" | Privileged Access Manager, not a permanent grant |
| "record who read the data" | Data Access audit logs, which are off by default for most services |
| "detect misconfigurations and threats across the organization" | Security Command Center activated at the organization level |

> **Exam trap.** "Google-recommended practice" means the option that follows the published Google Cloud documentation, even when a custom script, a cron job or a downloaded key would also work. A Cloud Run function that removes risky bindings after the fact is rarely the right answer when an organization policy or a deny policy prevents the binding in the first place.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed several products in 2025 and 2026, and older study material uses the old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Cloud DLP | Sensitive Data Protection |
| BeyondCorp Enterprise | Chrome Enterprise Premium |
| Container Analysis | Artifact Analysis |
| Container Registry | Artifact Registry |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform" in the documentation) |
| Cloud Functions | Cloud Run functions |
| Log Analytics (the name the exam guide still uses) | Observability Analytics |
| Workload Identity (GKE) | Workload Identity Federation for GKE |
| Azure AD | Microsoft Entra ID (as an external identity provider) |

A feature in **Preview**, or one that is deprecated, is never the correct answer in Certidrill questions. In November 2026 this applies in particular to: the Security Command Center Enterprise tier (deprecated, shuts down on May 21, 2027), Privileged Access Manager grant withdrawal, Cloud NGFW layer 7 inspection for the cross-region internal Application Load Balancer, Binary Authorization continuous validation, Policy Controller (deprecated), customer-supplied encryption keys for Compute Engine (deprecated) and Gemini Cloud Assist.

<!-- section: confusing-pairs -->
## Controls the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| IAM allow policy | IAM deny policy | Allow policies are inherited and add up: a lower level can't remove an inherited role. Deny policies are checked first and block a permission even for a principal that holds it |
| IAM | Organization policy | IAM decides **who** may do an action; an organization policy constrains **what configuration** is allowed (locations, external IPs, key creation), whoever acts |
| IAM | VPC Service Controls | IAM decides who may call an API; VPC Service Controls decides from where data of managed services may be accessed and blocks copies out of the perimeter |
| Firewall rules | VPC Service Controls | Firewall rules filter packets to and from VM interfaces; they don't apply to calls to Google APIs such as Cloud Storage or BigQuery |
| Cloud Identity with SAML SSO | Workforce Identity Federation | Cloud Identity: users are synchronized (GCDS or the IdP's provisioning) and authenticate at the IdP. Workforce Identity Federation: no synchronization, identities in a workforce pool, attribute-based access |
| Workforce Identity Federation | Workload Identity Federation | Workforce: people. Workload: applications outside Google Cloud (AWS, Azure, CI/CD) |
| Service Account User | Service Account Token Creator | User: attach the account to a resource (`actAs`). Token Creator: impersonate it and mint tokens |
| restricted.googleapis.com | private.googleapis.com | Restricted VIP: only APIs supported by VPC Service Controls, for perimeters. Private VIP: most Google APIs, no perimeter enforcement |
| VPC Network Peering | Shared VPC | Peering: two networks exchange routes, not transitive, separate administration. Shared VPC: one host project, central network and firewall administration |
| CMEK | CSEK, Cloud EKM | CMEK: key in Cloud KMS that you control. CSEK: you supply the raw key per request (deprecated for Compute Engine). Cloud EKM: key in an external key manager outside Google |
| Admin Activity audit logs | Data Access audit logs | Admin Activity: always on, can't be disabled. Data Access: off by default except BigQuery, to enable per service |
| Access Transparency | Access Approval | Transparency: logs of Google personnel access. Approval: Google personnel must wait for your explicit approval |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: section 1 (identities, service accounts, hierarchy, IAM) is a quarter of the exam and the vocabulary of every other section.
2. Open a Google Cloud organization in a test environment (a Cloud Identity Free account with a domain you own gives you one) and practice what the chapters show: a folder with an organization policy, a group-based role grant, a deny policy, a service account impersonated with `--impersonate-service-account`, a VPC Service Controls perimeter in dry-run mode, a CMEK-protected bucket, an aggregated log sink.
3. Read the security best practices pages of IAM, service accounts and organization policies, and the Enterprise foundations blueprint overview in the Architecture Center.
4. After each module, take a mock exam. For every question, including the ones you got right, say which requirement or which layer each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
