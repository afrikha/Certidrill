Three features of the Secure Firewall Management Center answer the question "what is on this network, and what is it running?". The **network discovery policy** builds the network map from the traffic that managed devices see. **Application detectors** put a name on that traffic. The **Encrypted Visibility Engine (EVE)** names the client process behind an encrypted session without decrypting it. The exam asks which one to configure, what each needs before it produces data, and what interrupts inspection. Facts follow the 10.x guides.

<!-- section: discovery-policy | objectives: 2.3.1 -->
## The network discovery policy

There is one network discovery policy for the Management Center (one per leaf domain in a multidomain deployment), and it is deployed to the managed devices. It is made of rules. Each rule names networks, optionally security zones and port exclusions, and one action.

| Element | Behaviour |
| --- | --- |
| Networks | Every rule needs at least one network; the default is all IPv4 and IPv6 traffic (`0.0.0.0/0` and `::/0`) |
| Zones | All zones by default; restricting a rule to the zones that see the monitored networks improves performance |
| Port exclusions | Source or destination ports not to monitor; not available in NetFlow rules |
| Action **Discover** | Collects applications, and optionally hosts and users |
| Action **Exclude** | The network does not appear in the network map and produces no discovery event |
| Action **Log NetFlow Connections** | Logs connections reported by a NetFlow exporter, without host or application discovery |

**Out of the box, the policy has a single rule that discovers applications in all observed traffic.** Host discovery, user discovery and NetFlow monitoring are off. An empty host table on a new Management Center is therefore normal: nobody has asked for hosts yet.

The three discovery options depend on each other:

| You want | You must also have | What it adds |
| --- | --- | --- |
| Applications | Nothing else | Applications found by the detectors |
| Hosts | Applications | Hosts in the network map, with operating system, servers and clients |
| Users | Applications and hosts | Users seen in traffic (traffic-based detection) and their activity |

**Limit discovery to your own networks.** In most cases, Cisco recommends restricting discovery to the RFC 1918 addresses. If you turn on hosts and leave the rule on all networks, every Internet server your users contact becomes a host in the map, and those hosts compete for the host limit. If you use public addresses internally, add those ranges too. Exclude load balancers and NAT devices: one address that stands for many machines creates misleading, excessive events.

Discovery also depends on access control:

- Traffic that access control blocks is not examined for hosts, users or applications.
- Traffic fastpathed by the prefilter policy, or handled by a Trust rule, skips discovery inspection.
- An excluded host can still appear in **connection events**: excluding stops discovery events, not connection logging.

> **Exam trap.** The discovery policy does not decide which connections are logged for managed devices. Connection logging is set rule by rule in the access control policy. The exception is NetFlow, whose connection logging is configured in the discovery policy.

<!-- section: discovery-data | objectives: 2.3.1 -->
## Identity sources and advanced settings

Discovery is passive by default: the device compares header values and traffic with fingerprints to deduce operating systems and servers. Other sources can add to it.

| Source | Strength | Limit |
| --- | --- | --- |
| Passive detection | Continuous, no packets sent | Sees only traffic that crosses a managed device |
| Nmap scan | Finds open ports and operating systems that passive detection missed | Results stay static until the next scan; the host must already be in the network map |
| Host input | Imports data from third-party systems | Vendor and version names must be mapped to Cisco definitions to be used for impact correlation |
| NetFlow exporter | Covers segments without a managed device | No operating system; application protocols guessed from ports, without version; no vulnerability mapping |

Do not monitor the same segment with both a NetFlow exporter and a managed device.

**User data** from the discovery policy is **traffic-based detection**: logins seen in protocols such as LDAP, POP3, IMAP, SMTP, FTP, SIP or HTTP. It is the only **non-authoritative** identity source: it shows user activity, but it does not replace the identity policy (chapter 24) for user control. For LDAP, only Kerberos logins are detected, not those protected by SSL/TLS.

Advanced settings worth knowing:

