A VPN session puts the user's device on the network; zero trust network access (ZTNA) opens one application at a time, after checking the user and the context of the request. Secure Firewall Threat Defense offers two models: **clientless** ZTNA, where a browser and a SAML identity provider are enough, and **universal** ZTNA, where Secure Client, Cisco Secure Access and the firewall work together. Exam questions ask which model fits a requirement, which objects and certificates clientless access needs, and why a user reaches the login page but not the application.

<!-- section: ztna-models | objectives: 2.5.5 -->
## Two models and remote access VPN

In both models, access to one application gives no right to another: each application or resource is authorized explicitly.

| | Clientless ZTNA | Universal ZTNA | Remote access VPN |
| --- | --- | --- | --- |
| Software on the device | None: a browser | Secure Client with the zero trust module | Secure Client |
| Applications | HTTPS web applications only | Private resources over most protocols | Any IP traffic that access control allows |
| Scope of access | One application or application group | One private resource per access rule | The networks the tunnel and the rules allow |
| Device posture | Limited, through an agent such as Duo Desktop | Checked by Secure Access as part of the access decision | Dynamic access policies or ISE |
| Typical user | Contractor, guest, unmanaged device | Employee with a managed device, on site or remote | Employee who needs broad network access |
| Where access rules are defined | Zero Trust Application policy in the Management Center | Secure Access | Access control policy |
| Inspection on Threat Defense | Intrusion, file and malware | Intrusion, file and malware | Access control policy |

> **Exam trap.** "Contractors on their own laptops need an internal wiki, and nothing can be installed" is clientless ZTNA. Change the application to SSH or a database client, and clientless no longer fits: it publishes only HTTPS web applications.

<!-- section: clientless-flow | objectives: 2.5.5 -->
## Clientless ZTNA: what happens to a request

Threat Defense acts as the SAML **service provider**; the organization's identity provider (IdP), such as Duo or Microsoft Entra ID, authenticates the user.

1. The user opens the application's **external URL**. DNS resolves it to the **Threat Defense interface**, not to the server.
2. Threat Defense receives the HTTPS request. If the session is already valid, it goes to step 6.
3. Without a valid session, it redirects the browser to the IdP.
4. The IdP authenticates the user, with multifactor authentication if configured.
5. The IdP returns a signed SAML response through the browser, and Threat Defense verifies it.
6. The browser is redirected to the **port assigned to the application**, and Threat Defense gives access to the application, inspecting the decrypted traffic if security controls are configured.

The port of step 6 explains a classic failure. Each application automatically receives a unique port from the **global port pool** of the policy (within 1024 to 65535). A firewall or proxy between the user and Threat Defense that allows only TCP 443 lets the login succeed, then blocks the application. Allow the **whole pool** on that device, and choose a range that does not overlap the ports used by existing NAT rules.

> **Exam trap.** Authentication succeeds at the IdP and the application then times out: look at the port pool on the path before you suspect SAML. If the login itself fails, look at the metadata, the certificates and the IdP.

<!-- section: clientless-objects | objectives: 2.5.5 -->
## Policy, application groups and applications

| Object | Contains | Remember |
| --- | --- | --- |
| Zero Trust Application policy | Domain name, identity certificate, security zones, global port pool, default security controls | A device has only **one** deployed policy at a time |
| Application group | One SAML configuration shared by several applications, a re-authentication interval | The user authenticates **once** for the group |
| Grouped application | External URL, application URL, application certificate | Inherits the group's SAML settings and **cannot override** them; it can override zones and security controls |
| Ungrouped application | The same, plus its own SAML settings | Inherits zones and security controls from the policy, and can override them |

**Security controls** are optional: an intrusion policy with its variable set, and a malware and file policy. They need the matching licenses (IPS, Malware Defense); the feature itself needs a Smart License account with **export-controlled features**.

Three certificates have three roles:

| Certificate | Role |
| --- | --- |
| Identity certificate | Presents Threat Defense as the applications. It must be a **wildcard** or a **SAN** certificate that covers the applications' FQDNs. Threat Defense, as service provider, signs its SAML requests |
| IdP certificate | Verifies the IdP's signature on SAML responses; normally included in the IdP metadata file |
| Application certificate | Certificate and private key of the application, to **decrypt** its traffic. Required even without intrusion or malware inspection, because Threat Defense reads the cookie that authorizes each request |

> **Exam trap.** "No inspection is configured, so the application certificate can be left out" is wrong. Clientless ZTNA cannot work with an application that must not be decrypted.

<!-- section: clientless-configuration | objectives: 2.5.5 -->
## Configuring clientless ZTNA

Prerequisites on the device and around it:

- **Snort 3** and **routed** mode.
- Public DNS: each external FQDN resolves to the Threat Defense interface that receives the users. Internal DNS: Threat Defense resolves the application to its real server.
- A security zone, the certificates, and a SAML IdP.
- TCP 443 free on that interface. The device's own **HTTP server** uses 443 by default: move it to another port in the platform settings policy.

Then, in the Management Center:

1. Create the **Zero Trust Application policy**: name, domain name, identity certificate, security zones, port pool, optional security controls.
2. Create an **application group**. The Management Center generates the service provider metadata (**Entity ID** and **Assertion Consumer Service URL**) to enter at the IdP; import the IdP metadata in return. Set the re-authentication interval.
3. Add the **applications**: external URL, application URL if it differs, application certificate, group.
4. If the server's default route does not point to the firewall, add **source NAT** to the application, so that replies return through Threat Defense.
5. Assign the devices, save and deploy.

