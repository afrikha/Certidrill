A cloud-native application is many small services that call each other through APIs, start and stop at any time, and may run in several places. The perimeter firewall sees the customer's request enter; it doesn't see the thirty internal calls that follow. This chapter chooses the segmentation for that inside: which layer decides, on which identity, and what is still missing afterwards. Chapter 25 covers the isolation of the containers themselves, chapter 26 serverless functions, chapter 111 the enforcement with eBPF and on hosts, chapter 16 the links between sites.

<!-- section: why-addresses-fail | objectives: 2.2.1 -->
## Why address-based segments aren't enough

In a traditional design, the web, application and database tiers have their own subnets, and a firewall between them enforces rules on addresses and ports. Microservices break three assumptions:

- **An address no longer identifies a service.** Instances are created, moved and deleted, and addresses are reused.
- **A port no longer identifies an application.** Most services speak HTTP, often on the same port. "Allow 443" allows reading a price and deleting an order.
- **The network path no longer passes the firewall.** Two services on the same node or subnet talk directly.

Microsegmentation reduces the segment to one workload or service, so that a compromised service reaches only what it needs. The policy must therefore follow the **identity** of the service, not its location.

> **Exam trap.** A subnet or a namespace for each application is a way to group and name, not by itself a barrier between the services inside it. If the stem says "one compromised service must not reach the others", look for a policy between services.

<!-- section: policy-tiers | objectives: 2.2.1 -->
## Four tiers of policy

