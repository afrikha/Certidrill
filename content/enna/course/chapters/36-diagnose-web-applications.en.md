"The application is slow" can mean a slow DNS server, a long path, an overloaded server, a heavy image or a third-party script. A browser waterfall separates these cases, because it cuts the load of each object into timed phases. This chapter teaches you to read the phases and to name the one cause that the numbers support. Chapter 25 creates the web tests, chapter 27 explains their limits, and chapter 31 diagnoses the network path under them.

<!-- section: layers-first | objectives: 3.3.1 -->
## Start with the right layer

Each web test answers a different question. Read them from the bottom up, for the same agent and the same round.

| View | Question | Main metrics |
| --- | --- | --- |
| Network | Do packets reach the server? | Loss, latency, jitter |
| HTTP server | Does the server answer one request? | **Availability**, **Response Time**, **Throughput** |
| Page load | How long does one page take in a browser? | **DOM Load Time**, **Page Load Time**, **Component Errors** |
| Transaction | Can a user complete the steps? | **Transaction Time**, **Completion** |

The [metric definitions](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) hide three details that questions use:

- **Availability** of an HTTP server test is 100 % for a status code 2xx or 3xx, and 0 % otherwise. It looks at one response, not at the objects of the page.
- **Response Time** is the time to first byte. It starts before the DNS request and ends at the first byte. The download isn't in it.
- **Total Time** is response time plus receive time: DNS + connect + SSL + wait + receive.

A page load can therefore be poor while the HTTP server test is perfect: the HTML arrives quickly, then the images or a script of another domain delay the page.

> **Exam trap.** "Availability 100 %" doesn't mean that the page works. An image that fails to load is a component error of the page load test. The HTTP server test doesn't fetch it.

<!-- section: phases | objectives: 3.3.1 -->
## The phases of an object

A page load or transaction test shows the **Waterfall** tab for one selected agent. Each line is an object with its domain, response code, provider and size. Its bar is divided into phases:

| Phase | What is measured | When it is long, suspect |
| --- | --- | --- |
| **Blocked** | Wait for a connection to become available | Too many objects on one domain |
| **DNS** | Resolution of the object's domain | The resolver, or the DNS servers of this domain |
| **Connect** | TCP handshake | Network latency, or lost SYN packets |
| **SSL** | TLS negotiation | Network latency, or a slow TLS endpoint |
| **Send** | Sending of the request | Rarely significant, except for a large upload |
| **Wait** | From the end of the request to the first byte | The server or its back end |
| **Receive** | From the first to the last byte | Object size, or low throughput on the path |

Two rules make the table reliable.

