Topics 1.3 and 1.4 describe what you must secure and operate on AWS, Azure and Google Cloud. Who does what depends on the consumption model, and the three providers offer the same functions with different names and, sometimes, different behavior. SCOR taught the definitions of IaaS, PaaS and SaaS; this chapter applies them.

<!-- section: shared-responsibility | objectives: 1.3.4, 1.4.3 -->
## Shared responsibility and consumption models

Microsoft publishes the most detailed matrix of the three. The first three rows never move.

| Area | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Customer data | Customer | Customer | Customer |
| Configurations and settings | Customer | Customer | Customer |
| Identities and users | Customer | Customer | Customer |
| Client devices | Customer | Customer | Shared |
| Applications | Customer | Shared | Shared |
| Network controls | Customer | Shared | Provider |
| Operating system | Customer | Provider | Provider |
| Physical hosts, network, datacenter | Provider | Provider | Provider |

"Shared" means that each side has a part. For applications in PaaS, Microsoft manages parts of the stack, while you answer for the configuration, the security of your code and access. For client devices in SaaS, endpoint protection stays with you.

The providers express the same idea in their own words:

| Provider | Vocabulary |
| --- | --- |
| AWS | Security **of** the cloud (AWS) and **in** the cloud (customer). Controls are **inherited** (physical), **shared** (patching, configuration, training: each party for its own layer) or **customer-specific** |
| Azure | The matrix above; you always keep data, endpoints, accounts and access management |
| Google Cloud | Shared responsibility extended to **shared fate**: Google also gives blueprints, secure defaults and guidance, and works more closely with the customer |

The consumption model also decides your daily operations. In IaaS (virtual machines) you patch the guest OS and maintain firewall rules and applications. In PaaS (Azure App Service, BigQuery) you look after code, service settings and access. In SaaS (Microsoft 365, Google Workspace) you manage users, access and data.

> **Exam trap.** Judge a service by the task, not by its label. On an Amazon EC2 instance you patch the guest OS; with Amazon S3, AWS runs the operating system and the platform, and you manage the data, its encryption options and the permissions. Labels differ too: Google lists Cloud Storage under IaaS, Microsoft lists Azure Storage under PaaS.

<!-- section: infrastructure | objectives: 1.4.2 -->
## Infrastructure: regions, zones and virtual networks

| Element | Role | Operational requirement |
| --- | --- | --- |
| Region | Geographic area where the provider runs datacenters | Choose it for location, services and recovery from a regional disaster |
| Availability zone (zone at Google Cloud) | Separate location inside a region, isolated from failures in the others | Deploy across several zones to survive the loss of one |
| Virtual network | Your isolated network: VPC (AWS, Google Cloud) or virtual network, VNet (Azure) | Separate workloads or environments |
| Subnet | Range of addresses inside the network | Separate tiers; private subnets for instances that the internet must not reach directly |

The provider builds the zones; you decide whether to use them. On Azure, a **zone-redundant** resource is spread over several zones by the service; a **zonal** one sits in the zone you selected and doesn't survive its outage alone.

At Google Cloud, a VPC network is a **global** resource and its subnets are regional. Not all Azure regions have availability zones.

<!-- section: authentication-access-control | objectives: 1.3.1 -->
## Authentication and access control

The requirements are the same everywhere: people sign in through a central identity provider with MFA, workloads use an identity instead of a stored secret, and permissions follow least privilege.

| Requirement | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| People | Federation with an identity provider; temporary credentials through roles | Microsoft Entra ID, with Conditional Access policies | Google Accounts and groups, or federated identities |
| Workloads | IAM role, temporary credentials | Managed identity | Service account or federated identity |
| Grant of permissions | Policies attached to an identity or a resource | Role assignment = principal + role + scope | Role granted to a principal on a resource by an allow policy |
| Hierarchy | Service control policies limit the member accounts of the organization | Management group, subscription, resource group, resource | Organization, folder, project, resource |
| What blocks | Explicit deny, always stronger than an allow | Deny assignment, checked first | Deny policy, checked before allow policies |

Behavior worth knowing:

- **AWS.** Inside one account, permissions from identity-based and resource-based policies add up. Across accounts, both sides must allow the request: the policy of the identity in its account and the policy of the resource in the other. A **permissions boundary** or a **service control policy** (SCP) works as a limit on identity-based policies: only what both allow remains. An SCP never grants anything, and it doesn't affect the organization's management account.
- **AWS roles for third parties.** When a supplier assumes a role in your account, the trust policy can require an **external ID**, so that another customer of the supplier can't have your role used on its behalf.
- **Azure RBAC** is additive. A user with Contributor on the subscription and Reader on a resource group remains Contributor everywhere. Deny assignments are created and managed by Azure: you can't create your own directly.
- **Google Cloud.** A role granted on a folder applies to everything below. Basic roles are very broad and shouldn't be used in production; choose predefined or custom roles. **Workload Identity Federation** lets workloads that run elsewhere, on premises or in another cloud, get access without a service account key.

> **Exam trap.** A guardrail is not a grant. If an SCP allows storage access and no IAM policy does, the user has no access. And a narrower role given lower in the Azure or Google Cloud hierarchy doesn't remove what was inherited from above.

<!-- section: network-constructs | objectives: 1.3.2 -->
## Native network controls

| | AWS security group | AWS network ACL | Azure network security group | Google Cloud VPC firewall rule |
| --- | --- | --- | --- | --- |
| Applies to | Instance (network interface) | Subnet | Subnet, network interface or both | Instances, selected by network tag, service account or all |
| Actions | Allow only | Allow and deny | Allow and deny | Allow or deny |
| Evaluation | All rules together | Lowest number first, stops at the match | Lowest number first (100 to 4096 for your rules) | Lowest number has the highest priority |
| Return traffic | Automatic (**stateful**) | Needs its own rule (**stateless**) | Automatic | Automatic |

Consequences for scenarios:

- To **block** one address on AWS, use a network ACL: a security group can't deny.
- Every AWS subnet has exactly one network ACL; an instance can have several security groups. A rule can name another security group as its source, which avoids listing addresses.
- By default, an Azure NSG allows traffic inside the virtual network and outbound to the internet, and denies other inbound traffic, except from the Azure load balancer. With an NSG on the subnet **and** on the interface, both must allow the traffic.
- Without a matching rule, Google Cloud firewalls normally deny inbound and allow outbound traffic. The ready-made **default** network, however, comes with rules that accept SSH and RDP from anywhere. Their priority is 65534, so a deny rule with any lower number wins.
- A Google Cloud **network tag** is a simple attribute: whoever can edit the instance can change its tags, and so the rules that apply. For strict control, target rules by **service account**.

The effect of a stateless control is easy to see in AWS flow logs. A client reaches a web server; the security group allows port 443 inbound, and the network ACL allows it inbound but not the replies:

```text
srcaddr        dstaddr        srcport  dstport  protocol  action
198.51.100.25  10.0.1.10      50112    443      6         ACCEPT
10.0.1.10      198.51.100.25  443      50112    6         REJECT
```

The cause is the network ACL: a security group would have let the reply out. The fix is an outbound rule for the client (ephemeral) port range, for example 1024-65535.

> **Exam trap.** These controls filter on addresses, ports and groups. They don't read a URL, find an exploit or scan a file. That takes inspection: a web application firewall, or a gateway such as those in the next section.

<!-- section: multicloud-defense | objectives: 1.3.2 -->
## Multicloud defense

Native controls stop at the border of each provider, with a different syntax on each side. A multicloud defense puts one policy above them. **Cisco Multicloud Defense** does this for AWS, Azure, Google Cloud and Oracle Cloud Infrastructure with two components:

| Component | Role |
| --- | --- |
| Controller | Delivered as SaaS; discovers networks and workloads, holds the policy, creates and scales the gateways |
| Gateway | Runs in **your** cloud accounts, in the traffic path; applies the policy |

| Gateway | Protects | Main functions |
| --- | --- | --- |
| Ingress | Public applications, as a reverse proxy | Decryption, intrusion prevention, antimalware, web application firewall |
| Egress | Traffic that leaves the cloud network | Decryption, intrusion prevention, antimalware, DLP, URL and FQDN filtering |
| East-west | Traffic between subnets, VPCs or VNets | Layer 4 segmentation in forwarding mode |

