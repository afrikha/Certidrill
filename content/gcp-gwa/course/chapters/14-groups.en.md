Groups are the second axis of Workspace administration, next to organizational units. An OU says where a user sits in the tree and which settings the user inherits; a group says who belongs together for mail, sharing, access and, increasingly, settings. The exam gives you a requirement (one address for a team, a shared support inbox, membership that follows the HR department field, a group used for access control) and asks which kind of group, which access setting or which membership method fits. This chapter covers designing the structure, distribution lists, the Collaborative Inbox, dynamic groups and security groups.

<!-- section: groups-design | objectives: 1.3.1 -->
## Designing a groups structure

**OU or group?** Both can receive settings, but they solve different problems.

| Need | Use | Why |
| --- | --- | --- |
| A user must have exactly one value of a setting, derived from position in the org chart | Organizational unit | A user is in exactly one OU; child OUs inherit and can override |
| People from several OUs need the same setting or service (a pilot, a project team) | Group (configuration group) | A user can belong to many groups; no need to move users between OUs |
| One email address for a team or department | Group used as a distribution list | Mail to the group address goes to every member |
| Share files, calendars or sites with a changing set of people | Group | Change membership once instead of re-sharing every item |
| Membership must follow a directory attribute (department, location, cost center) automatically | Dynamic group | Membership is computed from a query |
| Membership controls access (Drive sharing, admin role scope, settings, Google Cloud IAM) | Security group | Restricted membership; the Security label marks it |

**Group-based settings.** Many services and settings in the Admin console can be applied to a group in addition to an OU (the left panel shows **Organizational Units** and **Groups**). A setting applied to a group **overrides** the OU setting for members of that group. When a user is in several groups that set the same setting, the group ranked higher in the priority order you define wins: settings are **not combined** across groups. One documented exception: a **2-Step Verification** policy set on a **child OU** takes precedence over a group setting. Use this to turn on a service for a pilot spread across OUs without restructuring the tree.

**Nesting.** A group can contain users, other groups and, if allowed, external addresses. Nested groups let you build hierarchies such as `all-staff` containing `sales-all` containing `sales-emea`. Keep nesting shallow: membership becomes hard to audit, and some features (dynamic groups, security groups) restrict what can be nested.

**Roles inside a group.** Every member is an **Owner**, **Manager** or **Member**. Owners and managers can manage membership and settings according to the group's access settings; a Groups administrator (or super admin) can manage every group from **Directory > Groups** in the Admin console.

**Organization-wide Groups settings.** In **Apps > Google Workspace > Groups for Business > Sharing settings**, the admin decides, for the whole organization or an OU:

- who can create groups (only organization admins, anyone in the organization, or anyone on the internet);
- whether group owners can allow **external members** and can allow **incoming email from outside the organization**;
- the default for who can view conversations and who can view members.

Turning off Groups for Business hides the groups.google.com interface for users, but groups created by admins still work as mailing lists.

> **Exam trap.** "Turn on a service for 30 users spread across five OUs" is a configuration group, not a new OU. Moving users to a new OU would change every other inherited setting for them.

> **Exam tip.** Naming conventions (`team-`, `dl-`, `sec-` prefixes) and an owner for every group are the design answers when the question is about keeping hundreds of groups manageable.

<!-- section: distribution-lists | objectives: 1.3.2 -->
## Creating and managing distribution lists

In Workspace a distribution list is simply a group with an email address. Create it in **Directory > Groups > Create group** (name, email address, description, owners), then set its access settings.

**Access settings that decide mail behavior.**

| Setting | Typical values | Effect |
| --- | --- | --- |
| Who can post | Group owners, managers, members, entire organization, external (anyone) | Senders who aren't allowed get a bounce or their message is held |
| Who can view conversations | Owners, managers, members, entire organization, anyone | Controls the archive on groups.google.com |
| Who can view members | Owners, managers, members, organization | Hides membership of sensitive lists |
| Who can join the group | Only invited users, anyone in the organization can ask, anyone in the organization can join | Self-service vs controlled membership |
| Allow members outside your organization | On / off | Needed to add external addresses as members |

