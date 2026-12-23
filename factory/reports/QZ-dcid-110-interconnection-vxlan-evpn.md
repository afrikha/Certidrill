# QZ-dcid-110-interconnection-vxlan-evpn: quiz report (2026-12-23)

`content/dcid/quizzes/110-interconnection-vxlan-evpn.yaml`: 10 questions, all on 1.6.1. Types: single 7, multi 1, dragdrop 1, ordering 1. The correct option is never the only longest one; right answers a 1, b 2, c 2, d 2.
Check: `check-quiz.ts dcid 110-interconnection-vxlan-evpn`: 0 problem, 0 warning. Calculations of positions 6, 9 and 10 redone.

## Rule slip

Two `www.cisco.com` fetches (Multi-Site design paper, second reading, and vPC border gateway paper) went out in the same message, against RULES-13. No effect on the facts. Every other `www.cisco.com` fetch of the task was alone in its message.

## Sources (read on 2026-12-23)

With WebFetch, which returns extracts: Multi-Site design paper (characters 0 to 100,000 of 128,000), vPC border gateway paper, NX-OS 10.6(x) Multi-Site chapter (0 to 100,000 of 124,000), CloudSec chapter, MACsec chapter (0 to 100,000 of 125,000). RFC 7348 and RFC 9014 with `curl` (RFC 9014 not used). No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Position 4: MACsec "encrypts packets on a hop-by-hop basis at Layer 2" (guide). That it covers a direct fiber whatever the packets contain follows from this; no page read describes MACsec with tenant routed multicast between sites. The CloudSec side is documented: it doesn't support TRM nor a multicast underlay between the sites. The stem says that the border gateways support both.
- Position 5: the design paper says that services which need a VLAN must use a "site-internal VTEP". Platform and release exceptions weren't searched.
- Position 7: the paper gives placements on leaves, border leaves and spines, without a ranking. "Free ports only on..." is what decides, not a Cisco rule.
- Position 8: the order is assembled from two documented facts (the border gateways terminate and reoriginate VXLAN; routes to the outside have their next hop on them). No single page lists the five steps in the extracts read.
- Not used, as the notes ask: maximum number of anycast border gateways, number of copies with ingress replication, CloudSec platform list, distance limits.

## Mock-exam questions

No error seen in the 18 questions of 1.6.1. Neighbours, with another decision: position 9 and `dcid-1d-dci-bgw-count` (one failure there, two here); position 4 and `dcid-1d-dci-cloudsec-migration`; position 10 and `dcid-1d-dci-provider-mtu`.

## Chapter to complete / correct

- `110-interconnection-vxlan-evpn`, section `border-gateways`, table row "Local attachment | Layer 3 services only": add where a service that needs a VLAN goes (ordinary leaves of the site), tested by position 5. Source: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html
- Same chapter, section `multisite`, sentence "A border gateway (BGW) ends the VXLAN tunnel of its site and starts another toward the remote site.": the path of a packet through its three tunnels would help (position 8). Same source.
- Points on the vPC pair without inside links and on route servers: already reported by Q-dcid-1d.
