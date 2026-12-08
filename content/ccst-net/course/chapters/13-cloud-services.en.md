An application can run on servers in the company's own building (on premises) or in a provider's data centers (the cloud), and users can reach it from the office or from home. For a network technician, the choice decides where the traffic goes, which link becomes critical and who fixes what. The exam asks you to compare cloud and on-premises services, to recognize the public, private and hybrid deployment models and the SaaS, PaaS and IaaS service models, and to know what remote and hybrid work need from the network.

<!-- section: on-premises-vs-cloud | objectives: 1.4.1 -->
## On premises versus cloud

| | On premises | Cloud |
| --- | --- | --- |
| Where the servers are | In the organization's building or its own data center | In a provider's data centers |
| Who buys and maintains the hardware | The organization | The provider |
| Costs | Purchase up front (capital expense), then upkeep | Pay for what you use (operating expense) |
| Capacity | Fixed by the hardware bought; adding more takes weeks | Added or removed in minutes |
| How users reach the application | Over the LAN, or a VPN from outside | Over the internet (or a private WAN link to the provider) |
| What fails if the internet link is down | Remote users only | Every user of the application, including those in the office |
| Control over data location and settings | Complete | Shared with the provider, by contract |

NIST defines cloud computing (SP 800-145) as on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned and released. It lists **five essential characteristics**:

| Characteristic | Meaning |
| --- | --- |
| On-demand self-service | The customer provisions servers or storage without asking a person at the provider |
| Broad network access | Services are reached over the network from phones, tablets, laptops and workstations |
| Resource pooling | The provider's resources serve many customers (multi-tenant) |
| Rapid elasticity | Capacity grows and shrinks quickly with demand |
| Measured service | Use is metered, which allows pay-per-use billing |

> **Exam trap.** "On premises" is about **where** the servers are and **who owns** them, not about the technology. A server farm in the company's basement that runs virtual machines is still on premises.

<!-- section: deployment-models | objectives: 1.4.1 -->
## Public, private and hybrid clouds

| Model | Definition (NIST) | Typical reason |
| --- | --- | --- |
| **Public cloud** | Infrastructure for open use by the general public, on the provider's premises | No hardware to buy, fast start, variable workloads |
| **Private cloud** | Infrastructure for the exclusive use of one organization; on or off premises, run by the organization or a third party | Regulations, data that must stay under the organization's control |
| **Hybrid cloud** | Two or more distinct clouds (for example private and public) bound together so that data and applications can move between them | Keep sensitive data in the private cloud and use the public cloud for the rest or for peaks |

NIST also defines a **community cloud**, shared by organizations with common concerns (for example several hospitals with the same compliance rules). Using several public cloud providers side by side, without binding them together, is usually called **multicloud** (NIST does not define this term).

| Requirement | Model |
| --- | --- |
| "A start-up wants web servers tomorrow without buying hardware" | Public |
| "Patient records must stay in infrastructure used only by the hospital" | Private |
| "Keep the customer database in our own data center and run the website in a provider's cloud" | Hybrid |

> **Exam trap.** A private cloud is defined by **exclusive use**, not by its location: it can be hosted by a third party. A hybrid cloud is two or more distinct clouds (private, community or public) **bound together** so that data and applications can move between them; two public providers used separately, not linked, are multicloud.

<!-- section: service-models | objectives: 1.4.1 -->
## SaaS, PaaS and IaaS

The service model says what the provider manages and what is left to the customer.

| Layer | On premises | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Data, users and access | Customer | Customer | Customer | Customer |
| Application | Customer | Customer | Customer | Provider |
| Runtime and middleware | Customer | Customer | Provider | Provider |
| Operating system | Customer | Customer | Provider | Provider |
| Virtualization, servers, storage, network hardware | Customer | Provider | Provider | Provider |
| Building, power, cooling | Customer | Provider | Provider | Provider |

