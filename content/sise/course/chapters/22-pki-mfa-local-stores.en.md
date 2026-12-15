Chapter 21 covered Active Directory and LDAP. This chapter covers the other identity sources of topic 2.2: the **local** stores that live inside ISE, the **PKI** that ISE trusts for certificate-based authentication, and the **multifactor** options (a RADIUS token server, RSA SecurID or Cisco Duo). It also covers **identity source sequences**, which chain several stores in one authentication rule. Exam items give a credential type, a set of stores and a symptom ("EAP-TLS fails for every user of one CA", "the user is never looked up in AD", "the contractor is locked out after three tries") and ask which store, setting or failure option explains it.

<!-- section: local-stores | objectives: 2.2.5 -->
## Local identity stores

ISE keeps three kinds of identities in its own database:

| Local store | What it holds | Where |
| --- | --- | --- |
| Internal Users | Network access users with a password, user identity groups and custom attributes | **Administration > Identity Management > Identities > Users** |
| Internal Endpoints | MAC addresses of endpoints, with their endpoint identity group and profile | Context Visibility and endpoint identity groups; used by MAB (chapter 25) |
| Guest Users | Guest accounts created by sponsors or self-registration | Guest portals (chapter 33) |

The internal user store supports every password protocol ISE knows, including the ones that AD, LDAP and token servers cannot handle. The ISE 3.5 protocol table also has an **ODBC** column (an SQL database used as an identity source), which supports the same password protocols as the internal store:

| Protocol | Internal Users | Active Directory | LDAP | RADIUS token or RSA | ODBC |
| --- | --- | --- | --- | --- | --- |
| PAP, EAP-GTC | Yes | Yes | Yes | Yes | Yes |
| MS-CHAPv1, MS-CHAPv2, EAP-MSCHAPv2, LEAP | Yes | Yes | No | No | Yes |
| CHAP, EAP-MD5 | Yes | No | No | No | Yes |
| EAP-TLS, PEAP-TLS | No password check: the certificate authenticates; a store is optional, for authorization or binary comparison | | | | |

An internal user's **Password Type** is either Internal Users or an external store (AD, LDAP, ODBC, RADIUS Token, RSA). With an external password type, ISE keeps the account and its groups locally but checks the password elsewhere. A **user identity group** can be used in an authorization condition (`IdentityGroup.Name EQUALS User Identity Groups:Employee`, for example) only when the user authenticated against the Internal Users store. Default user identity groups include **Employee**, **All_Accounts**, **Group_Accounts**, **Own_Accounts** and the guest types **GuestType_Contractor**, **GuestType_Daily**, **GuestType_Weekly** and **GuestType_SocialLogin**.

The global password policy is in **Administration > Identity Management > Settings > User Authentication Settings**:

- **Password Lifetime**: "Change password every n days" (1 to 3650), optionally disabling the account when the password is not changed, and a reminder email before expiry. Per user, **With Expiration** (60 days by default) or **Never Expires**, which overrides the global setting.
- **Lock/Suspend Account with Incorrect Login Attempts**: 3 to 20 failed attempts.
- **Account Disable Policy**: disable an account when a date is exceeded, n days after creation or last enable, or after n days of inactivity. A date set on the user overrides the global date. **Disable account after n days of inactivity** applies only to Internal Users with internal passwords, and Cisco warns that a logging **collection filter** can disable active accounts, because the syslog messages of their successful authentications then never reach the MnT node.

**Internal Endpoints** stores MAC addresses with their endpoint identity group. ISE creates **Blocked List**, **GuestEndpoints**, **Profiled**, **RegisteredDevices** and **Unknown** by default. An endpoint statically assigned to a group stays there: the profiler cannot move it.

> **Exam trap.** EAP-MD5 and CHAP are supported by the internal store (and ODBC), never by Active Directory, LDAP or a RADIUS token server. A policy that authenticates EAP-MD5 or CHAP users against Active Directory or LDAP always fails, whatever the account state.

<!-- section: identity-source-sequences | objectives: 2.2.5, 2.2.3 -->
## Identity source sequences

An authentication rule points at one identity source. When users live in several stores, create an **identity source sequence** in **Administration > Identity Management > Identity Source Sequences > Add**:

1. Name the sequence.
2. Optionally check **Select Certificate Authentication Profile** and choose a profile: certificate-based requests (EAP-TLS) are processed by that profile, password requests by the list.
3. Move stores to the **Selected** list and order them.
4. In **Advanced Search List**, choose what happens when a store **cannot be accessed**: **Do not access other stores in the sequence and set the AuthenticationStatus attribute to ProcessError**, or **Treat as if the user was not found and proceed to the next store in the sequence**.

Cisco words the stop rule two ways. The Asset Visibility chapter calls the search a **first match** policy: once a store finds the user, ISE does not look any further, evaluates the credentials there and returns the result. The Segmentation chapter says that ISE accesses the stores in sequence "until the authentication succeeds". Both agree that a store that does not know the user passes the request to the next store, and that an unreachable store does so only with the second Advanced Search List option. Cisco recommends three, or at most four, stores in a sequence.