When you create a group in Google Groups, an **access type** preset fills these values: **Public**, **Team**, **Announcement-only** (only owners and managers post), and **Restricted**. In the Admin console you set the individual fields.

**Members' delivery options.** Each member chooses (or an owner sets) **Each email**, **Digest**, **Abridged**, or **No email**. A member set to No email still has access to the conversations on the web.

**Adding members.** Add users, groups or external addresses one by one, in bulk by pasting addresses, or with **Add all users in the organization**. Admins can also manage membership from the user's page (**Groups** card).

**Moderation.** For lists that receive outside mail, set **Moderate messages** so owners or managers approve posts, and use the spam message handling options (moderate, skip moderation queue, reject).

> **Exam trap.** External customers get a bounce when they write to `support@` although the group exists: **Who can post** is set to the organization only, or the organization-wide setting doesn't allow incoming email from outside the organization. The fix is the group's posting permission (and the organization setting if it blocks it), not a routing rule.

> **Exam tip.** "Only the CEO's office can send to all-staff" is an Announcement-only style group: posting restricted to owners or managers, members can read.

<!-- section: collaborative-inbox | objectives: 1.3.3 -->
## Shared mailboxes with Collaborative Inbox

Workspace has no shared mailbox object. Two patterns replace it:

| Requirement | Solution |
| --- | --- |
| A team handles incoming requests together, assigns them and tracks who owns each one | Group with the **Collaborative Inbox** feature |
| Several people need to read and send from one mailbox that has its own Gmail account (a licensed user) | **Mail delegation** on that account (see the Gmail security chapter) |
| Everyone just needs a copy of incoming mail | Ordinary group (distribution list) |

**Collaborative Inbox.** It's a feature of a group, turned on in the group's settings in Google Groups (**Group settings > Enable additional Google Groups features > Collaborative Inbox**). Once enabled, members with the right permissions can:

- **assign** a conversation to a member, or **take** it themselves;
- mark a conversation as **complete**, **duplicate** or **no action needed**;
- filter the inbox by assignee and status.

These actions are controlled by permissions in the group settings (who can assign, who can take, who can mark complete). The group still needs **Who can post** to allow the senders (often external customers) and **Who can view conversations** limited to members.

Replying: members reply from the group interface or from Gmail. To send replies that appear to come from the group address, members add it as a **Send mail as** address in Gmail when the group allows members to post as the group.

> **Exam trap.** "Several agents must share one support address, assign tickets to each other and mark them resolved" is a Collaborative Inbox, not delegation. Delegation gives full access to a mailbox but no assignment or status tracking, and it requires a licensed account for the mailbox.

<!-- section: dynamic-groups | objectives: 1.3.4 -->
## Dynamic groups

A dynamic group's membership is computed from a **membership query** on user attributes. When an attribute changes (a user moves to the Sales department), membership updates automatically.

**Editions.** Frontline Standard and Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus, and Cloud Identity Premium. Not Business Starter, Standard or Plus.

**Who.** Admins with the **Groups administrator** privilege, in the Admin console (**Directory > Groups > Create dynamic group**) or with the Cloud Identity API.

**The query.** One query per group, up to 10,000 characters, built with a condition builder or written in CEL (Common Expression Language) on directory attributes: department, cost center, employee type, building, floor, country, custom attributes and so on.

```text
user.organizations.exists(org, org.department=='Sales')
user.addresses.exists(address, address.country == 'Canada')
user.locations.exists(loc, loc.building_id=='PARIS-HQ')
user.keywords.exists(keyword, keyword.custom_type.startsWith('contractor'))
```

**Restrictions to remember.**

