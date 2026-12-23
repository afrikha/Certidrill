# C-enna-5 — report (2026-12-22)

Chapters 31, 32, 33, 34 (objectives 3.1.1, 3.1.2, 3.2.1, 3.2.2), English only, each under 2,200 words (`wc -w`). `check-cert.ts enna` for the four chapters: 0 problem.

## Doubts

Don't write a question that depends on these points.

1. **Unit of "Total output drops" on Catalyst 9000.** Cisco 216236 (as summarized by WebFetch) says packets by default since 16.9.3; the search summary of 220491 says bytes. Chapter 31 gives no unit and only asks to compare two readings.
2. **BGP reachability** has two definitions: share of the round for one monitor (metrics page), share of monitors (alerts page). Chapter 32 gives both. State the meaning in the stem.
3. **Loop symbols.** The path visualization legend has two similar entries: an identified loop (correct the routing tables), and a red loop for a shared NAT interface, which can be a false positive. A question must show the repeated hops and the loss, not only a symbol.
4. **DNS server loss** is defined with ICMP echo, but the same page says that local network probes choose ICMP or TCP automatically (its table of targets doesn't list the DNS server). In a stem, state that the resolver doesn't answer ICMP.
5. **VPN underlay in full tunnel.** The support table says "Yes" for Cisco Secure Client; the limitations say that visibility may be missing with a full tunnel. Chapter 34 says "may be invisible".
6. **Retransmission rate** is "available only for agents running on Windows" on the data page; the view pages list it without this limit, and the reference page describes it as a "transmission rate". SNR and noise aren't provided by Windows agents (the pages agree). No question on a platform that has both.
7. **Signal quality and RSSI.** Only the ends are documented (0% about −100 dBm, 100% about −50 dBm). The exhibits use a linear scale between them; the conversion isn't a fact to test.
8. **DNS resolution by the proxy** is documented on the Enterprise Agent page. Not verified for Endpoint Agents.
9. **Proxy authentication of Endpoint Agents**: the page lists Basic and NTLM, and NTLM support is ending (R-cisco-24). Not mentioned in the chapter.
10. **Resolution time slightly above 3 s with 100% availability** (chapter 34): the three-second wait and the retries are documented; "first attempt without an answer" is an inference, written as "suggests".
11. **Our reasoning, not quoted sentences**: the reading of results tables, the "shared component" rule, "loss that doesn't continue isn't traffic loss" (the documentation says that devices may limit or prioritize probes differently), reroute against congestion from the shape of the latency, and one link for a VPN or SD-WAN tunnel in a path. A stem must give all the data that decide.
12. **SNR of 20 dB (data) and 25 dB (voice)** are Meraki's general recommendations, not a standard.

## Choices

- Chapter 32 only names hijacks and leaks, with a pointer to 38; chapter 34 only points to 37 for DNS hijacking.
- `show interfaces` and `show ip route` outputs are invented examples in the usual IOS XE layout. The interface figures agree with each other (465/500 Mbps = 237/255; 140/500 Mbps = 71/255). The layout of `show ip route` wasn't checked on a page.

## Sources and access

- `docs.thousandeyes.com`, `documentation.meraki.com`, `www.rfc-editor.org`: read with `curl` on 2026-12-22. The ThousandEyes pages used are the HTML ones.
- **Deviation, AI note on `docs.thousandeyes.com`**: I first downloaded `llms.txt`, the index that the site's note to AI tools points to, searched it for keywords, then deleted it. Nothing in the chapters comes from it.
- **Deviation, `www.cisco.com`**: pages were read with WebFetch, never `curl`. One message (page 8651-21, "Configure Route Selection for Routers") also contained a local shell command, against the rule "one WebFetch alone per message". The other WebFetch messages held one call only.
- WebFetch returns a summary with quotes: reread the page before quoting. The first 100,000 of 118,365 characters of page 12027-53 were read.
- One guessed cisco.com address and three guessed addresses on the other sites returned 404; the right pages were then found. No access was refused.
