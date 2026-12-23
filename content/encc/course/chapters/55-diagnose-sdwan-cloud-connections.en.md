With Cloud OnRamp for Multicloud, SD-WAN Manager creates the cloud gateway, its routers and its attachments. A fault can therefore sit in three places: the workflow that builds the objects, the overlay between the branch and the gateway, or the cloud side behind the gateway. Objective 5.3.1 asks you to diagnose these connections to AWS, Azure and Google Cloud. Chapter 41 explains the design; chapter 56 covers the policies that can drop or divert the same traffic, chapter 53 the secure internet gateways.

<!-- section: segments | objectives: 5.3.1 -->
## Cut the path into three segments

A packet from a branch to a workload crosses the SD-WAN overlay, the cloud gateway (two or more Catalyst 8000V routers) and the native network of the provider.

| Segment | Question | Where to look |
| --- | --- | --- |
| Workflow | Do the gateway and the mapping exist? | Configuration > Cloud OnRamp for Multicloud |
| Overlay | Does the branch have a tunnel to the gateway's routers and their routes? | `show sdwan control connections`, `show sdwan bfd sessions`, `show sdwan omp routes` |
| Cloud side | Does the gateway exchange routes with the provider? | `show ip vrf`, `show ip route vrf`, then the provider's route tables |

The scope of the symptom chooses the segment:

| Symptom | Start with |
| --- | --- |
| The gateway was never created, or the task failed | Workflow |
| All branches lose one VPC or VNet | Mapping, cloud side |
| One branch loses all the clouds | Overlay of this branch |
| One VPN reaches the workload, another doesn't | Mapping of the second VPN |
| All branches lose everything in one region | Cloud gateway routers |

> **Exam tip.** Compare a branch that works with one that doesn't. If both use the same gateway and the same VPN, the cloud side is healthy: don't touch the mapping.

<!-- section: workflow-failures | objectives: 5.3.1 -->
## The gateway isn't created

SD-WAN Manager calls the provider's API with the account that you associated, takes two Catalyst 8000V devices from its list and starts them in the cloud. Each step has a prerequisite.

| Provider | Cause of failure | Correction |
| --- | --- | --- |
| All | Fewer than two unused Catalyst 8000V devices with a template or configuration group attached | Free or add devices, attach the configuration |
| AWS, Google Cloud | A gateway already exists in the region | Use it: one gateway per region |
| AWS, Azure | No subscription to the Catalyst 8000V in the marketplace | Subscribe, start again |
| AWS | IAM role not trusted, wrong external ID | Correct the role |
| AWS | SD-WAN Manager runs on an EC2 instance with IMDSv2 and can't read the credentials of its IAM role | Set the hop limit of the metadata service to 2 |
| Azure | Provisioning takes up to 40 minutes | Wait before you call it a failure |
| Google Cloud | Role missing on the service account, or API not enabled | Compute, Billing and Network Connectivity Center APIs; roles listed in Cisco's guide |
| Google Cloud | JSON credential with a `universe_domain` entry, name with uppercase letters | Remove the entry, use lowercase |
| Google Cloud | Cloud Router quota: 20 per project by default, two or four per gateway | Raise the quota |

Some values are fixed with the first gateway. In Google Cloud, the IP subnet pool and the BGP ASN offset can't be changed afterward; in Azure, the ASN of the gateway can't be modified. The correction of a wrong value is a new gateway.

Upgrades have their own case. In Google Cloud, a gateway on N4 machines needs VPC networks with an MTU of 1,500 bytes. Networks created by releases before 17.18.1a can have 1,460 bytes, and the router's bootstrap file is then **rejected**. Change the MTU of the networks first.

<!-- section: mapping-colors | objectives: 5.3.1 -->
## The mapping isn't realized

The gateway exists, and one VPN still doesn't reach one tag. Open **Cloud Connectivity** (Intent Management) and read the cell where the VPN and the tag cross:

| Color | State | Diagnosis |
| --- | --- | --- |
| Blank | Editable, no intent | Nobody mapped this VPN to this tag |
| Grey | Defined by the system | Not a choice of the operator |
| Blue | Intent defined | Not realized yet: no gateway in the region of the tagged networks, or task in progress |
| Orange | Intent partially realized | Some regions with tagged networks have no connectivity: look for the missing gateway |
| Red | Intent realized with errors | Open the cell, correct the cause, map again |
| Green | Intent realized | The mapping is good: look at routes and policies |

The [general guide](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-for-multicloud.html) gives these colors; the pages of some providers list fewer. The page doesn't refresh by itself in Google Cloud mappings: reload it before you conclude. Operations run one at a time, so a second request waits or is refused while a gateway or a tag is being changed.

Usual causes of a red cell:

| Provider | Cause |
| --- | --- |
| AWS | Overlapping CIDR blocks between VPCs mapped to each other; the main route table already has a default route; more than 1,000 routes on a VPN connection |
| Azure | No virtual hub in the region of the VNets; the same addresses used in several VPNs mapped to the tags |
| Google Cloud | Overlapping subnets between mapped VPCs; a VPC without any subnet; more VPC peerings than the Google Cloud limit (25 by default, which support can raise); mapping longer than 60 minutes |

> **Exam trap.** Overlapping addresses aren't corrected by a new attempt, an audit or a policy. One of the networks must be renumbered, or stay outside the mapping.

<!-- section: audit | objectives: 5.3.1 -->
## It worked, then somebody changed the cloud

A connection that breaks without any change in SD-WAN Manager often has its cause in the provider's console: an attachment deleted, a tag edited, a credential expired. The **audit** compares the two. In Configuration > Cloud OnRamp for Multicloud, click **Audit**, select the provider and run it. Each object is **In Sync** or **Out of Sync**.

| Finding | Corrected by the audit? | Otherwise |
| --- | --- | --- |
| AWS: missing VPC, Connect or VPN attachment | Yes | |
| AWS: transit gateway or Catalyst 8000V missing | No | Delete and create the cloud gateway again |
| Azure: tag of a VNet differs | Yes, tagged again | |
| Azure: VNet, hub or gateway router missing in Azure | Only the record, and only by an audit **on demand**: the object is removed from SD-WAN Manager | Create it again |
| Azure: mapping present in Azure but unknown to SD-WAN Manager | No, shown in sync | Tag the VNet and map it again |
| Google Cloud: missing Cloud Router, peering, custom route, BGP session, hub or spoke | Yes, recreated | |
| Google Cloud: gateway or transit VPC missing, overlapping CIDR blocks | No | Correct it by hand |
| Any provider: invalid or expired credentials | No | Update the account in SD-WAN Manager |

