The secure web gateway (SWG) of Cisco Secure Access is a full proxy in the cloud: it receives the HTTP and HTTPS requests of users, applies the access rules, decrypts what may be decrypted and inspects files before delivery. Configuring it means answering four questions in order: how web traffic reaches the gateway, what stays outside it, which rule and security profile apply, and whether the traffic is decrypted. The logic of rule order and default rules belongs to chapter 34; DNS security to chapter 41.

<!-- section: web-steering | objectives: 4.2.1 -->
## Steering web traffic to the gateway

| Method | Traffic that reaches the gateway | Choose it when |
| --- | --- | --- |
| Cisco Secure Client, Umbrella Roaming Security module | Web traffic of the device on ports 80 and 443, on any network | Managed laptops that roam |
| PAC file | Traffic of the browsers that use the file | No agent on the device, or only browsers are concerned |
| Network tunnel group | Traffic the site sends into the IPsec tunnel, web or not | Branches, devices without an agent (chapters 45 and 46) |

**With the client.** The gateway is a separate switch from DNS protection: enable **Web Security** in the internet security settings; the setting can be overridden for individual devices. The client then shows a separate SWG status:

| SWG status | Meaning |
| --- | --- |
| Protected | The agent runs and intercepts web traffic |
| Unprotected | The SWG agent service could not start |
| Cloud Service Unavailable | The agent cannot reach the gateway; with the fail open policy, web traffic leaves directly, without web protection |
| Configuration Error | A value in `SWGConfig.json` is incorrect |
| Offline | No synchronization with Secure Access for 100 minutes or more; the state is unknown |
| Disabled due to trusted network | Trusted network of the VPN, or of the SWG backoff settings: suspended by design |

If no web status appears at all, look for the `OrgInfo.json` profile, which was probably not deployed with the module.

The **SWG backoff settings** either follow the compatible DNS backoff settings, which are only Customer trusted network and AnyConnect Trusted Network Detection, or are independent. The independent option **Your trusted network** recognizes a server by its URL and the SHA-256 hash of its certificate: update the hash when the certificate is renewed.

**With a PAC file.** A browser reads the file to choose a proxy for each URL. The device must come from a registered network or a network tunnel, or run the Secure Client module. Traffic that does not follow the file, such as non-web applications, does not reach the gateway.

- The **Secure Access PAC file** contains the bypass domains configured in Secure Access.
- A **custom PAC file** does not, unless you add them or build it from the Secure Access file. Secure Access does not modify it.
- Be careful with patterns: a leading asterisk placed directly before `example.com` also matches `phishingexample.com`.

> **Exam trap.** DNS protection and web protection are independent. A laptop whose DNS status is Encrypted but whose web security is off is filtered by name only: URL rules, file inspection and DLP do nothing for it. Even with web security on, the IPS does not inspect traffic from the roaming module.

<!-- section: web-bypass | objectives: 4.2.1 -->
## Traffic that must not go through the gateway

Two mechanisms are easily confused:

| | Internet Security Bypass | Do not decrypt |
| --- | --- | --- |
| Where | Internet security settings: domains, IP addresses or CIDR blocks | A Do Not Decrypt list, used by a security profile |
| Does the traffic reach Secure Access? | No | Yes |
| Which controls remain | None in the gateway | Rules and controls that need only the domain, threat categories included |
| Typical case | Internal applications, an application that does not support a proxy, a server that requires a client certificate | Health or banking sites, applications with pinned certificates |

There are two kinds of bypass entries:

- **Bypass web proxy only**: the gateway is avoided, but Secure Access still resolves the name. Use it for trusted applications, applications that do not work through a proxy, and those that accept only specific public addresses.
- **Bypass Secure Access**: the gateway **and** the Secure Access resolvers are avoided. Use it for a domain that only the organization's own DNS servers can resolve. You choose the sites where the entry applies.

Bypass entries work for devices with the Secure Client module and for browsers with a PAC file (a custom file must contain them itself). They are not passed to a tunnel, where the branch device decides what it sends. The **Client Resolved Domain** list is not a bypass: the gateway still handles the traffic, but connects to the address that the client resolved.

