The Wi-Fi is good, the gateway answers in 2 ms, and the user still can't work. Between the gateway and the application, three services can fail: the DNS server, the proxy and the VPN gateway. Each one also changes what a test really measures. This chapter explains how to recognize each failure (objective 3.2.2). The gateway and Wi-Fi are in chapter 33, DNS tests in chapter 24, DNS hijacking in chapter 37.

<!-- section: what-is-measured | objectives: 3.2.2 -->
## Three components, three groups of metrics

[Endpoint Agents](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/data-collected-by-endpoint-agent) collect these metrics for the local network, besides those of the scheduled tests:

| Component | Metrics | Meaning |
| --- | --- | --- |
| DNS server | Loss, Latency | Reachability of the configured resolver, measured with ICMP echo |
| DNS server | **Domain resolution time** | Time to get the NS record of the root domain from this resolver |
| Proxy | Proxy Loss, Proxy Latency | Segment between the device and the explicit proxy |
| VPN | VPN Loss, VPN Latency | Segment between the device and the VPN gateway |

Two consequences:

- These values stop at the component. Proxy Loss at 0% says nothing about the path from the proxy to the website.
- VPN metrics exist only **while the device is connected** to the VPN. An empty value isn't 0% loss.

Check the gateway first, as in chapter 33. If it already loses packets, the DNS server, the proxy and the VPN gateway will look bad too.

<!-- section: dns-server | objectives: 3.2.2 -->
## The DNS server

A slow or silent resolver delays everything that uses a name, and nothing else. The first proof is simple: the application answers by IP address and not by name. The HTTP test shows it in its phases:

| Phase | Healthy round | Bad round |
| --- | --- | --- |
| DNS | 18 ms | 1,840 ms |
| Connect | 25 ms | 26 ms |
| SSL | 52 ms | 51 ms |
| Wait | 90 ms | 92 ms |
| Receive | 30 ms | 31 ms |
| Total | 215 ms | 2,040 ms |

Only the DNS phase has changed. The network path to the server and the server itself are cleared.

Next, separate the resolver from the path that leads to it:

| Agent | DNS loss | DNS latency | Resolution time | Diagnosis |
| --- | --- | --- | --- | --- |
| Eva | 0% | 2 ms | 950 ms | The path is good: the resolver is slow, or waits for other servers |
| Farid | 30% | 160 ms | 1,200 ms | The path to the resolver is bad |
| Gina | 100% | – | 14 ms | The resolver works and ignores ICMP |
| Hugo | 100% | – | Failure | Resolver down or unreachable |

Gina's case is the trap: DNS loss is measured with ICMP echo, and names are resolved in 14 ms. Don't restart this server.

