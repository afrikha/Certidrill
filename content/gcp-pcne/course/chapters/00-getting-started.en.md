The Professional Cloud Network Engineer exam checks that you can design, build and operate Google Cloud networks: VPC networks and routing, hybrid and multicloud links, load balancing, DNS and CDN, network security and troubleshooting. Questions are rarely definitions. A stem gives you VPC networks, CIDR ranges, regions, on-premises sites, ASNs and a symptom or a requirement, then offers designs, configuration changes or `gcloud` commands that all look reasonable. The right one is decided by a detail: a route priority, an overlapping range, an advertised prefix, an MTU, a firewall rule or an IAM role. This chapter explains the format, a reading method, the product names in use in November 2026 and the pairs of features the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD (plus tax); online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; 3+ years of industry experience, including 1+ year designing and managing solutions on Google Cloud, recommended |

The six sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Designing and planning a Google Cloud VPC network | about 21 % | 11 to 15 |
| 2. Implementing a VPC network | about 20 % | 21 to 25 |
| 3. Configuring managed network services | about 16 % | 31 to 33 |
| 4. Configuring and implementing hybrid and multicloud network interconnectivity | about 16 % | 41 to 44 |
| 5. Managing, monitoring, and troubleshooting network operations | about 14 % | 51 to 53 |
| 6. Configuring, implementing and managing a cloud network security solution | about 13 % | 61 to 65 |

The certification page describes the questions as multiple choice: four options, one correct answer. Google's professional exams can also contain multiple select questions that end with "Choose two." and offer five options; Certidrill keeps a small share of them and scores them all or nothing. There are no labs, no drag-and-drop and no Yes/No series.

> **Exam tip.** Two hours for up to 60 questions gives about 2 minutes each. Network stems are dense: draw the topology on the scratch area (VPCs, regions, ranges, links, ASNs) before reading the options. Mark the questions you doubt and keep 15 minutes to come back to them. An unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

Read a stem in this order:

1. Read the last sentence and the qualifier first: least operational overhead, lowest cost, highest availability, least privilege, Google-recommended practice, without changing IP addresses.
2. Draw what you are told: networks, regions, CIDR ranges, the path the packet should take and where it stops.
3. Find the **layer** where the packet fails or the requirement lives: addressing (overlap, exhaustion), routing (missing, less preferred or not exported route), filtering (firewall, VPC Service Controls), name resolution (DNS), encapsulation (MTU), or permissions (IAM).
4. Eliminate the options that act on another layer, even if they are good practice. Between the survivors, apply the qualifier.

| Words in the stem | What they usually select |
| --- | --- |
| "99.99 %" with HA VPN | Two tunnels, one on each HA VPN gateway interface, with BGP on Cloud Router |
| "99.99 %" with Dedicated Interconnect | Four connections, two in each of two metros, Cloud Routers in two regions, global dynamic routing |
| "VMs in another region can't reach on-premises" | Dynamic routing mode set to global |
| "overlapping IP ranges" with a partner or a SaaS producer | Private Service Connect, or Private NAT for NCC and hybrid paths; never peering |
| "transitive", "any to any", "many VPCs and on-premises" | Network Connectivity Center hub, not a chain of peerings |
| "must see the client IP", "UDP" | Passthrough Network Load Balancer |
| "single anycast IP", "users worldwide", "Cloud CDN" | Global external Application Load Balancer, Premium Tier |
| "VMs without external IPs need to download updates" | Cloud NAT (outbound only) |
| "reach Google APIs from on-premises privately" | `private.googleapis.com` or `restricted.googleapis.com` VIPs advertised by Cloud Router, or a Private Service Connect endpoint for Google APIs |
| "insert a firewall appliance in the path" | Internal passthrough Network Load Balancer as next hop of a static or policy-based route |
| "large packets are dropped", "SSH works but file transfers hang" | MTU mismatch along the path |
| "encrypt traffic over Interconnect" | MACsec on the link, or HA VPN over Cloud Interconnect for IPsec end to end |

> **Exam trap.** "Google-recommended practice" means the option that follows the published Google Cloud documentation: HA VPN rather than Classic VPN, Cloud NAT rather than a NAT instance, a managed load balancer rather than a self-built proxy, secure tags rather than network tags for firewall targets. A working workaround is usually a distractor.

<!-- section: renamed-products -->
## Product names and launch stages in November 2026

Google renamed several products in 2025 and 2026, and older study material uses the old names. The exam guide and Certidrill use the current ones:

| Old name | Current name |
| --- | --- |
| Vertex AI (the name the exam guide still uses in 1.3.6) | Gemini Enterprise Agent Platform |
| Cloud Functions | Cloud Run functions |
| Log Analytics | Observability Analytics |
| Cloud Armor Managed Protection Plus | Cloud Armor Enterprise |
| Cloud Firewall | Cloud NGFW, with the Essentials, Standard and Enterprise tiers |
| GKE private clusters | GKE network isolation: private nodes, DNS-based and IP-based control plane endpoints |
| Serverless VPC Access (still supported) | Direct VPC egress, the preferred option for Cloud Run |

A feature in **Preview**, or one that is deprecated, is never the correct answer in Certidrill questions. In November 2026 this applies in particular to: Classic VPN with dynamic routing (BGP), deprecated since August 1, 2025 (static Classic VPN is still supported); Network Connectivity Center propagation of Private Service Connect connections for global Google APIs; IPv6 on NCC HA VPN and VLAN attachment hybrid spokes; Network Services Monitoring in Network Intelligence Center; Cloud NGFW layer 7 inspection for the cross-region internal Application Load Balancer; the global external passthrough Network Load Balancer; Gemini Cloud Assist; Deployment Manager (end of support March 31, 2026).

<!-- section: confusing-pairs -->
## Features the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| VPC Network Peering | Network Connectivity Center | Peering: two networks exchange subnet routes, not transitive. NCC: a hub where VPC and hybrid spokes reach each other transitively, mesh or star |
| Shared VPC | VPC Network Peering | Shared VPC: one network in a host project used by service projects of the same organization, central administration. Peering: separate networks, possibly in different organizations |
| Private services access | Private Service Connect | Private services access: a peering with a Google-managed producer network, consumes an allocated range. PSC: an endpoint (one internal IP) in your VPC, works with overlapping ranges |
| `private.googleapis.com` | `restricted.googleapis.com` | Private VIP 199.36.153.8/30: most Google APIs. Restricted VIP 199.36.153.4/30: only APIs supported by VPC Service Controls, for perimeters |
| Regional dynamic routing | Global dynamic routing | Regional: routes learned by a Cloud Router are used only in its region. Global: every region of the VPC uses them |
| Advertised route priority on Cloud Router | MED received from the peer | The advertised priority (sent as MED) steers how the **on-premises** routers choose among Google's paths. The MED the peer sends becomes the priority of the learned dynamic routes and steers how the **VPC** chooses (lower wins) |
| Proxy load balancer | Passthrough load balancer | Proxy: terminates the connection, backends see the proxy's address. Passthrough: packets unchanged, backends see the client IP and reply directly |
| Cloud NAT | Private NAT | Cloud NAT: internal to internet, outbound only. Private NAT: internal to internal between NCC spokes or to hybrid networks |
| Dedicated Interconnect | Partner Interconnect | Dedicated: your own 10, 100 or 400 Gbps circuits in a colocation facility. Partner: 50 Mbps to 50 Gbps VLAN attachments through a service provider |
| Partner Interconnect layer 2 | Partner Interconnect layer 3 | Layer 2: you run BGP between your router and Cloud Router. Layer 3: the provider runs BGP |
| MACsec | HA VPN over Cloud Interconnect | MACsec: layer 2 encryption between your router and Google's edge router. HA VPN over Interconnect: IPsec between your network and the VPC |
| Direct Peering | Cloud Interconnect | Direct Peering: reach Google's public services (including Google Workspace) at Google's edge, no SLA. Interconnect: private access to VPC networks, with an SLA |
| Premium Tier | Standard Tier | Premium: traffic enters and leaves Google's network close to the user, global IPs. Standard: traffic uses the internet up to the region, regional IPs only, cheaper |
| Cloud Armor edge security policy | Cloud Armor backend security policy | Edge: before Cloud CDN cache, for backend buckets and cached content. Backend: applied to requests that reach the backend service |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: section 1 (design) gives the vocabulary of every other section, and sections 2 and 4 configure what it designs.
2. Build a lab project with two custom-mode VPC networks and practice what the chapters show: subnets with secondary ranges, a peering and its route exchange, a Shared VPC with a subnet-level Network User grant, an HA VPN between the two networks with two Cloud Routers, a global external Application Load Balancer, an internal passthrough Network Load Balancer used as a next hop, Cloud NAT, a Private Service Connect endpoint for Google APIs, a private DNS zone and a forwarding zone.
3. Run every command in `gcloud` at least once: the exam shows real commands and flags, and a wrong flag is a common distractor.
4. Use Connectivity Tests in Network Intelligence Center on each lab path, including broken ones: it shows which route or firewall rule decides the result, which is the reasoning the exam expects.
5. After each module, take a mock exam. For every question, including the ones you got right, say which layer or which requirement each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
