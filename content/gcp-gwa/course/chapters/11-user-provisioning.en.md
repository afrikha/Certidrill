Before anyone can use Gmail or Drive, an account must exist in your Google Workspace directory, and someone must decide where the truth about users lives: in the Admin console, in Active Directory, or in a cloud identity provider. Exam questions in this area ask which migration tool fits a source and a size, how to create users by hand or in bulk, which tool keeps Google in step with an external directory, and how to set up SAML single sign-on so that users authenticate with the company IdP. This chapter covers those decisions in the order a real project meets them.

<!-- section: migration-strategies | objectives: 1.1.1 -->
## Migration strategies and tools

A migration has two independent parts: **identities** (accounts, groups, aliases), which you create first, and **data** (mail, calendars, contacts, files), which you copy into accounts that already exist. Users must be provisioned in Workspace before a data import can target them.

Common strategies:

- **Single cutover**: provision everyone, copy most of the data in the background, switch the MX records on one date, then run a final delta pass. Simple, best for small organizations.
- **Phased migration with coexistence**: move users by wave while both mail systems run; Gmail routing (split or dual delivery) sends each recipient's mail to the right system during the transition. Best for large organizations or when some teams can't move yet.
- **Pilot first**: migrate a small IT group, validate settings and data, then the rest.

The Google tool depends on the source and the number of users (migration product matrix, November 2026):

| Source | Size | Tool |
| --- | --- | --- |
| Exchange Online, OneDrive, SharePoint Online, Teams, another Google Workspace account, Gmail, IMAP, Dropbox | Most sources 1 to 100 users; Microsoft 365 and Google Workspace sources up to 1,000 | **Data import** in the Admin console, self-guided, nothing to install |
| Exchange Online, OneDrive, SharePoint Online, Teams | 1,001 users or more (Teams also from 101 users) | **Advanced data import** |
| On-premises Exchange 2010 to 2019, SharePoint 2010 to 2016, file shares, Box Enterprise | 1,001 users or more | **Google Workspace Migrate**, installed and configured by the customer |
| Exchange 2007 to 2019, Exchange Online, IMAP, Gmail, PST files | Any size for IMAP, Gmail, PST; up to 1,000 users for recent Exchange and Exchange Online | **Google Workspace Migration for Microsoft Exchange (GWMME)** |
| PST files of individual users | 1 to 20 users, or end users themselves | **Google Workspace Migration for Microsoft Outlook (GWMMO)** |
| A whole Google Workspace domain to another account | Decided by Google sales or consulting | Google Workspace Domain Transfer, not self-service |

End users can also import their own mail from another account in Gmail, `.ics` files into Calendar, and CSV or vCard files into Contacts.

> **Exam trap.** Google Workspace Migrate no longer supports Exchange Online, SharePoint Online and OneDrive after the end of 2026; for those cloud sources, the answer is Data import or Advanced data import. The legacy data migration service stopped starting on-premises Exchange migrations in 2025: use GWMME for on-premises Exchange under 1,000 users.

> **Exam tip.** The Data Export tool exports data out of Workspace. It is never the answer to "migrate into Google Workspace".

<!-- section: manual-creation | objectives: 1.1.2 -->
## Creating user accounts manually

Every user needs a license; one license can't be shared. On the Annual Plan, buy a license before adding the account; on the Flexible Plan, each new account increases the monthly bill. A new account can sign in at once, but all services can take up to 24 hours to become available.

Admin console options under **Directory > Users**:

| Option | When to use |
| --- | --- |
| **Add new user** (one at a time) | A few new hires: first and last name, primary email, organizational unit, password (generated or typed), optional "ask for a password change at next sign-in" |
| Add multiple users at once (beta) | Up to 10 new people who don't have an account yet |
| **Bulk update users** with a CSV file | Up to 150,000 records per file (35 MB); also updates existing users |

The CSV template has five required columns. An empty optional column is ignored; an existing email address updates that user instead of creating one:

```text
First Name [Required],Last Name [Required],Email Address [Required],Password [Required],Org Unit Path [Required],Change Password at Next Sign-In
Ana,Ruiz,ana.ruiz@example.com,Temp#Pass-2026,/Sales,TRUE
Liam,Chen,liam.chen@example.com,****,/Engineering/Platform,
```

