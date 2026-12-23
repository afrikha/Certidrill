With SAML 2.0, an application stops handling passwords: it trusts a signed statement from an identity provider. That statement can carry more than "this is Ana". If the identity provider also checks the device before it signs, the application receives the result of a **user and device** trust decision without any change to its code. This chapter covers the roles, the exchange, the settings of the application's side, the certificates behind the trust, and the device checks for computers and phones. The connection between identity sources, and account provisioning, are in chapter 26.

<!-- section: roles-exchange | objectives: 2.5.1 -->
## Roles and exchange

| Role | Does | Examples |
| --- | --- | --- |
| **Identity provider (IdP)** | Authenticates the user, builds and signs the **assertion** | Duo Single Sign-On, Microsoft Entra ID, Okta |
| **Service provider (SP)** | Trusts the IdP, checks the assertion, opens a session | A SaaS application, Cisco Secure Access |
| **Browser** | Carries the messages between them | The user's web or mobile browser |

The usual exchange starts at the application (**SP-initiated**):

1. The user opens the application, which has no session for this browser.
2. The SP redirects the browser to the IdP with an **AuthnRequest**. It keeps the requested page in **RelayState** or in its own state.
3. The IdP authenticates the user, or uses the session that already exists. Multifactor authentication and device checks happen **here**. If the request contains `ForceAuthn` set to true, the IdP must authenticate the user again instead of using its session.
4. The IdP returns an HTML form that the browser posts to the SP's **assertion consumer service (ACS) URL**. The form contains the SAML response with the signed assertion.
5. The SP validates the assertion, creates its own session and shows the requested page.

In an **IdP-initiated** login, the user starts from a portal of the IdP. There is no AuthnRequest: the SP receives an unsolicited response. Not every SP accepts it: Cisco Secure Access with Duo SSO supports SP-initiated authentication only.

The IdP and the SP do not need a direct connection to each other in this exchange, because the browser carries both messages. The user must reach both.

> **Exam trap.** The service provider never sees the password or the second factor. If a stem asks where to require phishing-resistant authentication or a managed device for a SAML application, the answer is the policy of the **identity provider**.

<!-- section: assertion | objectives: 2.5.1 -->
## What the service provider checks

The main fields of an assertion, for a fictional application:

```text
Issuer           https://idp.example.com/saml
NameID           ana@example.com
Recipient        https://app.example.com/saml/acs
InResponseTo     _req-7f31
Audience         https://app.example.com/saml/metadata
NotOnOrAfter     2026-12-22T09:05:00Z
AuthnStatement   authenticated 2026-12-22T09:00:00Z
Attributes       department = Finance
Signature        made with the IdP's private key
```

| Check by the SP | Protects against | If it fails, look at |
| --- | --- | --- |
| **Signature**, verified with the IdP's certificate | A forged or modified assertion | An old or wrong IdP certificate in the SP |
| **Issuer** | An assertion from another IdP | The IdP's entity ID |
| **Audience** contains the SP's entity ID | An assertion issued for another application | The SP's entity ID entered at the IdP |
| **Recipient** is the SP's own ACS URL | Delivery to another address | The ACS URL entered at the IdP |
| **NotOnOrAfter** has not passed | Use of an old assertion | The clocks of both sides |
| **InResponseTo** matches the request | An answer to a request that was never made | A response that arrives without its request |
| The assertion ID was not used before | Replay | -- |

With the HTTP POST binding, the assertion **must be signed**: it passes through the user's browser. **Encryption** of the assertion is a separate option. It hides the content from the browser; it does not replace the signature.

Three kinds of statement can appear: **authentication** (who authenticated, when), **attribute** (department, group, email) and **authorization decision**.

> **Exam trap.** Signing proves origin and integrity; encryption provides confidentiality. "Users must not be able to read the attributes in the assertion" is encryption. "The application must detect a changed attribute" is the signature.

