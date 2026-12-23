Topic 2.2 is an "Implement" topic: make a user or a device authenticate with an **identity certificate**. The certificate replaces, or completes, what the user types: no password to steal, no code to approve. SCOR and SISE teach the certificate authority (CA), EAP-TLS and Cisco ISE; this chapter configures Cisco Secure Access, which uses identity certificates in two places: the **enrollment in client-based Zero Trust Access** and the **VPN connection**. Expect a requirement or a failure, and a choice of certificate, field, store or option.

<!-- section: how-it-works | objectives: 2.2.1 -->
## What an identity certificate proves

An identity certificate binds a public key to a name, under the signature of a CA. In TLS, the server can ask the client for its certificate. The client then answers with two things:

1. the **certificate**, which anyone may copy;
2. a **signature** made with the private key (the `CertificateVerify` message in TLS 1.3), which proves that the client holds the key.

The server accepts the client only if every check succeeds:

| Check | Question | Typical failure |
| --- | --- | --- |
| Chain | Was it issued by a CA that I trust for this use? | CA certificate missing, or uploaded for another purpose |
| Validity | Is today inside its dates? | Certificate or CA expired |
| Usage | Is it meant for client authentication? | Extended key usage without Client Authentication |
| Revocation | Has the CA withdrawn it? | Listed in the CRL, or OCSP answers "revoked" |
| Possession | Does the client sign with the private key? | Certificate imported without its key |
| Identity | Which user or device is it? | The name is in another field, or the user is unknown |

> **Exam trap.** The server stores the **CA certificate**, never the private keys of the users. The device stores its identity certificate **and** its private key. You upload the CA certificate, not one certificate per user.

<!-- section: user-or-device | objectives: 2.2.1 -->
## User certificate or device certificate

| | User certificate | Device (machine) certificate |
| --- | --- | --- |
| Names | A person: email address or user principal name (UPN) | A computer: its host name |
| Windows store | Store of the user | Store of the machine (Local System) |
| Available | When the user has logged in | From the start of the computer, before any login |
| Proves | Who is connecting | That it is a computer to which the organization issued a certificate |
| Typical use | Zero Trust Access enrollment, user VPN | Machine tunnel, second certificate in a user VPN |

A certificate alone does not say whether the disk is encrypted or the firewall active: that is posture (chapter 24). To check the person too, add an MFA login (chapter 23).

> **Exam trap.** A device certificate **identifies** the computer, it does not **assess** it. "Only corporate computers" can be met by a device certificate; "only computers with an encrypted disk" needs a posture profile.

<!-- section: ca-upload | objectives: 2.2.1 -->
## Preparing Secure Access: the CA certificate and its purposes

Before any use, two things must exist: identity certificates signed by the CA of the organization on the devices, distributed for example by the device management tool, and the certificate of this CA in Secure Access. A Full Admin uploads it in the **Client authentication** part of the certificates page and selects at least one **purpose**:

| Purpose | What the CA certificate validates |
| --- | --- |
| **VPN Authentication** | Identity certificates presented at each VPN connection |
| **ZTA enrollment** | Identity certificates presented when a device enrolls in, or renews, Zero Trust Access |
| **Endpoint DLP enrollment** | Enrollment for endpoint data loss prevention |

The same CA certificate can serve several purposes, or each purpose can have its own. If intermediate CAs sign the certificates, the upload must include them, to complete the chain of trust. A CA certificate **provided by Cisco** for VPN cannot be used for ZTA enrollment.

This page is different from two others with similar names:

| Certificate | Role |
| --- | --- |
| CA for client authentication | Secure Access checks **users and devices** |
| Service provider and identity provider certificates (SAML) | Secure Access and the IdP check each other's messages (chapter 25) |
| Root certificate for decryption | Devices trust the certificates that Secure Access creates when it inspects web traffic (chapter 42) |

> **Exam trap.** Installing the decryption root certificate on the devices does not authenticate anyone. The direction is reversed: there, the device checks Secure Access.

<!-- section: zta-enrollment | objectives: 2.2.1 -->
## Enrolling devices in Zero Trust Access with a certificate

