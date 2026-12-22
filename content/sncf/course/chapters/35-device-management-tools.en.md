Three tools can manage a Threat Defense device: **Security Cloud Control Firewall Management** in the cloud, **Secure Firewall Device Manager** on the device itself, and **Secure Firewall Management Center** on your own infrastructure. Topic 3.5 asks you to **describe** them, so items give a company, a number of firewalls and one or two constraints, and ask for the right tool or for the consequence of changing it. Sizing, virtual platforms and event storage options are in the chapter on virtual appliances and cloud management; here the subject is what each tool is, what it can do, and what happens when you switch.

<!-- section: comparison | objectives: 3.5.1, 3.5.2, 3.5.3 -->
## The three tools at a glance

| | Security Cloud Control Firewall Management | Device Manager | Management Center |
| --- | --- | --- | --- |
| Runs | In Cisco's cloud, as a service | On the Threat Defense device | On an appliance or virtual machine that you maintain |
| Manages | Many devices, of several types | The device it runs on (or its failover pair) | Many Threat Defense devices |
| Feature level for Threat Defense | Same look, behavior and API as the Management Center, through its cloud-delivered version | Simplified; some features are missing | The complete feature set |
| Who updates the manager | Cisco | You, with the device software | You |
| Event analysis | In the cloud with a Security Analytics and Logging subscription, or in an on-premises product | Monitoring of this device; syslog for the rest | Dashboards, reports, event workflows, correlation, network map |
| Typical user | Distributed company without a management data center | Small or midsize network with one or a few firewalls | Company with many devices and advanced policies |

One rule applies to all three: **a device has one configuration manager at a time**. You cannot edit a rule in Device Manager on a device that a Management Center manages, nor correct it from the CLI. The Management Center "owns" the configuration; the CLI remains for initial setup and troubleshooting.

> **Exam trap.** "Use Device Manager for daily changes and the Management Center for reports" is impossible. The only arrangement with two managers is a **cloud-delivered** Management Center for configuration with an on-premises Management Center for **analytics only**, which cannot change policies or upgrade the devices.

<!-- section: security-cloud-control | objectives: 3.5.1 -->
## Security Cloud Control Firewall Management

Keep two names apart:

- **Security Cloud Control Firewall Management** is the cloud application for managing firewalls. Cisco's documentation calls it "a cloud-based security policy manager that simplifies and unifies policy across your Cisco firewalls and other devices", and says that it was formerly Cisco Defense Orchestrator.
- The **cloud-delivered Firewall Management Center** is the service that you enable **inside** it to manage Threat Defense devices. The exam topic gives this name as the former name of the whole tool, so expect both names for the same answer.

What it adds compared with an on-premises manager:

| Capability | Detail |
| --- | --- |
| Several device types in one inventory | Threat Defense, ASA, on-premises Management Centers, Cisco IOS devices, Meraki MX, AWS VPC and others |
| Shared objects | Objects can be created once and used across devices and policies |
| Change log | Records the changes made in Security Cloud Control and lets you compare and export them; **changes made in the cloud-delivered Management Center are not in it** |
| Conflict detection | Finds changes made outside Security Cloud Control, for example in the CLI of an ASA: accept them to update the copy in the cloud, or reject them |
| No manager to operate | Cisco introduces new versions; you maintain only the devices |
| Assistance | Cisco AI Assistant for questions about policies and troubleshooting; policy analysis and optimization |

For Threat Defense, administrators work in the cloud-delivered Management Center: access control, NAT, VPN, intrusion and file policies are configured as in the on-premises product, and Packet Tracer and packet capture are available. Differences to remember:

- **Events** are not stored in the manager itself. The unified events view needs a valid Security Analytics and Logging subscription; a 90-day trial starts when the service is enabled.
- **Licenses**: the cloud-delivered manager is included in the base subscription of Security Cloud Control, which also needs an entitlement for each device; the devices keep their feature licenses. The manager starts with a **90-day evaluation**. When it ends, deployments are blocked until the manager is registered with Cisco Smart Software Manager. Encryption-dependent features such as remote access VPN stay disabled until this registration.
- **Device software**: version 7.1 is not supported.
- **Connectivity**: devices must reach the cloud, which excludes isolated networks.

**An on-premises Management Center can be onboarded too.** Its devices then appear in the same inventory, network objects can be shared, and you can open its interface from the cloud. This does **not** move the devices or their policies: the on-premises Management Center remains the manager. Moving devices is a separate **migration**, which keeps most policies.

> **Exam trap.** Onboarding a Management Center gives cloud visibility; migrating its devices changes their manager. "Keep the on-premises manager but see all sites, ASA included, in one place" is onboarding.

<!-- section: device-manager | objectives: 3.5.2 -->
## Secure Firewall Device Manager

Device Manager is a web interface included in the Threat Defense software. You open `https://` followed by the management address (or the inside address on most models), complete the setup wizard, and configure this device. Cisco describes it as designed for networks "that include a single device or just a few". There is no server to install.

It covers the common needs: interfaces, static and dynamic routing, NAT, access control with applications and URLs, Security Intelligence, intrusion and file policies, TLS decryption, identity policies, site-to-site and remote access VPN, and an active/standby failover pair. Changes wait until you **deploy** them, as in the Management Center.

Operation points that explain many symptoms:

- The setup wizard creates a rule that **trusts** all traffic from the inside zone to the outside zone: change it to Allow to inspect this traffic.
- Connection logging is **off by default**. Without it, the dashboards and the connection events stay empty.
- In a failover pair, the configuration is synchronized, but events and dashboard data are not.
- A backup can be restored only on the same model with the same software version and build, outside a failover pair.

