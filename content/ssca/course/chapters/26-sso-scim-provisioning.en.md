An identity provider (IdP) connection has two halves that fail separately. **SAML** authenticates a person at the moment of login. **SCIM** creates, updates and disables accounts in the application, whether or not anyone logs in. A user can hold a valid assertion and still be refused because no account exists; a former employee can lose the password and still have an account in twenty applications. This chapter connects Cisco Duo and Cisco Secure Access to identity providers for both. The SAML exchange, the checks on the assertion and the certificates are in chapter 25.

<!-- section: sso-and-provisioning | objectives: 2.6.1, 2.6.2 -->
## Two functions, two channels

| | SAML | SCIM 2.0 |
| --- | --- | --- |
| Question answered | Who is logging in now? | Which accounts and groups must exist? |
| When | At each login | When a user or group changes, or at each synchronization cycle |
| Path | Through the user's browser | Directly from the IdP to the application's REST API, over HTTPS |
| Format | XML, signed assertion | JSON, `application/scim+json` |
| Trust | Signing certificate | Credential for the API, usually a **bearer token** |
| Removing a user | The IdP refuses the next login | The account is disabled or deleted in the application |

Two terms name the sides of a SCIM connection: the **client** (the IdP, which sends the changes) and the **service provider** (the application, which owns the API).

Access policies need the second half. A rule such as "Finance may open the ERP" works only if Secure Access already knows the group Finance and its members. In Secure Access, users and groups are provisioned first, and the identity returned by SAML must **match** a provisioned user.

> **Exam trap.** "Disabled in the IdP, so the account is gone everywhere" is wrong. SAML alone stops new logins through the IdP. Only provisioning (or an administrator) changes the account that exists in the application.

<!-- section: duo-sso-sources | objectives: 2.6.2 -->
## Duo Single Sign-On: where users authenticate

Duo Single Sign-On is a cloud IdP. Applications trust Duo; Duo checks the first factor against an **authentication source**, then applies multifactor authentication and the policies of the application.

| Source | How it connects | Use it when |
| --- | --- | --- |
| **Duo Directory** | Users are hosted in Duo; no extra configuration for the source | There is no other directory, or Duo replaces it |
| **Active Directory** | Duo Authentication Proxy, installed on premises | Passwords stay in the on-premises domain |
| **SAML identity provider** | Duo is a *service provider* of the external IdP | Users already sign in with Entra ID, Okta or Google Workspace |

In the third case, Duo has both roles: SP toward the external IdP, and IdP toward the applications. Two trust relationships exist, and each has its own metadata and certificate.

To connect an external SAML IdP as the source:

1. In Duo, add a SAML identity provider source. Duo shows its **entity ID** and **ACS URL**: enter them at the external IdP.
2. At the external IdP, set the NameID to the value of the user's **Duo username**.
3. Send the attributes **Email**, **Username**, **FirstName**, **LastName** and **DisplayName**, with exactly these names.
4. In Duo, enter the external IdP's entity ID and sign-on URL, and upload its signing certificate.
5. Prove that you own the users' **email domains** with a DNS TXT record. A subdomain is verified separately.

With several sources, **routing rules** choose one for each login, by group, application, email domain or network. They are evaluated in priority order, and a default rule applies when none matches. A new rule is **disabled** until you enable it, and adding a source does not change the default rule.

```text
Priority  Condition                       Authentication source
1         Email domain partner.example    Partner SAML identity provider
2         Application: Payroll            Active Directory
Default   --                              Duo Directory
```

> **Exam trap.** Adding an external IdP as a source does not remove Duo from the path. The external IdP performs the primary authentication; Duo still applies its second factor and its device policy before it signs the assertion for the application.

<!-- section: secure-access-saml | objectives: 2.6.2 -->
## SAML connection of Secure Access

Secure Access is a service provider. SAML identifies users in two main cases: enrollment in client-based zero trust access, and web traffic from networks and network tunnels, where no client reports the user.

Configuration:

1. Provision the users and groups (next sections).
2. Create an **SSO authentication** profile: name, user directory, method (SAML or OpenID Connect), identity provider. A profile has **one** directory, which no other profile uses, and one IdP.
3. Give the service provider metadata of Secure Access to the IdP, by file or by metadata URL.
4. Upload the IdP's metadata, or enter its entity ID, sign-on endpoint and signing certificate.
5. Choose how often users authenticate again: **Daily**, **Weekly**, **Monthly** or **Never**.
6. Run the **test configuration** before users depend on it.

| Requirement | Why |
| --- | --- |
| The IdP sends the **user principal name** in the NameID | It must match the provisioned user |
| SAML and **decryption** enabled in the security profile for internet access | Secure Access reads its SAML cookie inside HTTPS requests |
| Browser cookies allowed, Secure Access root certificate installed on the computers | Same reason: the session is kept in a cookie, and the traffic is decrypted |
| Traffic to the IdP **bypasses** the secure web gateway | Otherwise, the login page itself asks for a login: an authentication loop |
| If the assertion is encrypted, the **whole** assertion, signed first and then encrypted | Secure Access does not accept an encrypted attribute or NameID alone |
| An **organization-specific entity ID** | Only when several Secure Access organizations use the same IdP: the default entity ID is common to all organizations. The metadata URL must not be used then (chapter 25) |

VPN is separate: a VPN profile has its own SAML settings and its own metadata exchange. A working login for zero trust access says nothing about the VPN profile. When several VPN profiles use the **same** SAML IdP, give all of them the same metadata, certificate and reauthentication setting: with different values, logins through this IdP fail.

> **Exam tip.** "Branch users browse, but the reports show the network and not the user name." There is no client to identify them. Enable SAML, and check that decryption is on in the security profile.

