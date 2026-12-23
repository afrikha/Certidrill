Without single sign-on (SSO), Webex keeps a password for each user. With SSO, the company's own identity provider (IdP) checks the user, and Webex trusts its answer. The exchange itself, step by step, is CLCOR knowledge. This chapter configures it for an organization in Control Hub: the SAML agreement, the identifier that links the two sides, the test, the creation of accounts, several identity providers, certificates and recovery. The running case is a logistics company that uses Microsoft Entra ID.

<!-- section: requirements | objectives: 1.1.1 -->
## What SSO does, and what must exist first

SSO answers one question: is this really the user? It doesn't fill the user list and it gives no licence and no role. The users must exist in Webex before they sign in: added by hand, by file, by a synchronization (chapter 12), or created at the first sign-in by an option that you turn on separately (see [just-in-time creation](#just-in-time)).

| Requirement | Detail |
| --- | --- |
| Administrator | Full administrator in Control Hub, and somebody who can configure the IdP |
| Protocol | SAML 2.0 for the usual agreement; OpenID Connect is a second choice |
| NameID format | `urn:oasis:names:tc:SAML:2.0:nameid-format:transient` in the documented configuration |
| Claim | An attribute named `uid`, whose value is an email address of the user in Webex |
| Direction | The sign-in starts at Webex (SP-initiated) |

In the vocabulary of SAML, Webex is the **service provider (SP)**. The agreement is made once for the organization, and it covers the Webex App, Webex Calling, Control Hub and the meeting sites that Control Hub manages. A meeting site that is still managed in the older Site Administration needs its own SSO configuration.

> **Exam trap.** The answer "start the test from the application portal of the identity provider" is wrong. Webex supports only sign-ins that start at the service provider. The test is started in Control Hub.

<!-- section: agreement | objectives: 1.1.1 -->
## The agreement: two files that cross

The agreement is an exchange of two metadata files. Each side learns the name, the addresses and the certificates of the other.

| File | From, to | What it brings |
| --- | --- | --- |
| Webex (SP) metadata, `idb-meta-<org-ID>-SP.xml` | Control Hub → IdP | Entity ID of Webex, **Assertion Consumer Service URL** (where the IdP posts its answer), Webex certificates (one of them lets the IdP encrypt its answer), logout addresses |
| IdP metadata | IdP → Control Hub | Entity ID of the IdP, its **sign-on URL**, the certificate that lets Webex check the signature of the answer |

With Entra ID, the order is:

1. In Control Hub, activate SSO, select SAML and choose the type of the Webex certificate.
2. Download the Webex metadata file.
3. In Entra ID, open the Webex enterprise application, choose SAML and upload this file.
4. Copy the **Reply URL** into the field **Sign on URL** and save.
5. Assign the users and groups that may use the application.
6. Download the **Federation Metadata XML** from Entra ID.
7. Import it in Control Hub, run the test, then activate.

Two choices appear on the way:

| Choice | Options | How to decide |
| --- | --- | --- |
| Certificate of Webex | **Self-signed by Cisco** or **Signed by a public certificate authority** | Cisco recommends the first, which is renewed rarely. The second is more secure, but the metadata must be updated often, unless the IdP supports trust anchors |
| Check of the IdP metadata file | **More secure** or **Less secure** | More secure only if a public certificate authority signed the file. If it is unsigned, self-signed or signed by a private authority, only Less secure works |

> **Exam trap.** "Less secure" doesn't turn off the signature of the assertions. It says how Control Hub validates the metadata *file*. An IdP such as Okta, which doesn't sign its metadata, needs this option.

<!-- section: uid | objectives: 1.1.1 -->
## The identifier: the value of uid

At each sign-in, Webex reads the attribute `uid` in the assertion and looks for a user who has this email address. The IdP administrator can send any attribute of the directory under this name: the email address, the user principal name (UPN) or an alternative address. Only the result counts: the value must equal **one of the user's email addresses in Webex**.

In the logistics company, some users sign in and others don't. This is an extract of the assertion for one of the second group:

```text
<NameID Format="urn:oasis:names:tc:SAML:2.0:nameid-format:transient">...</NameID>
<Attribute Name="uid">
  <AttributeValue>alopez@corp.example.com</AttributeValue>
</Attribute>

User in Control Hub:  Ana Lopez    Email: ana.lopez@example.com
```

The format of the NameID is right and the attribute has the right name. The value is the problem: Entra ID sends the UPN, and Webex knows only the mail address. Two repairs are possible:

- change the claim at the IdP so that `uid` carries the mail address;
- keep the UPN in the claim, and add it to the user in Webex as an alternative email address. It must be unique and belong to a verified domain.

The second choice suits a company where people sign in with the UPN while their calendar uses the mail address. The primary address in Webex must remain the one of the calendar (chapter 13).

| Evidence in the assertion | Cause |
| --- | --- |
| No attribute `uid` | The claim is missing at the IdP, or it has another name than the one that Webex expects |
| `uid` holds a short name such as `alopez` | The wrong directory attribute is mapped |
| `uid` holds an address that Webex doesn't know | The user doesn't exist, or has another address |

By default, Webex expects the name `uid`. The SAML mapping in Control Hub can use another attribute name, if both administrators agree.

With AD FS, the claim rule sends the LDAP attribute `E-Mail-Addresses` as the outgoing claim `uid`. If Integrated Windows Authentication is on, applications authenticate the person who is signed in to **Windows**, whatever address was typed in Webex.

