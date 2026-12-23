Users blame "the application" when a name doesn't resolve, and "the network" when a call breaks up. DNS tests and voice tests check these two services directly. ThousandEyes has three DNS tests and two voice tests: this chapter explains which one to pick, which settings change its result, and how to read the numbers. The definitions of loss, latency and jitter are in chapter 23, DNS attacks in chapter 37, and the diagnosis of real-time streams in chapter 35.

<!-- section: three-dns-tests | objectives: 2.3.2 -->
## Three DNS tests for three questions

| Test | Question it answers | What the agent does |
| --- | --- | --- |
| **DNS Server** | Does this DNS server give the right answer, quickly, from here? | [Queries each server you list](https://docs.thousandeyes.com/product-documentation/tests/dns-tests) for one domain and one record type |
| **DNS Trace** | Is the delegation correct from the root to my zone? | [Follows the hierarchy itself](https://docs.thousandeyes.com/product-documentation/tests), from the root down to the record, through the authoritative servers |
| **DNSSEC** | Is the record signed, and is the chain of trust intact? | Validates the digital signatures up to the root |

A DNS Server test talks to servers that **you** choose: the company's resolver, a public resolver or the authoritative servers. A DNS Trace test doesn't ask your resolver to do the work. It can therefore succeed while every user fails, because their resolver is down.

> **Exam trap.** "Employees complain about slow name resolution with the internal resolver" needs a DNS Server test to that resolver, from an Enterprise Agent that can reach it. A DNS Trace test would measure another path. A Cloud Agent can't reach a private resolver address.

<!-- section: dns-server-settings | objectives: 2.3.2 -->
## Configuring a DNS Server test

The [settings that matter](https://docs.thousandeyes.com/product-documentation/tests/dns-tests) are these:

| Setting | Default | When to change it |
| --- | --- | --- |
| **Domain** and **Record type** | No domain, A | Use the record that the service needs: MX for mail, AAAA for IPv6, PTR with the address in reverse format |
| **DNS servers** | None | Enter addresses or names, or select **Look up servers** to add the authoritative servers of the domain |
| **Send recursive queries** | Off | Turn it on for a resolver. Leave it off for an authoritative server |
| **Transport** | UDP | TCP, to check that large answers pass, for example with DNSSEC |
| **Perform Network Measurements** | On | Keep it on: it adds loss, latency and path to each DNS server |

**Send recursive queries** sets the Recursion Desired (RD) flag. The flag is only a request: the server decides. An authoritative server that refuses recursion may return an error or partial data, and a resolver queried without the flag may give an incomplete answer: a false alarm on a healthy server.

**Transport** carries the DNS query. **Protocol**, in the network measurements, carries the loss and latency probes, and is TCP by default.

**Retries.** The agent waits up to three seconds for each attempt and retries up to two times. If a UDP answer is truncated, it continues over TCP: the firewall must also permit [TCP 53](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents). All this stays inside one result, which can be a success with a high resolution time.

<!-- section: dns-server-results | objectives: 2.3.2 -->
## Reading the results of a DNS Server test

Two metrics are drawn on the timeline: [Availability and Resolution Time](https://docs.thousandeyes.com/product-documentation/tests/dns-tests).

- **Availability** is 100 % or 0 % for one pair (one agent, one server). The global value is the share of successful pairs.
- **Resolution Time** is the total time of a successful lookup, retries and TCP fallback included.

A `NOERROR` code isn't enough. The answer must contain a usable record of the requested type. If the domain has no MX record, an MX query can return `NOERROR` and still give 0 % with an error such as `No resource records of type MX found`.

Example: three agents query two resolvers for `portal.example.com`, type A.

| Agent | Server | Availability | Resolution time | Loss to server | Latency to server |
| --- | --- | --- | --- | --- | --- |
| Paris | 10.0.0.53 | 100 % | 6 ms | 0 % | 4 ms |
| Lyon | 10.0.0.53 | 100 % | 14 ms | 0 % | 12 ms |
| Lille | 10.0.0.53 | 100 % | 11 ms | 0 % | 9 ms |
| Paris | 10.0.1.53 | 100 % | 1,840 ms | 0 % | 5 ms |
| Lyon | 10.0.1.53 | 0 % | none | 0 % | 13 ms |
| Lille | 10.0.1.53 | 100 % | 1,910 ms | 0 % | 10 ms |

Five pairs out of six succeed, so the global availability is 83.3 %. Group the table **by server**: the first server is at 100 %, the second at 66.7 %. The first server is fast from every site; the second is slow or fails from every site. The network to that server is clean: no loss, 13 ms at most. So the fault is in the DNS service on 10.0.1.53.

> **Exam tip.** Group by server to find a sick server. Group by agent to find a sick site. Then read the network layer to separate a slow server from a slow path.

Compare the **Response** values between agents. Different addresses per region are normal with a geographic load balancer; an address that you don't own is a security question (chapter 37).

<!-- section: dns-trace-dnssec | objectives: 2.3.2 -->
## DNS Trace and DNSSEC tests

A [DNS Trace](https://docs.thousandeyes.com/product-documentation/tests/dns-tests) result includes:

| Metric | Meaning |
| --- | --- |
| **Availability** | Share of traces that end with a valid answer from the final authoritative server |
| **Final Query Time** | Round-trip time of the **last** query only, not of the whole trace |
| **Mappings** | The records returned at the end |
| **Failed Queries** and **Total Queries** | Errors met on the way, and total number of queries |
| **Final Server Queried** | The server that gave the final answer |

Failed queries with 100 % availability mean that a query failed on the way, but the trace still ended well. Users may notice nothing. Check the delegation and each authoritative server.

A trace needs port 53 open to **all destinations**, because it queries the servers of each level. It starts at the root, so a purely internal zone, without public delegation, needs a DNS Server test.

To succeed, a trace needs an answer with the **AA** (authoritative answer) flag. A server that answers without it, badly configured or false, causes an error. The test is useful after a move to a new DNS provider: it proves that the parent zone points to the new servers, and that they claim authority.

The [DNSSEC test](https://docs.thousandeyes.com/product-documentation/tests/dns-tests) adds validation to the trace. Its result has three values:

| Validity | Meaning | Reaction |
| --- | --- | --- |
| **Valid** | Good signature, unbroken chain of trust | None |
| **Invalid** (bogus) | Wrong signature, mismatched keys or broken chain | Urgent: attack or DNSSEC mistake |
| **Insecure** | The domain or a parent doesn't use DNSSEC | Not an error; no cryptographic proof |

> **Exam trap.** *Insecure* isn't *Invalid*. An unsigned domain is Insecure, which is its expected state. Also, DNSSEC proves authenticity and integrity, but doesn't encrypt the query.

<!-- section: voice-tests | objectives: 2.3.3 -->
## Voice: signaling and media are two tests

A call has two parts, and each can fail: SIP sets it up, RTP carries the voice.

| | SIP Server test | RTP Stream test |
| --- | --- | --- |
| Symptom | "The phone doesn't register" | "The voice is choppy" |
| Target | A SIP server or proxy | [Another ThousandEyes agent](https://docs.thousandeyes.com/product-documentation/tests/voice-tests) |
| Traffic | SIP over TCP, UDP or TLS | A simulated voice stream in RTP over UDP |
| Main results | Availability, response time, total time | MOS, loss, discards, latency, packet delay variation |

The RTP Stream test doesn't call the phone system. Two agents play the two phones. Place them where the callers are, for example one Enterprise Agent per site.

The stream goes from the source agents to one target agent. A fault in the return direction doesn't appear in it. To cover both directions, create a second test with the roles reversed.

<!-- section: sip-server | objectives: 2.3.3 -->
## SIP Server test

The default transport is TCP, on port 5060. [With TLS, the default port is 5061](https://docs.thousandeyes.com/product-documentation/tests/voice-tests). By default, a response code 2xx or 3xx is a success. You can set another desired code, for example 404 if that is what a healthy server answers to the test.

**Perform SIP Register** is off by default. Without it, the test proves that the server responds. With it, the test also proves that an account can register: enter a username and a password dedicated to the test.

[Errors](https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-sip-server-view) are classified by phase, which gives the owner of the fault:

| Error type | Meaning | Where to look |
| --- | --- | --- |
| DNS | The server name isn't resolved | DNS service |
| Connect | The TCP handshake fails (with UDP, neither this error nor a **Connect Time** exists) | Path, firewall, server down |
| Register | Registration fails | Account, password, registrar |
| Options | The capabilities of the remote side can't be read | SIP server or an intermediate SIP device |

**Response Time** is the time to the first byte. **Total Time** adds the Register and Options phases. With a SIP proxy, DNS Time and Connect Time concern the **proxy**, not the server.

<!-- section: rtp-stream | objectives: 2.3.3 -->
## RTP Stream test: settings and MOS

| [Setting](https://docs.thousandeyes.com/product-documentation/tests/voice-tests) | Default | Role |
| --- | --- | --- |
| **Codec** | G.711 | Use the codec of the real phones: G.711 for fidelity, G.729a for low bandwidth |
| **De-jitter buffer size** | 40 ms | Absorbs delay variation, at the cost of delay |
| **DSCP** | EF (46) | Puts the stream in the same class as real voice |
| **Duration** | 5 seconds | Up to 30 seconds, to catch short faults |
| **Server port** | UDP 49152 | Must be open towards the target agent |

The **Mean Opinion Score** (MOS) estimates the quality that a listener perceives. ThousandEyes shows it on [a scale from 1 to 5](https://docs.thousandeyes.com/product-documentation/tests/voice-tests/using-the-rtp-stream-view), where 5 is excellent. No listener takes part: it is calculated from the codec, the delay, and the [loss and discards](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean), through an R factor. [ITU-T G.107](https://www.itu.int/rec/T-REC-G.107), the E-model, is the reference for this kind of calculation.

Two metrics are often mixed up:

- **Loss**: packets that never arrive.
- **Discards**: packets that arrive **too late** for the de-jitter buffer, so the receiver throws them away.

The listener hears the same hole, but the cause is different: discards point to delay variation. As a general rule, the buffer should be at least as large as the **packet delay variation** (PDV).

**Case.** Two sites of an insurance company use the same codec and the default buffer of 40 ms.

| Stream | Latency | PDV | Loss | Discards | MOS |
| --- | --- | --- | --- | --- | --- |
| Site A to headquarters | 25 ms | 6 ms | 0 % | 0 % | High |
| Site B to headquarters | 28 ms | 55 ms | 0 % | 7 % | Low |

Site B loses nothing, and its latency is normal. The PDV (55 ms) is larger than the buffer (40 ms), and the discards follow. Two actions are possible. A larger buffer reduces discards but adds delay to every call. A better fix removes the variation, for example a queue where voice waits behind other traffic. Look in the path visualization for a link where [EF is rewritten to 0](https://docs.thousandeyes.com/product-documentation/tests/network-tests/dscp-options-in-network-tests).

> **Exam trap.** "Loss is 0 %, so the network is good for voice" is wrong. Check discards and PDV. A UDP agent-to-agent test gives loss, latency and jitter, but no MOS and no discards. The RTP Stream test gives them.

<!-- section: key-points -->
## Key points

- DNS Server: the servers you choose. DNS Trace: the delegation from the root. DNSSEC: the signatures.
- Turn recursion on for resolvers and off for authoritative servers.
- `NOERROR` without the requested record is a failure. Retries stay inside one result and lengthen the resolution time.
- Insecure means unsigned; Invalid means that validation failed.
- SIP Server tests signaling, and registration only if you enable it. RTP Stream tests voice quality between two agents, in one direction.
- MOS falls with codec, delay, loss and discards. Discards appear when PDV exceeds the de-jitter buffer.
