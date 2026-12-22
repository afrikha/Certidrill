Security Intelligence blocks traffic by reputation before the access control rules spend resources on it. It works on three kinds of identifiers: IP addresses, URLs and domain names. The first two are configured directly in the access control policy; domain names need a separate **DNS policy**, which is what topic 2.2 names. Questions ask which list wins, which DNS action to choose, what a sinkhole reveals, and why a domain that is on a block list still works.

<!-- section: security-intelligence | objectives: 2.2.2 -->
## Security Intelligence in the access control policy

Security Intelligence is the first phase of access control after the prefilter policy. It requires the **IPS** license. Traffic that it blocks gets no further inspection; traffic that passes continues to decryption and the rules.

| Object type | Matches | Configured in |
| --- | --- | --- |
| Network lists, feeds and network objects (no range or group objects) | Source or destination IP address | Security Intelligence settings of the access control policy |
| URL lists and feeds | Requested URL | Same place |
| DNS lists and feeds | Domain name in a DNS query | Rules of the DNS policy |

| | List | Feed |
| --- | --- | --- |
| Origin | A file you upload, or the system Global lists | A source the Management Center downloads regularly |
| Changes | Upload a new version of a custom list | Picked up at each update |
| Redeploy after a content change | No: deploy only when you first add the list to a policy | No |
| Typical use | A short in-house list | Cisco Talos intelligence, or a partner's file on a web server |

Cisco's feeds are sorted into categories such as **CnC**, **Malware**, **Phishing**, **Exploitkit**, **Cryptomining** and **Tor_exit_node**. These are not the URL filtering categories, even when the names look alike. By default the Management Center downloads a feed every two hours; you can change the frequency. Devices look for updates every 30 minutes (24 hours on the Secure Firewall 200 series).

The system provides a **Global Block** list and a **Global Do Not Block** list for each of network, URL and DNS. An analyst can add an address, URL or domain to them directly from an event, and the change takes effect **without a deployment**. This is the answer to "stop this host now".

> **Exam trap.** The Global lists cannot be limited to a zone and cannot be set to monitor-only. If a block or an exemption must apply to one zone only, use your own object and add it for that zone; for several zones, add it once per zone.

<!-- section: precedence-monitor | objectives: 2.2.2 -->
## Do Not Block, Block and monitor-only

**Do Not Block entries override Block entries.** The usual case is a false positive: a partner's address is in a Talos feed, so you add this one address to a Do Not Block list and keep the feed.

| Setting | What happens to matching traffic | Security Intelligence event |
| --- | --- | --- |
| **Block** | Blocked immediately, no further inspection | Yes |
| Block entry set to **Monitor-only** | Not blocked; access control rules decide | Yes |
| **Do Not Block** | Exempt from the block lists; access control rules, intrusion and file policies still apply | No |

Do Not Block is an exemption, not a permission: a Block rule further down still drops the traffic, and an Allow rule still inspects it. Logging of blocked and monitored connections is enabled by default, and monitor-only depends on it.

Monitor-only serves two purposes: testing a new third-party feed before enforcing it, and **passive** deployments, where the device cannot block. Cisco recommends monitor-only for Security Intelligence in passive deployments.

Two limits to know:

- Traffic fastpathed by the prefilter policy never reaches Security Intelligence, so a block list cannot stop it.
- Security Intelligence ignores network entries with a `/0` netmask.

For manual URL blocking, Cisco recommends Security Intelligence lists and feeds over URL objects in access control rules.

<!-- section: dns-policy | objectives: 2.2.2 -->
## The DNS policy

A DNS policy looks at the **domain name in the DNS query**, so it can stop a connection before it exists: the client never gets the real address. This works even when the malicious server changes its IP address often, and it does not depend on decrypting the later HTTPS session.

To put it in service:

1. Create or select the DNS lists and feeds, and a **sinkhole object** if you need one.
2. Create a DNS policy. It starts with two rules, **Global Do-Not-Block List** and **Global Block List**, which you can disable but not modify.
3. Add DNS rules. Every rule **must** contain a DNS list or feed condition.
4. Select the DNS policy in the **Security Intelligence** settings of the access control policy.
5. Deploy the access control policy.

A rule can also have zone, **source** network and VLAN conditions (VLAN on inline sets only), and since 10.0 dynamic attributes such as security group tags. All conditions must match; any one value inside a condition is enough. DNS rules have no application, URL or port condition. The **action of the rule** decides, whatever the name or type of the list: a Do Not Block list in a Drop rule is dropped.

> **Exam trap.** A DNS policy that is saved but not selected in the access control policy does nothing. Cisco also requires the network discovery policy to be applied on the device for DNS matching to work.

<!-- section: rule-order | objectives: 2.2.2 -->
## The order of DNS rules

Whatever numbers you see, the policy keeps the two families of rules apart: do-not-block rules first, then the others.

```text
Order  Rule family
1      Global Do-Not-Block List
2      Descendant Do-Not-Block lists (multidomain deployments)
3      Your rules with the Do Not Block action
4      Global Block List
5      Descendant Block lists (multidomain deployments)
6      Your rules with any other action (Monitor, Drop, Domain Not Found, Sinkhole)
```

Inside a family, evaluation is top-down and the first match decides, except for **Monitor** rules, which log and let evaluation continue. If no DNS rule matches, the access control rules handle the query.

A useful consequence: when a domain is in both your Do Not Block rule and the Global Block List, it is not blocked. And a Sinkhole rule never sees a domain that is on the Global Block List, because the Global list is evaluated first. If you want the sinkhole for a domain, do not put it on the Global Block List.

