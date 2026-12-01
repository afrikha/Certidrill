Organizational units (OUs) decide which settings apply to whom: almost every service setting in the Admin console is chosen per OU, and a badly designed tree makes every later policy harder. Domains decide which addresses your users have and which companies or brands share one Google Workspace account. Exam questions ask where to place a setting so it reaches exactly the right people, when a group is better than an OU, how to add and verify a domain, and whether a new name should be a secondary domain or a user alias domain.

<!-- section: ou-model | objectives: 1.2.1 -->
## How the OU hierarchy works

- Every account has one **top-level OU** (named after the organization). Settings applied there apply to everyone.
- **Child OUs inherit** their parent's settings. Changing a setting on a child creates an **override**; later changes on the parent no longer reach that setting on the child, but still reach every inherited setting.
- Each user and each device belongs to **exactly one OU**. A user can't be in Sales and in Managers at the same time.
- OUs mix users from all domains of the account: domains don't create OUs, and you can't set a policy "per domain" except by putting each domain's users in their own OU.

```text
example.com (top-level: Gmail, Drive, Meet on)
├── Staff
│   ├── Sales          (override: external Drive sharing allowed)
│   ├── Finance        (override: Meet recording off)
│   └── Engineering
├── Contractors        (override: Gemini app off, external sharing off)
├── Former employees   (Archived users, services off)
└── Devices
    ├── Corporate laptops
    └── Kiosks
```

**Groups as an exception mechanism**: two kinds of groups apply settings regardless of OU.

| Group use | What it changes | Example |
| --- | --- | --- |
| **Configuration group** | Service settings (Drive, Calendar, Meet, Sites, Takeout, Vault, YouTube, data regions, context-aware access, account recovery...) | Finance blocks external sharing, but three auditors in Finance may share externally |
| **Access group** | Whether a service is on or off | YouTube is off for Staff, on for the Marketing video team |

Precedence: a **group setting overrides the OU setting**. Among several groups, the user gets the settings of the **highest-priority** group (no merging); a new group is added at the lowest priority, and you reorder groups in the Admin console. One exception: a 2-Step Verification policy enforced on a child OU wins over a configuration group.

<!-- section: ou-design | objectives: 1.2.1 -->
## Designing the OU tree

Design OUs around **differences in settings**, not around the reporting chart. Guidelines that follow Google's documentation:

1. Start at the top level with the settings most users need; override only where a population really differs.
2. Create **separate OUs for users and for devices**, so that device policies and user settings can be tailored independently.
3. Keep the tree shallow. Departments that share the same settings can stay in one OU.
4. Use **groups** for cross-cutting exceptions (a few people in several OUs, temporary pilots) instead of splitting OUs.
5. Isolate populations with very different rules: contractors, students versus staff, former employees with Archived User licenses, admins or high-risk users with stricter security.
6. If a directory sync tool places users in OUs, design OUs first and map them in the sync rules.