**Subtract the network from the wait.** The first byte needs a round trip, so the wait contains [one round trip plus the time the server took](https://developer.chrome.com/docs/devtools/network/reference) to prepare the answer. A TCP connect takes about one round trip. Wait minus connect is therefore a good estimate of the server's own time.

**Divide the size by the receive time.** Throughput is the wire size divided by the receive time. A long receive phase with a normal throughput means a heavy object. The same phase with a low throughput means a slow transfer.

An object that reuses an open connection shows no DNS, connect or SSL time. That's normal: usually only the first object of each domain pays for them. A page with objects from 20 domains therefore pays them about 20 times, partly in parallel.

> **Exam trap.** Blocked isn't a firewall. The browser holds the request back because the connections allowed for this domain are busy.

<!-- section: read-waterfall | objectives: 3.3.1 -->
## Reading a first waterfall

An insurance company tests its customer portal from the Enterprise Agent in Lyon. Times in ms:

| Object | Domain | Size | Blocked | DNS | Connect | SSL | Send | Wait | Receive | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (HTML) | portal.example.com | 48 kB | 1 | 12 | 22 | 24 | 1 | 1,840 | 20 | 1,920 |
| `app.css` | portal.example.com | 60 kB | 2 | 0 | 0 | 0 | 1 | 24 | 13 | 40 |
| `hero.jpg` | cdn.example.net | 2,400 kB | 3 | 15 | 18 | 20 | 1 | 23 | 400 | 480 |
| `chat.js` | chat.example.org | 90 kB | 0 | 10 | 20 | 21 | 1 | 25 | 13 | 90 |

1. **Find the longest object that delays the others.** It is the HTML: the browser can't request the other objects before it has read the page.
2. **Find its longest phase.** Wait takes 1,840 ms of 1,920 ms.
3. **Exclude the network.** Connect is 22 ms, so the server used about 1,840 − 22 = 1,818 ms.
4. **Compare on the same server.** `app.css`, a static file on the same domain, waits only 24 ms. The web server and the path are healthy. What is slow is the generation of the page: application code, database or a call to another service. If static files wait as long as the page on a healthy path, suspect the web server itself.
5. **Check the size.** `hero.jpg` takes 400 ms for 2,400 kB, or 6 MB/s. The transfer is correct and the image is heavy. That isn't the cause here.

The ticket goes to the application team, with the object, the phase, the agent and the round. Adding WAN bandwidth would change nothing.

<!-- section: compare-patterns | objectives: 3.3.1 -->
## Same total, different causes

The HTML object of one page, seen from four agents, in ms:

| Agent | DNS | Connect | SSL | Wait | Receive | Wire size | Response time | Total time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Site 1 | 11 | 21 | 23 | 1,530 | 15 | 60 kB | 1,585 | 1,600 |
| Site 2 | 1,480 | 20 | 22 | 48 | 30 | 60 kB | 1,570 | 1,600 |
| Site 3 | 15 | 245 | 250 | 290 | 800 | 60 kB | 800 | 1,600 |
| Site 4 | 12 | 21 | 22 | 45 | 1,500 | 6,000 kB | 100 | 1,600 |

- **Site 1: the server.** Only the wait is long. Site 2 reaches the same service with a wait of 48 ms, so look at the server instance or data center that serves site 1.
- **Site 2: the resolver.** The rest of the exchange is fast. Continue with a DNS server test to the resolver of the site (chapters 24 and 34).
- **Site 3: the path.** Connect, SSL, wait and receive are all long, and connect already gives the reason: about 245 ms of round trip. The server's own time is only 290 − 245 = 45 ms. Open the path visualization (chapter 31).
- **Site 4: the content.** The response is fast, and 6,000 kB in 1,500 ms makes 4 MB/s. This site receives a page one hundred times heavier than the others. Ask why: missing compression, or another version of the page.

> **Exam trap.** A long wait alone doesn't accuse the server. If connect is just as long, both contain the same slow round trip.

<!-- section: blocking-dependencies | objectives: 3.3.1 -->
## Blocking, dependencies and third parties

With HTTP/1.1, a browser such as Chrome opens at most **six** TCP connections to one origin at a time. A page with 24 small images on one domain, each needing 100 ms, loads in four waves:

| Images | Blocked | Wait | Receive | Ends at |
| --- | --- | --- | --- | --- |
| 1–6 | 0 ms | 40 ms | 60 ms | 100 ms |
| 7–12 | 100 ms | 40 ms | 60 ms | 200 ms |
| 13–18 | 200 ms | 40 ms | 60 ms | 300 ms |
| 19–24 | 300 ms | 40 ms | 60 ms | 400 ms |

The staircase shape is the signature: server and network are fast. The answer is to reduce or combine the objects, or to use HTTP/2, which [multiplexes the requests on one connection](https://www.rfc-editor.org/rfc/rfc9113).

**DOM load and page load.** DOM Load Time ends with the `DOMContentLoaded` event: the structure of the page is ready, without the images. Page Load Time ends with the `load` event, when everything is loaded.

| DOM Load Time | Page Load Time | Direction to look |
| --- | --- | --- |
| Long | Long | HTML, style sheets and scripts at the start of the page |
| Short | Long | Images and third-party objects loaded later |

**Third parties.** The Waterfall tab can group the figures **by domain** or **by provider**. If the time belongs to an advertising, font or chat provider, your servers and your WAN aren't the cause. Confirm with a test of the provider's domain.

**When no object is slow.** A waterfall times HTTP exchanges. A page can be slow with fast objects, because the browser works on scripts. In a transaction test, the [**Console Logs** tab](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/viewing-data/using-the-transaction-test-view) shows JavaScript errors and messages, if their collection was enabled in the test. Compare it with the waterfall for the same agent and round.

<!-- section: errors-scope | objectives: 3.3.1 -->
## Errors and scope

The waterfall also shows what fails:

| Observation | Meaning |
| --- | --- |
| Code 404 on one object | The object is missing: broken link or incomplete release |
| Code 500 or 503 on the HTML | The application or its front end answers, and reports a failure |
| Code 502 or 504 | A gateway or proxy got an invalid answer (502), or none in time (504), from the server behind it |
| No code, **Cancelled** | The object is incomplete: there are no response headers to read |
| DNS error on one domain only | This domain, not the resolver in general |
| DOM load time but no page load time | The test reached its timeout before the page was complete |

An HTTP code proves that something answered: packets passed in both directions. So a 503 on the HTML doesn't point to a routing problem.

Before you conclude, check the scope:

| Slow for | Points to |
| --- | --- |
| All agents, same object, same phase | The server, or the provider of this object |
| One agent | Its site, its provider or its resolver |
| One region | The regional path, the CDN edge or the regional data center |
| All agents, from an exact time | A change: compare the waterfall before and after |
| Only real users, not the synthetic tests | What the script doesn't reproduce: account, data, device, proxy |

A waterfall also exists for **real user tests** of the Endpoint Agent, with the browser extension. It shows the pages that the user really opened, so use it when the synthetic test is clean (chapter 26).

> **Exam tip.** In an exhibit, compute three values before you read the options: wait minus connect, size divided by receive, and the sum of the phases. The wrong options usually blame the phase that you have just excluded.

<!-- section: key-points -->
## Key points

- Read the layers in order: network, HTTP server, page load, transaction, for one agent and one round.
- Response time stops at the first byte. The receive phase is only in the total time.
- Long wait with a short connect: server. Long connect, SSL and wait together: network latency. Long DNS: resolver.
- Long receive: compute the throughput to separate a heavy object from a slow transfer.
- Blocked means the per-domain connection limit, not a security device.
- Short DOM load and long page load: look at images and third-party objects, by domain or by provider.
- Availability 100 % and component errors can exist together.
- The scope (one agent, one region, everybody) confirms the diagnosis; an HTTP error code excludes a dead path.
