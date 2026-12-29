Networks, devices and cloud services change faster than their documentation. For the auditor, the diagram and the policy are a starting point, and the configuration in place is the evidence. This chapter covers what to look for at each layer, with one recurring idea: position on the network is not proof of trust, and a provider's certificate is not proof that the customer did its own part.

<!-- section: network-protection | objectives: 5.3.1 -->
## Segmentation, firewalls and exposed services

**Segmentation** divides the network so that a compromised machine does not reach everything. Servers that the public can reach sit in a separate zone (a demilitarized zone, DMZ), apart from internal systems. Sensitive systems, administration interfaces, industrial equipment and connected objects deserve their own segments.

A list of virtual networks does not prove separation. The rules **between** segments decide. If any segment may open any connection to the others, the network is flat in practice. The strongest evidence is a test of the traffic, compared with the approved flows.

**Firewall rules.** The sound principle is to refuse by default and allow by exception, for outgoing traffic as well as incoming. Unrestricted outgoing traffic helps an intruder to extract data or receive commands.

| Point to test | Weakness to look for |
| --- | --- |
| Justification | Rule without business need, requester, owner or expiry |
| Breadth | "Any" as source, destination or service |
| Temporary rules | Opened for a project and still active |
| Order and overlap | A broad rule placed above makes the precise one useless |
| Change control | Rules modified outside the change process |
| Administration | Shared accounts, management interface reachable from the internet, no backup of the configuration |
| Review | No periodic review, or a review without corrections |

