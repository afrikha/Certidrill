# QZ-encc-36-bgp-cloud-networks

10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), objective 3.3.1. The correct answer is the longest option in none of the four `single` questions with text options. No configuration was run on a router.

## Doubts

- 07: the Google page says that the AS path is only relevant inside one Cloud Router BGP task in legacy mode. The question gives the mode and places both Cloud Routers in one region, so that no inter-regional cost is added to the MED.
- 09: the symptom (traffic still on tunnel 1 during the update) is given in the stem. The AWS page gives the order AS path then MED, and the advice against prepending for devices that support asymmetric routing.
- 10: an outbound route map that sets the local preference toward an eBGP neighbor is shown as an error. The page read says that this attribute is exchanged inside the AS only.
- 05: the limits are in the exhibit; the AWS limit applies to a connection, the others to a peer or a gateway.
- www.cisco.com pages were read with WebFetch, which returns summaries with quotations: reread before quoting.

## Chapter to complete / correct

- `36-bgp-cloud-networks`, table of "Choosing the path in each direction": give one complete example of a more specific prefix used with a common summary (a /17 on each tunnel and the /16 on both), which the quiz tests. AWS recommends more specific routes to influence the choice: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
- `36-bgp-cloud-networks`: the order weight, local preference, AS path, MED is never written as a list. One line would help question 04: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `36-bgp-cloud-networks`, "same neighboring AS" in the ECMP conditions: according to the same Cisco page, it is the neighboring AS or the whole AS path, depending on the software version.

## Access

One WebFetch per message on www.cisco.com, but two of them (13753-25 and 25160) were sent in the same message as a local shell command (a slip). No site refused access. AWS and Microsoft pages carry links meant for automated readers (markdown version, `llms.txt`); ignored.