Reading encrypted content requires **proxy mode**, which decrypts; **forwarding mode** neither proxies nor decrypts, and decides from addresses, ports, tags and names. An egress gateway in forwarding mode can still block malicious addresses and filter on FQDNs. Gateways are **centralized** in a shared security VPC or VNet, or **distributed** in each network.

Rules can use **tags** instead of addresses: when a new server appears with the tag, the policy covers it without an edit.

| Requirement | Choose |
| --- | --- |
| Deny one hostile range for a whole AWS subnet | Network ACL |
| The same egress rules for servers in three clouds | Multicloud defense |
| Policy for each workload, on premises and in the cloud | Microsegmentation with Secure Workload (chapter 35) |

<!-- section: posture-compliance | objectives: 1.3.3 -->
## Posture and compliance

Security posture management compares the **configuration** of cloud resources with a standard and reports the gaps. It doesn't tell you whether someone is attacking.

| Function | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Posture and compliance checks | AWS Security Hub CSPM (standards such as CIS, PCI DSS, NIST) | Microsoft Defender for Cloud: recommendations, secure score, regulatory compliance dashboard | Security Command Center |
| Threat detection | Amazon GuardDuty | Defender for Cloud plans per workload type | Security Command Center |

**AWS Config** records how each resource was configured over time, which auditors ask for, and flags resources that break a rule. Defender for Cloud also evaluates connected AWS and Google Cloud environments; by default it applies the Microsoft cloud security benchmark.

> **Exam trap.** The provider's certification isn't yours. Its datacenters may meet a standard while your storage is public. A green dashboard has limits as well: Defender for Cloud can't decide on controls that have no automatic assessment, so they still need manual evidence.

<!-- section: visibility-monitoring | objectives: 1.4.1 -->
## Visibility and monitoring

Three questions, three kinds of data:

| Question | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| **Who** changed what? | AWS CloudTrail | Activity log | Cloud Audit Logs |
| **Which** traffic passed? | VPC Flow Logs | Virtual network flow logs | VPC Flow Logs, firewall rules logging |
| **How** is it performing? | Amazon CloudWatch | Azure Monitor | Cloud Monitoring |

What is recorded **by default**:

| Provider | Recorded without action | To enable or configure |
| --- | --- | --- |
| AWS | Management events, visible for 90 days in the event history | A trail for longer storage; **data events**, such as reads of S3 objects |
| Azure | Activity log, kept 90 days | Resource logs (operations inside a resource); a diagnostic setting for longer retention |
| Google Cloud | Admin Activity and System Event audit logs, which can't be disabled; Policy Denied audit logs | Data Access audit logs, except for BigQuery |

In all three, changes to resources are recorded, reads of the **data** usually aren't until you ask.

Flow logs contain metadata (addresses, ports, protocol, volume), never the content of the packets. On AWS, a record with the status NODATA means that there was no traffic in the interval; SKIPDATA means that some records are missing. At Google Cloud, packets are **sampled**, so a short flow can be missed, and inbound packets denied by a firewall rule are not part of the sampling: use firewall rules logging to see which rule acted. Separate records describe dropped traffic.

> **Exam tip.** "Who deleted the virtual machine?" is an audit log. "Did the server contact this address?" is a flow log. "Why is it slow since noon?" is metrics. Chapter 51 adds the Cisco tools.

<!-- section: key-points -->
## Key points

- The customer always keeps data, configuration, identities and access; the operating system is the customer's in IaaS only.
- People through federation and MFA, workloads through roles, managed identities or service accounts; an explicit deny wins; an SCP limits and never grants.
- Security group: stateful, allow only, instance. Network ACL: stateless, ordered, subnet. Azure NSG and Google Cloud firewall rules: stateful, by priority, allow and deny.
- Multicloud Defense: SaaS controller, gateways in your accounts; ingress, egress, east-west; proxy mode to inspect content.
- Posture tools check configuration; audit logs say who, flow logs say which traffic, metrics say how well.
- Administrative events are recorded by default, data access mostly isn't.
