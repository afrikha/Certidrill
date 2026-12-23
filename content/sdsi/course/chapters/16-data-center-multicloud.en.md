An application can now have its web tier in one cloud, its database in the data center and an analytics service in a second cloud. Each place has its own firewall, its own syntax and its own team. The task is rarely to add one more firewall. It is to make the **same decision** apply everywhere, to connect only what must be connected, and to know what happens when a part fails. Segmentation **inside** an application is in chapters 24 to 26; tunnels to a cloud are in chapter 18.

<!-- section: what-changes | objectives: 1.2.4 -->
## What changes when an application is spread out

| Data center habit | Why it fails across clouds | Change |
| --- | --- | --- |
| Rules based on IP addresses | Addresses are reused and change with each deployment | Rules based on identity, tags or labels |
| One perimeter firewall | Each cloud network can have its own internet exit | Define where traffic enters and leaves, in every place |
| Network team opens every flow | Application teams create networks themselves | Guardrails and policy as code (chapter 42) |
| One console, one log | Each provider has its own | Shared policy and central logs |
| Internal traffic is trusted | A foothold in one cloud reaches the others through the private links | Default deny between environments |

NIST's [guide for applications in several locations](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207A.pdf) (SP 800-207A) gives the principle: rules based only on network parameters such as addresses and subnets aren't sufficient. They must be completed with rules based on the identity of users and services, wherever the application runs.

> **Exam trap.** A private or encrypted link between a data center and a cloud protects the traffic **on the way**. It isn't an access policy: a compromised server uses the same link.

<!-- section: connect-what | objectives: 1.2.4 -->
## Connect only what is needed

Connectivity is the first segmentation decision. The names below are those of AWS; other providers have equivalent concepts, with differences to check.

| Need | Option | What it doesn't do |
| --- | --- | --- |
| Two networks exchange many flows | **Peering** between the two | Isn't transitive; address ranges can't overlap |
| Many networks and the data center | **Transit hub**, with several route tables to keep environments apart | Routes, but doesn't inspect by itself; with a single route table, everything reaches everything |
| Consumers need **one service** of another network | **Private endpoint** to that service | Gives no route to the rest of the network, which is usually the aim |
| Overlapping addresses after a merger | **Private endpoint**, or address translation | Peering and plain routing fail |

AWS documents these limits for [VPC peering](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html), and recommends [PrivateLink](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-privatelink.html) (its private endpoints) when addresses overlap.

The rule: **share a service, not a network**. If a partner or another cloud needs one API, an endpoint for that API leaves far less to protect than a route between two address ranges.

<!-- section: one-policy | objectives: 1.2.4 -->
## Four ways to apply one policy

| Approach | Requirement it meets | What it doesn't protect | Limit or failure mode |
| --- | --- | --- | --- |
| **Native controls** of each cloud, written as code | Nothing to add; applied close to the workload | The data center; content above layer 4, for security groups | One syntax per provider; rules drift apart |
| **Network firewalls** in each cloud, one manager | Inspection of content: intrusion prevention, URL or domain filtering, malware | Traffic that isn't routed through them, such as inside a subnet | Routing errors, added delay, cost of capacity |
| **Agents on workloads**, one manager | Same rule on physical servers, virtual machines and clouds; east-west traffic inside a subnet | Managed services, where no agent can be installed; content inspection | An administrator of the server can try to remove the agent; coverage gaps |
| **Service identity** (mutual TLS, service mesh) | Authorization per service and per request | Older applications that aren't in the mesh; internet egress to unknown sites | Certificates and mesh to operate (chapter 24) |

These approaches are layers. Cloud firewalls control the doors, agents or native controls limit lateral movement, and service identity decides between services. The stem tells which one is missing.

Examples in Cisco's portfolio: [Multicloud Defense](https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html) places gateways in AWS, Azure, Google Cloud and Oracle Cloud under one controller, with rules based on tags. [Secure Workload](https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html) applies one policy through agents that program the operating system's filter, or without agents through cloud security groups, firewalls and load balancers.

**Labels carry the policy, so protect the labels.** If "environment = production" opens the database, whoever can set this tag can open the database. Decide who may create and change tags, refuse untagged resources, and monitor changes.

**Servers outside the cloud need an identity too.** A static cloud key stored on a data center server works for whoever copies it. AWS, for example, can exchange a certificate from your own authority for [temporary credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_non-aws.html).

```text
Policy written once, applied in every place (first match wins)

Source label                 Destination label             Service    Action
env=development              env=production                any        Deny
app=orders, tier=web         app=orders, tier=api          TCP 443    Allow
app=orders, tier=api         app=orders, tier=database     TCP 5432   Allow
any                          any                           any        Deny and log
```

No cloud and no address appears in the policy. That is the aim: if the API tier moves from the data center to a cloud, its labels follow and no rule changes. The deny between environments comes first; placed after the *allow* rules, it would let a development web tier reach the production API.

> **Exam trap.** "The same rule for physical servers, virtual machines and two clouds" excludes the native control of one provider. Native controls stop at the border of that provider.

