The certificate is what makes a BYOD device trusted after onboarding: it carries the user name and the device MAC address, and it can be revoked. Topic 5.3 asks you to configure certificates for BYOD (the internal ISE CA, its templates, or an external CA); topic 5.4 asks you to implement the device lifecycle: what happens when an employee reports a device lost or stolen, reinstates or deletes it, when an administrator revokes a certificate, and when a certificate expires. Trust stores, OCSP and CRL settings and certificate authentication profiles in general are in the PKI chapter.

<!-- section: ise-ca-hierarchy | objectives: 5.3.1 -->
## The internal ISE CA

The ISE CA issues certificates to endpoints (personal devices) from the ISE console. It signs certificate signing requests, generates and stores the keys and certificates on the PAN and the PSNs, stores the issued certificates, and runs an OCSP responder. Its hierarchy follows the deployment:

| Node | CA certificates |
| --- | --- |
| Primary PAN | **Root CA** (self-signed) and a **Node CA** signed by it |
| Secondary PAN | A Node CA signed by the root CA of the primary PAN |
| Each PSN | An **Endpoint Sub CA** and an **OCSP responder** certificate; the PSNs are subordinate CAs of the PAN |

When a device is onboarded, the **Endpoint CA of the PSN** issues its certificate. The CA certificates are listed node by node in Administration > System > Certificates > Certificate Authority > Certificate Authority Certificates, named `Certificate Services <Endpoint Sub CA/Node CA/Root CA/OCSP Responder>-<node_hostname>#certificate_number`. The service is controlled in **Internal CA Settings** (Disable Certificate Authority button; status of CA, EST and OCSP responder; OCSP responder URL; SCEP URL).

| Service | What it does | Port in the guides |
| --- | --- | --- |
| SCEP on the PSNs | Certificate enrollment during BYOD onboarding; the PSN acts as registration authority toward the internal CA or an external CA | The guide's ISE CA SCEP URL for ASA VPN enrollment uses port 9090 (`/auth/caservice/pkiclient.exe`) |
| EST | Enrollment for ECC certificates: ISE triggers an EST flow when an Android or Windows endpoint requests an ECC-based certificate | EST server on port 8084 (Cisco tech note) |
| OCSP responder | Answers certificate status requests (Good, Revoked, Unknown) from ISE and other OCSP clients such as an ASA | 2560 |

The CA and EST services run on PSNs with session services enabled; if the CA service is down, EST is down too and the BYOD flow breaks. A BYOD flow also breaks when the **Endpoint Sub CA chain is incomplete**: check it by viewing the certificate on the Certificate Authority Certificates page.

> **Exam trap.** Configuration backups do **not** include the ISE CA certificates and keys. Export them from the primary PAN with `application configure ise` (option 7, to a repository, with an encryption key) and import them on the secondary PAN (option 8). Without this, a promoted secondary PAN cannot issue and manage endpoint certificates as the same CA.

You must regenerate the CA chain (root CA, node CAs and endpoint CAs) when the **domain name or host name** of the PAN or a PSN changes: Certificate Signing Requests > Generate Certificate Signing Requests (CSR) > **ISE Root CA**. For a PSN host name change, deregistering and registering the PSN again also provisions a new subordinate certificate. To make ISE part of a corporate PKI, generate an **ISE Intermediate CA** CSR on the primary PAN, have the external CA sign it, import the external root into the Trusted Certificates store and bind the signed certificate: the external CA becomes the root, the PAN its subordinate, the PSNs subordinates of the PAN. An endpoint carrying a certificate issued by the ISE CA of **another** deployment authenticates only after that deployment's root CA, node CA and endpoint sub CA certificates are imported into the Trusted Certificates store.

<!-- section: certificate-templates | objectives: 5.3.1 -->
## Certificate templates

A certificate template defines what the CA puts in every certificate it issues from it: subject, Subject Alternative Name (SAN), key type, key size or curve, the SCEP RA profile to use, validity period and Extended Key Usage (EKU). Templates are in Administration > System > Certificates > Certificate Authority > Certificate Templates. Default templates:

| Template | Use |
| --- | --- |
| `EAP_Authentication_Certificate_Template` | EAP authentication; the template BYOD normally uses |
| `CA_SERVICE_Certificate_Template` | Other services that use the ISE CA, for example certificates for ASA VPN users; only the validity period can be modified |
| `pxGrid_Certificate_Template` | pxGrid controller certificates from the Certificate Provisioning portal |