| Setting | Default or effect |
| --- | --- |
| Update interval | 3600 seconds |
| Host, server and client application timeouts | 10080 minutes (one week); keep them longer than the update interval |
| When the host limit is reached | **Drop hosts**: the host inactive for the longest time is replaced; the alternative is not to insert new hosts |
| Identity conflicts (passive result against active result) | Not resolved automatically; you can choose to keep the passive or the active identity |
| Event logging | An event type that is not logged cannot be viewed or used in a correlation rule |

What is this data for? The host profile tells the system whether the target of an attack runs the vulnerable software, so intrusion events get a meaningful impact. It also feeds correlation rules, compliance allow lists (chapter 27) and intrusion rule recommendations (chapter 25).

Changes need a **deployment**. Enabling or disabling traffic-based user detection for HTTP, FTP or MDNS also restarts Snort during that deployment, which interrupts inspection for a moment. The other protocols (POP3, IMAP, LDAP...) are not in Cisco's list of changes that restart Snort.

<!-- section: detectors | objectives: 2.3.2 -->
## Application detectors

A detector recognises an application from its traffic: a port, a byte pattern, a URL or host name, a certificate field. The system distinguishes **application protocols** (HTTP, SSH), **clients** (a browser, a mail program) and **web applications** (content of the HTTP traffic).

| Detector type | Origin | Can you deactivate it? |
| --- | --- | --- |
| Internal | System updates | No, always on |
| Web application | Cisco | No, always on |
| Client | VDB or system updates, or imported from Cisco professional services | Yes |
| Port-based application protocol | Cisco, based on well-known ports | Yes |
| Fingerprint-based application protocol ("Firepower-based" in the guide) | Cisco, based on application fingerprints | Yes |
| Custom | You | Yes; you can also edit, export and delete it |

Rules for managing them:

- All Cisco-provided detectors are active by default. Many can be deactivated, but none except those imported from Cisco professional services can be deleted or exported.
- If a deployed access control rule names an application with no active detector, the system activates one or more detectors itself.
- You cannot deactivate the last active detector of an application used in a deployed policy, nor delete a detector in use there.
- Some detectors depend on others: deactivating one can disable its dependents, and the system warns you.

> **Exam trap.** Activating or deactivating a detector, saving and reactivating or deleting an active custom one, or creating a user-defined application **restarts Snort immediately, without a deployment**, on the managed devices of the domain and its child domains. Plan it in a maintenance window. Saving an inactive detector restarts nothing.

Identification has limits that explain many "why did my rule not match?" questions. The device needs a response from the server, so the first packets pass before the application is known. For encrypted traffic that is not decrypted, only handshake information (server name, certificate) is available, and applications of one company can share an identification. For **referred traffic** (an advertisement loaded by a social network page), write the rule on the referred application, not on the site that refers to it.

In Snort 3, application detection runs for all networks by default. Narrowing the networks in the discovery policy limits what enters the network map; do not rely on it to switch off application identification.

<!-- section: custom-detectors | objectives: 2.3.2 -->
## Custom detectors

Create a custom detector for an in-house application, or for one that Cisco does not identify. First define the application itself if it does not exist: name, description, **business relevance**, **risk**, **categories** and **tags**. These characteristics are what application filters use in access control rules.

| Type | How it is made | Use it when |
| --- | --- | --- |
| **Basic** | Fields in the web interface: protocol, optional ports, direction, patterns | A port, string, URL or certificate name is enough |
| **Advanced** | A `.lua` file written outside the Management Center and uploaded | The logic is more complex (OpenAppID style) |

A basic detector can search for ASCII or hexadecimal patterns at any offset, or for typed patterns such as a URL, a user agent, an SSL host, a certificate common name or a SIP server. The SSL host is compared with the server name of the Client Hello, so it works without decryption. If you add several patterns to an application protocol detector, the traffic must match **all** of them. An advanced file may not use system calls or file I/O, and you should never upload one from an untrusted source.

The order of work is:

1. Create the user-defined application if needed.
2. Create the detector, choose Basic or Advanced, and define its patterns or upload the file.
3. Test it against a packet capture. The file must be 256 KB or smaller: a larger one is truncated and the result can mislead. Correct its checksums first.
4. Save, then **activate** it. A new detector does nothing until it is active.
5. Use the application in an access control rule and deploy.

