DNS security is the first filter of Cisco Secure Access: a device that cannot resolve a malicious name does not reach the server behind it, whatever the application or the port. A site needs no agent for it: it only has to change its resolvers. This chapter configures it from end to end: how queries reach Secure Access, how the source is identified, how internal names keep working, which rules and threat categories apply, and how to close the ways around it. The order of rules and the default rules are in chapter 34, web inspection in chapter 42.

<!-- section: dns-scope | objectives: 4.1.1 -->
## What a DNS decision can and cannot do

The Secure Access resolvers receive a name, compare it with the access policy, and answer with the real address or lead the user to a block page. The decision is taken before any connection is opened, so it covers web and non-web applications alike.

| Requirement | DNS security | What is needed otherwise |
| --- | --- | --- |
| Block a known malware or phishing domain for every device of a site | Yes | |
| Block command and control callbacks of an infected device that uses a domain name | Yes | |
| Block a content category by domain | Yes | |
| Block one page or path of a site | No | Secure web gateway with decryption |
| Scan a download, or block a file type | No | Secure web gateway with decryption |
| Stop sensitive data in an upload | No | DLP rule with decryption (chapter 43) |
| Control a connection made directly to an IP address | No name is requested | Firewall or web gateway rule |

> **Exam trap.** A DNS query contains `files.example.com`, never `https://files.example.com/public/tool.exe`. If the requirement names a path, a file or its content, changing the resolvers does not meet it.

<!-- section: send-dns | objectives: 4.1.1 -->
## Sending queries to Secure Access

Choose the method from two questions: is the device always on a site you manage, and how precisely must the source be identified?

| Method | How it works | Source seen in rules and reports |
| --- | --- | --- |
| Registered network | The DNS server or router of the site forwards to the Secure Access resolvers; the public address of the site is registered | The network as a whole |
| Registered network or tunnel, with internal networks | Private ranges are declared and associated with a registered network, a network tunnel group or a site of virtual appliances | The private range |
| Virtual appliances | Local virtual machines act as conditional DNS forwarders for a site | The site and its internal networks |
| Cisco Secure Client with the Umbrella Roaming Security module | The endpoint sends its queries to Secure Access, on any network | The roaming device |

**Registering a network:**

1. Add the network with a name, its public IPv4 or IPv6 address and the mask. The address must be unique in Secure Access.
2. On the device that gives the site its DNS service, replace the existing DNS servers with the Secure Access resolvers, `208.67.222.222` and `208.67.220.220` (IPv6 `2620:119:35::35` and `2620:119:53::53`).
3. Clear the DNS caches and test. The status of the network changes from Inactive to Active when Secure Access receives its DNS traffic.

Points that decide questions:

- Use both resolvers, not the same address twice, and **no other DNS server**. A third-party server left in the list can answer queries without any policy.
- A dynamic public address is supported for IPv4 only, and Secure Access does not follow its changes: update it, or use a static address.
- A network added from another address than its own is confirmed by an emailed link, to open from the network itself.
- An IPv6-only network with NAT64 needs the DNS64 resolvers of Secure Access.
- Cisco does not recommend pointing email servers to the Secure Access resolvers.

> **Exam trap.** After the provider changes the public address of a branch, its rules stop matching although the resolvers are still configured. The registered address no longer identifies the network; correct the registration, not the rule.

<!-- section: virtual-appliances | objectives: 4.1.1 -->
## Virtual appliances and internal names

A **virtual appliance** forwards public queries to Secure Access and local queries to the organization's own DNS servers. Secure Access requires at least **two** for each site. Clients use the appliances, and only them, as their DNS servers. A **site** is an isolated deployment: create separate sites for locations whose private ranges overlap.

The **internal domains** list says which names are local. Reverse zones of the RFC 1918 ranges and `.local` are already in it. For each entry you choose where it applies: all sites, selected sites or all devices. On the appliance, up to six local DNS servers can be declared, and a server can be reserved for given domains:

```text
config localdns add 10.10.0.53
config localdns add 10.20.0.53 lab.example.com
```

Here, `lab.example.com` goes to the second server; other internal domains go to the first. Keep at least one server without a domain for that purpose.

The place of the appliance in the resolution path decides what it can see. If the clients query a Windows DNS server that forwards to the appliance, the appliance sees only the address of that server, not of the individual clients.

| Symptom | Cause to look for |
| --- | --- |
| Internal names fail after the change of resolvers | The domain is not in the internal domains list, or no local DNS server is declared for it |
| Every query of a site appears to come from one internal address | A DNS server or a NAT device stands between the clients and the appliances |
| The queries of the appliances are dropped on the way | They are encrypted (DNSCrypt), so an IPS that inspects port 53 may refuse them: exempt the appliances |
| Queries turn in a loop | The appliance uses as local server a DNS server that itself forwards to the appliance |

<!-- section: roaming-module | objectives: 4.1.1 -->
## Roaming devices

On laptops, the **Umbrella Roaming Security** module of Cisco Secure Client (it keeps the Umbrella name in Secure Access) redirects DNS wherever the device is. It needs the organization's `OrgInfo.json` file, registers, then synchronizes regularly. Queries for domains of the internal domains list go to the local DNS servers, unencrypted, because Secure Access never receives them; a new entry reaches the clients within about an hour. The module also imports the DNS suffixes of the network adapters into this list, so a partner's domain can escape the policy in the partner's building. On Windows, `noAutoSuffix` set to 1 in `OrgInfo.json` turns this import off.

The module is not supported on Windows Server.

The status shown by the client is good exhibit material:

| DNS status | Meaning |
| --- | --- |
| Encrypted | The resolvers are reached on port 443, normally UDP; queries are encrypted |
| Protected | The resolvers are reached on UDP 53 but not on UDP 443: policy and reporting work, queries are not encrypted |
| Open | The resolvers are reached on neither UDP port: DNS returns to its original settings, **no protection** |
| Reserved | No active network connection yet |
| Disabled while you are on a trusted network | The network is a trusted network **of the Cisco Secure Client VPN**: suspended by design |
| Disabled while your VPN is active | Full tunnel VPN session: suspended by design |
| Disabled | An administrator turned DNS protection off |
| Not Required | One IP version has no suitable local DNS server, often IPv6 on a dual-stack network |
| Agent Unavailable, No OrgInfo.json | The agent does not run, or its profile is missing: no protection |

On sites protected by other means, the **DNS backoff settings** stop the redirection:

| Setting | Condition |
| --- | --- |
| Backoff behind Virtual appliance | The module detects a virtual appliance |
| AnyConnect Trusted Network Detection | The VPN profile says that the network is trusted |
| AnyConnect VPN Detection | A full tunnel VPN session is active |
| DNS protected network | The public network is registered, its rule is above the one for roaming devices, and the local DNS server leaves through the same network |
| Customer trusted network | The subdomain you enter resolves to a private RFC 1918 address |

> **Exam trap.** "Protected" does not mean encrypted. If the requirement is that no one on the hotel network can read the queries, the status must be Encrypted, which needs UDP 443 to the resolvers.

<!-- section: dns-rules | objectives: 4.1.1 -->
## Threat categories and rules

Two different objects block names, and exam items like to exchange them:

| Object | Purpose | Where it is selected |
| --- | --- | --- |
| **Threat category list** | Security: destinations known or suspected to be dangerous | In a security profile for internet access, which the rule applies |
| **Content category list** or **destination list** | Acceptable use, or your own allowed and blocked names | As the destination of an internet access rule |

**Threat categories:**