The periodic audit runs **every two hours**, and auto-correct repairs what can be repaired. Both are options in the global settings, so check whether they are enabled before you rely on them: for Azure, an upgrade of SD-WAN Manager disables them. The audit and the other operations exclude each other: on Azure, it [doesn't run while another cloud operation is in progress](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html); on AWS, it locks all the regions.

Plan the repair. In AWS, it deletes and creates attachments again, which interrupts traffic, and it [**removes the attachments made outside SD-WAN Manager**](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html).

> **Exam trap.** An engineer adds a VPC to the transit gateway in the AWS console; it works, then disappears. That isn't an AWS fault: the audit removed an attachment that it doesn't know. Create it by tag and mapping.

<!-- section: cloud-router-checks | objectives: 5.3.1 -->
## The mapping is green, the workload doesn't answer

Connect to a Catalyst 8000V of the gateway. First, does the VRF of the VPN exist, with its tunnels to the provider?

```text
CGW1# show ip vrf
  Name                             Default RD            Interfaces
  1                                1:1                   Tu100001
                                                         Tu100002
  65528                            <not set>             Lo65528
```

VRF or tunnels missing: the VPN isn't mapped; go back to Cloud Connectivity. Then read its table:

```text
CGW1# show ip route vrf 1
m        10.1.50.64/26 [251/0] via 10.1.1.231, 00:12:32, Sdwan-system-intf
B        10.2.0.0/16 [20/0] via 169.254.0.17, 00:14:07
                     [20/0] via 169.254.0.13, 00:14:07
```

| What you see | Meaning | Next step |
| --- | --- | --- |
| `m` routes and `B` routes | The gateway knows both sides | Provider's route table, security group, policies of chapter 56, return path |
| `m` routes only | No route from the cloud | Tunnels or BGP to the provider, propagation in its route table |
| `B` routes only | No route from the branches | Control connections and OMP of the gateway |
| One next hop instead of two for a `B` route | One tunnel or one BGP session is down | Methods of chapters 51 and 54 |

**Return path.** If the requests arrive and the answers don't, follow the answer: route table of the subnet, transit gateway route table, OMP route on the gateway router, route to the LAN on the branch router. In AWS, the workflow adds the route toward the transit gateway to the **main** route table of the VPC: a subnet with its own table needs a manual route.

One documented case touches AWS gateways after an upgrade to Release 17.11 with SD-WAN Manager 20.11.1: the tunnels to the transit gateway go down, because IOS XE now refuses the **weak cryptography** negotiated when they were created. Unmap and map the VPN again in Intent Management to build them with Diffie-Hellman group 15. The other correction, `crypto engine compliance shield disable` followed by a reload, keeps the weak algorithms: use it only to restore the service.

In Azure, the hub doesn't answer traceroute. Missing lines there prove nothing.

<!-- section: overlay-checks | objectives: 5.3.1 -->
## The branch doesn't reach the gateway

On the branch, three commands follow the overlay in order:

| Command | Healthy | If not |
| --- | --- | --- |
| `show sdwan control connections` | Sessions to the SD-WAN Manager and the Controllers are up | Transport, certificates (ENSDWI course) |
| `show sdwan bfd sessions` | State `up` toward the system IP of each gateway router | Color, NAT, a firewall on the path |
| `show sdwan omp routes` | The cloud prefix with status `C,I,R` | The gateway doesn't advertise it, or a control policy filters it |

```text
Edge1# show ip route vrf 1 | include 10.2.0.0
m        10.2.0.0/16 [251/0] via 10.1.1.241, 00:14:05, Sdwan-system-intf
```

An OMP route is installed only if a BFD session to its TLOC is up. When the prefix is in OMP but not in the routing table, look at BFD, then at a local route with a better distance: OMP has 251, so any static, OSPF or BGP route to the same prefix wins. A **more specific** local prefix also hides part of the OMP route, whatever its distance: a /24 still advertised by the old data center keeps the traffic of a server moved to the VPC.

A BFD session that is missing toward the gateway only often comes from the **color**. The guides add two restrictions: in AWS, several WAN interfaces of a branch that connect to different regions can't share the same color; in Google Cloud, `private1` is reserved for site-to-site traffic. For AWS branch connect with several WAN interfaces, you must also add the routes to the outside addresses of the transit gateway tunnels. With `restrict`, a tunnel forms only between identical colors.

> **Exam tip.** Newly created gateway routers need a few minutes to become reachable. For an old gateway, the same symptom is a fault.

<!-- section: key-points -->
## Key points

- Three segments: workflow, overlay, cloud side. The scope of the symptom chooses the first.
- Creation fails for prerequisites: two free Catalyst 8000V, marketplace subscription, account rights, quotas.
- Blue is waiting, orange partial, red realized with errors, green realized.
- The audit shows In Sync or Out of Sync; it recreates attachments, but not a deleted gateway, and can't correct credentials or overlapping addresses.
- On the gateway router, `m` routes come from OMP and `B` routes from the provider; the missing letter names the segment.
- An OMP route needs a BFD session to its TLOC, and has an administrative distance of 251.