> **Exam tip.** "The custom application never appears in connection events": check first that the detector is active, then that the traffic contains a server response and is not encrypted, fastpathed or trusted.

<!-- section: eve | objectives: 2.3.4 -->
## The Encrypted Visibility Engine

EVE reads the **Client Hello** of the TLS handshake, which is sent in clear, and computes a fingerprint of the client. It combines the fingerprint with data such as the destination address and compares it with a database of more than 5,000 client processes. The fingerprints come from Cisco, which uses machine learning on fingerprints and malware samples, and reach you in the **vulnerability database (VDB)**. EVE also works on QUIC. No session is decrypted, so EVE does not show content, files or full URLs.

EVE is switched on in the access control policy, and the change must be deployed. Requirements:

| Requirement | Consequence if missing |
| --- | --- |
| Snort 3, device managed by the Management Center | Not supported with Snort 2 or with the Device Manager |
| IPS license | Warning in the policy, and the deployment is blocked |
| Logging on the access control rules | Nothing on the EVE dashboard |
| Host discovery in the network discovery policy | No client operating system from EVE and no indication of compromise on the host |
| Recent VDB | Missing or old fingerprints |

EVE produces two different scores in connection events and unified events (the columns must be displayed by hand):

- **Process confidence**: how sure EVE is of the client process name.
- **Threat confidence**: how likely it is that the process is malware.

It can act on the second one. In **Monitor** mode, EVE only reports. In **Protect** mode, it blocks connections whose threat confidence reaches the level you choose; the reason in the event is "Encrypted Visibility Block". These settings changed in 10.0: older books show other screens. A session with the highest threat confidence also raises an **indication of compromise** on the host.

**Exception rules** stop EVE from blocking known good traffic. Since 10.0, they form one list for every policy with EVE, edited in the global domain only. They match a process name as EVE writes it (case and spaces count), source or destination networks, or destination dynamic attributes. An exempted connection is marked "EVE Exempted" and only escapes the EVE block; it is not trusted or fastpathed.

<!-- section: eve-applications | objectives: 2.3.4, 2.3.2 -->
## EVE and application control

The two topics meet in **EVE process assignments**. In a custom application detector, you assign a process name found by EVE to an application, with a minimum process confidence from 0 to 100. Once the detector is active, an encrypted session of that process is identified as the application, and access control rules can use it. The connection event then shows "Encrypted Visibility Engine" as detection type; without an assignment it stays "AppID".

| Requirement | Answer |
| --- | --- |
| List the operating systems and servers on internal networks | Discovery rule with **Hosts** on the internal ranges |
| Keep a load balancer out of the network map | Discovery rule with **Exclude** |
| Identify an in-house protocol on TCP 7010 | Custom detector (basic), then activate it |
| Know which client process opened a TLS session, without decryption | EVE, Monitor mode, logging on the rules |
| Stop malware that hides in TLS when decryption is not allowed | EVE in Protect mode |
| Block one page of an HTTPS site, or a file in it | Decryption; EVE cannot do it |
| A business tool is blocked with "Encrypted Visibility Block" | EVE exception rule, not a Trust rule |

> **Exam trap.** EVE complements decryption, it does not replace it. It identifies who is talking from the handshake; intrusion rules, file policies and full URL matching inside the session still need decryption.

<!-- section: key-points -->
## Key points

- Default discovery policy: applications only, on all networks; no hosts, no users, no NetFlow.
- Hosts need applications; users need hosts and applications. Restrict discovery to your internal networks and exclude load balancers and NAT devices.
- Blocked, fastpathed and trusted traffic gives no discovery data. Excluded hosts can still be in connection events.
- NetFlow gives no operating system and no vulnerability mapping; Nmap results stay static until the next scan.
- Internal and web application detectors are always on. Cisco detectors cannot be deleted; custom detectors must be activated.
- Changing a detector's state restarts Snort at once, without a deployment.
- Custom detectors: basic (fields) or advanced (Lua file); test with a capture of 256 KB at most.
- EVE fingerprints the Client Hello, needs Snort 3, the Management Center and the IPS license, and is updated by the VDB.
- Process confidence names the client; threat confidence drives blocking in Protect mode; exceptions bypass only the EVE verdict.
