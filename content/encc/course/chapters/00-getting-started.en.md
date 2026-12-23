ENCC is the cloud connectivity concentration exam of CCNP Enterprise. It assumes the routing, IPsec and SD-WAN basics of the core exam (ENCOR) and checks that you can choose, build and diagnose a secure connection from an enterprise network to AWS, Azure, Google Cloud, a SaaS application or a secure internet gateway. You need both sides: the Cisco one (IOS XE and Catalyst SD-WAN), and what each cloud expects from the router that connects to it. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing and Implementing Secure Cloud Connectivity v1.0 (300-440 ENCC) |
| Version | v1.0. Cisco reworded the topics in July 2025 without changing the number, and no later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300; English and Japanese (Certidrill: English only) |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise Cloud Connectivity. With the core exam 350-401 ENCOR, it also earns CCNP Enterprise |

The five sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Architecture Models | 15 % | 11 to 15 |
| 2.0 Design | 15 % | 21 to 24 |
| 3.0 IPsec Cloud Connectivity | 25 % | 31 to 37 |
| 4.0 SD-WAN Cloud Connectivity | 25 % | 41 to 46 |
| 5.0 Operation | 20 % | 51 to 56 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items become exhibits in Certidrill: a requirement table, an IOS XE configuration, a `show` or debug output, or the cloud-side settings as a table, followed by the question.

> **Exam tip.** Books and courses from 2023 and 2024 follow the older wording of v1.0. The July 2025 text added the word "Secure" to the title, GRE to topic 3.1, and the secure internet gateway to topics 3.1, 4.1, 5.1 and 5.3. No topic was removed and the weights didn't change.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1–1.3, 2.4 | A short situation or a design | The model, the component, the difference between two services |
| Recommend | 2.1–2.3 | Business and technical requirements | The one connectivity model that meets all of them |
| Configure | 3.1–3.3, 4.1–4.3 | A requirement, the cloud-side values and a partial configuration | The missing or wrong command, parameter, policy or field |
| Diagnose | 5.1–5.4 | A symptom and an output | The cause, and the fix that removes it |

Read a design question in this order:

1. Underline the requirement that eliminates the most answers: an SLA, a bandwidth, encryption, a deadline, a regulation, "no new hardware".
2. Separate the transport (internet, private circuit, provider fabric) from the protection (IPsec, MACsec, none). A private transport doesn't encrypt by itself.
3. Count what must survive a failure: a tunnel, a router, a location, a provider.
4. Reject the options that miss one stated requirement, even if they are the best practice elsewhere.

For a configuration or troubleshooting question, work from the outside in: reachability of the peer, IKEv2, IPsec, the tunnel interface, the routing protocol, then the prefixes. Compare both ends field by field. A tunnel needs agreement on addresses, identities, keys, proposals and traffic selectors, and a BGP session needs agreement on ASNs and peer addresses.

Speeds, quotas and defaults of the cloud providers change often. Certidrill gives the provider value in the stem when it decides the answer, so spend your effort on the behavior behind the value.