> **Exam trap.** "The application breaks when its certificate is replaced, but its destinations must still be checked against threat categories" calls for a decryption exception, not for a bypass. The opposite case: a site that asks the browser for a **client certificate** gives a 502 error through the gateway. A decryption exception is not enough, because the gateway does not support these certificates; the traffic must bypass it.

<!-- section: security-profile-config | objectives: 4.2.1 -->
## Building the security profile

A rule says who reaches what; the **security profile for internet access** says how the allowed traffic is inspected. Prepare the components first: Do Not Decrypt list, threat category lists, notification pages. Then create the profile and select it in one or more rules, or make it the default for new rules.

| Setting | What to configure | Decryption |
| --- | --- | --- |
| **Decryption** | Enable, enable for end-user notifications only, or disable; Do Not Decrypt list | |
| **SSO authentication** | SAML or OIDC, with the identity provider integrated first | Required for SAML on networks |
| **Threat categories** | A threat category list | Never required |
| **File inspection** | Block known malicious files; optionally send unknown files to Cisco Secure Malware Analytics, in a region that cannot be changed after the first choice | Required |
| **File type blocking** | Types to block, such as executables | Required |
| **SafeSearch** | Filtered results in Google, YouTube, Yahoo and Bing | Required |
| **AI supply chain blocking**, **AI semantic inspection** | Model files by supplier, risk or license; Model Context Protocol traffic (chapter 33) | Required |
| **End-user notifications** | Block and Warn pages, system-provided or custom | Required on HTTPS |

A profile that a rule still uses cannot be deleted.

**File inspection** works in layers:

1. The reputation engine compares the hash of the file with known malicious files.
2. Antivirus engines scan the content. Files larger than 50 MB are not fully scanned, so do not rely on this layer for them. The engines open archives up to 16 levels and block deeper ones.
3. If file analysis is enabled, some files of up to 50 MB that the first two layers do not recognize can go to the Secure Malware Analytics sandbox.

The user does not wait for the sandbox: the **first** download of an unknown malicious file is not blocked. When the analysis concludes that it is malicious, its hash is added to the reputation engine and later downloads are blocked. Password-protected archives cannot be scanned; the antivirus category **Protected Archive** can block them.

**File type controls** do not rely on the extension alone. Secure Access also evaluates the file, so a GIF image renamed with another extension is still treated as a GIF.

> **Exam trap.** "Block all executables, known or unknown" is file type blocking. "Block files identified as malware" is file inspection. The sandbox alone does not stop the first copy.

<!-- section: web-decryption | objectives: 4.2.1 -->
## Configuring decryption

**1. Establish trust.** The gateway presents its own certificate for the sites it decrypts, and the endpoint must trust it.

| Option | What you do | Consequence |
| --- | --- | --- |
| Secure Access root certificate | Install it in the trust store of all devices | Decryption and notification pages work |
| Certificate signed by your corporate CA | Have the Secure Access certificate signed by the CA that managed devices already trust | No new root to distribute, and revocation without touching each device. Cisco's certificate page says that it cannot display notifications |

**2. Choose the mode in the profile.**

| Mode | Use |
| --- | --- |
| Enable decryption | The normal case; the destinations of the Do Not Decrypt list are excepted |
| Enable for end-user notifications only | Show Block and Warn pages without inspecting the content |
| Disable | Access is controlled by domain name only |

Cisco advises disabling decryption only for specific cases: sensitive destinations, devices that cannot install or respond to a certificate (unmanaged computers, printers, IoT), applications that do not support decryption, and destinations known to be safe. A separate rule with its own profile keeps the exception narrow.

**3. Set the exceptions.** Two separate functions decrypt: the gateway and the firewall-based IPS.

| Do Not Decrypt list | Accepts | Effect |
| --- | --- | --- |
| Custom list, selected in a security profile | Domains, IP addresses, content categories, applications | The gateway only |
| System-provided list, empty at the start | Domains, content categories | The IPS, for **all** IPS profiles; according to Cisco, an entry also stops decryption by the gateway |

If a site still fails after its domain was added to a custom list, the IPS may be decrypting it: add the domain to the system-provided list.

**4. Know the global settings.** They affect more than one rule:

