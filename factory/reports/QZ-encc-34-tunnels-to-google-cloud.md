# QZ-encc-34-tunnels-to-google-cloud

10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), objective 3.1.3. The correct answer is never the only longest option in the `single` questions. No configuration was run on a router or in Google Cloud.

| Position | Decision tested |
| --- | --- |
| 01 | Static public address of the router |
| 02 | DPD and BGP hold time, no BFD on HA VPN |
| 03 | Second host of the /30 of the BGP session |
| 04 | Route priority of Cloud Router as MED toward the router |
| 05 | What the 99.99 % SLA doesn't protect |
| 06 | Order of four tunnels with base priority and inter-regional cost |
| 07 | Redundancy type and tunnels for three peers, AWS included |
| 08 | BGP session down, IPsec tunnel established |
| 09 | Full mesh: only the best route of each interface is imported |
| 10 | Second tunnel with one public address |

## Sources

Google Cloud documentation: "HA VPN topologies", "Cloud VPN overview", "Advertised routes", "Bidirectional Forwarding Detection (BFD) overview", "Create an HA VPN gateway to a peer VPN gateway", "Create HA VPN connections between Google Cloud and AWS".

## Doubts

- 06: the cost of 200 between the two regions is a value of the exercise. Google says that the real costs can change.
- 08 and 09: based on the text of "HA VPN topologies", not on a test. The table in 08 isn't a real console output.
- 10: the IKE identity of Cloud VPN is given in the stem, because no Google page read says it.
- The public addresses are documentation addresses, which Cloud VPN refuses, as the chapter says.

## Chapter to complete / correct

All these points concern `34-tunnels-to-google-cloud`. No wrong sentence was found.

- "The subnets of all regions" (global mode), to complete: for a subnet of another region, Cloud Router adds an inter-regional cost to the base priority. Tested in 06, with the rule in the stem. Source: https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes
- Table of the redundancy types, to complete: `FOUR_IPS_REDUNDANCY`, for example with AWS, where four tunnels are needed for the SLA. Tested in 07. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/tutorials/create-ha-vpn-connections-google-cloud-aws
- Section "Active-active or active-passive", to complete: when only the BGP session is down, the routes are removed although the tunnel stays healthy. In a full mesh, only the best route of each HA VPN interface is imported and visible. Tested in 08 and 09. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies
- The points of `factory/reports/Q-encc-3a.md` on this chapter (lifetimes of the templates, 1374 bytes with SHA2-512, reason for active-active on several gateways) are still valid.

## Access

- The Google pages were read with curl. No site refused access. One guessed address (`vpn/how-to/configure-cipher-options`) returned 404 and isn't used.
- No instruction addressed to an AI was seen on the Google pages.