Its limits decide most items:

| Requirement | Device Manager |
| --- | --- |
| Transparent firewall mode | Not supported: **routed mode only** |
| Several bridge groups | Only one bridge group |
| Passive interfaces | Supported, but not ERSPAN |
| Common policy for many devices | No: each device is configured separately |
| Dashboards, reports and correlation across devices | No: use a Management Center |
| Feature missing from the interface | Smart CLI or FlexConfig templates, or the device's REST API |

**Automation.** Device Manager is itself built on the **Threat Defense REST API** of the device, so scripts can configure the same settings and some that the interface does not show. Do not manage the same feature with both: an edit in the interface can remove settings that only the API knows. When a Management Center manages the device, this API cannot be used; automate with the **Management Center REST API** instead.

> **Exam tip.** Look for the words that exclude Device Manager: transparent mode, "the same policy on 40 branches", central reports, correlation. Look for the words that select it: one site, one firewall, no server, no cloud.

<!-- section: management-center | objectives: 3.5.3 -->
## Secure Firewall Management Center

The Management Center is a web-based, **multidevice** manager on its own appliance or virtual machine. It combines two roles: it configures the devices, and it stores and analyzes their events. It is the reference tool of this exam. What it offers beyond Device Manager:

- **Shared policies**: one access control, intrusion or platform settings policy assigned to many devices, with object overrides for local values.
- **Domains**: a multidomain deployment separates devices, configurations and events for different teams or customers. A user can have different roles in different domains. Each device belongs to one **leaf domain** (a domain without subdomains), which has its own network map.
- **Analysis**: dashboards, Context Explorer, unified events, reports, network map, correlation policies, health monitoring.
- **All deployment types**: transparent mode, inline sets, clusters and failover pairs.
- **Integrations**: ISE and pxGrid, Threat Intelligence Director, Secure Endpoint, remediation modules.
- **Redundancy**: two Management Centers can form an active/standby pair.

The cost is operation: you install, back up, upgrade and size it, and it must be at a version that can manage the software of its devices. If it is unavailable, the devices keep enforcing the last deployed policy, but you cannot deploy changes.

> **Exam trap.** A change saved in the Management Center has no effect until it is **deployed**. This is true for the cloud-delivered version and for Device Manager too: none of the three tools changes a device at the moment you click Save.

<!-- section: switching | objectives: 3.5.1, 3.5.2, 3.5.3 -->
## Changing the manager

| Change | What is kept | What is lost |
| --- | --- | --- |
| Device Manager to Management Center or Security Cloud Control, started in Device Manager | Interface configuration, Management interface and manager access settings | Other settings, such as the access control policy and security zones |
| Management Center or Security Cloud Control to Device Manager | Management IP address and hostname | **The rest of the configuration**: the device returns to the default configuration |
| On-premises to cloud-delivered Management Center, by migration | Most policies and objects | Correlation, Threat Intelligence Director, ISE, users and domains, scheduled deployments, SNMP and email alerts, custom application detectors |

A migration has an evaluation period of **14 days** to commit or revert it. Without a decision, it is committed automatically and can no longer be reverted.

Before leaving Device Manager, **break the failover pair** from the active unit (the standby unit loses its interface configuration) and unregister the device from Cisco Smart Software Manager; otherwise its licenses stay assigned to the old registration. Then enter the address of the new manager, a **registration key** and, when required, a **NAT ID**, and add the device in the manager with the same values. Several devices can share a registration key, but each needs its **own NAT ID**. It is required when one side has no reachable address for the other or when a data interface is used for management, and Cisco recommends it always. At least one side must have an address that the other can reach.

To return to Device Manager, delete the device in its manager, then use the device CLI:

```text
> show managers
> configure manager delete
> configure manager local
```

If several managers are defined, `configure manager delete` needs the UUID that `show managers` displays. There is no direct step from remote to local management: the old manager must be deleted first.

> **Exam trap.** Switching to a Management Center does not import the rules made in Device Manager. Plan to create or assign an access control policy before production traffic depends on the device.

<!-- section: choose | objectives: 3.5.1, 3.5.2, 3.5.3 -->
## Requirement to answer

| Requirement | Tool |
| --- | --- |
| One firewall in a small office, no server, no cloud subscription | Device Manager |
| 60 branches, no staff to upgrade a management server | Security Cloud Control with the cloud-delivered Management Center |
| ASA and Threat Defense devices in one inventory | Security Cloud Control Firewall Management |
| Isolated network without internet access, many devices | Management Center |
| A service provider that separates customers in one manager | Management Center with domains |
| Configuration from the cloud, event analysis on the existing server | Cloud-delivered Management Center plus an analytics-only Management Center |
| One device in transparent mode | Management Center, on premises or cloud-delivered; not Device Manager |
| Automate a single, locally managed device | Threat Defense REST API |

When two tools fit, read the constraint that remains. "Many devices" excludes Device Manager. "Nobody to maintain the manager" excludes the on-premises Management Center. "No data may leave the site" excludes the cloud.

<!-- section: key-points -->
## Key points

- One configuration manager per device; an analytics-only Management Center is the only second manager, and it changes nothing.
- Security Cloud Control Firewall Management: cloud service for several device types; the cloud-delivered Management Center inside it manages Threat Defense, with Cisco updating it.
- Device Manager: on the device, simplified, routed mode only, one bridge group, for one or a few firewalls.
- Management Center: multidevice, complete features, domains, reports and correlation, but you operate it.
- Going to a Management Center keeps interfaces, not policies. Going back to Device Manager resets the configuration, except the management address and hostname.
- The Threat Defense REST API works with local management; with a Management Center, use the Management Center REST API.
