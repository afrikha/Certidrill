Zero trust access (ZTA) gives a user one private application instead of a network. SCOR compares it with a VPN; this chapter **implements** it in Cisco Secure Access, in its two forms. The **browser-based** form (the blueprint says *clientless*) needs only a web browser. The **client-based** form uses the Zero Trust Access module of Cisco Secure Client, and carries traffic with **QUIC** and **MASQUE**. Exam items describe an application and its users, then ask for the form, the missing setting or the reason why a request fails.

<!-- section: choose-form | objectives: 4.6.3, 4.6.4 -->
## Client-based or browser-based

| Criterion | **Client-based** | **Browser-based** |
| --- | --- | --- |
| On the device | Secure Client with the ZTA module, enrolled | A browser |
| Applications | TCP and UDP, if the **client** starts the connection | HTTP, HTTPS, SSH and RDP |
| Address typed by the user | The usual internal name or address | A **public URL** of Secure Access |
| Posture | Many attributes of the device | Fewer: what a browser reveals |
| When access is blocked | Block page | Standard browser error |
| Typical user | Employee, managed device | Contractor, unmanaged device, unsupported system |

A resource can offer both. A user with the client who opens the public URL uses the browser-based form, and the rules must allow it.

**What does not suit client-based ZTA:** traffic started by the server toward the client, client-to-client traffic, applications that need a distinct IP address for each client, applications that ping the server before connecting. These need the VPN (chapter 47).

| Requirement | Answer |
| --- | --- |
| Partner on their own computer, internal web portal | Browser-based |
| Accounting program on TCP 1521, managed laptops | Client-based |
| Occasional administrator, SSH to one server, nothing to install | Browser-based, SSH |
| Help desk opens sessions **to** the laptops | VPN |
| Antivirus and disk encryption must be verified | Client-based |

> **Exam trap.** "Contractors cannot install software" excludes the client. If the application is not web, SSH or RDP, browser-based ZTA is no answer either: the requirement itself must change.

<!-- section: browser-based | objectives: 4.6.3 -->
## Configuring browser-based access

Everything starts in the **private resource**, in its zero trust connections, where **Browser-based connection** is enabled:

| Setting | Role | Point to remember |
| --- | --- | --- |
| Internally reachable address | Where Secure Access finds the server | A single FQDN, or IP addresses |
| Protocol | **TCP – (HTTP/HTTPS) only**, **TCP – SSH** or **TCP – RDP** | **One** port |
| Public URL | What the user opens; hides the internal address | In a Cisco domain, or in yours: certificate with its key, and a CNAME record to the Secure Access URL |
| **Custom host header** | Host name sent to the server | By default the public URL, or the SNI if it is set |
| **SNI** | Name used in the TLS handshake with the server | Needed when several sites share an address with different certificates |
| **Validate Application Certificate** | Checks the server's certificate | Enabled by default; **Decrypt Traffic** on the resource disables it |
| **Disable range header** | Ignores HTTP Range headers | Prevents the reading of a file in parts |
| **Enable Web Socket Support** | For applications that keep a socket open | Disabled by default |

Then:

1. Give Secure Access a path to the server: connector group or tunnel (chapter 45). If the application runs in several locations, create one private resource per location. Client-based access can use a single resource for a common FQDN.
2. Use a certificate from a **public CA**: unmanaged devices do not trust your corporate CA.
3. Associate a SAML or OIDC single sign-on profile with the users (chapters 25 and 26).
4. If needed, create a browser-based posture profile (chapter 24).
5. Add a private access rule: source, resource, posture, **Allow**. The default private rule blocks (chapter 34).
6. Test from a device outside the company, without the client.

**SSH and RDP in the browser.** The user signs in to Secure Access, then to the server. Secure Access and the browser do not store the server's credentials. The session needs WebSocket on port 443, so a proxy that breaks it on the user's side prevents the connection. Text can be pasted through the remote clipboard, but RDP in the browser has no upload of files or images.

**Application Portal.** One page lists the resources, instead of one URL each. The portal must be set to **Online**. It is a resource too: an access rule must allow the portal itself, and each application still needs its own rule. **Every** portal user sees **every** resource published there, even without access to it.

> **Exam trap.** A user sees an application in the portal and gets an error when opening it. The portal list is not an authorization: look for the rule of that resource.

| Symptom | Check |
| --- | --- |
| Portal opens, links inside the application fail | The pages contain absolute links to the internal name; browser-based access needs relative URLs |
| The wrong site of a shared server answers | **SNI** and **Custom host header** |
| Failure since the server's certificate was replaced | **Validate Application Certificate**: name and issuer |
| Page loads, live updates never arrive | **Enable Web Socket Support** |