Template fields for the internal CA:

| Field | Values |
| --- | --- |
| Subject | Common Name = the user name of the user who requests the certificate (no `+` or `*` characters); optional OU, O, city, state, country (no UTF-8 characters) |
| SAN | For BYOD, the MAC address, or **MAC Address and GUID** for devices that use random MAC addresses |
| Key Type | RSA (key size 1024 or higher) or ECC (curve, default **P-384**) |
| SCEP RA Profile | **ISE Internal CA**, or an external CA setting |
| Valid Period | Default **730 days**, range 1 to 730 (for an external CA the validity is set by that CA) |
| Extended Key Usage | Client Authentication, Server Authentication, or both |

ECC templates work only with the internal ISE CA, and not every client supports ECC for EAP-TLS: Windows 8 and later (P-256, P-384, P-521) and Android 4.4 and later do; Windows 7 and Apple iOS do not natively support ECC for EAP-TLS, and ISE does not support ECC certificates on macOS devices. Choose RSA when such devices must onboard.

Every certificate issued by the internal CA carries a **certificate template name extension** (OID `1.3.6.1.4.1.9.21.2.5`). Authorization rules can test it with the `CERTIFICATE: Template Name` attribute, for example to give BYOD certificates a different result from certificates issued for another purpose.

**External CA.** To have an enterprise CA sign the device certificates, add an **External CA Settings** entry (formerly called a SCEP RA profile) with the CA's SCEP URL (Test Connection checks it; several URLs can be listed for high availability: a CA that does not answer three consecutive requests is declared unavailable) and select it in the template. For Apple iOS devices, the enterprise SCEP template must allow Key Encipherment.

> **Exam trap.** If the SAN holds a GUID to cope with random MAC addresses, the certificate authentication profile must use **Subject - Common Name** for identity validation against Active Directory. And whatever the template, the authentication side of BYOD needs a certificate authentication profile (principal user name from the certificate) inside the identity source sequence used by the Dot1X rule.

<!-- section: my-devices-lifecycle | objectives: 5.4.1 -->
## Device lifecycle in the My Devices portal

Employees manage their registered devices in the **My Devices** portal, whether the device came through the BYOD portal or was added there by MAC address. The portal's actions drive the BYOD attributes, the endpoint identity group and the certificate:

| Action by the employee | Endpoint identity group | Certificate | Network access afterwards |
| --- | --- | --- | --- |
| Mark **Lost** | Moved to **Blocked List**; `DeviceRegistrationStatus` Lost, `BYODRegistration` No | **Not revoked** | Still allowed, unless an authorization rule blocks the Blocked List group or `BYODRegistration` No |
| Mark **Stolen** (certificate and profile were provisioned) | Moved to Blocked List; status Stolen | **Revoked** by ISE | No access |
| Mark Stolen (profile only, no certificate) | Moved to Blocked List | None to revoke | Still allowed, unless a rule such as `Blocked List AND BYOD_is_Registered → DenyAccess` exists |
| **Reinstate** a found device | Reinstated in the portal | A lost device kept its certificate | A lost device regains access without registering again; a reinstated stolen device returns to Not Registered and must be deleted, added back and onboarded again |
| **Delete** | Removed from the employee's list | Unchanged | `DeviceRegistrationStatus` Not Registered, `BYODRegistration` No; the endpoint stays in the ISE endpoints database |

A blocked device that connects is redirected to the **Blocked List portal**, which tells the user the device is denied access. There is a single Blocked List portal (port 8444 by default): you can edit its settings and message, but not create, duplicate or delete it. The default policy set's `Wireless Black List Default` rule (enabled) matches `Wireless_Access` and the Blocklist endpoint identity group and returns `Blackhole_Wireless_Access` (the CA service section of the guide calls this default profile `Block_Wireless_Access`), whose advanced attributes are the `cisco-av-pair` values `url-redirect=https://ip:port/blockedportal/gateway?portal=PortalID` and `url-redirect-acl=BLACKHOLE` (the ACL must exist on the controller).