<!-- section: scim-protocol | objectives: 2.6.1 -->
## SCIM requests to recognize

SCIM is a REST API with two main resources, `/Users` and `/Groups`:

| Method | Effect |
| --- | --- |
| `GET` | Reads or searches, for example with the filter `userName eq "ana@example.com"` |
| `POST` | Creates |
| `PUT` | Replaces an existing resource |
| `PATCH` | Changes some attributes |
| `DELETE` | Removes; the answer is 204, and the resource is then "not found" (404) |

Creating a user:

```json
{
  "schemas": ["urn:ietf:params:scim:schemas:core:2.0:User"],
  "userName": "ana@example.com",
  "externalId": "8f1c2a77",
  "name": { "givenName": "Ana", "familyName": "Silva" },
  "active": true
}
```

- **userName** is required and unique in the application. A second user with the same value gets the error **409**, `uniqueness`.
- **id** is chosen by the application, **externalId** by the client.
- **active** is the administrative status of the user.
- Membership is written in the **members** attribute of the *group*. The `groups` attribute of a user is read-only.

Disabling the same user:

```json
{
  "schemas": ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],
  "Operations": [
    { "op": "replace", "path": "active", "value": false }
  ]
}
```

> **Exam trap.** `active: false` is not a deletion. The account, its identifier and its data still exist, and the user can be reactivated. Only `DELETE` removes the resource.

<!-- section: scim-configuration | objectives: 2.6.1 -->
## Configuring provisioning

The direction decides where the token is created: always in the system that **receives** the users.

| Connection | Who receives | Values to copy |
| --- | --- | --- |
| Okta → Duo (inbound SCIM) | Duo | Duo's **Base URL** and **bearer token**, entered in Okta |
| Duo → application (**automated provisioning**) | The application | The application's **Base URL** and **Token**, entered in Duo |
| Entra ID → Secure Access | Secure Access | Secure Access URL as **Tenant URL**, SCIM token as **Secret Token**, entered in Entra ID |

Then:

1. **Test the connection.**
2. Check the **attribute mapping**, above all the attribute that matches existing accounts. For Entra ID and Secure Access, `userName` comes from `userPrincipalName`, and `active` from the deletion state.
3. Choose the **scope**. In Duo, provision selected groups, or the same groups that are permitted for single sign-on; **Exclude group information** sends the users without their groups: leave it cleared for Secure Access, whose rules need them. If the application is open to all users, "the same groups" leaves out the users who belong to no Duo group.
4. Start provisioning and read the logs.

Limits documented for Entra ID and Secure Access:

- The number of groups is **limited**, the number of users is not. The Cisco and Microsoft pages give different maximums: check the current value, and provision only the groups that the rules use.
- After the first cycle, changes are sent every **40 minutes**, and an update can take up to an hour to appear.
- Members of **nested groups** are not provisioned: assign the groups that contain the users directly.
- Do not provision the same users and groups from Entra ID and from the on-premises Active Directory connector at the same time: access rules would be enforced inconsistently. To move from one to the other, stop the connector first, then rebuild the rules that use groups: a group from Active Directory is shown with its domain (`Domain1\ADGroup1`), the one from Entra ID without it. Mapping private IP addresses to users still needs the connector.

**The token expires.** Duo's token for Okta is valid for 90 days, and Secure Access recommends a new token at least every 90 days. The administrator renews it and copies it to the IdP. After the expiry, the provisioning requests fail: new users no longer arrive and leavers are no longer disabled. When most requests fail, Entra ID puts the job in **quarantine**: it slows down to one cycle a day and stops after more than four weeks. SAML does not use this token, so existing users **still sign in** and nobody notices.

> **Exam trap.** "Existing users sign in, but employees hired this week are refused, and the SAML settings have not changed." Look at provisioning first: the token, the scope, the logs.

<!-- section: deprovisioning | objectives: 2.6.1 -->
## Deprovisioning behavior

| Event | Result |
| --- | --- |
| User removed from a group provisioned by Duo | Deactivated in the application by default; deleted if **Delete Users** is selected |
| Group removed from provisioning in Duo | All its members are deprovisioned from the application |
| Duo to Secure Access | **Delete Users** is the only available action |
| User unassigned from the application, or soft-deleted, in Entra ID | Disabled (`active` set to false) by default |
| User permanently deleted in Entra ID | Deleted in the application, if the **Delete** action is enabled in the mapping |
| User deactivated or unassigned in Okta | Status **Disabled** in Duo; Okta sends no delete request |
| User *suspended* in Okta | Not transmitted: the user is **not** disabled in Duo |
| User directory deleted in Secure Access | Its users and groups are removed with it |

Before you select deletion, check that the application supports it, and what is lost with the account.

> **Exam trap.** Removing a group from the provisioning scope is not a cosmetic change. In Duo, it deprovisions every member of this group from the application.

<!-- section: key-points -->
## Key points

- SAML authenticates at login through the browser, with a certificate. SCIM manages accounts through an API, with a token.
- Duo SSO sources: Duo Directory, Active Directory through the Authentication Proxy, or an external SAML IdP. Routing rules choose among them. Duo's second factor and policies still apply.
- Secure Access: provision first, then the SSO authentication profile. The NameID carries the user principal name of a provisioned user.
- SAML for web traffic needs decryption, cookies and the root certificate. A VPN profile has its own SAML settings.
- SCIM: `POST` creates, `PATCH` with `active: false` disables, `DELETE` removes, 409 means a duplicate.
- The receiving system generates the URL and token. Renew the token before it expires.
- Entra ID to Secure Access: a limited number of groups, a cycle every 40 minutes, no nested groups, no second source for the same users.
- Deactivation is the usual default; deletion is a choice, except where the application offers only that.