Changing the **domain name** changes the service provider metadata: you must also update the IdP and DNS, and access is interrupted during the deployment. Renaming a group or an application interrupts access too.

Limits that become questions:

| Situation | Result |
| --- | --- |
| Application with absolute links to its internal name | Not supported: links must be **relative** |
| Strict validation of the HTTP Host header | Not supported |
| Application on a virtual host or behind an internal load balancer | External and internal URLs must be **the same** |
| Several applications on one server, chosen by SNI | Each external URL must match the application's SNI |
| IdP that offers only OpenID Connect, LDAP or RADIUS | Not supported: SAML only |
| Cluster in individual interface mode | Not supported |

<!-- section: universal-ztna | objectives: 2.5.5 -->
## Universal ZTNA: components and enforcement

| Component | Role |
| --- | --- |
| Secure Client, zero trust module | Intercepts connections to private resources on an enrolled device |
| Cisco Secure Access | Holds the private resources and the **access rules**; authenticates the user, checks posture, decides |
| Security Cloud Control Firewall Management | Integrates the Management Center with Secure Access and sends the universal ZTNA configuration |
| Management Center | Manages and deploys to the Threat Defense device, shows its events |
| Threat Defense | Enforces the decision close to the resource and applies intrusion, file and malware inspection |

The decision is always made in the cloud; the **data path** can differ:

- **Cloud enforcement**: the traffic passes through Secure Access, then reaches the resource through a tunnel or a resource connector. This is the usual path for a remote user.
- **Local enforcement**: Secure Access authorizes the connection, gives the client a signed token and redirects it to **Threat Defense**, which verifies the token and opens a new connection to the resource. With **Local only**, this also applies to remote users. On-site users avoid a detour through the cloud, and the data of a sensitive application stays local.
- **Cloud or local**: **trusted network detection** in Secure Client chooses. On a trusted network the traffic goes to Threat Defense, elsewhere to the cloud. A trusted network is defined by DNS servers, DNS domains or trusted servers: one value is enough inside a criterion, but all the criteria that you define must match. A device can be associated with only one trusted network.

> **Exam trap.** The Management Center's access control **rules are ignored** for universal ZTNA traffic. To refuse a user a private resource, change the access rule in Secure Access; a Block rule in the access control policy has no effect on it.

Requirements and limits:

- Management Center and Threat Defense 7.7.10 or later, integrated with a Security Cloud Control tenant; a Smart License account with export-controlled features (no evaluation mode); a Secure Access subscription that includes private access.
- A device identity certificate in **PKCS#12** format, whose common name matches the device's FQDN **exactly** and is also a subject alternative name. Secure Client, Secure Access and Threat Defense authenticate each other with mutual TLS.
- **Routed** mode, global virtual router. A high availability pair is supported; **clusters**, multi-instance mode, transparent mode and jumbo frames are not. Policies are not enforced on traffic that crosses a site-to-site tunnel.
- DNS on the device must resolve the FQDNs of the private resources.
- Protocols in which the **server** opens the data connection, such as active FTP, do not work.

> **Exam tip.** Same user, same resource, on site and at home, one policy: universal ZTNA. The word that decides is often "SSH", "RDP" or "managed laptop", which excludes the clientless model.

<!-- section: ztna-monitoring | objectives: 2.5.5 -->
## Monitoring and troubleshooting

| Where | What it shows |
| --- | --- |
| **Zero Trust** dashboard | Top zero trust applications and top users |
| Connection events | Add the zero trust columns: application, application group, policy, user, authentication source |
| **Diagnostics** on an application (clientless) | Checks DNS, NAT and classification rules, certificates, SAML and port exhaustion on a chosen device |
| Status of the device in Secure Access (universal) | **Synced**, **Syncing**, **Out of sync** or **Failed to sync** |

On the device, these commands show the clientless configuration, the sessions and the counters:

```text
> show running-config zero-trust
> show zero-trust sessions
> show zero-trust statistics
> show counters protocol zero_trust
```

| Symptom (clientless) | First check |
| --- | --- |
| The browser never reaches the login page | External DNS record, then the conflict on TCP 443 with the device's HTTP server |
| The IdP refuses the request or the response is rejected | Entity ID, Assertion Consumer Service URL, IdP certificate |
| The login works, the application does not open | Port pool blocked on the path; application certificate; internal DNS |
| The application opens but its links fail | Absolute links in the application |
| The server receives requests but the session stalls | Return route of the server: add source NAT |
| One user opens application A and must log in again for B | A and B are not in the same application group |

<!-- section: key-points -->
## Key points

- Clientless: browser, SAML, HTTPS applications only, unmanaged devices. Universal: Secure Client, Secure Access and Security Cloud Control, most protocols, managed devices with posture.
- Clientless needs Snort 3, routed mode, a wildcard or SAN identity certificate and each application's certificate and key, even without inspection.
- External DNS points to Threat Defense; every application uses a port of the pool, which must be open on the path.
- A group means one SAML configuration and one login; a grouped application cannot override SAML settings.
- Move the device's HTTP server off TCP 443.
- Universal: Secure Access decides, Threat Defense or the cloud carries the traffic; trusted network detection can choose; access control rules of the Management Center are ignored.
- Universal ZTNA supports high availability but not clustering, multi-instance or transparent mode.