- **IaaS** (infrastructure as a service): you rent virtual machines, storage and networks and install what you want, including the operating system. You patch the OS. Examples: Amazon EC2, Azure Virtual Machines, Google Compute Engine.
- **PaaS** (platform as a service): you deploy your own application code on a platform the provider runs; no OS to manage. Examples: Azure App Service, Google App Engine.
- **SaaS** (software as a service): you use a finished application, usually in a browser or an app; at most you change user settings. Examples: Webex, Microsoft 365, web-based email. The **Cisco Meraki dashboard**, which manages Meraki access points, switches and security appliances from the cloud, is a network management service delivered this way.

| Requirement | Model |
| --- | --- |
| "Give 50 employees email and video meetings next week, with no servers to manage" | SaaS |
| "Developers want to deploy their web application without patching servers" | PaaS |
| "Move an existing server, with its specific operating system settings, to a provider" | IaaS |

> **Exam trap.** The customer is always responsible for its **data and user accounts**, even in SaaS. And a virtual machine in the cloud is IaaS even if it only runs one application: whoever manages the operating system is doing IaaS.

<!-- section: network-impact | objectives: 1.4.1 -->
## What the cloud changes for the network

- **The internet connection becomes critical.** When the applications are in the cloud, an internet outage stops the office. Sites often have two internet links from different providers.
- **Bandwidth and latency to the provider matter.** Many users of SaaS applications and video meetings share the same internet link; a slow or congested link looks like "the application is slow".
- **DNS and HTTPS everywhere.** Cloud services are reached by name over HTTPS (TCP 443); a DNS problem makes every cloud application look down.
- **Firewall rules** must allow the provider's addresses and ports, and a ping that fails does not prove that a cloud service is down (providers often block ICMP).
- **Cloud-managed networking.** With Cisco Meraki, the devices send only **management data** to the Meraki cloud; **user traffic does not flow through the cloud** but goes directly to its destination on the LAN or WAN. If a device loses its connection to the cloud, it keeps running with its **last known configuration** until the connection is restored; the most common cause is a local internet outage.

> **Exam tip.** For a symptom that hits every cloud application at once while local file shares and printers still work, check the internet link and DNS before the applications themselves.

<!-- section: remote-hybrid-work | objectives: 1.4.1 -->
## Remote work and hybrid work

**Remote work** means employees work away from the office, usually from home; **hybrid work** means they split their time between the office and remote locations. Both depend on the same building blocks:

| Need | How it is met | What the technician checks |
| --- | --- | --- |
| Internet access | The employee's home broadband, mobile hotspot or public Wi-Fi | Signal and speed at home (speed test), the home router |
| Access to internal applications | A **remote-access VPN** client, such as Cisco Secure Client, builds an encrypted tunnel from the laptop to the company | Is the VPN connected? Are credentials and MFA accepted? |
| Access to SaaS applications | Directly over the internet, no VPN needed | DNS, browser, the provider's status |
| Meetings and calls | Collaboration SaaS (Webex, for example) | Latency, jitter and packet loss more than bandwidth |
| Security | Multifactor authentication, device encryption, protected home Wi-Fi | That the device is up to date and compliant |

- A **site-to-site VPN** joins two networks (a branch and headquarters) through their routers or firewalls; a **remote-access VPN** joins one user's device to the company network.
- With a **full tunnel**, all the laptop's traffic goes through the VPN to the company; with a **split tunnel**, only traffic for company networks uses the tunnel, and internet and SaaS traffic leaves directly from home.
- Cloud and SaaS applications make hybrid work easier: they are reachable the same way from the office and from home.

> **Exam trap.** **Hybrid work** (office plus home) has nothing to do with a **hybrid cloud** (private plus public cloud). Read which word follows "hybrid".

<!-- section: key-points -->
## Key points

- On premises: your building, your hardware, up-front cost, full control. Cloud: a provider's data centers, pay per use, elastic, reached over the internet.
- NIST's five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- Public (open to everyone), private (one organization only, wherever hosted), hybrid (distinct clouds bound together, typically private and public); community and multicloud also exist.
- IaaS: you manage the OS and up. PaaS: you bring code and data. SaaS: you only use the application; data and accounts always stay yours.
- Cloud services make the internet link, DNS and HTTPS critical; Meraki sends only management data to the cloud and keeps running on its last configuration if the cloud is unreachable.
- Remote and hybrid work rely on home internet, a remote-access VPN for internal applications, SaaS for the rest, and MFA.