> **Exam tip.** To read the assertion, use a SAML tracer extension in the browser and the web version of the Webex App. "Some users can't sign in" points to the value of `uid`. "Nobody can" points to the agreement or a certificate.

<!-- section: test-activation | objectives: 1.1.1 -->
## Test, then activate

**Test SSO setup** opens a browser tab where you sign in at the IdP. The test changes nothing for the users: SSO takes effect only when you confirm that the test succeeded and activate it.

| Result of the test | Look at |
| --- | --- |
| Authentication error on the IdP's page | The credentials: user name and password |
| Error on a Webex page | The agreement: metadata files, claim, entries copied by hand |
| Success, but a colleague fails later | Your browser had an open session. Copy the test URL into a **private window** |

<!-- section: just-in-time | objectives: 1.1.1 -->
## Creating accounts at sign-in: just-in-time

**Just-in-time (JIT)** settings are part of the SAML mapping. With **Create or activate user**, Webex creates the account of a person who has authenticated at the IdP and has no active user. With **Update user with SAML attributes**, it refreshes the profile from the assertion: name, department, phone numbers and others.

The conditions are strict:

- SSO already works;
- the email domains are verified **and** claimed (chapter 42);
- **Block user profile update** is on, and self-registration is allowed;
- the organization uses neither Directory Connector nor the synchronization from Entra ID. With one of them, JIT creates and updates nothing.

JIT has limits too. A new user gets a licence only if an automatic licence template exists. The assertion can add a user to a group, but JIT never removes a user from a group and never deletes a user. If addresses can change at the IdP, map a permanent identifier to the linking attribute `externalId`: Webex then finds the same user again.

> **Exam trap.** "An employee left, so the next sign-in will remove the account." With JIT, no: the employee no longer signs in, and JIT doesn't delete. A synchronization does this work.

<!-- section: several-idps | objectives: 1.1.1 -->
## Several identity providers and routing rules

After a merger, two companies may share one Webex organization and keep two identity providers. Control Hub accepts several: SAML, OpenID Connect, or Webex itself as the identity provider. For OpenID Connect, there is no metadata file: enter the client ID, the client secret, the scopes, and the discovery URL or each endpoint. **Routing rules** choose the provider of each user, by email **domain** or by **group**.

```text
Rule       If the user belongs to         Use this identity provider
Rule 1     domain: partner.example.com    Okta (SAML)
Default    everybody else                 Entra ID (SAML)
```

- The first provider that you configure receives the **Default** rule automatically.
- A provider added without a routing rule is listed, but it isn't active.
- The Default rule can't be deactivated or deleted. You can only choose another provider for it.
- One sign-in uses one provider from start to finish. A user can't pass the password step at Entra ID and the second factor at a second provider that Webex would call. Multifactor authentication belongs to the provider that the rule chose.

**Deactivate SSO** acts on all the providers of the organization. To retire a single one, change its rules first, then delete it.

<!-- section: certificates | objectives: 1.1.1 -->
## Two certificates to renew

Each side has a certificate with an expiry date. If either one expires, users may lose access. The renewals go in opposite directions:

| | IdP certificate | Webex (SP) certificate |
| --- | --- | --- |
| Renewed at | The identity provider | Control Hub, **Renew certificate** |
| What you carry | New IdP metadata → **Control Hub** | New Webex metadata or certificate → **the IdP**, or all of them |
| Then | Test, and activate | Confirm in Control Hub that the IdPs are updated |
| Precaution | The change can take time: don't wait for the last day | Plan a maintenance window if the IdP accepts only one certificate |

The renewal of the Webex certificate deserves care. When you select the type of certificate in the wizard, the new one is **created immediately**. With an IdP that holds a single certificate, new sign-ins stop until this IdP has the new metadata. Users who are already signed in keep working. The wizard asks which kind of IdP you have: one certificate, or several.

In the **Notifications** of Control Hub, two rules warn before the dates: **SSO IDP Certificate expiry** and **SSO SP Certificate expiry**. The alerts always appear in Control Hub, and can also go to an email address or a Webex space.

> **Exam trap.** The alert says "IdP certificate", and an administrator renews the Webex certificate. The expiring one is still there, and a second one now waits for its import at the IdP. Read which side expires, then carry the file to the **other** side.

<!-- section: recovery | objectives: 1.1.1 -->
## Recovery, deactivation and logout

If the agreement breaks, administrators can be locked out like everybody else. The **SSO self recovery** option gives them access to Control Hub, where they can update or disable SSO. A Cisco partner that manages the organization can also disable it.

Deactivation is a real change, not a pause:

- users authenticate again with a password kept by Webex, and those who never had one must create it;
- users who are signed in with a valid token continue to work;
- the certificates of the agreement are removed, and a later return to SSO means the complete setup again.

**Single Logout (SLO)** is a separate part. Without a logout URL, a user who signs out of Webex keeps the session at the IdP, and the next sign-in may not ask for a password. On shared computers, configure SLO if the IdP supports it: the Webex addresses are in the SP metadata.

<!-- section: key-points -->
## Key points

- SSO authenticates. Users come from another source, unless just-in-time creation is on.
- Webex metadata goes to the IdP, IdP metadata goes to Control Hub; test, then activate.
- `uid` must carry an email address that the user has in Webex.
- Webex supports SP-initiated sign-in only: test from Control Hub, in a private window.
- JIT needs claimed domains and no directory synchronization; it never deletes.
- With several providers, a routing rule activates each one; the Default rule always remains.
- An expired certificate on either side blocks sign-in. The new metadata goes to the side that didn't change.
- SSO self recovery gives access back to administrators.