**Read the answer, not only the time.** The [response code](https://www.rfc-editor.org/rfc/rfc1035.html) says who has a problem:

| Result | Meaning | Look at |
| --- | --- | --- |
| NXDOMAIN (3) | The name doesn't exist | Spelling, zone, wrong resolver for an internal name |
| SERVFAIL (2) | The server couldn't process the query | Resolver, or the servers it depends on |
| REFUSED (5) | Refused by policy | Resolver's access rules, client's source address |
| NOERROR without the record | The name exists, not this type of record | Record type, for example AAAA |
| Timeout | No answer | Path, filter on port 53, server down |

NXDOMAIN is an **answer**: the resolver is reachable and works. The network team has nothing to repair.

Two finer points:

- The domain resolution time asks for the **root** domain, and the resolver usually has it in its cache. A good value proves that the resolver answers. It doesn't prove that `app.example.com` resolves. Use the HTTP test or a DNS server test for this name.
- In a [DNS server test](https://docs.thousandeyes.com/product-documentation/tests/dns-tests), Cloud and Enterprise Agents wait up to three seconds and retry up to two times. The retry stays inside the same result. A resolution time of 3,020 ms with 100% availability therefore suggests a first attempt without an answer: the server isn't slow, a query or an answer was probably lost.

> **Exam trap.** One resolver bad and another good for the same name points to the resolver. Every resolver bad for one name only points to the domain, so to its authoritative servers.

<!-- section: proxy | objectives: 3.2.2 -->
## The proxy

With an explicit proxy, the client opens a TCP connection **to the proxy**, and the proxy opens a second one to the server. The Endpoint Agent's network probes [can't reach the final target, so they go to the proxy instead](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents). The HTTP test crosses the whole chain:

```text
Device ----- segment 1 ----- Proxy ----- segment 2 ----- Web server
   network test: segment 1 only
   HTTP test:    segment 1 + proxy + segment 2 + server
```

| Agent | Proxy loss | Proxy latency | HTTP availability | Response time |
| --- | --- | --- | --- | --- |
| Inès, via proxy P1 | 0% | 5 ms | 100% | 4,100 ms |
| Jon, via proxy P2 | 0% | 6 ms | 100% | 310 ms |
| Kim, no proxy | – | – | 100% | 290 ms |

The site answers quickly to Jon and Kim, so it isn't the server. Inès reaches P1 in 5 ms without loss, so it isn't the local network either. The delay is in P1 or on its way out. If Kim had been slow too, the server would have been the first suspect.

> **Exam trap.** "The path visualization ends at the proxy, so the packets are blocked there." No: it's the normal limit of a network test through a proxy. To see segment 2, test from an agent that isn't behind the proxy, or from one installed where the proxy goes out.

**Who sent the error?** With a proxy, the [status code](https://www.rfc-editor.org/rfc/rfc9110.html) needs a careful reading:

| Code | Meaning | Look at |
| --- | --- | --- |
| **407** | The client must authenticate **to the proxy** | Proxy credentials of the user or of the test |
| 401 | The client must authenticate to the server | Application credentials |
| 502 | A gateway or proxy received an invalid response from the next server | Segment 2 or the server |
| 504 | A gateway or proxy received no response in time | Segment 2 or the server |

502 and 504 can also come from a reverse proxy or load balancer on the website's side. If the users without a proxy get the same 504, your proxy isn't the author.

**Who resolves the name?** With an Enterprise Agent, [web tests leave the DNS resolution to the proxy](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests/proxy-metrics), while network tests use the agent's own resolver. So a network test can fail with a DNS error while the web test to the same name succeeds. The proxy knows how to resolve external names and the internal resolver doesn't: this is often a deliberate design. For network data without this resolution, enable **Perform network measurements to the proxy** in the web test: it adds Proxy Loss, Latency and Jitter.

**Which proxy is used?** Many "proxy failures" are selection errors:

- For [scheduled tests of Endpoint Agents](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/configuring/endpoint-agent-proxy-configuration-for-scheduled-tests), the proxy of the **test** wins over the proxy configured for the **agent**, which wins over the proxy of the **host**. A test can thus succeed with one proxy while the browser fails with another.
- A **PAC file** chooses a proxy, or none, for each request. If one site fails and the others work, check the rule that matches this site. If everything fails, check that the PAC file can be downloaded.
- An entry missing from the **bypass list** sends an internal application to the Internet proxy, which can't reach it. An [Enterprise Agent](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server) doesn't resolve the name before it compares the request with the list: 10.0.0.0/8 matches a request by IP address, not a request by name.
- A proxy that **decrypts TLS** presents certificates signed by its own authority. A client or an agent without this CA certificate reports a certificate error on all https sites.

<!-- section: vpn-gateway | objectives: 3.2.2 -->
## The VPN gateway

A tunnel has two paths. The [Endpoint Agent shows both](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support) for the supported clients, Cisco Secure Client among them:

| Path | From | To | Crosses |
| --- | --- | --- | --- |
| **Underlay** | Device | VPN gateway | Home network, ISP, Internet |
| **Overlay** | VPN gateway | Application | Company network or data center |

Three remote workers use the same internal application through the same gateway:

| Agent | Gateway (home) | VPN loss | VPN latency | Application loss | Application latency |
| --- | --- | --- | --- | --- | --- |
| Lea | 0%, 3 ms | 20% | 95 ms | 20% | 130 ms |
| Max | 0%, 4 ms | 0% | 22 ms | 0% | 58 ms |
| Nora | 0%, 3 ms | 0% | 21 ms | 30% | 57 ms |

- **Lea.** The home network is good and the loss starts before the VPN gateway. The overlay adds 35 ms, about the same as for Max. The problem is on the underlay: the ISP or its path to the gateway.
- **Max** is healthy, so the gateway and the application work.
- **Nora.** The underlay is clean and the loss comes after the gateway. Look inside the company, at what differs from Max: address pool, route, target server.

| Scope | First suspect |
| --- | --- |
| One user, VPN loss high | Home access or ISP |
| Users of one ISP, VPN loss high | This ISP or its interconnection |
| All the users of one VPN gateway, VPN loss high | The gateway or the company's Internet access |
| All the users of one gateway, VPN clean, application bad | Network behind the gateway, or the application |
| Office users also bad | The application or its network, not the VPN |

Limits to know before you conclude:

- Some VPNs block ICMP: prefer TCP tests.
- A **full tunnel** doesn't allow traffic outside the tunnel, so the underlay may be invisible. A missing underlay isn't a failure.
- The Secure Client **management tunnel** isn't detected as an active VPN.

<!-- section: dns-and-vpn | objectives: 3.2.2 -->
## When the VPN changes DNS

"Connected to the VPN, internal names don't resolve" is a DNS question created by the VPN policy. With Cisco Secure Client, the [resolver depends on the tunnel mode](https://www.cisco.com/c/en/us/support/docs/security/anyconnect-secure-mobility-client/116016-technote-AnyConnect-00.html):

| Mode | DNS queries |
| --- | --- |
| Tunnel all | Only through the tunnel |
| Split include, no split DNS | On Windows, first through the tunnel, then possibly through the public interface; other systems differ |
| Split include with split DNS | Listed domains through the tunnel, the others through the physical adapter |
| Tunnel all DNS | All through the tunnel, even with split tunneling |

Typical diagnosis: Omar uses split DNS. `intranet.example.com` resolves, `wiki.corp.example.net` gives NXDOMAIN, and colleagues at the office resolve both. The second domain isn't in the split DNS list, so the query goes to the home provider's resolver, which rightly doesn't know it. Add the domain to the policy; don't touch the DNS server.

The tunnel mode also decides which path a SaaS application takes. In full tunnel, it goes through the company, with the extra latency. With split tunneling, it can leave directly from home. Compare the paths before and after the connection to the VPN. With split tunneling and **Tunnel all DNS**, a service that chooses its site by the resolver's address can return a site far from the user. Split DNS for the internal domains avoids it.

<!-- section: decide | objectives: 3.2.2 -->
## Decide from the data

| Data | Diagnosis |
| --- | --- |
| DNS phase long, other phases normal | Resolver, or path to it |
| Name fails, IP address works | DNS |
| Proxy loss high, gateway clean | Network between the user and the proxy, or the proxy |
| Proxy metrics clean, 407 | Proxy authentication |
| Proxy metrics clean, all sites slow only through this proxy | Proxy or its way out |
| VPN loss high, home gateway clean | Underlay |
| VPN clean, internal application bad | Overlay or application |

<!-- section: key-points -->
## Key points

- Check the gateway first, then DNS, proxy and VPN, each with its own metrics.
- DNS loss uses ICMP: 100% loss with normal resolution isn't a failure. NXDOMAIN is an answer.
- Network tests stop at the proxy; the HTTP test covers the whole chain.
- 407 comes from the proxy; 502 and 504 mean a bad or missing response behind a gateway or proxy.
- Underlay: device to VPN gateway. Overlay: VPN gateway to application.
- Compare with a user who doesn't share the suspected component.
- With a VPN, the tunnel mode decides which resolver answers.