<!-- section: configure-sp | objectives: 2.5.1 -->
## Configuring the trust between both sides

Each side needs a few values from the other. Exchange them as **metadata** (an XML file or a URL) whenever both products support it: this avoids typing errors. Otherwise, enter them by hand.

| Value | Comes from | Entered at |
| --- | --- | --- |
| IdP entity ID (issuer) | IdP | SP |
| Single sign-on URL | IdP | SP |
| Signing certificate of the IdP | IdP | SP |
| SP entity ID | SP | IdP |
| ACS URL | SP | IdP |

In Duo Single Sign-On, a generic SAML application adds these settings for the response:

| Setting | Decides |
| --- | --- |
| **NameID format** | The type of identifier: email address, persistent, transient, unspecified |
| **NameID attribute** | Which attribute of the user fills the NameID |
| **Signature algorithm** | The algorithm the SP supports |
| **Signing options** | Sign the response, the assertion, or both |
| **Assertion encryption** | Encrypt the assertion, if the SP supports it |
| **Map attributes**, **Role attributes** | The names under which the SP receives user attributes, roles or groups |

The **NameID** is the most common cause of "the login works at the IdP, but the application says unknown user". Its value must be the identifier that the application stores. Secure Access, for example, expects the user principal name in the NameID, and that user must already exist in Secure Access. When the directory stores another form of the name, **attribute transformations** change the value before it is sent; the rules run from top to bottom.

Two more settings of a Duo application explain many first-day failures. **User access**: no active user can log in to a new application until you grant access to all users or to selected groups. **Service Provider Login URL**: the address opened when the user starts from the portal, for an application that does not accept IdP-initiated logins.

A **persistent** identifier is the same at each login without revealing the user's name; a **transient** one gives the user a form of anonymity at the SP.

> **Exam tip.** Separate the two families of symptoms. An error page of the *identity provider* points to the request, the credentials or the policy. An error page of the *application* after a successful login points to the audience, the ACS URL, the certificate, the clock or the NameID.

<!-- section: trust-certificate | objectives: 2.5.1 -->
## Certificates behind the trust

Each side verifies the other with the certificate received in the metadata. Two pairs of keys may be involved:

| Certificate | Private key held by | Used to |
| --- | --- | --- |
| IdP signing certificate | IdP | Sign assertions; the SP verifies them |
| SP certificate | SP | Sign authentication requests, and decrypt encrypted assertions |

Plan the **renewal** of both. If the IdP starts signing with a new key and the SP still has the old certificate, the signature check fails, and so do the logins of all users.

Cisco Secure Access shows the usual options. Its service provider certificate is renewed every year:

- An IdP that reads the **metadata URL** imports the new certificate by itself. This is the preferred method, with one exception: when several Secure Access organizations use the same IdP with **organization-specific entity IDs** (chapter 26), the URL must not be used. Add the certificate by hand to each configuration of the IdP.
- Without automatic import, an administrator adds the new certificate to the IdP. This matters only if the IdP validates the signature of the requests, which many do not. An IdP that validates and still has the old certificate can refuse the logins.
- When the certificate of the *IdP* changes, upload the new IdP metadata to Secure Access, then run a login test.

<!-- section: device-trust | objectives: 2.5.1 -->
## Adding device trust at the identity provider

With Duo SSO as the IdP, the Duo policy of the SAML application decides on the device at step 3. **Trusted Endpoints** answers "is this device managed by us?". Here, *managed* means that a management tool, or Duo itself, knows the device; *unmanaged* is everything else, such as a personal laptop.

| Element | Role |
| --- | --- |
| **Management integration** (Active Directory, Intune, Jamf Pro, Meraki Systems Manager and others) | Says which devices are managed. Duo Desktop reports the identifiers of the computer, and Duo compares them with the tool's data |
| **Allow all endpoints** | Default: records the trust status, blocks nobody |
| **Block endpoints that are not trusted** | Refuses unmanaged devices |
| **Allow endpoints from these IP addresses** | Exempts some addresses from the check |
| Cisco Secure Endpoint integration | Also blocks a managed computer that Secure Endpoint reports as compromised. It doesn't check that the connector is installed or running: that is the security agent health check (chapter 24) |