- The global **Decryption** switch concerns the firewall-based IPS, not the inspection by the gateway. Turn it off only for troubleshooting.
- **Disable Decryption for Specific Sources** takes IP addresses or CIDR blocks, for internet access rules. It also concerns the IPS only: for the gateway, these sources still need a rule with a profile that does not decrypt.
- **Microsoft 365 Compatibility** exempts the domains that Microsoft marks **Optimize** and **Allow** from decryption, content filtering and file inspection by the web security features, not by the IPS. Intune synchronization still needs `manage.microsoft.com` in the Do Not Decrypt list.
- **Decryption logging** records decryption events, useful before blaming decryption.

> **Exam trap.** With Microsoft 365 Compatibility enabled, the gateway does not inspect a malicious file downloaded from one of these Microsoft 365 domains. Files stored there are a subject for the SaaS API functions (chapters 43 and 44).

<!-- section: web-rules | objectives: 4.2.1 -->
## Rules on URLs, warnings and isolation

A rule cannot decrypt a transaction and match on what decryption reveals. A URL rule therefore needs **another, broader rule below it** with decryption enabled:

```text
Order  Action  Sources  Destinations                        Decryption
1      Block   Finance  https://www.example.com/downloads   (any setting)
2      Allow   Finance  Any                                 Enabled
```

Rule 2 triggers decryption. The gateway then sees the complete URL, evaluates the rules again from the top, and rule 1 matches. If decryption is enabled only in rule 1, the URL is never seen and rule 2 always applies.

In a destination list, a URL covers the paths under it, but not the other hosts of the domain; a domain entry covers all its paths and subdomains. The protocol is not needed.

| Action | Behavior on the web | Condition |
| --- | --- | --- |
| Allow | The security profile still applies and can block a file or a threat | |
| Warn | The user must confirm on a page; access then lasts one hour before the page returns. A global setting makes the user type "Continue" first | Decryption, at least for notifications |
| Block | Block page, or a browser error if the certificate is not trusted | Certificate for the page |
| Isolate | The page is opened in a remote browser | Decryption; the destination must not be in a Do Not Decrypt or bypass list; third-party cookies allowed; not on iOS or Android |

Composite sources and destinations (addresses typed in the rule) support only Allow and Block. A **geolocation** is accepted as a destination only in a Block rule that contains no other destination.

> **Exam trap.** A Warn rule works for `http://` sites but HTTPS users see nothing or an error. Check decryption in the profile, the Do Not Decrypt list and the root certificate, in that order, before changing the rule.

<!-- section: web-troubleshooting | objectives: 4.2.1 -->
## From symptom to setting

| Symptom | Setting to check |
| --- | --- |
| No web event for a laptop, DNS events present | **Web Security** enabled? SWG status of the client? Bypass entry? |
| URL rule never matches | A decrypting rule below it; the site in a Do Not Decrypt list |
| Test malware file is delivered over HTTPS | Decryption, then file inspection in the profile of the rule that matched |
| An application fails, browsers work | Pinned certificate: add the application to the Do Not Decrypt list |
| Printers or sensors fail on HTTPS | A rule for these sources with a profile without decryption (gateway); Disable Decryption for Specific Sources (IPS) |
| All HTTPS sites show certificate errors | The root certificate is missing on the device |
| Internal site unreachable for roaming users only | A **Bypass Secure Access** entry for the domain |
| Error 502 on a site that asks for a client certificate | A **Bypass web proxy only** entry |

<!-- section: key-points -->
## Key points

- Steering: Secure Client module (ports 80 and 443), PAC file (browsers), tunnel (the site). Web security is a separate switch from DNS protection.
- A bypass takes the traffic out of the gateway; a Do Not Decrypt entry keeps it there, controlled by domain. Client certificates need a bypass.
- A custom Do Not Decrypt list acts on the gateway only; the IPS uses the system-provided list.
- Profile: decryption, SSO, threat categories, file inspection, file types, SafeSearch, AI controls, notifications. Threat categories never need decryption.
- The first copy of an unknown malicious file passes; the sandbox result blocks the next ones.
- Decryption needs a trusted certificate; the mode "end-user notifications only" does not inspect content.
- URL rule above, decrypting rule below.
- Warn and Isolate need decryption; a confirmed warning lasts one hour.
- Microsoft 365 Compatibility removes gateway inspection for the Optimize and Allow domains of Microsoft.
