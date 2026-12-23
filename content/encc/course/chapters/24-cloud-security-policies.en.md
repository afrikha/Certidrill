Objective 2.4 names three traffic patterns: east/west traffic inside the cloud, backhaul of internet traffic, and inbound connectivity from the internet. For each pattern, a design answers two questions: which rules allow the flow, and which route takes the packet to the device that applies them. A perfect firewall policy does nothing if the route bypasses the firewall. This chapter gives, for AWS, Azure and Google Cloud, the filtering objects, the steering mechanism and the restriction that eliminates an answer. Secure internet gateways are in chapter 35 and the policies of Catalyst SD-WAN in chapter 44.

<!-- section: filtering-objects | objectives: 2.4.1 -->
## The filtering objects of each cloud

| | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Rule at the workload | [Security group](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html): stateful, allow rules only | [Network security group](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview) (NSG): stateful, on a subnet or a network interface, allow and deny | [VPC firewall rule](https://docs.cloud.google.com/firewall/docs/firewalls): stateful, applied at each VM, allow and deny |
| Rule at the subnet | [Network ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html): **stateless**, allow and deny | The same NSG object | None: rules target VMs, whatever the subnet |
| Rule above the projects | – | – | [Hierarchical firewall policy](https://docs.cloud.google.com/firewall/docs/firewall-policies) on the organization or a folder |
| Deep inspection | AWS Network Firewall (managed firewall and IPS) or an appliance | Azure Firewall (IDPS in Premium) or a network virtual appliance | Cloud NGFW Enterprise (IPS) or an appliance |
| Default inbound | New security group: nothing allowed | Virtual network and load balancer allowed, the rest denied | Denied |
| Default outbound | New security group: everything allowed | Virtual network and internet allowed | Allowed |

Order of evaluation:

- **AWS network ACL**: from the lowest rule number; the first match applies. A custom ACL needs a rule for the return traffic, usually on ephemeral ports.
- **Azure NSG**: priority 100 to 4096, the lowest number first; the default rules come last, from 65000.
- **Google Cloud**: by default, hierarchical policies, regional system firewall policies, VPC firewall rules, global network firewall policies, then regional ones. A hierarchical rule can allow, deny, or pass the decision on with `goto_next`. The [enforcement order](https://docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order) of the VPC network is `AFTER_CLASSIC_FIREWALL` by default. With `BEFORE_CLASSIC_FIREWALL`, the global and regional network policies come before the VPC firewall rules.

> **Exam trap.** Only AWS network ACLs are stateless here. "The session opens in one direction, the reply is dropped" points to a network ACL without its return rule, never to a security group, an NSG or a VPC firewall rule.

<!-- section: east-west | objectives: 2.4.1 -->
## East/west: between workloads and between networks

Inside one virtual network, traffic is routed directly, so the workload rules do the work. Between networks, you choose between a direct path and an inspected one.

| | Direct path | Inspected path |
| --- | --- | --- |
| AWS | [VPC peering](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html): not transitive, and a VPC can't use the internet gateway, NAT device, VPN or Direct Connect connection of its peer | [Transit gateway](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html) route tables that send traffic to an inspection VPC or to a Network Firewall attachment |
| Azure | [Virtual network peering](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview) | Hub with Azure Firewall or an appliance, and user-defined routes (UDRs) in the spokes; or a secured Virtual WAN hub with routing intent |
| Google Cloud | [VPC Network Peering](https://docs.cloud.google.com/vpc/docs/vpc-peering): not transitive, and firewall rules aren't exchanged | [Firewall endpoint](https://docs.cloud.google.com/firewall/docs/about-firewall-endpoints) in the zone of the VMs, without a routing change; or appliances behind an internal passthrough load balancer used as next hop |

**AWS: keep the flow symmetric.** A stateful appliance must see both directions. By default, the transit gateway keeps traffic in the Availability Zone where it originated, so the reply can reach an appliance in another zone, which drops it. **Appliance mode** on the attachment of the inspection VPC keeps a flow on the same network interface for its whole life. It is enabled automatically on a Network Firewall attachment. When an appliance forwards the traffic between two instances, a security group rule must name the other side by IP address or subnet range: a [reference to its security group](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html) doesn't allow the traffic.

**Azure: the spoke's default route isn't enough.** A UDR for 0.0.0.0/0 toward the firewall doesn't catch traffic to a directly peered network, because the system route for the peer's prefix is longer. Add a UDR with the peer's prefix. In a classic hub:

1. UDR on each spoke subnet: other spokes and on-premises prefixes, next hop the firewall. Disable gateway route propagation on that table so that on-premises routes don't go around the firewall.
2. UDR on the hub's `GatewaySubnet`: spoke prefixes, next hop the firewall, for traffic arriving from the sites.
3. Firewall rules that allow the listed flows.

**Azure Virtual WAN** replaces these tables with [routing intent](https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies). A hub accepts one policy for internet traffic and one for private traffic, each with a single next hop. The private policy covers all branch and virtual network traffic in and out of the hub, including branch-to-branch and inter-hub traffic.

**Google Cloud: steering without routes.** A rule in a firewall policy with the action `apply_security_profile_group` sends the matching traffic to the firewall endpoint of the zone. With third-party appliances, the next hop of a route is an internal passthrough load balancer. A static route can do this for destinations outside the network, but it can't match a [subnet route](https://docs.cloud.google.com/vpc/docs/routes) or a part of it. Between two subnets of one VPC network, use a **policy-based route**, which is evaluated first.

> **Exam trap.** The default NSG rules allow everything inside the `VirtualNetwork` tag, which includes peered networks and on-premises prefixes. "We have an NSG, so the tiers are isolated" is wrong until a deny rule with a priority under 4096 exists.

<!-- section: backhaul | objectives: 2.4.1 -->
## Backhaul: which exit for internet traffic?

Outbound traffic from cloud workloads can leave in three places:

| Exit | Choose it when | Cost of the choice |
| --- | --- | --- |
| Directly from each virtual network | Low latency matters and workload rules are enough | One policy to maintain per network |
| Central inspection in the cloud | One policy and one log for all networks, without a trip on premises | A hub, a firewall and the routes that lead to them |
| Backhaul on premises, or to a colocation site | A rule requires the existing security stack | Latency, and twice the load on the VPN or private circuit |

Backhaul always comes down to a default route that points toward the sites. Its source and its competitor differ:

| | How to attract the traffic | What can defeat it |
| --- | --- | --- |
| AWS | The customer gateway advertises 0.0.0.0/0 over BGP, and the VPC route table propagates it; or a static route to the gateway | A static 0.0.0.0/0 route to an internet gateway: static wins over propagated for the same prefix. For Amazon S3 and DynamoDB, the more specific route of a [gateway endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) |
| Azure | [Advertise 0.0.0.0/0 over BGP](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview), or set a [default site](https://learn.microsoft.com/en-us/azure/vpn-gateway/site-to-site-tunneling) on the VPN gateway | A UDR for 0.0.0.0/0 with next hop Internet: a UDR wins over BGP, which wins over a system route |
| Google Cloud | Cloud Router learns 0.0.0.0/0 over VPN or Interconnect | The system-generated [default route](https://docs.cloud.google.com/vpc/docs/routes) to the internet gateway, or a static one with a better priority. You can delete the system route |

For the same prefix length only: in the three clouds, a more specific route is chosen first.

Central inspection in the cloud needs an exit of its own:

- **AWS**: the spokes route 0.0.0.0/0 to the transit gateway, which sends it to a VPC that has a firewall, a [NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html) and an internet gateway. To stop the traffic between spokes, add a blackhole route for the private ranges to the transit gateway route table **associated with the spokes**. In the table of the egress VPC, it would lose to the more specific routes of the spokes.
- **Azure**: UDR 0.0.0.0/0 to the firewall in the hub, or the internet policy of routing intent. In a Virtual WAN hub, the opposite choice, inspection and then exit through the sites, is the [forced tunnel mode](https://learn.microsoft.com/en-us/azure/virtual-wan/about-internet-routing): a private policy with 0.0.0.0/0 as an additional prefix, and no internet policy.
- **Google Cloud**: a default route toward an internal passthrough load balancer in front of the appliances.

New Azure virtual networks change a habit: with API versions after 31 March 2026, subnets are [private by default](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access). A VM needs an explicit outbound method: NAT gateway, public IP address, load balancer outbound rule, or a UDR to a firewall. A UDR with next hop Internet isn't one: in a private subnet, it doesn't work without one of these methods.

> **Exam tip.** "Users reach the internet from the VPC although the router advertises a default route" is a route preference question. Look for the static route or the UDR that wins, not for a BGP problem.

<!-- section: inbound | objectives: 2.4.1 -->
## Inbound: publishing a service to the internet

NAT services are outbound only. An AWS NAT gateway and Google [Cloud NAT](https://docs.cloud.google.com/nat/docs/overview) both refuse connections that start on the internet. To publish a service, use an entry point made for it:

| Need | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Web application, protection at layer 7 | Application Load Balancer or CloudFront with [AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html) | [Application Gateway with WAF](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/ag-overview) | External Application Load Balancer with [Cloud Armor](https://docs.cloud.google.com/armor/docs/cloud-armor-overview) |
| Any protocol through a central firewall | Internet gateway route table that sends the traffic to a firewall endpoint | [DNAT rule](https://learn.microsoft.com/en-us/azure/firewall/destination-nat-rules) on Azure Firewall | Firewall endpoint, which inspects traffic from the internet too |
| VM reached directly | Public address, route to the internet gateway, security group rule | Public IP address and NSG rule | External address and ingress firewall rule |

**AWS: route before the subnet.** By default, a packet from the internet gateway goes straight to its subnet. A [gateway route table](https://docs.aws.amazon.com/vpc/latest/userguide/gateway-route-tables.html) associated with the internet gateway changes that: its routes can point to a Gateway Load Balancer endpoint or a network interface. The application subnet needs the opposite route, 0.0.0.0/0 to the same endpoint, so that replies cross the same firewall.

**Azure: inbound and forced tunneling conflict.** If the internet traffic of a hub goes to the sites, the reply to an inbound connection would leave by another path. For this reason, DNAT isn't supported in a Virtual WAN hub in forced tunnel mode. Azure Firewall outside Virtual WAN needs a [Management network interface](https://learn.microsoft.com/en-us/azure/firewall/forced-tunneling) to combine the two. Keep a direct internet exit for the firewall that publishes services.

**All clouds: open the source, not only the port.** For administration, prefer the VPN or the private circuit: the rule then names the on-premises prefix, and no public address is needed.

> **Exam trap.** A WAF inspects HTTP and HTTPS requests. It doesn't replace the network firewall for other protocols, and a network rule on TCP 443 doesn't stop an attack carried inside HTTPS.

<!-- section: applying-method | objectives: 2.4.1 -->
## From the scenario to the policy

| Clue in the stem | Answer to look for |
| --- | --- |
| "Block one address range at the subnet", AWS | Network ACL deny rule; a security group has no deny |
| "A project team must not be able to override the rule", Google Cloud | Hierarchical firewall policy |
| "Sessions between VPCs in different Availability Zones fail through the stateful appliance" | Appliance mode on the inspection VPC attachment |
| "Spoke-to-spoke traffic avoids Azure Firewall" | UDR with the exact peer prefix, not only 0.0.0.0/0 |
| "Inspect branch-to-VNet and inter-hub traffic in Virtual WAN" | Routing intent, private traffic policy |
| "All VPC internet traffic must use the data center firewall" | Default route toward the sites, and removal of the competing one |
| "Instances download updates but must not be reachable" | NAT gateway or Cloud NAT |
| "Partners call an HTTPS API, filter injections" | WAF on the application load balancer |

Work in this order:

1. **Name the flow**: source, destination, who opens the session.
2. **Draw both directions.** Any stateful device must see both.
3. **Find the route that wins** at each hop: longest prefix first, then the cloud's own preference.
4. **Then write the rule**, as narrow as the flow: prefix, protocol, port.

Your Cisco router takes part in this. Its BGP announcements decide what the cloud sends back to the sites, so an extra 0.0.0.0/0 in an advertisement is a security change. Filter what you advertise to each cloud (chapter 36).

<!-- section: key-points -->
## Key points

- A policy needs a rule and a route. If traffic isn't inspected, check the route first.
- Security groups, NSGs and VPC firewall rules are stateful; AWS network ACLs are stateless and need a return rule.
- East/west inspection: transit gateway with appliance mode on AWS, precise UDRs or routing intent on Azure, firewall endpoints or a load balancer next hop on Google Cloud.
- VPC peering isn't transitive on AWS or Google Cloud.
- Backhaul is a default route toward the sites. A static route to the internet gateway (AWS) or a UDR (Azure) defeats a default route learned by BGP.
- NAT gateways and Cloud NAT never accept sessions opened from the internet.
- Publish web applications behind a WAF, other services through a firewall, and keep the reply on the same path.
- Azure DNAT and forced tunneling don't combine in a Virtual WAN hub.