The identifiers are values that Duo Desktop reports. **Device registration** binds them to the hardware: **Require devices to be registered using Duo Desktop** uses signatures from a hardware chip (TPM 2.0 on Windows and Linux, Secure Enclave on macOS). **Block devices presenting already registered device identifiers** then refuses another machine that claims the same identity. A computer without this hardware cannot register, and is blocked. Without a management tool, **Desktop Registration as Trust** treats registration itself as the proof of trust; it needs Duo Desktop required and both registration options selected, and it can't be enforced during the enrollment of a new user.

The registration happens during a login with two-factor authentication in the Universal Prompt. A login that skips it (authorized network, remembered device, Bypass status) does not register the computer.

The number of integrations depends on the tool: one for each Active Directory domain, child domains included; with the generic integration, which receives a list of device identifiers, one for each operating system.

Deploy in this order:

1. Install Duo Desktop on the managed computers.
2. Create the management integration and test it with **a group**.
3. Keep **Allow all endpoints** and read the reports: which managed devices are reported as not trusted?
4. Correct them, activate the integration for all users, then select **Block endpoints that are not trusted** in the policy of the application.

> **Exam trap.** The block option before the deployment of Duo Desktop locks out your own managed computers: Duo has no proof that they are managed. Deleting an integration while the policy still blocks has the same effect.

<!-- section: mobile | objectives: 2.5.1 -->
## Mobile devices and mobile applications

SAML web single sign-on runs in a browser. When a mobile application signs in this way, the login page of the IdP opens in a browser window on the phone, and the Duo policy of the application is applied there.

Duo Desktop does not exist for phones. The proof of trust comes from **Duo Mobile** or from a mobile management integration:

- With the **Duo Mobile** integration for iOS and Android, a phone is trusted when Duo Mobile is installed, activated for Duo Push and linked to your organization. Depending on the edition, you can also require conditions such as a screen lock or a minimum operating system version.
- During login from the phone, Duo asks the user to approve in Duo Mobile, then returns the user to the application. This check uses a push **without** a verification code, even if the policy requires Verified Duo Push.
- If you add the Duo Mobile integration beside other mobile management integrations, Duo uses Duo Mobile and stops using the others.

**Treat mobile endpoints differently** separates the choice for phones from the choice for computers. It recognizes a phone from the browser's user agent, which a user can change; Duo recommends the same setting for all endpoints.

| Requirement | Setting |
| --- | --- |
| Only company laptops open the HR application | Management integration, **Block endpoints that are not trusted** in the policy of that application |
| Personal phones allowed, but only with Duo Mobile and a screen lock | Duo Mobile integration and the **Screen Lock** setting |
| A cloned device identifier must not pass | Duo Desktop registration, block already registered identifiers |
| Managed laptops with the firewall on | Trusted Endpoints **and** a health check (chapter 24) |

<!-- section: key-points -->
## Key points

- The IdP authenticates and signs; the SP verifies and opens the session; the browser carries the messages. User and device policies are applied at the IdP.
- The SP checks signature, issuer, audience, recipient, validity time, InResponseTo and replay.
- Signature: origin and integrity. Encryption: confidentiality. With HTTP POST, the assertion must be signed.
- The IdP receives the SP's entity ID and ACS URL; the SP receives the IdP's entity ID, sign-on URL and certificate. Prefer metadata.
- "Unknown user" after a successful login: check the NameID and the account in the application.
- At each renewal, the side that verifies a signature needs the new certificate of the side that signs.
- Trusted Endpoints: integration, test group, observe, then block. Registration ties the device identity to a TPM or Secure Enclave.
- Phones: Duo Mobile proves trust; Duo Desktop does not run there.