| Category | Blocks | In the default list |
| --- | --- | --- |
| Malware | Servers hosting malware and compromised sites | Enabled |
| Command Control Callbacks | Contacts of compromised devices with their controllers; helps to find those devices | Enabled |
| Phishing Attacks | Fraudulent sites that collect personal information | Enabled |
| Potentially Harmful Domains | Domains with suspicious behavior | No |
| Newly Seen Domains | Domains queried for the first time through Secure Access | No |
| Dynamic DNS | Sites that use dynamic DNS | No |
| DNS Tunneling VPN | VPN services that hide traffic in DNS | No |
| Cryptomining | Mining pools and known web mining code | No |

Cisco warns that Newly Seen Domains and Dynamic DNS include legitimate sites. Threat categories never require decryption, so they work for devices that cannot receive a certificate.

**Configuration in order:**

1. Create a threat category list if the default one is not enough.
2. Select it in a security profile for internet access.
3. Create the destination and content category lists.
4. Create the internet access rules: action, sources (registered network, internal network, roaming devices), destinations, security profile.
5. Put specific rules above general ones.

An entry `example.com` in a destination list also covers its subdomains; you do not type a wildcard. To allow `docs.example.com` and block the rest, place the allow rule **above** the block rule for `example.com`.

```text
Order  Action  Sources            Destinations                 Security profile
1      Allow   Branch-Paris       docs.example.com             Default
2      Block   Branch-Paris       example.com, Gambling        -
3      Allow   Research-Network   Any                          Profile with Newly Seen Domains
```

A domain that belongs to a threat category which the profile does not block is still reported, as an **allowed** visit to that category. A review of those events is a good way to decide whether to enable a category.

**Block page.** For a DNS block, the resolvers lead the browser to the Secure Access block page. On an HTTPS site, a device without the required certificate shows a browser error instead. The destination is blocked in both cases.

> **Exam trap.** "Users see a certificate error on blocked sites" is a notification problem. Install the Secure Access root certificate; do not change the rule.

<!-- section: dns-bypass | objectives: 4.1.1 -->
## Closing the ways around DNS security

DNS security protects only the queries it receives.

| Bypass | Control |
| --- | --- |
| A user configures another resolver | On the site firewall, allow DNS only to the Secure Access resolvers |
| The browser uses DNS over HTTPS (DoH) with a third-party provider | Block the **Encrypted DNS** content category |
| DoH, or DNS over TLS (TCP 853), sent to a fixed IP address | A firewall rule: no name is resolved, so a DNS policy has nothing to block |
| VPN or proxy services | Block the **Personal VPN** and **Filter Avoidance** content categories, and the DNS Tunneling VPN threat category |

Cisco's description of Encrypted DNS gives the reason: the encryption hides the destination and passes the request through a third party. Cisco's Umbrella notes explain the effect of blocking the DoH provider's name: the browser cannot find its DoH server and returns to the DNS of the system, where the policy applies.

When the firewall blocks other DNS servers, let the roaming module reach the Secure Access resolvers on ports 53 and 443, or its status falls to Open.

> **Exam trap.** Blocking port 53 to other resolvers does not stop DoH, which looks like ordinary HTTPS traffic on port 443. The two controls are complementary.

<!-- section: key-points -->
## Key points

- DNS security decides on names, for every application; paths, files and content need the web gateway and decryption.
- Site: register the public address and use both Secure Access resolvers, without any other server. Roaming device: Umbrella Roaming Security module.
- A dynamic IPv4 address must be updated in Secure Access; IPv6 must be static.
- At least two virtual appliances per site separate internal from public names; clients must query them directly, without NAT, to be identified.
- Status: Encrypted (port 443), Protected (UDP 53, not encrypted), Open (not protected).
- Threat categories go in the security profile (Malware, Command Control Callbacks and Phishing Attacks by default); content categories and destination lists go in the rule.
- A domain covers its subdomains; put the exception above the block.
- Block other resolvers on the firewall and block the Encrypted DNS category against DNS over HTTPS.