[SP 800-41 Rev. 1](https://csrc.nist.gov/pubs/sp/800/41/r1/final) recommends regular reviews that examine changes since the last one, who made them and why, with occasional audits by people outside the usual team.

> **Exam trap.** The first step in a firewall audit is to understand the policy and the flows the business requires. Reading 800 rules without that criterion shows what is configured, not whether it is right.

**Exposed services.** Compare what the organization believes it publishes with what is visible from outside. Unknown exposure (a test server, a forgotten remote desktop service, a cloud storage area) is typically worse than known exposure, because nobody patches or monitors it.

**Detection and prevention.** [SP 800-94](https://csrc.nist.gov/pubs/sp/800/94/final) separates them by their action:

| Aspect | Detection (IDS) | Prevention (IPS) |
| --- | --- | --- |
| Position | Usually on a copy of the traffic | In the path of the traffic |
| Action | Alerts | Can block |
| Cost of a false positive | Wasted analysis time | Legitimate business traffic stopped |
| Dependence | People who read and act on alerts | Careful tuning, behaviour in case of failure |

| Method | Good at | Weak at |
| --- | --- | --- |
| Signature | Known attacks | New or modified attacks |
| Anomaly | Deviations from normal activity, including unknown attacks | False positives, and a learning period during which an attack may be taken as normal |

A **false negative**, an attack not seen, is the more dangerous error because nobody knows about it. Encrypted traffic is a common blind spot of network sensors: compensate with detection on the devices themselves or controlled decryption.

> **Exam trap.** An intrusion detection system that sends alerts to a mailbox nobody reads is a deployed tool and an absent control. Look for evidence of response.

<!-- section: wireless-remote | objectives: 5.3.2 -->
## Wireless, remote access and zero trust

**Wireless.** Radio passes through walls, so physical access gives no protection.

| Point | Expected | Finding |
| --- | --- | --- |
| Authentication | Individual, for users or devices, with strong encryption | One shared key known by everyone, former staff included |
| Guests | Network separated from internal systems | Guest access that reaches internal servers |
| Unauthorized access points | Regular search and removal | An employee's own device connected to the wired network |
| Dual connection | Rule for devices connected to both wired and wireless networks | A bridge between a weak and a protected network |
| Configuration | Standard settings, checked over time | Default administrator password |

Hiding the network name or filtering hardware addresses does not replace authentication and encryption: both pieces of information can be captured from the air.

**Remote access.** [SP 800-46 Rev. 2](https://csrc.nist.gov/pubs/sp/800/46/r2/final) advises planning on the assumption that external networks are hostile and that devices will be lost or infected. A virtual private network (VPN) encrypts the path. It does not clean the device, and it does not limit what an authenticated user can reach afterwards.

What to check: approval for each type of access, multi-factor authentication, the state of the device before connection, rights limited to the resources needed, session records, prompt patching of the gateway (which is exposed by nature), and capacity.

**Split tunnelling** sends only traffic for the organization through the VPN, and the rest directly to the internet. It saves capacity. In exchange, the organization no longer sees part of the traffic, and the device is connected to both worlds at once. Accept it only as a documented decision with compensating controls.

> **Exam trap.** If a stem says that remote users authenticate with a password over an encrypted VPN, encryption is not the gap. The missing element is a second factor.

**Zero trust** removes trust based on location or ownership. As [SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final) describes it, access is decided for each session and each resource, from the identity, the state of the device and the context, and communications are protected on the internal network too. It is a set of principles, not a product. Most organizations will operate a mixture of perimeter and zero trust for a long time.

| Claim by management | Question from the auditor |
| --- | --- |
| "We bought a zero trust platform" | Which resources does it cover, and which old paths still bypass it? |
| "Internal traffic is safe" | What stops movement from one server to another? |
| "Everyone has strong authentication" | Is the state of the device evaluated too, and is access re-evaluated? |

A sensible migration begins with an inventory of users, assets and flows, and then moves one process at a time. The policy decision service becomes critical: its availability and administration belong in the audit scope.

<!-- section: endpoints | objectives: 5.3.3 -->
## Workstations, mobile devices and connected objects

**Hardening** removes what is not needed (services, default accounts, local administrator rights) and applies a secure standard configuration. Test a sample of devices against the standard. Then ask how many devices are outside the management tool, because a report of "99% compliant" only covers those it knows.

**Malware protection** needs central control: active on every device, up to date, impossible for users to disable, with alerts that someone handles. Signatures alone miss new malware, hence behaviour-based detection, restriction of software that may run, and fast patching.

**Loss of a device.** The best protection of the data is storage encryption that was active **before** the loss. Remote wiping helps, but it works only if the device connects. The evidence to ask for is the encryption status of that device in the management tool on the day of loss, not the policy.

| Situation | Decisive control |
| --- | --- |
| Laptop stolen while switched off | Full disk encryption with strong authentication |
| Phone lost and still connected | Remote lock and wipe, prompt reporting by the user |
| Device used on a public network | Encrypted communications, host firewall |
| Employee leaves with a personal phone | Separate work container that can be erased alone |

**Personally owned devices.** The organization owns the data, not the device. A policy must settle, before use, the eligible devices, minimum security, what the organization can see and erase, support, and what happens at departure. The user's agreement matters: erasing family photographs may create a legal problem. A separate work area, or access that leaves no data on the device, reduces the conflict.

> **Exam trap.** When staff already use personal devices without rules, the first need is a risk assessment and an approved policy. A management tool applies rules that somebody has to decide first.

**Connected objects** (cameras, sensors, badge readers, medical devices) often cannot run a protection agent, receive few updates, and arrive with default passwords. Expected measures are an inventory, security requirements at purchase, changed passwords, a separate segment with minimal flows, monitoring of the traffic, and an end-of-support date. If a device cannot be patched, **segmentation** is the usual compensating control.

<!-- section: cloud-responsibility | objectives: 5.3.4 -->
## Virtual machines, containers and shared responsibility

| Technology | Particular risk | What to test |
| --- | --- | --- |
| Virtual machines | The hypervisor controls every guest; machines are created easily and forgotten; snapshots contain data and old vulnerabilities | Restricted hypervisor administration, separate management network, inventory, control of images |
| Containers | The host kernel is **shared**, so isolation is weaker than between virtual machines; vulnerable images; secrets stored inside images | Trusted registry, image scanning, rights of containers and of the orchestrator, secrets kept outside images |

Containers are normally corrected by **rebuilding the image** and redeploying it, not by patching a running instance. An auditor who looks for patches on running containers examines the wrong population. Ask for the age and scan results of the images in use.

**Shared responsibility.** The split depends on the service model:

| Layer | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Buildings, hardware, hypervisor | Provider | Provider | Provider |
| Operating system | **Customer** | Provider | Provider |
| Application | Customer | Customer | Provider |
| Identities, access rights, sharing settings | Customer | Customer | Customer |
| Data: classification, lawful use | Customer | Customer | Customer |

The table shows the usual pattern. The contract and the provider's documentation give the actual split, and some lines are shared, such as network settings, backup and logging. Look for controls that **each side believes the other performs**. That gap is the typical finding.

Whatever the split, the customer stays **accountable** for its data and for the choice of provider, as [SP 800-144](https://csrc.nist.gov/pubs/sp/800/144/final) states.

Two sources of evidence, for two different shares:

- **Provider's share.** The auditor can rarely visit the data centre. Use an independent report: check the scope (is this service and region included?), the period, the exceptions and the controls expected of the customer. A contract clause gives the right to information or audit.
- **Customer's share.** Test directly: administrators without multi-factor authentication, storage open to the public, unused access keys, unencrypted data, logs not activated, firewall rules in the cloud account, resources created outside the approved process.

> **Exam trap.** The provider has an excellent report, and a storage area of the customer is open to the internet. The report says nothing about that setting. The customer configured it, and the customer answers for it.

Configurations in the cloud change every hour. A single inspection proves one moment. Continuous checks against a baseline, with evidence that deviations are corrected, give better assurance over a period.

<!-- section: decide-network | objectives: 5.3.1, 5.3.2, 5.3.3, 5.3.4 -->
## Choosing between two defensible answers

| Situation | Better answer | Why the other one loses |
| --- | --- | --- |
| Best evidence that two segments are isolated | A connection test between them, compared with approved flows | The network diagram shows the design |
| A firewall rule "any to any" was found | Establish its origin, use and approval, then report the exposure | Deleting it is not the auditor's role and may stop a service |
| An old medical device cannot be patched | Isolate it, with limited flows and monitoring, and have the risk accepted by its owner | Reporting "patch missing" proposes something impossible |
| A department subscribed to a cloud service without telling IT | Determine what data it holds and what risk it creates | Demanding immediate closure may interrupt a process that depends on it |
| First step in the audit of a cloud service | Establish the service model and the split of responsibilities | Testing the operating system in a SaaS service tests what the customer cannot control |

<!-- section: key-points -->
## Key points

- Segments exist through the rules between them. Refuse by default, in both directions.
- A firewall review needs a criterion: approved business flows, with an owner and an end date for each rule.
- Detection alerts, prevention blocks. Alerts without response are not a control.
- A VPN protects the path, not the device or the scope of access. Add strong authentication and limited rights.
- Zero trust decides per session and per resource. Migration is gradual, and old paths remain a risk.
- Storage encryption, active before the loss, protects a lost device. Segmentation compensates for devices that cannot be patched.
- In the cloud, use an independent report for the provider's share and test the customer's share directly. Accountability stays with the customer.