| Requirement | Better choice |
| --- | --- |
| A whole department needs a different setting | Child OU for the department |
| 5 people across 4 departments need an exception | Configuration group |
| Turn a service on for a pilot team spread across the company | Access group |
| Different settings for the users of an acquired company's domain | An OU for that domain's users |
| One single user needs a unique setting | A group containing that user (or, if the setting doesn't support groups, an OU for that user) |

> **Exam trap.** Creating one OU per manager or mirroring a 7-level org chart is not the Google-recommended design: it multiplies overrides. The exam favors the fewest OUs that express the setting differences, plus groups for exceptions.

> **Exam trap.** A user who belongs to a configuration group gets the group's setting even if you change their OU's setting. If "the OU change has no effect for Ana", check her group memberships and the group priority.

<!-- section: ou-management | objectives: 1.2.2 -->
## Creating and managing OUs

**Create**: Directory > Organizational units > Add (or the create icon on a parent). Enter a name (no `/` allowed), an optional description and the parent OU; by default the new OU goes under the top level. Requires the Organizational Units administrator privilege.

**Move users**: Directory > Users, select one or more users, then **Change organizational unit**; or set the Org Unit Path column in a CSV upload; or let GCDS or Directory Sync place them. An admin can't move their own account to another OU.

**Apply settings**: open the service (for example Apps > Google Workspace > Drive and Docs), choose the OU in the left panel, change the setting and **Override**. The setting is labeled **Overridden** or **Inherited**; **Inherit** returns to the parent's value. Changes can take up to 24 hours but usually apply sooner.

**Other objects** in OUs: mobile devices, ChromeOS devices and enrolled Chrome browsers are also placed in OUs and get their device or browser policies from them.

Eligible configuration groups are those created in the Admin console, by GCDS or by the Directory API; groups created in the Google Groups app can't be used, and a dynamic group must have the security label.

> **Exam tip.** When the stem says a setting "should apply to new hires automatically", the answer usually combines an OU (or a dynamic group) with the provisioning source placing new users there, rather than a manual step per user.

<!-- section: domains | objectives: 1.4.1 -->
## Adding and verifying domains

| Domain type | Users | Cost | Limit |
| --- | --- | --- | --- |
| **Primary domain** | The domain used at sign-up; the organization name comes from it | Per user | 1 |
| **Secondary domain** | A separate set of users with their own accounts and mailboxes (for example a subsidiary) | Each user needs a license | Up to 599 |
| **User alias domain** | The same users get an extra address at this domain | No extra cost | Up to 20 |

**Add a domain**: Account > Domains > Manage domains > **Add a domain** (Domain settings privilege). Enter the name, choose secondary domain or user alias domain, then **Add domain & start verification**.

**Verify ownership** with a TXT record at the DNS host:

```text
Type:  TXT
Host:  @            (or blank; for a subdomain, only the subdomain part)
Value: google-site-verification=<unique value copied from the Admin console>
```

Then return to the Admin console and confirm. DNS changes can take up to 72 hours to be recognized. Keep the record until verification succeeds (removing it early makes verification fail). Domains bought through Google during sign-up may already be verified.

After verification, for a secondary domain that will receive mail, click **Activate Gmail** and set the domain's MX records to Google. Domains containing "gmail" are rejected; a removed domain can be re-added only after up to 24 hours.

**Changing the primary domain**: add the new domain as a **secondary domain**, verify it and set up mail, then Manage domains > **Change primary domain**. Afterwards rename each user's primary address and the mailing groups to the new domain; the old primary domain can stay as a secondary domain, become a domain alias or be removed. It isn't possible if the domain was bought at sign-up, during a free trial with the wrong domain, or for resellers. Propagation can take up to 48 hours.

Limits of multiple domains: one logo for all domains, no per-domain policies (use OUs), no per-domain Drive sharing restriction, a custom service URL per domain, and separate Workspace accounts can't be merged into one multi-domain account.

> **Exam trap.** A subsidiary with its own employees and mailboxes is a **secondary domain**, not a separate Workspace account and not an alias domain: users are managed in the same Admin console and can share Drive and Calendar internally.

<!-- section: domain-aliases | objectives: 1.4.2 -->
## Managing user alias domains

A **user alias domain** (domain alias) gives every user an extra address. If example.com has the alias domain example.net, `ana@example.com` also receives mail at `ana@example.net`, and every mailing group gets an address at the alias domain too, automatically.

- Users can receive at both addresses and send from the alias after adding it as a "Send mail as" address in Gmail.
- Users **can't sign in** with the alias address: sign-in uses the primary address.
- In the Admin console, an alias domain can be added only to the **primary domain**; an alias of a secondary domain needs the Directory API.
- An alias domain applies to **all users**: it can't be removed for one user. To give a single user an address at another domain, add a secondary domain and an individual email alias.
- If people already have personal Google Accounts with addresses at that domain, adding it as an alias domain renames those accounts and their data stays outside your management. To find them first, add the domain as a secondary domain: the list of conflicting accounts is generated within 24 hours.
- A domain alias can't be converted into a secondary domain. To change the type, remove it and add it again (wait up to 24 hours).
- Mail to a new alias address that hasn't arrived after 48 to 72 hours points to a verification or MX record problem at the DNS host.

| Requirement | Answer |
| --- | --- |
| Company rebrands; everyone must also receive mail at the new name, no extra cost | User alias domain |
| Acquired company keeps its own staff and addresses in the same tenant | Secondary domain |
| Only the sales manager needs sales@ at the brand domain | Secondary domain plus an email alias for that user (or a group) |
| Everyone must sign in with the new name | Change the primary domain, or rename users to the secondary domain |

> **Exam trap.** Adding an alias domain never changes how users sign in, never creates new accounts and never costs licenses. If the requirement mentions separate users or sign-in with the new domain, the alias domain is the wrong answer.

<!-- section: key-points -->
## Key points

- One OU per user or device; children inherit unless overridden; settings take up to 24 hours.
- Configuration groups (settings) and access groups (service on or off) override the OU; the highest-priority group wins; a child OU's 2SV enforcement beats a group.
- Design OUs around setting differences, separate users and devices, keep the tree shallow, use groups for exceptions.
- Domains: primary (1), secondary (up to 599, separate licensed users), user alias (up to 20, same users, free).
- Verify with a `google-site-verification=` TXT record (up to 72 hours), then Activate Gmail and set MX for a secondary domain that receives mail.
- Changing the primary domain: add as secondary, verify, switch, then rename users and groups.
- Alias domain addresses can't sign in and apply to all users.