ISE ships with **All_User_ID_Stores** (internal users, all AD join points and guest users), used by the default authentication rule. For Local WebAuth guests, the guest portal's authentication source and the sequence must contain the same stores. You cannot delete a sequence that a policy still uses.

Each authentication rule then has three **failure options**, each with Reject, Drop or Continue:

| Situation | Default action |
| --- | --- |
| Authentication failed | Reject |
| User not found | Reject |
| Process failed (store unreachable, ProcessError) | Drop |

**Continue** passes the request to authorization even though authentication failed. It is useful for MAB host lookup (the default MAB rule continues when the endpoint is unknown, so a guest redirect can be authorized) and for PAP/ASCII. ISE cannot continue a request when the protocol needs the password to build the session, such as MS-CHAPv2 and PEAP or EAP-FAST with an MS-CHAPv2 inner method: these are always rejected.

> **Exam tip.** Keep each user name in one store of the sequence, and order the stores so that most users are found early. "Users stop at the first store and the second store is never queried" usually means the Advanced Search List is set to **Do not access other stores** and the first store is unreachable (ProcessError).

<!-- section: pki-trust | objectives: 2.2.3 -->
## PKI: what ISE trusts and what it presents

Certificate-based authentication involves two different stores on ISE:

| Store | Path | Role in EAP |
| --- | --- | --- |
| System certificates | **Administration > System > Certificates > System Certificates** | What a PSN presents. The certificate with the **EAP Authentication** usage is the server certificate of PEAP, EAP-TLS, EAP-FAST, EAP-TTLS and TEAP. Other usages: Admin, RADIUS DTLS, Portal, SAML, pxGrid, TACACS. One certificate per usage per node |
| Trusted certificates | **Administration > System > Certificates > Trusted Certificates** | Which CAs ISE accepts. Managed on the PAN and replicated to every node |

Each trusted certificate has usage check boxes. **Trust for client authentication and Syslog** is the one EAP-TLS needs: without it, ISE does not accept client certificates issued by that CA. **Trust for authentication within ISE** is for node-to-node trust (registration, pxGrid), **Trust for certificate based admin authentication** for admin login with a certificate, and **Trust for authentication of Cisco Services** for external Cisco services such as the feed service.

ISE builds the chain from the client certificate up to a trusted root. If the client sends only its leaf certificate, the **intermediate** CA must be in the trusted store. A root CA certificate that the client sends inside the TLS exchange is not trusted because it was sent: it must already be in the store.

The client must also trust the EAP Authentication certificate of every PSN (chapter 23).

> **Exam trap.** Importing the issuing CA without checking **Trust for client authentication and Syslog** leaves EAP-TLS failing with an unknown-CA error in Live Logs. The certificate is in the store, but not trusted for that purpose.

<!-- section: certificate-status | objectives: 2.2.3 -->
## Revocation: OCSP and CRL

Revocation checking is set per trusted CA certificate, in its **Certificate Status Validation** settings:

| Setting | Effect |
| --- | --- |
| Validate against OCSP Service | Queries the OCSP responder of an **OCSP Client Profile** for each client certificate |
| Reject the request if OCSP returns UNKNOWN status | An unknown answer fails the authentication |
| Reject the request if OCSP Responder is unreachable | A down responder fails every authentication for that CA |
| Download CRL, CRL Distribution URL | ISE fetches the CRL (HTTP, HTTPS, LDAP or LDAPS URL) and caches it |
| Bypass CRL Verification if CRL is not Received | When unchecked, every request with a certificate signed by that CA is **rejected** until the CRL is received |
| Ignore that CRL is not yet valid or expired | Keeps using a CRL outside its validity dates; when unchecked, such a CRL makes every authentication with that CA's certificates fail |

When both are enabled, OCSP is used first, and the CRL only when OCSP cannot determine the status. With the reject options set, an unreachable responder or an expired CRL blocks every user of that CA.

> **Exam tip.** "After the CA's CRL server was moved, every EAP-TLS user of that CA fails while PEAP users are fine" points to the CRL: the URL is wrong and **Bypass CRL Verification if CRL is not Received** is unchecked.

<!-- section: certificate-authentication-profile | objectives: 2.2.3 -->
## Certificate authentication profiles

A **certificate authentication profile** (CAP) tells ISE how to turn a client certificate into a user identity. Create it in **Administration > Identity Management > External Identity Sources > Certificate Authentication Profile > Add**:

- **Identity Store**: optional. Basic certificate checking (chain, validity, revocation) needs none. To look up groups for authorization, or to compare the certificate with the one stored for the user, select AD or LDAP.
- **Use Identity From**: the certificate attribute that becomes the user name, such as **Subject - Common Name**, or **Subject Alternative Name - Other Name** for smart cards such as CAC. With AD, **Any Subject or Alternative Name Attributes in the Certificate** searches AD for the UPN instead.
- **Match Client Certificate Against Certificate In Identity Store**: **Never**, **Only to resolve identity ambiguity** (AD) or **Always perform binary comparison**. Binary comparison checks that the presented certificate is the one published in the user's directory object; it requires AD or LDAP.