- **Org Unit Path**: `/` is the top-level OU, `/Sales` a child; never the domain name.
- **Password**: four asterisks keep the current password of an existing user. With the "Password Hash Function [Upload Only]" column (MD5, SHA-1 or crypt), the column holds a hash.
- **New Licenses [Upload Only]**: SKU IDs for existing users only, at most 200 users per file; automatic licensing on the OU wins without error.
- Users created by CSV get **no welcome email**: send credentials yourself.
- Usernames such as `abuse` or `postmaster` are reserved and rejected.

> **Exam trap.** A CSV upload is a one-time action. If an HR system or Active Directory remains the source of truth, every later change would need another upload: the exam expects a sync tool or provisioning integration instead.

<!-- section: automated-provisioning | objectives: 1.1.3 -->
## Automating provisioning and deprovisioning

Automation keeps the Google directory in step with an authoritative source, including **deprovisioning**: when someone leaves, the account is suspended or deleted without an admin remembering to do it.

| Source of truth | Recommended automation |
| --- | --- |
| On-premises Active Directory or another LDAP server | **GCDS** (installed on your server) or **Directory Sync** (cloud, public beta) |
| Microsoft Entra ID | Directory Sync, or provisioning configured in Entra ID |
| Another cloud IdP or HR-driven IdP (Okta, OneLogin...) | The IdP's provisioning connector to Google Workspace |
| An in-house HR application | The Admin SDK Directory API, called by your developers |
| A one-off mass load of 50,000 users or more | A third-party mass provisioning tool |

Deprovisioning choices follow the life-cycle rules of the next chapter: prefer suspending users who disappear from the source over deleting them at once, so that their data can still be transferred.

**Automated user provisioning** works in the other direction: Google Workspace is the source, and adding, modifying or deleting a user in the Admin console updates that user in a connected SaaS app (Slack, Salesforce, Box, Zendesk, Office 365...). It covers active, suspended and deleted users, not archived users, and syncs every few hours. Prerequisite: the app is configured as a SAML app with Google as the identity provider; apps outside the catalog use custom SCIM profiles. Business Starter can provision up to 3 apps, higher editions up to 100.

> **Exam trap.** "Create the user once in Google and have the account appear in Salesforce" is automated user provisioning from Google. "Create the user once in Active Directory and have the account appear in Google" is GCDS or Directory Sync. The arrow decides.

<!-- section: third-party-idp | objectives: 1.1.4 -->
## Using a third-party identity provider

Two separate jobs are often done by the same external IdP:

1. **Provisioning** (accounts exist in Google): the IdP creates, updates and suspends Google accounts through Google's directory interfaces, so that HR changes in the IdP reach Workspace.
2. **Authentication** (who checks the password): Google redirects the sign-in to the IdP through an **SSO profile**; the IdP checks credentials and any MFA, then sends a signed assertion back.

Provisioning without SSO gives accounts whose passwords Google checks. SSO without provisioning fails at sign-in for anyone without an existing Google account: SSO doesn't create accounts. The IdP must send the user's **primary Google email address** as the identifier.

For Microsoft Entra ID, a ready-made **Microsoft Entra OIDC** SSO profile exists that needs no IdP configuration: it requires a domain-verified Entra ID tenant, Microsoft 365 licenses for the users, and an admin whose username matches the Entra admin's primary email.

> **Exam tip.** When the password policy lives in the IdP, turn off Google password enforcement for SSO users and don't require a password change at next sign-in; Google password policies still apply to users who sign in through a SAML IdP.

<!-- section: saml-sso | objectives: 1.1.5 -->
## Configuring basic SAML SSO

Go to **Security > Authentication > SSO with third party IdP**. Add a **SAML profile**, then assign it.

Values you take from the IdP:

| Field | Purpose |
| --- | --- |
| IDP entity ID | Identifies the IdP |
| Sign-in page URL | Where Google sends the SAML request |
| Sign-out page URL | Where users go after signing out of Google |
| Change password URL | Where users change their password instead of Google's page |
| Verification certificate | X.509 (PEM or DER) public key that matches the key signing the SAML responses; up to two per profile, for rotation |

