A synchronization makes the company directory the master of the Webex user list. New employees appear in Webex, changes follow, and leavers are deactivated. Used without care, it also removes hundreds of accounts in one run. This chapter configures the two main sources: Active Directory with Cisco Directory Connector, and Microsoft Entra ID with SCIM or the wizard of Control Hub. Chapter 41 compares all the ways to add users, and chapter 21 repairs a synchronization that fails.

<!-- section: two-sources | objectives: 1.2.1 -->
## Two sources, two architectures

| | Directory Connector | Entra ID |
| --- | --- | --- |
| Source of the users | Active Directory on the premises | Entra ID, in the Microsoft cloud |
| Software to install | A connector on a Windows server | None |
| Who starts the exchange | The connector, by a schedule | Entra ID, which calls the Webex SCIM interface |
| Which users | Object types, containers (base DN) and LDAP filters | Users and groups that are **assigned** or in the scope |
| Trust | A full administrator signs in to the connector | A bearer token, or consent given to the wizard's application |
| Rehearsal | **Dry run** in the connector | **Dry run** in the Entra ID Wizard App |

Whatever the source, it decides after that. You no longer add users by hand in Control Hub once Directory Connector is active, and a change made in Webex to a synchronized value is overwritten.

> **Exam trap.** Synchronization copies identities, not passwords. If users must sign in to Webex with their company password, configure single sign-on as well (chapter 11).

<!-- section: prepare-connector | objectives: 1.2.1 -->
## Preparing Directory Connector

Download the software from Control Hub and install it on a supported Windows server. The design rules matter more than the wizard:

- **One connector serves one domain.** A company with three Active Directory domains needs three connectors, each on a host that belongs to its domain. Several forests are possible.
- **High availability** is a second connector for the *same* domain. One is active, the other waits and takes over after the failover interval.
- **Accounts.** You sign in to the connector with a full administrator account of Control Hub. The Windows service needs an account that can read Active Directory: the local system by default, or a domain account. A proxy that authenticates with Active Directory requires the domain account.
- **Network.** The server opens HTTPS (TCP 443) toward the Webex cloud. Nothing on the internet needs to reach it. **LDAP over SSL** encrypts the link to the domain controllers; without this option, plain LDAP is used.

> **Exam trap.** "Install one connector and add the second domain to it" isn't possible. "Install a second connector for the second domain" is right, and it isn't redundancy: each domain still has a single active connector.

When the same email address exists in two domains, both entries are one user in Webex, and the domain with the higher **domain priority** overwrites the other. To **move** a user to another synchronized domain, pause both synchronizations. Create the new account with the same value for `uid`, synchronize the new domain, and only then delete the old account.

<!-- section: scope-mapping | objectives: 1.2.1 -->
## Which objects, which attributes

**Object selection** decides who is synchronized. Choose the containers, then refine with an LDAP filter. This one keeps the members of one group:

```text
(&(sAMAccountName=*)(memberOf=cn=Webex-Users,ou=Groups,dc=example,dc=com))
```

Users of a group nested inside `Webex-Users` aren't synchronized properly with this filter: name both groups in it, joined by `|`. The option **Groups** is separate: it sends the group objects themselves, for example to give licences by group. A filter for users doesn't belong in the field for groups.

**Attribute mapping** decides what is copied. One mapping is mandatory: `uid`.

| Webex attribute | Usual source | Remark |
| --- | --- | --- |
| `uid` | `mail` (default) or `userPrincipalName` | Must have the format of an email address. `sAMAccountName` doesn't |
| `ds-pwp-account-disabled` | `userAccountControl` | Carries the disabled state. Without this mapping, users aren't synchronized properly |
| `emails;type-work` | Optional: the other address | Alternative address for sign-in; its domain must be verified |
| `displayName` | `displayName` or an expression such as `givenName + " " + sn` | The name that users see |

In an expression, `+` joins values, `-` and `%` remove a part, and `|` takes the first value that isn't empty. Two options look alike: **Do not synchronize this attribute** leaves the value to the users in Webex, whereas **Remove User Attribute Mapping** also removes the values from the cloud.

If people sign in with the UPN and their calendar uses the mail address, map `mail` to `uid` and the UPN to the alternative address. The primary address must stay the one of the calendar, because Hybrid Calendar uses it (chapter 13).

<!-- section: dry-run | objectives: 1.2.1 -->
## The dry run, then the first full synchronization

The goal is an **exact match** between Active Directory and Webex. The danger is in the accounts that already exist in Webex without a twin in the directory: test users, partners added by hand, employees with another spelling of their address. The **dry run** compares both sides and changes nothing.

A regional hospital prepares its first synchronization:

```text
Users in the scope of the filter (Active Directory)      412
Users in Webex before the synchronization                398
Dry run    Objects matched                               386
           Objects added                                  26
           Mismatched objects (only in Webex)             12
Delete threshold                                 enabled, 10
```

Check the figures: 386 + 26 = 412 users of the directory, and 386 + 12 = 398 users of Webex. The 12 mismatched users are the decision:

| Choice for mismatched objects | Consequence |
| --- | --- |
| **Yes, delete objects** | The 12 accounts are removed from Webex at the synchronization |
| **No, retain objects** | They stay for now. Add them to Active Directory to reach the exact match |

Here, a deletion of 12 accounts is above the threshold of 10. The connector shows a warning and the synchronization **fails**: this is the protection doing its work. Look for the reason first, often a filter that is too narrow. Use **Override Threshold** only if the deletions are wanted.

