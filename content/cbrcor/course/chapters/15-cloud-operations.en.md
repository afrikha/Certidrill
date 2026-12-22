Topic 1.9 covers the types of cloud environments, and topic 1.10 compares security operations on platforms such as IaaS and PaaS. The names matter less than what follows from them: which logs you can get, who patches, how you contain, and what you must ask the provider. Most items state the service model and ask for the next step, or for the task that belongs to the customer.

<!-- section: deployment-models | objectives: 1.9.1 -->
## Deployment models: who shares the infrastructure

NIST SP 800-145 defines four deployment models. The test is **who the infrastructure is provisioned for**, not where it stands or who runs it.

| Model | Provisioned for | Location and operation | Effect on security operations |
| --- | --- | --- | --- |
| Private | One organization, with several internal consumers | On or off premises; run by the organization, a third party or both | Most control and the widest access to logs; most work if you run it |
| Community | Organizations with shared concerns (mission, compliance, security requirements) | On or off premises; run by members, a third party or both | Common rules; incidents and evidence can concern several members |
| Public | The general public; the owner can be a business, a university or a government | On the provider's premises | Least visibility into the platform; contract and provider tools decide what you see |
| Hybrid | Two or more distinct clouds bound by technology that makes data and applications portable | Mixed | Two sets of logs, identities and procedures to correlate |

> **Exam trap.** A private cloud hosted and operated by a third party is still private. A data center plus a SaaS subscription that exchange nothing is not a hybrid cloud in the NIST sense: the clouds must be bound together. An isolated virtual network at a public provider is still public cloud.

**Multicloud**, the use of several providers, is a common word but not one of the four NIST models. For a SOC its effect is concrete: field names, time formats, severity scales and identity names differ from one provider to another, so normalization comes before correlation.

Choose the model from the constraint in the stem:

| Requirement | Model |
| --- | --- |
| Several hospitals must share a platform built for the same health rules | Community |
| Dedicated infrastructure, but no staff to run it | Private, operated by a third party: protect both perimeters and the link between them |
| Unpredictable peaks, no sensitive data, no hardware budget | Public |
| Sensitive database stays in the private cloud, web tier overflows to a provider at peak times | Hybrid (cloud bursting) |

<!-- section: characteristics | objectives: 1.9.1 -->
## What the cloud changes for the SOC

SP 800-145 lists five essential characteristics. Each one has an operational consequence.

| Characteristic | Consequence for monitoring and response |
| --- | --- |
| On-demand self-service | Anyone with the right permission creates assets in minutes: inventory must come from the provider's API, not from a yearly list |
| Broad network access | The management interface is reachable from networks: identity and MFA are the first control |
| Resource pooling | Shared hardware: you can't seize a disk or scan the provider's hosts; other tenants must stay confidential |
| Rapid elasticity | Hosts disappear on scale-in, with local logs and memory: export logs as they are written |
| Measured service | Usage and cost data can reveal abuse, such as computing in a region nobody uses |

The control plane is the main difference with a data center. A stolen API key can create servers, copy disks or stop logging without touching any operating system, so an endpoint agent sees nothing. Control plane logs are therefore the first source to collect.

<!-- section: responsibility | objectives: 1.10.1 -->
## Who does what on IaaS, PaaS and SaaS

| Layer | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Data and who may access it | Customer | Customer | Customer |
| Application code | Customer | Customer | Provider |
| Application settings and users | Customer | Customer | Customer, within the options offered |
| Runtime and middleware | Customer | Provider | Provider |
| Guest operating system | Customer | Provider | Provider |
| Virtual network rules | Customer, for the components it is given | Mostly provider, with the options offered | Provider |
| Hypervisor, storage, physical hosts | Provider | Provider | Provider |

From IaaS to SaaS, the customer controls less, sees less and patches less. Two things never move: responsibility for the **data** and for **who has access to it**. The exact line depends on the service, so read its documentation and contract: a managed database, a container platform and a function service are not split in the same place.

> **Exam trap.** On PaaS the provider patches the operating system, but **your** application's libraries are still yours. A vulnerable open-source package in the code you deploy will not be fixed by the provider.

