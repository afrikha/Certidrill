# C-enna-6 — course chapters 35, 36, 37, 38 (ENNA)

Files: `content/enna/course/chapters/35-diagnose-real-time-streaming.en.md` (3.2.3), `36-diagnose-web-applications.en.md` (3.3.1), `37-ddos-dns-hijacking.en.md` (3.4.1, 3.4.2), `38-bgp-hijacking-route-leaks.en.md` (3.4.3). Each under 2,200 words (`wc -w`).

Checks: `check-cert.ts enna` with the four chapters: 0 problem in these chapters. `content:validate --course --chapters`: see the command of the task; 0 problem.

## Sources (read 2026-12-22)
- docs.thousandeyes.com (`curl`): metrics page, RTP Stream view, voice tests, waterfall page, page load, HTTP server and transaction views, DNS tests, DNS server / trace / DNSSEC views, BGP monitoring, BGP alerts, RPKI, route visualization, updates table, single prefix, path visualization, "Why can't I see packet loss", dynamic tests view, data collected by the Endpoint Agent, Endpoint Agent events, Webex Meetings and Webex Calling guides, Traffic Insights, Internet Insights terminology, alert metrics reference (partly).
- help.webex.com: ThousandEyes in Control Hub Troubleshooting; WBX000028782 (media transport).
- www.cisco.com (WebFetch): QoS best practices at a glance (2005; 150 ms / 30 ms / 1 %, DSCP), BGP origin AS validation, BGP command reference `show ip bgp`, Flexible NetFlow top N talkers.
- RFC 3550, 4732, 4987, 6811, 7454, 7908, 9113, 9234, 9319; NIST SP 800-189 and 800-81r3; Chrome DevTools network reference.

## Exhibits
All figures are illustrations, recomputed (sums of phases, throughput, availability over six agents, shares of traffic). They were not produced by a real test.
- Chapter 35: the MOS values come from a simplified E-model calculation (G.711, loss + discards, latency + 40 ms buffer), not from ThousandEyes. A question must give the MOS, never ask to calculate it.
- Chapter 35: the table of four Endpoint Agents puts together fields of two views (local network data and dynamic tests).
- Chapter 37: the `show flow monitor` line combines keywords of Cisco's examples; that page doesn't speak of attacks. The table of traffic shares isn't a device output.
- Chapter 38: `show ip bgp` is abridged. Cisco's sample shows the letters V and N in the first column, no line with I; the line `I*` without `>` follows the documented default (Invalid not chosen as best path).

## Doubts (no question may depend on them)
1. **RTP stream latency.** The metrics page and the RTP view define it from sender to receiver (one way); the alert metrics reference says round trip. The chapter uses one way.
2. **Dynamic tests and UDP.** The dynamic tests view page (updated two months ago) says that Auto-detect uses UDP when applicable; the Webex Meetings guide (five months ago) says that UDP isn't supported. The chapter names no protocol.
3. **Control Hub colors.** The article writes "Good: latency < 300 ms **or** loss < 3 %", which overlaps "Poor: latency > 400 ms or loss > 5 %". Safe: over 400 ms or over 5 % is poor; under both 300 ms and 3 % is good. Nothing in between.
4. **EF against DSCP 0** (chapter 35): the reading of the four results is general QoS reasoning, not a quoted table. State the policy of the network in the stem.
5. **DOM load time**: two definitions (A-enna, doubt 4). The chapter uses `DOMContentLoaded`.
6. **Wait minus connect** as server time is an estimate (Chrome: one round trip plus the server's preparation). Use large differences only.
7. **Six connections per origin** is documented by Chrome for HTTP/1.x; ThousandEyes only speaks of a per-domain limit. Give the number in the stem.
8. **NotFound.** ThousandEyes writes "no ROA entry for the ASN/prefix pair"; RFC 6811 says that no ROA covers the prefix. A covered prefix with another origin is Invalid. Follow the RFC.
9. **Reachability**: two definitions (A-enna, doubt 5). In chapter 38 it is per monitor.
10. **A leak that keeps the origin stays Valid** and **a hijacked delegation of a signed zone**: the first follows from RFC 6811 (origin only), the second isn't in the chapter because it wasn't verified.
11. **DDoS signatures** (chapter 37): built from RFC 4732, RFC 4987 and the ThousandEyes pages; no ThousandEyes page lists the three kinds side by side. "More latency" during a diversion is usual, not guaranteed.
12. **ThousandEyes says that ROV routers drop Invalid routes**; RFC 6811 makes it a local policy. IOS XE: not best path by default.

## Access notes
- Not found (404): two guessed www.cisco.com addresses (QoS SRND, RPKI tech note), dropped. The Catalyst 9300 command reference was only partly served.
- One www.cisco.com WebFetch per message was **not** respected five times: a local shell command was in the same message (BGP origin validation, QoS SRND, Flexible NetFlow twice, RPKI tech note). Never two www.cisco.com fetches together, never `curl`.
- docs.thousandeyes.com pages carry a note for AI tools (`llms.txt`, `.md` versions). Ignored.