<!-- section: inspection-placement | objectives: 1.2.4 -->
## Where to inspect the traffic

| Placement | Choose it when | Main drawback |
| --- | --- | --- |
| **Centralized**: a security network in each cloud region, reached through the transit hub | Many networks, one team, inspection between networks | Shared failure domain; every flow makes a detour |
| **Distributed**: a gateway in each application network | Local entry and exit, isolated failures, separate teams | More gateways to pay for and update |
| **Backhaul** to the data center firewall | A few low-volume flows, or a temporary step | Delay, cost of outgoing data, dependence on the link |

Three flows need separate decisions:

- **Inbound** (internet to application): a web application firewall for web traffic (chapter 110) and protection against denial of service.
- **Outbound** (application to internet): often forgotten. Default deny with a list of permitted [domain names](https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html) stops many downloads of tools and exits of data. Names suit services whose addresses change; a rule by address soon breaks or becomes too broad. A server that needs one update site doesn't need the internet.
- **East-west** (between networks, clouds and the data center): default deny between environments; inspect flows that cross a trust boundary.

**Stateful firewalls need symmetric paths.** If the request crosses one firewall and the answer another, the second one doesn't know the connection and drops it. With several zones in a cloud, this happens easily. AWS, for example, provides an [appliance mode](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html) on its transit gateway: a flow stays in the same zone for its lifetime.

<!-- section: failure-modes | objectives: 1.2.4 -->
## Failure modes to design for

| Failure | Effect | Design answer |
| --- | --- | --- |
| The policy manager is unreachable | No new rule, no change of label taken into account | Choose enforcement points that keep the last policy; verify this for the product |
| Manual change in a cloud console | Real state differs from the written policy | Detect drift and restore from code |
| Link between two sites is cut | An application spread over both stops | Keep the tiers of one application together, or replicate them; do the same for a shared service (login, prices) that exists in one place only |
| Identity service in one cloud only | Its failure blocks every place | Redundant identity; tested emergency accounts |
| Wrong label at creation | Workload isolated, or too open | Default deny and a check at deployment |

SP 800-207A makes a similar point for service meshes: one control plane for all clusters makes a single failure domain. It prefers a control plane per cluster, with a global layer that distributes uniform policies. The idea is general: **central definition, local enforcement**.

**Migration.** Map the real flows before moving an application, from flow logs or agents. Simulate the policy on real traffic, correct it, then enforce. Moving first and "securing later" usually leaves a temporary *allow any* rule in place.

<!-- section: worked-example | objectives: 1.2.4 -->
## Worked example: an online ticket seller

**Situation.** The web tier runs in cloud A. Orders and payments run on virtual and physical servers in the data center. A fraud detection service runs in cloud B, in a company just acquired that uses the same address ranges as the data center.

```text
R1  One policy for physical servers, virtual machines and both clouds
R2  Two servers in the same subnet can't talk unless a rule permits it
R3  Orders call the fraud service only; no other access between the two companies
R4  Overlapping addresses can't be changed this year
R5  Outbound traffic from cloud A is limited to named sites and inspected
R6  A failure of the data center link doesn't stop the sales pages in cloud A
```

| Option | Verdict |
| --- | --- |
| Native security groups in each cloud, current firewall in the data center | Fails R1 (separate policies) and R5 (no filtering by name, no inspection) |
| All cloud traffic sent through the data center firewall | Fails R6, and R2: the firewall doesn't see traffic inside a subnet |
| Network peering with the acquired company | Fails R3 and R4 |
| Cloud gateways alone | Meet R5; fail R2 inside a subnet |
| **Agents with one label policy, egress gateways in cloud A, private endpoint for the fraud service** | **Meets all six** |

**Choice.** Agents enforce the label policy on every server (R1, R2). In cloud B, a small connection network with unique addresses holds a private endpoint to the fraud service. The order servers reach this endpoint through an encrypted tunnel, and never see the overlapping ranges (R3, R4). Egress gateways in cloud A apply a list of permitted names and inspection (R5). They are local, so the sales pages don't depend on the data center (R6). New orders wait in a queue while the link is down.

**What remains open.** Managed databases accept no agent: they are covered by the native controls, driven from the same labels. The policy says who may talk, not whether the request is honest: the payment API still needs its own authorization (chapter 24).

**If one requirement changes.** If the acquired company changes its addresses and many applications must exchange data, a transit hub with separate route tables becomes simpler than many endpoints. Default deny between the two companies stays.

<!-- section: key-points -->
## Key points

- One decision, applied everywhere: central definition, local enforcement.
- Identity, tags or labels replace addresses; control who can change them.
- A private link isn't an access policy.
- Share a service through a private endpoint rather than a whole network, especially with overlapping addresses.
- Native controls stop at the provider's border; cloud firewalls see only what is routed to them; agents see traffic inside a subnet but not managed services.
- Centralized inspection is simpler to run, distributed inspection isolates failures. Stateful inspection needs symmetric paths.
- Outbound traffic needs a default deny too.
- Map, simulate, enforce, then watch for drift.