The order for a single domain:

1. Install the connector, sign in and confirm the domain.
2. Select the objects and map the attributes.
3. Do a dry run and read the report.
4. Correct the directory, the filter or the mapping, and repeat the dry run.
5. Enable the synchronization and run a **full** one.
6. Check the users in Control Hub, then let the schedule work.

With several domains, the users of domain B look mismatched during the dry run of domain A, if they are already in Webex. **Retain** them, run the full synchronization of A, then do the dry run of B.

> **Exam trap.** The comparison of addresses is case-sensitive when accounts were converted from the free version of Webex: `User1@example.com` in Webex and `user1@example.com` in the directory don't match, and the account may be deleted. The dry run shows it.

<!-- section: full-incremental | objectives: 1.2.1 -->
## Full or incremental?

An **incremental** synchronization sends what changed in Active Directory since the last run. It is light, and the schedule repeats it. It never starts before a first full synchronization has succeeded.

A **full** synchronization reads everything again. It is required after a change in the *connector* itself:

- attribute mapping;
- base DN;
- LDAP filter;
- avatar settings.

It is also needed when only the picture of a user changed, and to synchronize groups after you select them.

> **Exam trap.** An administrator maps a new attribute to `title` and waits for the next incremental run. Nothing appears for the existing users: an incremental run doesn't apply a change of configuration. Do a dry run, then a full synchronization.

<!-- section: life-cycle | objectives: 1.2.1 -->
## What happens to a user afterwards

| Event in Active Directory | Result in Webex after the next synchronization |
| --- | --- |
| Account **disabled** | The user is deactivated. The profile is kept, and enabling the account brings the user back |
| Account **deleted**, or out of the filter | The user is deactivated and kept for **7 days**, then deleted for good |
| Deleted by mistake, restored within this time | Dry run, then full synchronization: the user returns with licences and status |
| Email address changed | Same user, same spaces. The user signs in again |
| Account deleted, then created again with the same address | A **new** user for Webex: the spaces and other data are lost |

The last two lines are a classic pair: to correct an address, modify the account, never recreate it.

Synchronization gives no paid service by itself. Prepare an **automatic licence template** *before* the first run, for the organization or by group. For users who are already there, apply the template with its option for **existing users**, or assign the services by hand or by file.

New users normally receive an invitation and confirm their address. To have accounts ready before the first sign-in, combine three things: verified domains, single sign-on, and automatic emails turned off.

<!-- section: entra-id | objectives: 1.2.1 -->
## Entra ID: SCIM application or wizard

No server is needed. Two methods suit a new setup, and a third one exists in older organizations:

| Method | Characteristics |
| --- | --- |
| **Custom application, SCIM 2.0** | You create a non-gallery application in Entra ID, enter the address and the token, assign users and map attributes there |
| **Entra ID Wizard App** | Configured in Control Hub after an Entra ID administrator gives consent. Also synchronizes pictures and room objects, and offers a dry run |
| Gallery application, SCIM 1.1 | Legacy: users only |

For the custom application, the provisioning settings in Entra ID are:

```text
Provisioning mode   Automatic
Tenant URL          https://webexapis.com/identity/scim/<OrgId>/v2
Secret token        <token>
Mapping             userPrincipalName  -> userName
                    objectId           -> externalId
Assigned            group Webex-Users, user ana.lopez@example.com
```

1. Copy the organization ID from Control Hub into the **Tenant URL**.
2. Obtain the bearer token as a **full administrator**. A token obtained by a lesser role can't create users. It has an expiry date: note it.
3. Use **Test Connection**.
4. Assign one user, check the result, then assign the others.

Three rules explain most surprises:

- **Assignment.** Only assigned users, or members of assigned groups, are sent. The rest of the directory is ignored.
- **Match.** `userName` is the email address in Webex. If the UPN isn't the address that existing users have in Webex, Entra ID creates **second accounts** instead of matching the first ones. Map the attribute that holds the right address before you start.
- **Empty values.** Entra ID doesn't send a null value. If you clear a job title there, the old title stays in Webex.

In the wizard, the scope is the lists of users and groups. By default, it synchronizes the users of the selected groups; turn on **Sync group objects** to have the groups too. Nested groups aren't included automatically: select them. **Auto-sync** starts the regular cycles, so do the dry run before you enable it. The wizard can also activate single sign-on (OpenID Connect), but an existing SAML SSO must be disabled first. In its report, **Deactivate** marks a user who is in Control Hub but not in the scope.

The wizard detects a Directory Connector in the organization and proposes to block it. After the change, it manages only the users in its scope. Put every connector user in this scope, or they are left without a source.

<!-- section: key-points -->
## Key points

- One connector per Active Directory domain; a second one for the same domain is high availability.
- `uid` is the only mandatory mapping, and its value must look like an email address.
- Dry run first: matched, added, mismatched. More deletions than the threshold make the synchronization fail.
- A new mapping, base DN, filter or avatar setting needs a full synchronization.
- Disabled is kept; deleted disappears after 7 days. Never recreate an account to change an address.
- Entra ID: assigned users only, `userName` equal to the Webex address, no null values.
- SCIM 2.0 needs the tenant URL and a token from a full administrator; the wizard needs consent in Entra ID.
- Synchronization creates accounts. Licences come from a template, sign-in from SSO.