A device must enroll before the Zero Trust Access module of Cisco Secure Client can use it. SSO is the default method; the certificate method replaces it on the devices that receive the configuration file:

| | SAML (single sign-on) | Certificate |
| --- | --- | --- |
| Action of the user | Opens the client and logs in to the IdP | **None**: enrollment is silent |
| Unenrollment by the user | Possible | Needs administrator rights on the device |
| Periodic renewal | Required | Required, but automatic while the requirements are met |
| Preparation | IdP configured in Secure Access | Identity certificates, CA upload, configuration file on the devices |

The steps for certificates:

1. **Issue an identity certificate to each user of each device.** It must be tied to a **user, not to the device**. The subject alternative name (SAN) contains the email address of the user, or the UPN contains the user name; if both are present, the UPN is used. This user must be known in Secure Access.
2. **Install it in the store of the user**: Windows user store, macOS Keychain, or the directory `~/.cisco/certificates/client/` on Linux.
3. **Upload the CA certificate** with the purpose **ZTA enrollment**.
4. **Download the enrollment configuration file.** It lists all the CA certificates designated for ZTA enrollment and is signed against tampering.
5. **Distribute the file** to the devices, in a directory that only an administrator can change:

```text
Windows        C:\ProgramData\Cisco\Cisco Secure Client\ZTA\enrollment_choices
macOS, Linux   /opt/cisco/secureclient/zta/enrollment_choices
File           <orgID>_ZTA_Enroll_Cert.json
```

The client selects a certificate whose issuer matches one of the CAs in the file, and enrolls. Keep **one** enrollment file on the device; its name may change.

The device also needs hardware protection for its keys, whatever the method: **TPM 2.0** on Windows and Linux, **Secure Enclave** on macOS.

**Zero trust access before login.** An option keeps private resources reachable before the user logs in to Windows and after they log out. It is for **Windows** computers used by **one person**, who must have logged in and enrolled once. It needs an enrollment configuration file, for SSO or for certificates. No one can answer a prompt then: posture is limited to the operating system version, and step-up authentication is not possible.

> **Exam trap.** As soon as the certificate file is on a device, **SAML enrollment is disabled** on it. A device with the file but without a valid user certificate cannot fall back to the login page.

> **Exam trap.** For ZTA enrollment, a certificate that contains only the host name does not work, even if the CA is trusted: Secure Access must find a user.

<!-- section: vpn-certificates | objectives: 2.2.1 -->
## Certificates in the VPN profile

In a VPN profile of Secure Access, the authentication protocol is **SAML**, **RADIUS** or **Certificate**. SAML and RADIUS can be combined with certificates:

| Setting | What the client must present |
| --- | --- |
| **Certificate** | A client certificate; no login page |
| **SAML** or **RADIUS**, with a single CA certificate | The login **and** a certificate |
| **SAML** or **RADIUS**, with multiple certificates | The login, the machine certificate **and** the user certificate |

Chapter 47 covers the VPN service and ISE as a RADIUS server. RADIUS as the only factor is strongly discouraged.

**Which user is it?** With certificate authentication, Secure Access maps a field of the certificate to the user name:

- **Primary field to authenticate**, then **Secondary field to authenticate**. By default, the common name (CN) and the organizational unit (OU). If your users are known by email address or UPN, choose the field that contains it.
- With **multiple certificate authentication**, also choose the certificate that gives the name: **First Cert** is the machine certificate, **Second Cert** the user certificate. Without this option, the user certificate is used.

Example: a company wants single sign-on with MFA, only from its own computers.

```text
VPN profile         corp-users
Protocol            SAML
CA certificates     Example Corp Issuing CA (purpose: VPN Authentication)
Result              correct SAML login, no certificate from this CA  -> refused
                    certificate from this CA, SAML login failed      -> refused
                    both                                             -> connected
```

**Machine tunnel.** A machine tunnel connects the computer when it starts, before any user logs in, so that updates and login scripts work away from the office. No user interaction is possible, so it authenticates with a certificate, read from the **machine store** on Windows. The identity can be:

