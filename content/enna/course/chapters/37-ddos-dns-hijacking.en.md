Some performance problems are attacks. A distributed denial-of-service (DDoS) attack makes a service slow or unreachable; a DNS hijack sends users to the wrong server while everything seems fast. Test data shows the **effect** of both, rarely the author. This chapter gives the signatures, the look-alikes and the data that confirms them. Attacks on BGP are in chapter 38, and the alert rules in chapters 41 to 43.

<!-- section: ddos-signatures | objectives: 3.4.1 -->
## Three kinds of DDoS, three signatures

An attack exhausts one resource. The layer that fails tells you which.

| Kind | Resource exhausted | What the tests show |
| --- | --- | --- |
| **Volumetric**: UDP flood, DNS or NTP amplification | The link to the site | Loss and latency at the last hops before the target, from every location, and for every service behind the link |
| **State exhaustion**: SYN flood | The table of half-open connections of a server, firewall or load balancer | New TCP connections fail from time to time; established sessions stay healthy; clean path |
| **Application**: flood of costly HTTP requests | CPU, threads or database of the application | Loss and connect are normal; wait time rises, then timeouts and 5xx codes |

Some mechanisms are worth knowing:

- **Amplification.** The attacker sends small requests to open DNS or NTP servers, with the victim's address as the spoofed source. The large answers go to the victim. [NIST SP 800-189](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-189.pdf) speaks of a multiplication of the traffic by 50 or more.
- **SYN flood.** It targets the [backlog of half-open connections](https://www.rfc-editor.org/rfc/rfc4987), not the bandwidth. A link at 10 % load doesn't exclude an attack. A common defense is **SYN cookies**: the server keeps no state until the client completes the handshake.
- **Side effects.** A saturated link can also lose routing packets and drop an adjacency. A BGP or OSPF failure can be the consequence of the flood, not the cause.

> **Exam trap.** A clean path visualization doesn't exclude a DDoS attack. It excludes a volumetric one at that moment. For the two other kinds, look at the connect errors, the wait time and the HTTP codes.

<!-- section: ddos-diagnosis | objectives: 3.4.1 -->
## From the symptom to the diagnosis

An online retailer hosts its shop on its own prefix, behind one 1 Gbps link. Six Cloud Agents on three continents run an HTTP server test with network measurements. Averages of the six agents:

| Round | Availability | Loss | Latency | Where the loss appears |
| --- | --- | --- | --- | --- |
| 14:00 | 100 % | 0 % | 62 ms | – |
| 14:05 | 67 % | 38 % | 145 ms | Provider's last router before the shop |
| 14:10 | 17 % | 71 % | 210 ms | The same router |

From 100 % to 17 %, one agent of six still succeeds. Paths from three continents converge on one node, and only there does the loss begin. This says **congestion of the access link**. It doesn't yet say **attack**. The traffic itself decides. Flow data of the edge router (NetFlow or IPFIX), inbound to the shop at 14:10:

| Protocol and source port | Share of inbound traffic | Usual share |
| --- | --- | --- |
| UDP, source port 53 | 81 % | 1 % |
| TCP, destination port 443 | 14 % | 93 % |
| Other | 5 % | 6 % |

Large DNS answers that nobody requested, from many servers: this is a DNS amplification attack. On a Flexible NetFlow router, this kind of command lists the busiest destinations:

```text
R1# show flow monitor FLOW-MONITOR-1 cache aggregate ipv4 destination address sort counter bytes top 4
```

Without the traffic data, keep the look-alikes open:

| Look-alike | What makes the difference |
| --- | --- |
| **Flash crowd** (sale, news) | Legitimate requests: usual protocols, complete sessions, a known event |
| **Outage of a provider** | Loss inside the provider, also for its other customers; Internet Insights can show it; your link is empty, not full |
| **Fault or change on your side** | Starts with a change; no rise in traffic |
| **Firewall policing the probes** | Loss alternates between 0 % and a high value in a regular pattern; users aren't affected |

> **Exam trap.** ThousandEyes tests send probes; they don't count the attacker's packets. The tests give the time, the place and the impact. The proof comes from flow data, interface counters or the mitigation provider.

<!-- section: ddos-mitigation | objectives: 3.4.1 -->
## What a mitigation looks like

The defense changes the data as well. Recognize it, or you will diagnose a second problem.

| Measure | Effect in the tests |
| --- | --- |
| **Scrubbing by BGP diversion**: a provider announces the prefix, cleans the traffic and sends it back | New AS in the path or new origin AS; path changes; often more latency; loss and availability recover |
| **Remotely triggered black hole** by destination | All traffic to the attacked address is dropped upstream: 100 % loss to this address, while the rest of the site recovers. The well-known [BLACKHOLE community](https://www.rfc-editor.org/rfc/rfc7999) 65535:666 requests it |
| Black hole [by source](https://www.rfc-editor.org/rfc/rfc5635), with uRPF | All traffic from the chosen addresses is dropped, whatever its target |
| **BGP Flowspec** | Upstream routers drop only the described traffic; the path doesn't need to change |

With a diversion, three checks tell you whether it works:

1. **BGP view**: do all monitors now see the path through the mitigation provider? Some monitors with the old path mean that part of the traffic still arrives directly, for example because the company still announces the same prefix itself.
2. **RPKI status**: if the provider originates the prefix from its own AS, a ROA must authorize it. Otherwise the announcement is Invalid, and networks that filter reject it. [RFC 9319](https://www.rfc-editor.org/rfc/rfc9319) recommends to create this ROA in advance, because the RPKI spreads more slowly than BGP.
3. **Network and HTTP views**: have loss and availability recovered? Accept the higher latency during the attack, and set a temporary threshold if necessary.

> **Exam trap.** A new origin AS during an attack can be the mitigation that you ordered, not a hijack. Compare the AS with the contract before you raise a security incident.

<!-- section: dns-hijack-places | objectives: 3.4.2 -->
## DNS hijacking: where the answer is falsified

In a DNS hijack, users receive an address chosen by the attacker. Network tests to that address can be perfect. The falsified point decides what you see:

| Falsified point | How | Who receives the wrong answer |
| --- | --- | --- |
| **Delegation** at the registrar or in the parent zone | Stolen account, or a [lame delegation](https://csrc.nist.gov/pubs/sp/800/81/r3/final): the parent still points to a DNS provider where the zone was abandoned, and the attacker opens it there | Progressively everybody, as the caches expire |
| **Records** on the authoritative server | Stolen administrator account or compromised server | Progressively everybody; the delegation is unchanged |
| **Cache** of a recursive resolver | Cache poisoning: a forged answer is stored | Only the users of this resolver |
| **Device or local network** | Changed DNS setting, malicious DHCP answer or malware | One device or one site |

A dangling CNAME is a relative of the first case: your alias still points to an external name that somebody else can now register.

Each test type looks at one of these points ([DNS tests](https://docs.thousandeyes.com/product-documentation/tests/dns-tests)):

| Test | What it proves |
| --- | --- |
| **DNS server test** to the authoritative servers | The records that your zone really publishes |
| **DNS server test** to a recursive resolver | What the users of this resolver receive |
| **DNS trace** | The delegation from the root to the final server, and the **Mappings** it returns. It doesn't use the resolver's cache |
| **DNSSEC test** | Whether the answer is authenticated up to the root |
| **Endpoint Agent** data | The DNS servers configured on the device |

> **Exam trap.** Availability of a DNS test is 100 % when an answer of the right type arrives. A forged address is still an answer. The proof is in the **mapping**, never in the availability or the resolution time.

<!-- section: dns-hijack-diagnosis | objectives: 3.4.2 -->
## Comparing the answers

A bank publishes `login.example.com` with the address 203.0.113.20, on the servers `ns1.example.net` and `ns2.example.net`. Case 1:

| Test | Server queried | Availability | Mapping |
| --- | --- | --- | --- |
| DNS server | ns1.example.net | 100 % | 203.0.113.20 |
| DNS server | Resolver of provider A | 100 % | 198.51.100.66 |
| DNS server | Resolver of provider B | 100 % | 203.0.113.20 |
| DNS trace | Final server: ns2.example.net | 100 % | 203.0.113.20 |

The zone and its delegation are correct. One resolver is alone with a wrong address: its **cache is poisoned**, or this resolver rewrites the answers. The customers of provider A are at risk. The correction belongs to provider A, which must flush the cache.

Case 2, another day:

| Test | Server queried | Availability | Mapping |
| --- | --- | --- | --- |
| DNS server | ns1.example.net | 100 % | 203.0.113.20 |
| DNS server | Resolver of provider A | 100 % | 198.51.100.66 |
| DNS server | Resolver of provider B | 100 % | 203.0.113.20 |
| DNS trace | Final server: ns1.example.org | 100 % | 198.51.100.66 |

Your own server still gives the right answer, but the trace no longer reaches it. The parent zone delegates to `ns1.example.org`: the **delegation is hijacked**. Provider B still answers correctly because its cache hasn't expired. Restore the name servers at the registrar, secure the account, then wait for the TTL or ask large resolvers to flush.

If the authoritative server itself returned 198.51.100.66, with an unchanged delegation, the **zone data** would be modified.

> **Exam trap.** Testing only your authoritative servers misses both cases above: they answer correctly to those who still ask them.

<!-- section: false-positives-dnssec | objectives: 3.4.2 -->
## False positives, DNSSEC and confirmation

A different address isn't always an attack:

| Legitimate reason | How to recognize it |
| --- | --- |
| CDN or geographic load balancing | Addresses vary by region and belong to your provider's known ranges |
| Planned migration | A change record; old and new addresses coexist until the TTL expires |
| Split DNS | Internal resolvers return private addresses by design: the answer depends on [the source of the query](https://www.rfc-editor.org/rfc/rfc9499) |

An alert rule on **Mapping**, "not in" the list of expected addresses, is useful only if this list contains all the legitimate ones.

**DNSSEC** results have three values. **Valid**: the signatures form a chain up to the root. **Invalid** (bogus): signature, key or chain is wrong, by attack or by a failed key change. **Insecure**: the domain or a parent isn't signed; this isn't an error, but nothing proves the answer. DNSSEC protects users only if their resolver validates it: this resolver then returns **SERVFAIL** for an Invalid answer. It doesn't encrypt the queries. And **Valid** doesn't exclude an attack: a record changed on the server that signs the zone gets a correct signature.

**Confirm with the other layers:**

- **Path and BGP**: the new address belongs to an AS that has no relation with the company.
- **HTTP server test**: a certificate error appears, because the false server has no valid certificate for the name. An attacker who controls the domain can obtain one, so the absence of an error proves nothing.
- **Address correct, wrong destination?** Then DNS is innocent: suspect the routing (chapter 38).

<!-- section: key-points -->
## Key points

- Volumetric: loss at the last hops from everywhere. SYN flood: failed new connections on a clean path. Application: long wait and 5xx codes.
- Tests locate and date the impact; flow data or counters prove the attack.
- A mitigation changes the origin AS or the path. It needs a ROA for its own AS.
- 100 % loss to one address can be a deliberate black hole.
- In a DNS hijack, availability stays at 100 %: compare the mappings.
- One resolver wrong: cache poisoning. Trace ending on an unknown server: hijacked delegation. Authoritative server wrong: modified zone.
- DNSSEC Insecure means unsigned, not attacked.
- Exclude CDN, migration and split DNS before you declare an incident.