> **Exam trap.** "The employee reported the phone lost but it still connects" is expected behavior: Lost does not revoke the certificate. The fix is an authorization rule on the Blocked List group (or on `BYODRegistration` No), or marking the device Stolen. Stolen revokes only a certificate that ISE provisioned.

Other lifecycle points:

- The limit of registered devices per employee (default 5, range 1 to 999) applies whatever portal is used; the BYOD portal shows **Maximum Devices Reached** when it is hit.
- An employee cannot add a device that another employee already added while it is still in the endpoints database. A device deleted in My Devices stays in the database, and an administrator removes it permanently from Work Centers > Network Access > Identities > Endpoints; the **Portal User** column (hidden by default) finds the devices of one employee.
- With an MDM integration, employees can also lock their devices with a PIN, reset them to factory settings, or remove the applications and settings installed at registration, and administrators can issue MDM actions from Context Visibility > Endpoints.
- Reports: **My Devices Login and Audit** and **Registered Endpoints**.

<!-- section: revocation-renewal | objectives: 5.3.1, 5.4.1 -->
## Revocation and renewal by the administrator

**Revocation.** Administration > System > Certificates > Certificate Authority > Issued Certificates lists every certificate issued by the ISE CA (BYOD and Certificate Provisioning portal). Select the certificate, click **Revoke**, enter a reason. If a session authenticated with that certificate is active, it is **terminated immediately**. If a PSN (sub CA) is compromised, filter on **Issued By** and revoke everything it issued. Expired or revoked issued certificates are deleted automatically after 30 days.

**Renewal.** By default ISE **rejects** a request from a device whose certificate has expired. To let BYOD devices renew instead:

1. In the allowed protocols (for example Default Network Access), check **Allow Authentication of expired certificates to allow certificate renewal in Authorization Policy** under EAP-TLS (and under the EAP-TLS inner method of PEAP and EAP-FAST, which then requires the Secure Client Network Access Manager on the device).
2. Create an authorization profile with **Web Redirection**, type **Centralized Web Auth**, the limited-access ACL, and **Display Certificates Renewal Message**.
3. Create a rule that sends devices with an expiring or expired certificate to that profile, using the `CERTIFICATE` dictionary: **Days to Expiry** (0 to 15; 0 means already expired) or **Is Expired** (true or false).
4. In the CWA guest portal, check **Allow employees to use personal devices on the network**; the BYOD portal shows its **Certificate Needs Renewal** page.

Windows devices can renew a certificate only **before** it expires; iOS, macOS and Android can renew before or after expiry. The redirect to full CWA matters: a revoked certificate that has expired may no longer appear in the CA's CRL, and full authentication prevents ISE from renewing it.

> **Exam tip.** "Renew before expiry only" is a rule on `Is Expired` false and Days to Expiry; "allow renewal after expiry" also needs the allowed-protocols check box. Neither applies to Windows devices whose certificate has already expired.

<!-- section: key-points -->
## Key points

- ISE CA: root CA on the primary PAN, node CA on each PAN, Endpoint Sub CA and OCSP responder on each PSN; the PSN's Endpoint CA issues BYOD certificates.
- SCEP for enrollment, EST for ECC (Android, Windows), OCSP responder on 2560; CA down means EST down and BYOD broken; incomplete Endpoint Sub CA chain breaks BYOD.
- CA keys are not in configuration backups: `application configure ise` export (7) on the primary PAN, import (8) on the secondary PAN. Regenerate the chain after a domain or host name change.
- Templates: `EAP_Authentication_Certificate_Template`, `CA_SERVICE_Certificate_Template`, `pxGrid_Certificate_Template`; RSA or ECC (P-384 default curve), validity default 730 days (1 to 730), EKU, SAN MAC or MAC and GUID; template name extension tested with `CERTIFICATE: Template Name`.
- Lost: Blocked List, certificate kept, access kept unless a rule blocks it. Stolen: Blocked List and certificate revoked. Delete: Not Registered and `BYODRegistration` No, endpoint kept in the database.
- Admin revocation from Issued Certificates ends the active session; revoke by Issued By for a compromised PSN; revoked or expired certificates deleted after 30 days.
- Renewal: expired certificates rejected by default; allowed-protocols check box, CWA redirect with renewal message, `Days to Expiry` (0 to 15) or `Is Expired`; Windows renews only before expiry.