Values you give the IdP after saving the profile, unique to each profile:

```text
SP details (copy into the IdP's Google application)
Entity ID: the value shown in the SSO profile
ACS URL:   the value shown in the SSO profile
NameID:    the user's primary Google email address
```

Then open **Manage SSO profile assignments** and assign the profile, or **None**, to organizational units or groups:

- Assignments follow OU inheritance: SSO on a parent OU and **None** on a child OU is valid.
- A **group** assignment overrides the OU assignment; several groups are evaluated top to bottom.
- There is no per-user assignment: put the exception in a group or an OU.
- Changes can take up to 24 hours.
- Up to 1,000 SAML profiles per organization: different IdPs for different subsidiaries is possible.

The **legacy SSO profile** supports a single IdP and keeps two features: a **network mask** (apply SSO only from some IP ranges) and super admin SSO in limited cases. Google recommends migrating to SSO profiles, which also support OIDC.

> **Exam trap.** Super admins are not redirected to the IdP when they sign in to admin.google.com: they use their Google password. With SSO profiles, super admin SSO isn't supported at all. Keep a super admin account that doesn't depend on the IdP, and protect it with 2-Step Verification.

> **Exam trap.** A user who signs in with SSO and gets a SAML error usually has a certificate that doesn't match the IdP's signing key, an ACS URL or entity ID copied from another profile, or a NameID that isn't the primary Google address.

<!-- section: sync-tools | objectives: 1.1.6 -->
## First-party sync tools: GCDS and Directory Sync

**Google Cloud Directory Sync (GCDS)** is a utility you install in your own environment. It reads Active Directory or another LDAP server (OpenLDAP has default settings) and performs a **one-way** sync to Google: users, groups, shared contacts, aliases, user profiles and calendar resources, with exclusion rules for OUs or users. It **never changes** the source directory and doesn't copy mail, calendars or files. A **simulation** shows the changes before a real sync; syncs are then scheduled. **Password Sync**, a separate component on the domain controllers, sends AD password changes to Google.

**Directory Sync** (public beta in November 2026) is configured in the Admin console and runs in Google's cloud, with no sync client to install. It syncs **non-admin** users and groups from Active Directory or Microsoft Entra ID into the Google directory, runs a full sync one hour after the previous one ends (the interval can't be changed), and can be used alone or with inbound SCIM provisioning. For Active Directory it needs a network path from Google Cloud to the LDAP server, a VPC access connector and the Data Connectors API in a Google Cloud project; Entra ID needs neither.

| Requirement | Choice |
| --- | --- |
| No server to install or patch, AD or Entra ID source | Directory Sync |
| Contacts, calendar resources or detailed LDAP query rules must be synced | GCDS |
| Directory isn't AD or Entra ID (for example OpenLDAP) | GCDS |
| Source directory must never be modified | Both are one-way into Google |
| Test the effect of rules before changing Google | GCDS simulation |
| Moving from GCDS to Directory Sync | Turn off GCDS automatic syncs and stop manual runs: two tools must not write the same users |

> **Exam trap.** Neither GCDS nor Directory Sync migrates mailbox content. "Move the users and their mail from Exchange" needs a sync tool (or CSV) for the accounts and a migration tool for the data.

<!-- section: key-points -->
## Key points

- Create identities first, then import data; choose the migration tool by source and size: Data import (Admin console), Advanced data import (1,001+ Microsoft 365 users), Google Workspace Migrate (large on-premises), GWMME (Exchange, IMAP, PST), GWMMO (individual PST files).
- Manual creation: one user at a time, up to 10 at once (beta) or CSV (150,000 records, 35 MB, five required columns, no welcome email).
- When an external directory is the source of truth, sync with GCDS (installed, AD/LDAP, one-way, simulation) or Directory Sync (cloud, AD or Entra ID, beta).
- Automated user provisioning pushes Google users to SaaS apps; it is not a way to import users into Google.
- SSO doesn't create accounts. SAML profile: IdP entity ID, sign-in URL, sign-out URL, change password URL, certificate; copy the profile's Entity ID and ACS URL into the IdP; assign to OUs or groups (groups win, no per-user assignment).
- Super admins sign in to admin.google.com with their Google password, not through SSO.