<!-- section: dns-actions | objectives: 2.2.2 -->
## Choosing the DNS action

| Action | What the client gets | Connection events | Choose it when |
| --- | --- | --- | --- |
| **Do Not Block** | The normal answer; access control inspection continues | None from the list match | A false positive must be exempted |
| **Monitor** | Depends on the next rules | End of connection | You are testing a list |
| **Drop** | No answer; the query times out | Beginning of connection | You want to block silently |
| **Domain Not Found** | A "non-existent domain" answer | Beginning of connection | The application should fail quickly and cleanly |
| **Sinkhole** | The IPv4 or IPv6 address of the sinkhole object | On the **follow-on** connection | You must find which client is infected |

Drop and Domain Not Found both prevent resolution. Domain Not Found gives the client an immediate answer, so users do not wait for a timeout.

<!-- section: sinkhole | objectives: 2.2.2 -->
## Why a sinkhole finds the infected host

In many networks the clients query an internal DNS server, and that server queries the Internet. If the firewall sits between the DNS server and the Internet, every malicious query it sees has the **DNS server's** address as its source. Blocking works, but the event names the wrong machine.

With a sinkhole, the answer is a false address that you control:

```text
Step  Traffic                                      What FTD1 sees
1     Client 10.1.20.15 -> DNS server 10.1.1.53    Nothing, if both are inside
2     10.1.1.53 -> Internet, query bad.example.com  Source 10.1.1.53; rule Sinkhole
3     Answer returned: 10.9.9.9 (sinkhole)          Address injected by FTD1
4     Client 10.1.20.15 -> 10.9.9.9                 Source 10.1.20.15: the infected host
```

Step 4 only helps if the client's connection to the sinkhole address is **routed through the firewall**. Choose a sinkhole address outside the client's subnet, and check the path.

The sinkhole object holds an IPv4 address and an IPv6 address (both mandatory), and one of two behaviors. Unlike lists and feeds, a changed sinkhole object must be deployed.

| Object setting | Follow-on connection | Event |
| --- | --- | --- |
| Log connections to the sinkhole | Allowed, to a real server that you run to study it | End of connection |
| Block and log connections to the sinkhole | Blocked; no server is needed | Beginning of connection |

The object can also carry an indication of compromise type, so that the client is tagged in the Management Center. Sinkhole actions support only **A and AAAA** queries, because only those have an address as an answer.

> **Exam tip.** "Identify the infected endpoint behind the DNS server" is the signature of the sinkhole. "Prevent access to the domain" without the word "identify" is satisfied by Drop or Domain Not Found.

<!-- section: encrypted-dns-limits | objectives: 2.2.2 -->
## Encrypted DNS and other limits

| Symptom | Cause | What to do |
| --- | --- | --- |
| A listed domain still works for some clients | The answer is still in the DNS server or client cache | Clear the cache or wait for it to expire, then test again |
| A browser reaches the domain although nslookup is blocked | DNS over HTTPS: the query is inside TLS | Decrypt it: from 10.1, a DNS policy handles decrypted DoH and DoQ, if a **decryption policy** is configured. Otherwise block encrypted DNS |
| Sinkhole or Domain Not Found acts like a plain block | DNS over HTTP/3 or QUIC: no reply can be injected | Expected behavior |
| Nothing is blocked by domain | DNS policy not selected in Security Intelligence, change not deployed, or client uses a path that avoids the firewall | Check the association, deploy, check the path |
| The client connects directly to an IP address | No DNS query took place | Use network lists as well |

A DNS policy is not the only DNS control. **DNS filtering** is a different feature: an access control setting, **Enable reputation enforcement on DNS traffic**, applies the URL **category and reputation** conditions of access control rules during the DNS lookup. If the rule has an application condition, DNS must be in it. It belongs to URL filtering and its license. The **Umbrella DNS connector** redirects queries to the Umbrella cloud, whose policy applies in addition to local inspection.

| Requirement | Feature |
| --- | --- |
| Block domains from Talos or a partner's domain list | DNS policy |
| Block the lookup of all sites in a URL category | DNS filtering with URL conditions |
| Send DNS queries to a cloud resolver with its own policy | Umbrella DNS connector |

<!-- section: verify | objectives: 2.2.2 -->
## Verifying

- Look at the **Security Intelligence events** in the Management Center: the reason and category name the list that matched. Do Not Block matches produce no event.
- From a client, query the domain with `nslookup`: a timeout means Drop, a non-existent domain means Domain Not Found, the sinkhole address means Sinkhole.
- On the device, `system support firewall-engine-debug` with the UDP protocol and the client address shows how DNS queries are evaluated.
- For a false positive, add the domain to a Do Not Block list instead of disabling the whole feed.

<!-- section: key-points -->
## Key points

- Security Intelligence: after the prefilter policy, before decryption and access control rules; IPS license; networks, URLs and domains.
- Do Not Block overrides Block, creates no event, and does not trust the traffic.
- Global lists change without a deployment, but cannot be zone-limited or monitor-only.
- Monitor-only: to test a feed, and in passive deployments.
- Domain blocking needs a DNS policy selected in the access control policy's Security Intelligence settings, then a deployment.
- DNS rule order: do-not-block rules (Global first), then Global Block List, then your other rules.
- Drop: no answer. Domain Not Found: immediate negative answer. Sinkhole: false address, reveals the client by its next connection.
- Sinkhole: A and AAAA only; the follow-on connection must cross the firewall.
- DoH and DoQ must be decrypted to be seen; DNS filtering by URL category is another feature.
