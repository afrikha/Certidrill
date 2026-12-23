In the cloud, nobody can call, meet or send a message without a user account in Control Hub, the administration site of Webex. A small team can be typed by hand. A company with a thousand employees wants the opposite: people come from the directory that it already maintains, and they lose access when they leave. This chapter compares the two usual ways, **Directory Connector** and **SCIM**, then answers a last question: who may administer what? LDAP synchronization on Unified CM is in chapter 310, and sign-in with the company password (SSO) in chapter 17.

<!-- section: choose-the-method | objectives: 5.8.1, 5.8.2 -->
## Choosing how accounts are created

| Method | Fits | Limit |
| --- | --- | --- |
| Manual entry | A few people | Everything stays manual |
| CSV file | Many people, once, or a bulk change | A file is a photo, not a synchronization |
| **Directory Connector** | Microsoft Active Directory on premises | Needs a Windows server |
| **SCIM** | A cloud identity provider: Microsoft Entra ID, Okta | Needs a connector application on the provider's side |
| SAML just-in-time | Account created at the first SSO sign-in | Nothing exists before that sign-in |
| People API | Your own program (chapter 57) | You write and maintain the code |

The first question is therefore: **where is the source of truth?** If the company maintains people in Active Directory on its own servers, think of Directory Connector. If it maintains them in Entra ID, SCIM needs no server on premises.

Two things to do before adding anyone:

- Set an **automatic license template**. Without it, synchronized users arrive with free services only, and somebody must assign the calling and meeting licenses.
- Verify the company's email **domains**. Later, with SSO and without invitation emails, accounts can be active before the first sign-in.

> **Exam trap.** Creating an account and checking a password are two functions. Neither Directory Connector nor SCIM signs users in. "Users exist in Control Hub, but must sign in with their company password" calls for SSO.

<!-- section: directory-connector | objectives: 5.8.1 -->
## Directory Connector: what it is

Directory Connector is software downloaded from Control Hub and installed on a **Windows server** of the company, a member of the domain that it reads. It copies users from Active Directory to Webex.

- **One direction.** Active Directory is the only source. The connector never deletes an object in Active Directory.
- **One connector serves one domain.** A company with two Active Directory domains needs two, even in the same forest (a group of domains managed together).
- **High availability** means a second connector for the **same** domain: one is active, the other takes over.
- **Outbound HTTPS only** (port 443). Nothing opens a connection from the internet to the server, and a web proxy is supported.
- Between the connector and the domain controller, the default is LDAP. A check box selects **LDAP over SSL**.
- The person who signs in to the connector needs a **full administrator** account in Control Hub.