| Rule | Consequence |
| --- | --- |
| Members are users only | You can't add a group to a dynamic group |
| A dynamic group can't be a member of another group | No nesting in either direction |
| No manual membership | To include or exclude someone, change the query or the user's attribute |
| Guest users are excluded by default | Including them needs an `is_guest_user` condition, available through the API only |
| Not usable as the scope of automated SCIM provisioning to third-party apps | Use a static group for provisioning scope |

**Typical uses.** Department mailing lists that never go stale, settings scoped to a population (a dynamic group used as a configuration group, which requires the dynamic group to carry the **Security** label), and dynamic **security** groups for access policies.

**Data quality is the prerequisite.** A dynamic group is only as good as the attributes. If department or location come from the HR system, sync them (GCDS, Directory Sync or the IdP) before relying on the group.

> **Exam trap.** "The group must always contain every user whose department is Finance, without manual updates" is a dynamic group, and it needs an Enterprise, Education, Frontline, Enterprise Essentials Plus or Cloud Identity Premium license. On Business Plus the answer isn't available: the question will mention the edition.

> **Exam trap.** A manager asks to add one contractor to a dynamic group "manually". That isn't possible: change the contractor's attribute so the query matches, or create a static group that contains the exception and use both.

<!-- section: security-groups | objectives: 1.3.5 -->
## Security groups

A **security group** is a group with the **Security** label. It marks the group as used for access control and applies stricter membership rules.

**Create or convert.** In **Directory > Groups**, check **Security** when creating the group, or open an existing group, go to **Group information > Labels**, check **Security** and save. You need the Groups administrator privilege. **Adding the Security label is permanent.**

**Membership rules.**

- Members can be users, service accounts and other **security groups of the same organization** only.
- External groups and non-security groups can't be nested in a security group.
- A group nested in a security group must have the same or more restrictive membership permissions.
- Non-Google accounts (external email addresses without a Google identity) can't be added.
- Groups Reader and Groups Editor admin roles can be scoped to all groups, security groups only, or non-security groups only: a helpdesk can manage mailing lists without touching access-control groups.

**Applying settings and access with security groups.** Google recommends making any group you use to apply policies a security group. Common uses:

| Use | Where |
| --- | --- |
| Turn a service or a setting on for a population | Admin console setting, Groups panel (configuration group) |
| Share a shared drive or files with a controlled set of people | Drive sharing to the group address |
| Scope an admin role | Admin roles assigned to a group, or a role scoped to groups |
| Grant Google Cloud access | IAM bindings to the group (out of scope for this exam beyond knowing the label exists) |

A **dynamic security group** combines both labels: membership from a query, stricter rules from the Security label. That is the low-maintenance pattern for "everyone in Finance gets access to X, and only them".

> **Exam trap.** You try to add an external partner's group, or an ordinary mailing list, to a security group and it fails: by design, security groups accept only users, service accounts and security groups of the organization. Don't remove the label (you can't); restructure the membership.

> **Exam tip.** When a scenario says a helpdesk role must manage distribution lists but must not be able to change groups that grant access, scope the Groups Editor role to non-security groups.

<!-- section: key-points -->
## Key points

- OU = one place in the tree, inheritance; group = many memberships. Group-based settings override OU settings; priority order resolves conflicts between groups.
- Distribution list problems are usually access settings: **Who can post**, external members and the organization-wide "incoming email from outside" option.
- Access type presets: Public, Team, Announcement-only, Restricted. Delivery options: each email, digest, abridged, no email.
- Shared team inbox with assignment and status = **Collaborative Inbox**; full access to one licensed mailbox = **delegation**.
- Dynamic groups: Enterprise, Education, Frontline, Enterprise Essentials Plus or Cloud Identity Premium; one query (CEL, 10,000 characters); users only; no manual members; can't be nested; not a SCIM provisioning scope.
- Security label: permanent; members limited to users, service accounts and security groups of the organization; scope Groups admin roles to security or non-security groups.