SP 800-210 adds that access control considerations accumulate: those of IaaS also apply to PaaS, and both apply to SaaS. The emphasis changes: virtual machines, hypervisor and network for IaaS; data in memory at run time, isolation and APIs for PaaS; application data, privileges and tenants for SaaS.

<!-- section: visibility | objectives: 1.10.1 -->
## Compare the daily operations

| Operation | IaaS | PaaS |
| --- | --- | --- |
| Main log sources | Control plane, network flow, guest OS, endpoint agent, application | Control plane, platform logs offered by the provider, **application logs you write** |
| Endpoint agent | Yes, installed in the image | Usually impossible: no access to the OS |
| Vulnerability scan | OS, packages, exposed ports, configuration | Code, dependencies, service configuration |
| Patching | OS and applications: customer | Platform: provider; code and libraries: customer |
| Hardening | Image, OS baseline, security groups | Service settings, identities, public endpoints, secrets |
| Containment | Isolate the instance, block flows, remove its role | Remove a function, filter users or requests, revoke identities, or take the application offline |
| Evidence | Disk snapshot, memory, flow and OS logs | Logs, configuration history, deployed package, database copy |

SP 800-144 describes the same gap: PaaS consumers are often left with the events of their own application, SaaS consumers depend completely on the provider for event data, and IaaS consumers control more of the stack and its sources. That guide dates from 2011 and platforms now offer more logs, but the decision remains: **if nobody writes the event, nobody can investigate it**. On PaaS, authentication results, access to sensitive records and administrative actions must be logged by the application itself, and exported.

> **Exam tip.** If an answer proposes to install an agent or take a memory image on a PaaS service, it is normally wrong. Look for application logging, provider logs or a request to the provider.

<!-- section: read-cloud-logs | objectives: 1.10.1 -->
## Read the evidence: control plane and flow logs

An alert reports a new cloud user. The control plane record, in the AWS CloudTrail layout and shortened:

```json
{
  "userIdentity": {
    "type": "IAMUser",
    "arn": "arn:aws:iam::123456789012:user/deploy-ci",
    "userName": "deploy-ci",
    "sessionContext": { "attributes": { "mfaAuthenticated": "false" } }
  },
  "eventTime": "2026-12-03T02:17:28Z",
  "eventSource": "iam.amazonaws.com",
  "eventName": "CreateUser",
  "awsRegion": "us-east-1",
  "sourceIPAddress": "198.51.100.23",
  "requestParameters": { "userName": "svc-backup2" },
  "readOnly": false
}
```

- **Proves:** credentials of `deploy-ci` were used, without MFA, from `198.51.100.23` to create a user, and the request changed something (`readOnly` is false).
- **Does not prove:** who was behind the credentials, how they were obtained, or whether the new user has been used.
- **Next:** check whether this address and hour are normal for the pipeline, search every action of `deploy-ci` **and** of `svc-backup2` in all regions, then disable both credentials. Disabling only the first leaves the new user as persistence.

Flow logs answer another question: did traffic pass?

```text
2 123456789012 eni-0a1b2c3d4e5f67890 10.0.4.15 203.0.113.77 49822 443 6 41230 58720256 1796264400 1796264460 ACCEPT OK
2 123456789012 eni-0a1b2c3d4e5f67890 198.51.100.23 10.0.4.15 50111 22 6 6 360 1796264410 1796264470 REJECT OK
2 123456789012 eni-0a1b2c3d4e5f67890 - - - - - - - 1796264470 1796264530 - SKIPDATA
```

In the default format, the fields after the interface are source, destination, source port, destination port, protocol, packets, bytes, start, end, action and log status. The first line shows about 59 MB (58,720,256 bytes) sent to an outside host on port 443, accepted. It gives the volume, not the content: it could be a backup. A flow record names no identity and doesn't show whether a sign-in succeeded. The second shows a blocked SSH attempt. The third says that records were **skipped**: the absence of a flow in that minute is not proof that nothing happened. `NODATA`, by contrast, means that the interface had no traffic in the interval.