| Identity | Field to choose | Property of the identity in Secure Access |
| --- | --- | --- |
| The computer | The field with the device name | Endpoint devices: **Hostname** |
| A user | The field with the email address or UPN | Users: **Email** |

These identities come from Active Directory through the connector. When the user starts their own VPN, the machine tunnel disconnects; it comes back when that VPN ends. It is for computers away from the office network, and it does not support a proxy.

> **Exam trap.** A certificate in the **user** store is not available to a machine tunnel. Install the certificate in the machine store.

<!-- section: lifecycle | objectives: 2.2.1 -->
## Renewal, revocation and removal

**Revocation** withdraws a certificate before its expiry date, and it has two parts: the CA must publish it, and the verifier must look.

| Method | How it works |
| --- | --- |
| **CRL** (certificate revocation list) | The CA publishes the list of revoked certificates; its address is in the certificate (CRL distribution point, CDP) |
| **OCSP** (Online Certificate Status Protocol) | The verifier asks about one certificate; the answer is good, revoked or unknown. The address is in the certificate (Authority Information Access, AIA) or entered manually |

In Secure Access, open the uploaded CA certificate, enable the **revocation check** and select OCSP and the CRL distribution point.

What happens when you act on the **CA certificate** depends on the purpose:

| Action | VPN Authentication | ZTA enrollment |
| --- | --- | --- |
| Delete the CA certificate, or clear the purpose | Access is prevented **immediately** | New enrollments and renewals fail; devices already enrolled **keep their access** for now |
| Replace a CA certificate (expired, deleted or revoked) | Upload the new one | Upload the new one **and distribute a new configuration file** |

Secure Access shows a banner for the certificates that have expired or expire within 90 days.

**To remove one device or user from ZTA for good**, follow this order:

1. Remove the user from the **identity provider** (up to 30 minutes to take effect).
2. **Unenroll** the device in Secure Access.
3. With certificates, also remove the identity certificate from the user store. The VPN may use the same certificate.
4. Revoke the certificate on the CA.
5. Remove the enrollment configuration file from the device.

If a step is missing, the user may enroll again, with SSO.

> **Exam trap.** Deleting the CA certificate to stop **one** stolen laptop cuts every VPN user of that CA, and does not cut the ZTA devices already enrolled. Revoke the certificate of the laptop instead.

<!-- section: troubleshooting | objectives: 2.2.1 -->
## Symptoms and causes

| Symptom | Check first |
| --- | --- |
| No device enrolls in ZTA; VPN with the same CA works | The purpose **ZTA enrollment** is not selected, or the configuration file is not on the devices |
| One user cannot enroll | SAN without the email address or UPN of the user; certificate in the wrong store; user unknown in Secure Access |
| Enrollment fails since the CA was replaced | Old configuration file on the devices |
| VPN: valid certificate, but the wrong user name or an unknown user | Primary field to authenticate; First Cert or Second Cert |
| The login page never appears for ZTA enrollment | A certificate configuration file is on the device |
| A revoked certificate still connects | Revocation check not enabled on the CA certificate, or CRL not published |

> **Exam tip.** Match the words to the method. "Without user action", "users must not unenroll": certificate enrollment. "Before the user logs in": machine tunnel with a certificate in the machine store. "Contractors with their own laptops": SAML login, because the organization does not manage them.

<!-- section: key-points -->
## Key points

- The verifier holds the CA certificate; the device holds the identity certificate and its private key.
- User certificate: email or UPN, user store. Device certificate: host name, machine store.
- One CA upload, several purposes: VPN Authentication, ZTA enrollment, Endpoint DLP enrollment.
- ZTA enrollment by certificate is silent, needs a user certificate and the signed configuration file, and disables SAML enrollment on the device.
- VPN: Certificate alone, or SAML or RADIUS with one or multiple certificates; the primary field gives the user name (CN and OU by default).
- Revoke at the CA and enable the check (OCSP, CRL) in Secure Access. Deleting the CA certificate stops VPN at once, but not the devices enrolled in ZTA.