ISE ships with **Preloaded_Certificate_Profile**. The CAP is used directly as the identity source of an EAP-TLS authentication rule, or attached to an identity source sequence.

<!-- section: mfa-token-servers | objectives: 2.2.4 -->
## Multifactor with RADIUS token servers and RSA SecurID

ISE supports one-time passwords through two external identity sources:

- **RADIUS Token**: any server that follows RFC 2865 (RSA SecurID through its RADIUS interface, SafeWord and others). ISE forwards the user name and passcode. Supported protocols are RADIUS PAP, PEAP with inner EAP-GTC and EAP-FAST with inner EAP-GTC, because the passcode must reach ISE in a form it can forward.
- **RSA SecurID**: native agent integration. ISE imports the `sdconf.rec` file and uses the node secret; ISE supports one RSA realm.

RADIUS Token settings to know:

| Setting | Default and notes |
| --- | --- |
| Primary and secondary server | **Always Access Primary Server First**, or **Fallback to Primary Server after** n minutes |
| Treat Rejects as | **authentication failed** or **user not found** (to fall through an identity source sequence) |
| Passcode caching | 30 seconds by default, 1 to 900; recommended only with an encrypted protocol such as EAP-FAST with EAP-GTC |
| Identity caching | Disabled by default; 120 minutes when enabled, 1 to 1440 |
| Message Authenticator Required On Response | When checked, a response without the Message-Authenticator attribute is invalid (BlastRADIUS protection); not enabled by default after an upgrade to ISE 3.5 |
| Authorization attribute | Reads a returned attribute (by default **CiscoSecure-Group-Id**) for authorization |

A RADIUS token server cannot be part of an attribute retrieval sequence, and it is not suitable for MAB: use **Process Host Lookup** against internal endpoints instead.

<!-- section: mfa-duo | objectives: 2.2.4 -->
## Multifactor with Cisco Duo

There are two ways to add Duo as a second factor:

| | Duo as an external RADIUS server (Duo Authentication Proxy) | Native Duo integration (ISE 3.3 patch 1 and later) |
| --- | --- | --- |
| Where configured in ISE | External RADIUS server, used through a **RADIUS Server Sequence** in the policy set | **Administration > Identity Management > External Identity Sources > MFA** |
| Primary authentication | Done by the proxy against AD, LDAP or another RADIUS server | Done by ISE first, then the request is sent to Duo |
| Policy | Policy set uses the RADIUS server sequence | **MFA Policy** under **Policy > Policy Sets > Default**, and under Device Admin policy sets for TACACS+ |

The native integration is the current approach; the proxy method is still supported. Native integration requirements and limits:

1. Enable the **MFA** toggle in **Administration > Identity Management > Settings > External Identity Sources Settings** (first connection only).
2. In the Duo Admin Panel, create the **Cisco ISE Admin API** and **Cisco ISE Auth API** applications; the wizard asks for the **API hostname** and the integration and secret keys of both.
3. Configure **Identity Sync**: select AD join points and AD groups whose users are synchronized to Duo (name, email, user name). Group names are not synchronized.

It needs ISE **Advantage** licenses, a Duo Essentials, Advantage or Premier plan, and Active Directory integration. Use cases are **VPN user authentication** (PAP, PEAP, EAP-TLS, EAP-TTLS) and **TACACS+ admin access**. The second factor is **Duo Mobile push** or **phone call**; passcodes, OTP, biometrics and EAP-GTC are not supported for VPN, and **PEAP-MSCHAPv2 is not supported**.

> **Exam trap.** The native Duo integration lists only two use cases: VPN user authentication and TACACS+ admin access. An answer that adds a Duo push to wired or wireless 802.1X through the MFA policy describes a use case the integration does not list. Also check the inner method: a VPN using PEAP-MSCHAPv2 cannot use it.

<!-- section: key-points -->
## Key points

- Local stores: Internal Users, Internal Endpoints, Guest Users. Among the stores of this course, only Internal Users handles CHAP and EAP-MD5 (the protocol table also lists ODBC); LDAP cannot do MS-CHAP.
- Password policy is in User Authentication Settings: lifetime 1 to 3650 days, lockout after 3 to 20 failures, account disable by date, age or inactivity; per-user settings override global ones.
- Identity source sequences search the stores in order ("first match" in the Asset Visibility chapter); a user not found moves on, and the Advanced Search List decides whether an unreachable store stops the search (ProcessError) or counts as user not found.
- Failure options: authentication failed and user not found reject by default, process failed drops; Continue is for MAB and PAP-type requests.
- EAP-TLS needs the issuing CA (and intermediates) trusted for client authentication; ISE presents its EAP Authentication system certificate, which clients must trust.
- OCSP is checked before the CRL; the reject and bypass options decide whether a revocation outage blocks users.
- A certificate authentication profile maps a certificate attribute to an identity; binary comparison needs AD or LDAP.
- One-time passwords use RADIUS Token or RSA SecurID with PAP or GTC inner methods; native Duo MFA (3.3 patch 1+) covers VPN and TACACS+ with push or phone call.