<!-- section: client-based | objectives: 4.6.4 -->
## Configuring client-based access

1. **Private resource**: enable **Client-based connection** and enter the address that users type. Prefer an FQDN. Declare as resources the other servers on which the application depends, and the targets of its redirects.
2. **Path**: connector group or tunnel.
3. **Posture profile** for client-based access.
4. **Private access rule**: source, resource, posture, **Allow**.
5. **Enrollment method**: single sign-on, or certificate.
6. **Secure Client** with the ZTA module, then enrollment and test.

**Enrollment** ties a device and a user to the organization:

| Method | User action | Use |
| --- | --- | --- |
| Single sign-on (default) | Signs in once, in the client | Managed or unmanaged devices |
| Certificate | None; the user cannot unenroll | Managed devices with a **user** certificate (chapter 22) |

**Unenroll ZTNA**, in the console, invalidates the certificate of the device, blocks its active sessions and prevents new ones. It does not prevent a new enrollment: act on the user's account as well (chapter 22).

The device must have a hardware security component: TPM 2.0 on Windows and Linux, Secure Enclave on Mac.

**User authentication interval.** Set in the rule or in the rule defaults, it asks the user to sign in again periodically. One sign-in covers all private resources during the interval. It does not concern internet traffic, and it is not the enrollment.

> **Exam trap.** ZTA does not fall back to the VPN. If an enrolled client intercepts the traffic of a resource and ZTA fails, a VPN that is up does not help. Repair the ZTA path, or remove the resource from client-based ZTA.

<!-- section: steering | objectives: 4.6.4 -->
## Traffic steering and ZTA profiles

**Steering** decides which traffic the client **intercepts**. The **access policy** decides what is **allowed**. Enabling a private resource adds its steering entry automatically. Do not edit this entry: it would stop following the resource, and a changed address in the entry leaves the resource without steering.

| Steering | Rule | Result |
| --- | --- | --- |
| Intercepted | Allow | Works through ZTA |
| Intercepted | None | Blocked by the default private rule |
| Not intercepted | Allow | The rule is never evaluated: the traffic leaves by the normal path |

The documented exception is a wildcard resource: intercept `*.example.com`, but exclude `www.example.com`, the public website. On iOS, every address has an implicit subdomain wildcard: a resource for `portal.example.com` also matches `test.portal.example.com`.

When several resources contain the requested address, the enforcement mode decides which ones the rules can use (chapter 34).

A **ZTA profile** groups the settings of the client. Profiles are read in order, and the first that matches the user or group **and** the operating system applies. The last one, **Default ZTA Profile**, covers everybody. A profile contains:

- **Traffic steering** and **DNS steering**. The second sends queries for chosen domains, SRV records of directory services included, to internal DNS servers or a connector group. It needs Secure Client 5.1.16 or later. Create the destination first, then attach it to the profile. For names with an underscore, such as SRV names, use a DNS server: connectors do not support this character.
- **Secure Internet Access**: **Don't use ZTA**, or **Use ZTA to secure all internet destinations** or only specific ones. **Exclusions** leave ZTA; if all destinations are secured, an **exception** inside an exclusion returns to it. The internet access rules then apply.
- The right of the user to **pause** ZTA, set separately for private and for internet access.
- The behavior on a **trusted network**, recognized by its DNS servers, its DNS domains or a trusted server. DNS must resolve the name of the server, which presents a TLS certificate; one valid server of the list is enough. In the office, the client can stop intercepting and leave the path to the local network.

A profile can also refer to a **network location**: it then applies only to endpoints whose egress address matches and, if the object contains private subnets, whose private address matches too.

Behind a **captive portal**, the client suspends interception until the user has signed in to the network.

**Universal ZTNA.** A Secure Firewall Threat Defense device can enforce the policy for a resource, either for on-premises users only or always. The resource must be enabled for ZTA, the firewall must reach it, and a **trusted network** must be associated with the firewall.

> **Exam trap.** "It works at home and not in the office, and Secure Access has no log of the attempt": the client saw a trusted network and stopped intercepting. The local network must then reach the application, or the setting must change.

<!-- section: quic-masque | objectives: 4.6.4 -->
## QUIC and MASQUE

The client does not build a tunnel to a network. It opens a proxied connection to Secure Access for the application. Two standards explain how:

| Name | What it is | What it brings |
| --- | --- | --- |
| **QUIC** (RFC 9000) | Transport protocol over **UDP**, encrypted with TLS; HTTP/3 runs on it | Fast setup; independent streams, so a loss in one does not block the others; a connection that survives a change of network |
| **MASQUE** | Family of standards for proxying traffic **inside HTTP** | UDP in HTTP (RFC 9298) and IP in HTTP (RFC 9484), as CONNECT already does for TCP |

So **QUIC transports, MASQUE proxies**. A user who moves from Wi-Fi to a mobile network changes address, and QUIC can move the connection to the new path without a new handshake.

RFC 9298 recommends HTTP/3 for proxied UDP, because its datagrams avoid a double retransmission: with TCP underneath, both the inner and the outer protocol try to recover the same loss.

**If a network blocks UDP 443**, QUIC and HTTP/3 cannot work there. The ZTA logs show the tunnel type, HTTP3 or HTTP2; HTTP/2 runs over TCP, without the advantages of QUIC.

| Direction | Open toward Secure Access |
| --- | --- |
| Client-based ZTA, `*.zpc.sse.cisco.com` and `*.tia.sse.cisco.com` | **UDP 443** (QUIC) and TCP 443 |
| `*.ztna.sse.cisco.com`; enrollment, browser-based access | TCP 443 |

The range `100.64.0.0/10` is used by the service: do not use it for your own networks.

> **Exam trap.** "ZTA works but feels slower from one site, and its logs show HTTP2 there and HTTP3 elsewhere." Check first whether the site's firewall blocks UDP 443: the access rule and the connector are the same for all sites.

> **Exam tip.** QUIC and MASQUE belong to the segment between the **client** and Secure Access. Between Secure Access and the application, it is a connector (DTLS or TLS) or an IPsec tunnel.

<!-- section: troubleshooting | objectives: 4.6.3, 4.6.4 -->
## Troubleshooting

Follow the request in order: intercepted, authorized, then connected.

| Field of the ZTA log | Use |
| --- | --- |
| **Block Reason** | Rule, posture or connection |
| **Associated Rule** | The closest rule that would have allowed the request |
| **Associated Posture** | The profile that was evaluated |
| **Resource Connector Group** | The path taken |
| **Transaction ID** | Links the authorization with the events of the flow |

For an **internet** destination, the ZTA log shows the handling of the request and posture blocks. The verdict of the rules is in the firewall or web gateway logs.

| Flow event | Reading |
| --- | --- |
| `CONN_SUCCESS` | The server was reached |
| `CONN_FAILURE` | Authorized, but the connection to the server failed |
| `DNS_FAILURE_RESOLUTION` | The name of the resource was not resolved |
| `APP_PORT_MISMATCH`, `APP_PROTOCOL_MISMATCH` | The request does not match the port or the protocol of the resource |

| Symptom | Cause to check |
| --- | --- |
| No log at all | Not enrolled, ZTA paused, trusted network, or no steering entry |
| Blocked, no rule matched | Group, posture, or no rule for this resource |
| Allowed, then `CONN_FAILURE` | Resource not assigned to the connector group, or a connector that cannot reach the server |
| "Network not allowed" after enrollment | Client-based connection not enabled, or an address typed directly in the rule instead of a resource |
| The start page works, the reports page fails | A second server that is not a private resource |
| Still blocked just after the rule was corrected | Cached verdict: desktop clients from 5.1.17 keep "no matching rule" for one minute and an explicit block for five |
| UDP sessions expire after 30 seconds | Idle timeout with IPS or file malware scanning; 300 seconds without them |
| Active Directory uses distant domain controllers | The connector's address, seen as the source, is not in the right AD site |

An idle session (1,200 seconds for TCP 80 and 443, 3,600 for other TCP ports) reconnects without any action of the user.

**SaaS through your own address.** A private resource can contain the address of a SaaS application, behind a **connector group** (not a tunnel), without decryption. Test the design with an internal server first.

> **Exam trap.** **Allowed** in the authorization log does not mean that the application answered. Authorization and flow are separate events: read both.

<!-- section: key-points -->
## Key points

- Browser-based: no client, public URL, HTTP, HTTPS, SSH or RDP, one port, less posture. Client-based: TCP and UDP started by the client, internal address, more posture.
- Server-initiated and client-to-client traffic need the VPN.
- Browser-based settings to know: public URL, custom host header, SNI, certificate validation, WebSocket.
- The portal needs its own rule, and its list is not an authorization.
- Steering intercepts, the access policy allows: both are necessary. First matching ZTA profile wins.
- No fallback from ZTA to the VPN.
- QUIC is the transport over UDP 443; MASQUE is proxying in HTTP. Without UDP 443, there is no QUIC.
- Troubleshoot in order: interception, authorization, flow.