Control plane logs have limits too. By default, a CloudTrail trail records management events but not **data events**, such as the reading of an object in a bucket. Default retention can be short: the Azure activity log keeps events for 90 days, so export it if you need more.

<!-- section: respond | objectives: 1.10.1 -->
## Investigate and contain on IaaS

Collecting evidence from a cloud server follows an order, because elasticity works against you. The AWS technical guide on incident response gives this one for an instance; SP 800-86 instead collects volatile data, such as memory, before the disks:

1. Record its metadata: identifiers, addresses, image, attached rules, launch time.
2. Protect it: enable termination protection, keep its volumes after termination, tag it as under investigation. Termination protection doesn't stop Auto Scaling from terminating an instance.
3. Take a **disk snapshot**.
4. Acquire **memory**, which a snapshot does not contain.
5. Collect live artifacts only if disk or memory can't be acquired, or for a valid reason: it modifies the system.
6. Remove it from the scaling group and the load balancer, and reduce its permissions.
7. Isolate it, and block current **and** future connections.

Why step 6 matters: an instance that is isolated but still in its scaling group can fail a health check and be replaced, and the evidence is gone.

Containment takes three forms:

| Form | Means | Limit to know |
| --- | --- | --- |
| Source | Block an address or range | The attacker changes address |
| Technique and access | Remove permissions, deactivate keys, revoke temporary credentials | A long-term key and the sessions created from it are two separate things: treat both |
| Destination | Isolate the target by filtering, or stop it | A subnet rule hits every host of the subnet; a shutdown loses memory |

> **Exam trap.** On AWS, changing a security group does not immediately cut **tracked** connections that already exist; it only blocks new ones. If the stem says the attacker's session is still open after the change, that is why. A network ACL that blocks the traffic in either direction breaks existing connections, but it applies to the whole subnet: deny only the attacker's address.

On PaaS, SP 800-144 describes containment as reducing or removing the function that the attacker uses, for example by filtering certain users or features with a web application firewall, or taking the whole application offline. If the attacker uses a stolen account, disable it **and** end its open sessions; blocking addresses is weak, because they change. For a flaw in the platform itself, only the provider can act.

<!-- section: choose-and-prepare | objectives: 1.10.1 -->
## Choose the platform and prepare the provider

| Constraint | Better fit | Why |
| --- | --- | --- |
| Small team, standard web application, late OS patches | PaaS | The provider patches the platform |
| Kernel module, custom agent or full memory forensics required | IaaS | Access to the OS |
| Legacy application that needs an old OS | IaaS, isolated, with compensating controls | PaaS runtimes are chosen by the provider |
| Only an e-mail or CRM function is needed | SaaS | Little to operate; focus on identities, sharing and audit logs |

Moving from IaaS to PaaS removes patching work. It does not remove identity, data, code or logging, and it reduces what you can investigate alone.

Settle these points **before** signing, since contracts are hard to change during a crisis: which logs exist, for how long and in which format; how fast the provider notifies an incident; who may take a service offline; how evidence is preserved and handed over; where data is stored; the contact for an emergency. NIST SP 800-201 lists the forensic difficulties to expect, among them volatile data, time synchronization across sources, multi-tenant confidentiality and unclear jurisdiction. The CSA Cloud Controls Matrix (17 domains) helps to check who covers each control.

> **Exam tip.** "The provider is certified, so we have nothing to do" is always wrong. The certificate covers the provider's part of the line.

<!-- section: key-points -->
## Key points

- Deployment model = who it is provisioned for. Community is for shared concerns; hybrid needs clouds bound together; multicloud is not a NIST model.
- Elasticity destroys local evidence: export logs, inventory through the API, watch the control plane first.
- The customer always keeps data and access. OS patching is the customer's on IaaS, the provider's on PaaS; code and libraries stay with the customer on both.
- PaaS: no agent, no memory image; write and export application logs.
- Control plane logs show who changed what; flow logs show volume and verdict, not content or identity; `SKIPDATA` is a gap.
- IaaS evidence: metadata, protection, snapshot, memory, detach, isolate. Keys and existing sessions need separate treatment.
- Put log access, notification, evidence and authority in the contract.