It can also synchronize groups, room information and avatars (the user's picture).

Once it is enabled, users can't be added by hand in Control Hub any more. A new employee is created in Active Directory, then synchronized.

> **Exam trap.** Two connectors don't always mean redundancy. Two connectors for one domain: high availability. Two connectors for two domains: each does its own work, and neither replaces the other. If both domains contain the same email address, the data of the domain with the higher **priority** wins.

<!-- section: connector-configuration | objectives: 5.8.1 -->
## Configuring it in a safe order

1. **Install** the connector and sign in.
2. **Choose the objects**: users, and groups if you need them. A base DN selects the branch of the directory, and an LDAP filter keeps some of the users.
3. **Map the attributes.**
4. Run a **dry run**: a simulation that changes nothing.
5. Correct what doesn't match, and repeat the dry run.
6. Run a **full synchronization**.
7. Only then, enable the automatic mode.

**The filter** uses the LDAP syntax of chapter 310. This one keeps the members of one group:

```text
(&(sAMAccountName=*)(memberOf=cn=WebexUsers,ou=Groups,dc=corp,dc=example,dc=com))
```

It selects **users**, so it belongs in the user filter, not in the group filter. It doesn't bring the members of a group inside this one: write one `memberOf` condition for each group, combined with the OR operator `|`.

**The mapping** pairs each Active Directory attribute with a Webex attribute. The only required one is **uid**, the identity of the user in the cloud. It must have the form of an email address. It comes from `mail` by default, and can come from `userPrincipalName`. Other attributes, such as the display name, can come from an expression that joins several Active Directory attributes.

> **Exam trap.** On Unified CM, the user ID usually comes from `sAMAccountName`, such as `mbaker`. In Webex, `uid` must look like `mbaker@example.com`: `sAMAccountName` doesn't fit.

**The dry run** compares the two lists. This summary, simplified, comes from a clinic where some people already used Webex:

```text
Users in Active Directory, after the filter    1180
Users already in Webex                           46
Matched (same email address)                     41
To be added                                    1139
Mismatched (in Webex, not in the filter)          5
```

The figures agree: 1180 - 41 = 1139 and 46 - 41 = 5. The important line is the last one. The administrator chooses to **retain** the mismatched users or to **delete** them. One may be a contractor, another an employee whose address is written differently: `User1@example.com` and `user1@example.com` are different for the connector. If you choose to delete, their cloud accounts go.

With several domains, the first connector sees the people of the second domain as mismatched. **Retain** them until all domains are synchronized: dry run and full synchronization of the first domain, then of the second, and only then the automatic mode.

<!-- section: full-incremental | objectives: 5.8.1 -->
## Full or incremental synchronization

An **incremental** synchronization carries only what changed since the last one. It works after a first full synchronization. It isn't enough when you change the **rules** of the connector:

| Change | What to run |
| --- | --- |
| New employee, new title, new phone number | Incremental |
| New LDAP filter or base DN | **Full** |
| New attribute mapping | **Full** |
| Only the avatar changed | **Full** |

What happens to a user who leaves?

| Action in Active Directory | In Webex after synchronization |
| --- | --- |
| Account **disabled** | **Inactive**, and stays so: the account isn't removed |
| Account **deleted**, or moved out of the filter | **Inactive**, then removed after a short period |
| Deleted account put back during this period, dry run, full synchronization | Active again, with its services |

As a protection, the connector stops when a synchronization would delete more objects than a threshold. A wrong filter could otherwise empty the organization. Read the list before you override the threshold.

> **Exam tip.** An employee changes name and email address. **Edit** the address in Active Directory. If you delete the account and create another one, Webex sees a new person, without the old spaces.

<!-- section: scim | objectives: 5.8.2 -->
## SCIM: a standard between two clouds

**SCIM** (System for Cross-domain Identity Management, RFC 7643 and RFC 7644) is a REST API over HTTPS with JSON bodies, made for users and groups. Two roles:

- The **client** is the identity provider, for example Entra ID. It decides and sends.
- The **service provider** is Webex. It receives and applies.

| SCIM request | Purpose |
| --- | --- |
| `GET /Users?filter=userName eq "mbaker@example.com"` | Does this person already exist? |
| `POST /Users` | Create. If the `userName` already exists, the answer is `409` with the error type `uniqueness` |
| `PATCH /Users/{id}` | Change some attributes |
| `PUT /Users/{id}` | Replace the whole resource |
| `DELETE /Users/{id}` | Delete |

To deactivate a user, the client typically sends:

```json
{
  "schemas": ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],
  "Operations": [
    { "op": "replace", "path": "active", "value": false }
  ]
}
```

| | Directory Connector | SCIM with Entra ID |
| --- | --- | --- |
| Source | Active Directory on premises | Cloud directory |
| Server at the customer | Windows | None |
| Who starts the exchange | The connector | The identity provider |
| Access to Webex | Sign-in of a full administrator | Bearer token |
| Test before production | Dry run | Assign one user first |

<!-- section: scim-configuration | objectives: 5.8.2 -->
## Configuring SCIM with Entra ID

Control Hub offers a guided application for Entra ID, which uses Microsoft's Graph API. Only this application synchronizes group objects, rooms and pictures. The manual way shows what SCIM needs. In Entra ID, the administrator creates an application, then sets:

1. **Provisioning Mode** to **Automatic**.
2. **Tenant URL**: the SCIM address of Webex, which contains the **organization ID** found in Control Hub.
3. **Secret Token**: a bearer token authorized by a full administrator of Webex.
4. **Test Connection**.
5. The attribute mapping.
6. The users or groups **assigned** to the application: only they are synchronized.
7. The start of provisioning, first with one test user.

| Entra ID | Webex (SCIM) |
| --- | --- |
| `userPrincipalName` | `userName` |
| Account deleted or blocked (switch) | `active` |
| `givenName`, `surname` | `name.givenName`, `name.familyName` |
| `objectId` | `externalId` |

**The dangerous line is the first.** Maria Baker signs in to Windows with `mbaker@corp.example.com`, but the Webex account is `maria.baker@example.com`. With the default mapping, Webex finds no such `userName` and creates a second user. If the email address is the common value, map it to `userName` before you start.

Removing a user from the application or blocking the sign-in makes the Webex account **Inactive**. A **deleted** user is also renamed. The account comes back if the user is restored from the recycle bin of Entra ID, and is deleted from Webex with the permanent deletion. An attribute that you empty in Entra ID keeps its old value in Webex.

| Symptom | Look at | Probable cause |
| --- | --- | --- |
| One new employee is missing | Assignment to the application | Not assigned |
| Everybody was synchronized for months, then nothing changes | Secret Token | Token expired: it has a limited life |
| Duplicate accounts | Mapping of `userName` | Sign-in name different from the email address |
| Users present, but they can't call | License template | No license assigned |
| **Test Connection** fails | Tenant URL and token | Wrong organization ID, or token not authorized |

<!-- section: rbac | objectives: 5.8.3 -->
## Administrator roles in Control Hub

A new user has **no** administrator right. With role-based access control (RBAC), a full administrator gives a role to a person or to a group.

| Role | May | May not |
| --- | --- | --- |
| **Full administrator** | Everything, including licenses, policies and roles | |
| **Read-only administrator** | See all areas of Control Hub, but not the log of the administrators' actions | Change anything |
| **Support administrator** | See reports, troubleshoot, follow support cases | Manage users |
| **User and device administrator** | Add and manage users and devices | Administer Webex Calling, or give roles other than location administrator |
| **Device administrator** | Manage devices, activation codes, workspaces | Manage users |
| **Location administrator** | Manage calling features of **assigned locations** | Touch other locations, or hold another administrator role |
| **Compliance officer** | Search and extract what users wrote | Manage the service |
| **Security activity administrator** | Read the log of the administrators' actions, troubleshoot calls and meetings | Change settings |

A **custom role** contains only the permissions that you select. It answers "this person must manage phone numbers, and nothing else": this permission is in the **PSTN** group, not in the Calling group. If you edit a custom role, all its holders receive the change.

With a role assigned to a **group**, a person who leaves the group loses the role. But a user who has the read-only role **directly** doesn't inherit a custom role or a location administrator role from a group: remove the direct role first. Plan more than one full administrator, but few. A change of role can take some minutes: wait before you search for a fault.

**Advanced troubleshooting access** is added to a full, read-only or support administrator, to see the meetings in progress. As for the compliance officer, full administrators can't give it to themselves.

**Concrete case.** The clinic has four requests:

| Request | Role |
| --- | --- |
| The auditor checks the settings of the whole organization | Read-only administrator |
| The first-line helpdesk studies bad calls | Support administrator |
| The Lyon site manages its own hunt groups | Location administrator, for Lyon |
| The lawyer looks for messages exchanged about a complaint | Compliance officer |

> **Exam trap.** A full administrator isn't automatically the person who reads the messages. Searching user content belongs to the **compliance officer** role, given on purpose. The other way round, a compliance officer can't create a user.

On premises, the same idea has other names: roles and access control groups, in Unified CM (chapter 310). A right in one world gives nothing in the other.

<!-- section: key-points -->
## Key points

- Active Directory on premises: Directory Connector, on Windows, outbound HTTPS. Cloud directory: SCIM, without a server.
- One connector per domain; a second one for the same domain gives high availability.
- `uid` is required and has the form of an email address. Dry run, then full synchronization, then automatic mode.
- A changed filter, base DN or mapping needs a full synchronization.
- SCIM: REST and JSON, the identity provider is the client. Tenant URL, secret token, mapping, assignment.
- Accounts, licenses and sign-in are three subjects: synchronization, license template, SSO.
- Least privilege: read-only, support, device, location or custom role before full administrator.
