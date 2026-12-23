# QZ-enna-34-diagnose-dns-proxy-vpn — end-of-chapter quiz

`content/enna/quizzes/34-diagnose-dns-proxy-vpn.yaml`: 10 questions on 3.2.2 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a d b d b; the right option is never the longest.

## Sources

- `docs.thousandeyes.com` with curl: data collected by the Endpoint Agent, Endpoint Agents, VPN support, proxy settings of scheduled tests, Collecting Proxy Metrics, Enterprise Agent proxy, DNS tests. RFC 1035 and RFC 9110. No refusal. The ThousandEyes pages carry a pointer for AI tools (`llms.txt`, `.md` versions): ignored.
- `www.cisco.com`: page 116016, one WebFetch alone in its message. It returns extracts, not the full page.

## Doubts

- 05, 07 and 08: the metrics and the codes are documented. The reasoning "shared component" is that of the course, and all the deciding data are in the stem or the exhibit. All figures are invented.
- 05: the subtraction of two round-trip averages is an estimate, valid because the difference is large and there is no loss.
- 09: the order comes from two pages (the PAC file is loaded when the agent starts, the proxy resolves the name in a web test). The stem says that the rules compare names only, so that no resolution by the agent is needed.
- 10: the behavior of the DNS service of the SaaS application is given in the stem. The effect of Tunnel all DNS and of split DNS is on the Cisco page; the scenario is ours.
- 06 and 10 speak of Windows, because the page describes other behaviors for macOS and iOS.
- No question depends on the visibility of the underlay in full tunnel, nor on DNS resolution by the proxy for an Endpoint Agent.

## Chapter to complete / correct

- Chapter 34, section `dns-and-vpn`, table of the tunnel modes. To complete: the fallback of split include without split DNS ("First through the tunnel, then possibly through the public interface") is described for Windows; the page describes iOS differently. Source: https://www.cisco.com/c/en/us/support/docs/security/anyconnect-secure-mobility-client/116016-technote-AnyConnect-00.html
- Chapter 34, same section. To complete: with Tunnel all DNS and split tunneling, a service that chooses its site from the address of the resolver can return a distant site (question 10). Same source for the DNS behavior.
- No sentence found wrong.