> **Exam trap.** Topic 1.3 calls AWS, Azure and Google Cloud "SaaS cloud providers". In this course, SaaS access means reaching applications such as Microsoft 365 or Webex, over the internet or through a security provider. Chapter 14 explains the wording. Don't answer a SaaS question with a tunnel to a virtual network.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Virtual private gateway (AWS) | Transit gateway | Attached to one VPC; a hub for many VPCs and VPNs, and the only one of the two with ECMP over VPN tunnels |
| Site-to-Site VPN (AWS) | Transit Gateway Connect | IPsec tunnels with no GRE inside; GRE and BGP carried by a VPC or Direct Connect attachment |
| Private virtual interface | Public or transit virtual interface | Reaches VPCs by private address; reaches AWS public services, or transit gateways through a Direct Connect gateway |
| Private peering (Azure) | Microsoft peering | Virtual networks by private address; Microsoft 365 and Azure public services by public address |
| Dedicated connection | Hosted connection | You own the port and order the cross-connect; a partner provisions it |
| HA VPN (Google Cloud) | Classic VPN | BGP only, two interfaces; static routing only, one interface |
| Active-standby gateway (Azure) | Active-active gateway | One instance carries the tunnel; each instance has its own public address and tunnel |
| MACsec | IPsec | Protects one Ethernet link at Layer 2; protects traffic end to end at Layer 3 |
| Cloud gateway | Interconnect gateway | Extends the SD-WAN fabric inside AWS, Azure or Google Cloud; sits in a Megaport or Equinix location |
| Cloud OnRamp for Multicloud | Cloud OnRamp for SaaS | Connects the fabric to virtual networks; picks the best exit toward a SaaS application |
| Direct internet access | Centralized internet gateway | The branch exits locally; the traffic is backhauled to a central exit |
| Security group (AWS) | Network ACL | Stateful; stateless, so the return traffic needs its own rule |
| Policy-based VPN | Route-based VPN | Traffic selectors decide what is encrypted; a tunnel interface and the routing table decide |
| Longer AS path | More specific prefix | Influences the choice between equal prefixes; wins before the AS path is compared |
| Service VPN | Transport VPN (VPN 0) | Carries user prefixes, mapped to cloud networks; carries the tunnels |
| Certified cloud provider | Compliant customer system | Covers the provider's part; the customer's design still has to meet the rules |

<!-- section: product-names -->
## Version notes and product names

Write and answer with the current names. Many guides, commands and cloud pages still show the old ones.

| Current name | Formerly | Note |
| --- | --- | --- |
| Cisco Catalyst SD-WAN | Cisco SD-WAN, Viptela | One release number, 26.x, for routers and control components |
| SD-WAN Manager, Controller, Validator | vManage, vSmart, vBond | Partner pages, for example Megaport's, may still say vManage |
| Catalyst 8000V | CSR 1000v | The IOS XE router you run in a cloud or a provider fabric |
| Cloud OnRamp for Multicloud | Cloud OnRamp for IaaS | IaaS is supported up to Release 26.1.x only |
| Cisco Secure Access | Cisco Umbrella SIG | Umbrella SIG reaches end of sale on January 31, 2027 |
| Microsoft Entra ID | Azure Active Directory | |
| Cloud NGFW (Google Cloud) | – | The VPC firewall rules are now documented under this name |

A former name is history, never a correct answer. The course is written for IOS XE 17.15 and later and Catalyst SD-WAN 20.15 and 26.x. Configuration samples use strong algorithms only. Old samples, including some that cloud providers publish as a minimum, use 3DES, MD5 or DH group 2. Don't learn them.

Out of scope, even though nearby material includes them: deploying applications in the cloud, prices, hardware models, other cloud providers, and the onboarding of SD-WAN routers (ENSDWI). Generic BGP and OSPF behavior is assumed from ENCOR. The course recalls it only where a cloud changes the rule.

<!-- section: study-plan -->
## A study plan that works

1. Read the Architecture module first (chapters 11 to 15), then Design (21 to 24). They give you the vocabulary of the three clouds, and every later question uses it.
2. For each cloud, draw one page from memory: the gateway object, the object that describes your router, the number of tunnels, the routing options, and the private service with its virtual interface, peering or attachment.
3. Build a lab. Two Catalyst 8000V routers in Cisco Modeling Labs are enough for chapters 31, 36 and 37: IKEv2, tunnel interfaces, BGP, OSPF and redistribution. A cloud test account adds the native gateways. Delete the gateways after each session, because they are billed while they exist.
4. Break the lab on purpose: a wrong pre-shared key, a different proposal, a missing `match identity`, an oversized MTU, a BGP neighbor with the wrong ASN. Note what `show crypto ikev2 sa`, `show crypto ipsec sa` and `show ip bgp summary` display for each fault. This is the raw material of section 5.0.
5. For SD-WAN, follow one packet from a branch host to a cloud workload and name each hop: service VPN, SD-WAN tunnel, cloud gateway, cloud hub, virtual network. Then place each policy type on that path.
6. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