[NIST SP 800-207A](https://csrc.nist.gov/pubs/sp/800/207/a/final) recommends **combining** network and identity policies. Purely network-based rules change too often; purely identity-based rules don't cover every case, such as compliance texts that still ask for network controls.

| Tier | Example | Meets | Doesn't protect |
| --- | --- | --- | --- |
| **Coarse network** | Firewall: only the ingress gateway is reachable from outside | North-south control, network evidence for auditors | Calls between services |
| **Fine network** (microsegmentation) | Only workloads labeled `cart` open port 8443 on `payment` | Limits lateral movement, for any protocol, without changing the application | What is asked: every method and path on the allowed port |
| **Service identity** | The service `cart`, proved by its certificate, may call `POST /charges` on `payment` | Authorization on verified identity, encryption, per request | The rights of the end user; systems outside the mesh |
| **Application** | Customer 17 may read only the orders of customer 17 | Business rules | It must be written in each service |

The first tier can stay stable while the upper ones change with each release. A design with only one tier usually fails a stated requirement.

Labels deserve attention. In the fine network tier, the label **is** the identity. Whoever can change labels can change access, so control who deploys and reviews them (chapter 44).

In the service identity tier, give **each service its own identity**. Common platforms issue one per namespace by default, notes [NIST SP 800-204A](https://csrc.nist.gov/pubs/sp/800/204/a/final): all the services of the namespace then look the same, and no identity rule can separate them.

<!-- section: gateway-and-mesh | objectives: 2.2.1 -->
## API gateway and service mesh

| | API gateway | Service mesh |
| --- | --- | --- |
| Main traffic | **North-south**: clients to services. It can also control the east-west calls that cross it | **East-west**: service to service |
| Typical functions | Single entry point, authentication of clients, rate limits, routing | Mutual TLS, authorization between services, retries, circuit breaking, telemetry |
| Enforcement point | The gateway | A proxy beside or near each service |
| If it is alone | A caller inside the network can avoid it | Clients on the internet still need an entry point with authentication and limits |

They complement each other. [NIST SP 800-204](https://csrc.nist.gov/pubs/sp/800/204/final) warns about the design in which the gateway authenticates for all services: any component placed on the network can connect to the services directly, without identity. The countermeasure is mutual authentication between services, so that each one refuses a caller that isn't expected.

**Mutual TLS proves who calls and encrypts the call. It doesn't say what the caller may do.** Without an authorization policy, every service with a valid certificate can call every other one.

> **Exam trap.** "All services use mutual TLS, so they are segmented" is incomplete. The next step is a default refusal, then rules that name the caller, the method and the path.

**The user's rights remain.** The mesh sees that `cart` calls `orders`. It doesn't know whether order 8812 belongs to the customer who asks. This check on the object belongs to the service, or to an authorization service called for each request, with the user's identity carried in a short-lived token that each service validates. The [OWASP API Security Top 10](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/) puts the missing object check in first place.

<!-- section: mesh-models | objectives: 2.2.1 -->
## Which mesh model

[NIST SP 800-233](https://csrc.nist.gov/pubs/sp/800/233/final) compares where the proxies stand. L4 functions handle connections, encryption and service identity; L7 functions read requests.

| Model | Strength | Weakness | NIST's advice |
| --- | --- | --- | --- |
| **Sidecar**: one L4 and L7 proxy per instance | Best isolation: a compromised proxy affects one instance | More resources and proxies to update | Highly critical applications |
| **Shared L4 per node, L7 per service** | Fewer resources; L7 only where needed | A shared L4 proxy serves all the workloads of the node | Medium risk, also low risk |
| **Shared L4 and L7 per node** | Few proxies | A flaw in the shared L7 code touches every service of the node | Low risk, when L7 rules aren't needed |
| **In the application's library** | No separate proxy | Code and libraries must support it; each team updates them | Usable for medium and low risk |

Models can be mixed: sidecars for payments, a shared L4 layer for the catalog.

A mesh isn't always the answer. If the requirement is only "service A may open a connection to service B", with several protocols and a small team, network policies on workload labels meet it at a lower cost.

<!-- section: egress-and-sites | objectives: 2.2.1 -->
## Outbound calls, older systems and several clouds

**Egress.** A compromised service often needs an outbound path to load tools or send data. NIST recommends refusing access outside the mesh by default, declaring the outside resources in the mesh like services, and allowing named destinations only, through an **egress gateway**. The gateway also gives the outside firewall one stable source address, which older rules need. Combine it with a network rule that blocks direct exits; otherwise a workload that ignores the proxy goes around it.

**Systems outside the mesh.** A database on a virtual machine or a mainframe can't always present a mesh identity. Reach it through a gateway, and add a network or host firewall that accepts only that gateway. A mesh policy then says which service may use this destination.

**Several clouds.** Cloud security groups differ between providers and don't know the services of the others. An identity policy moves with the application. It needs a common naming scheme and a trust root that all sites accept. Keep simple network rules between the gateways of each site.

<!-- section: decision-table | objectives: 2.2.1 -->
## Decision table

| Requirement in the stem | Choice | Why not the neighbor |
| --- | --- | --- |
| Only some services may open a connection to the database, any protocol | Network policy on workload labels | An API gateway sees only the API calls that cross it |
| Same port, but reading is allowed and deleting refused | L7 rule on method and path | A port rule can't tell them apart |
| Prove the identity of both services and encrypt | Mutual TLS, usually by a mesh | Labels aren't a cryptographic proof |
| Customers authenticate once and are limited in rate | API gateway | A mesh is made for internal calls |
| A customer must not read another customer's order | Check in the service | Gateway and mesh don't know the owner |
| One label policy for physical servers, virtual machines and containers | Agents on the workloads, such as Cisco Secure Workload | A mesh covers only services that joined it |

<!-- section: rollout-and-failure | objectives: 2.2.1 -->
## Introduction and failure modes

Introduce segmentation in this order:

1. **Observe** the calls between services, for long enough to include rare jobs.
2. **Validate** the map with the teams.
3. **Give identities** and encrypt, accepting the old way during the transition.
4. **Write policies as code**, tested in the pipeline.
5. **Monitor** what would be refused, then enforce, starting with the most sensitive service.
6. **Refuse by default**, and refuse unauthenticated calls.

| Failure | Effect | Design answer |
| --- | --- | --- |
| The mesh control plane stops | Policies and certificates can no longer be renewed or changed | Highly available control plane, [one for each cluster](https://csrc.nist.gov/pubs/sp/800/207/a/final), with a central layer for the common policies |
| The certificate authority of the mesh is stolen | False identities | Root in the company's own key infrastructure, a separate intermediate certificate for each domain, restricted signing keys |
| The external authorization service doesn't answer | Open access or refused calls | Refuse protected operations; run several instances |
| Tokens are checked locally only | A revoked token works until it expires | Short lifetime, or an online check for sensitive actions |
| A transition mode is never closed | Clear, anonymous calls are still accepted | End date and a report of remaining callers |

<!-- section: worked-example | objectives: 2.2.1 -->
## Worked example: an online travel agency

**Requirements.**

- **R1.** If the `reviews` service is compromised, it can't call `payment`.
- **R2.** `cart` may create a charge in `payment`, but may not issue a refund, which uses the same port.
- **R3.** Calls between services are encrypted and both ends are authenticated, in two clouds, with the same policy.
- **R4.** Developers don't change the code of the forty services.
- **R5.** Only `payment` calls the bank, and the bank accepts one source address.

```text
from          to         operation         decision
cart          payment    POST /charges     allow
support       payment    POST /refunds     allow
payment       bank       through egress    allow
any           any        any               deny
```

| Option | Result |
| --- | --- |
| A. One subnet per service and a firewall between subnets | Charge and refund use the same port: **fails R2**. Rules follow addresses that change and differ in each cloud: **fails R3** |
| B. API gateway with authentication for all customers | Internal calls don't cross it: **fails R1 and R3** |
| C. Standard Kubernetes network policies on labels, default deny | R1 is met. They don't read the method or the path: **fails R2**. No authentication by certificate: **fails R3** |
| D. Mutual TLS and authorization written in each service | R1 to R3 can be met. **Fails R4** |
| **E. Service mesh with a common trust root, default deny, rules on method and path, egress gateway, plus network rules that close direct paths** | **Meets the five** |

**Choice: E.** Sidecars protect `payment` and `support`, where isolation matters most. The gateway for customers stays in front, for authentication and limits.

**What remains open.** The mesh accepts a charge sent by a compromised `cart`: limits on amounts and alerts belong to `payment`. The mesh doesn't check whether a customer owns a booking. Attacks inside a container, such as a new process, need runtime protection (chapter 25).

<!-- section: key-points -->
## Key points

- Microservices need a policy on service identity; addresses and ports no longer say who calls or what is asked.
- Combine tiers: stable network rules, microsegmentation, service identity, and business checks in the application.
- API gateway for north-south, mesh for east-west. A gateway alone leaves the internal path open.
- One identity for each service. Mutual TLS authenticates and encrypts; an authorization policy with default deny segments.
- Standard network policies stop at address, label and port. Method and path need L7 rules.
- Sidecars for critical services, shared proxies where only L4 is needed.
- Outbound calls through an egress gateway, with the direct exits closed.
- Observe, validate, monitor, enforce. Close the transition mode.
