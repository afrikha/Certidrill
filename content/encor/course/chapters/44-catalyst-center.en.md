Cisco Catalyst Center (formerly Cisco DNA Center) is Cisco's controller for enterprise campus and branch networks. Instead of configuring and checking devices one by one at the CLI, an administrator describes the network once (sites, settings, images, policies), lets the controller push the configuration, and reads health scores and issues computed from telemetry. ENCOR asks you to describe how Catalyst Center applies configuration, monitors and manages the network, with **traditional** workflows (design, provision, policy, assurance) and **AI-powered** ones (AI Network Analytics, the Machine Reasoning Engine, AI Endpoint Analytics and the AI Assistant).

<!-- section: controller-model | objectives: 4.5.1 -->
## Catalyst Center as a network controller

Catalyst Center sits between the operators and the devices. Operators use its GUI or its northbound REST API (the Intent API, documented on Cisco DevNet); Catalyst Center talks southbound to the routers, switches and wireless controllers with the protocols and credentials they already support.

| Direction | What travels | Examples |
| --- | --- | --- |
| Northbound | Intent from people and applications | Web GUI over HTTPS, REST Intent API |
| Southbound, configuration | Configuration pushed to devices | CLI over SSH (the discovery credentials), NETCONF where needed, image transfer |
| Southbound, telemetry | Data used by Assurance | SNMP, syslog and SNMP traps sent to Catalyst Center, NetFlow for application telemetry, data collected with streaming technologies |

| Box-by-box management | Catalyst Center |
| --- | --- |
| Settings typed on each device, drift between devices | Settings defined once per site in Design and provisioned to every device of the site |
| Images copied and upgraded manually | Software Image Management: standard images, readiness prechecks, scheduled upgrades, postchecks |
| New device configured from the console | Plug and Play: the device contacts the controller and is onboarded with a day-0 template |
| Problems found when users complain | Assurance: health scores, correlated issues with suggested actions |
| CLI knowledge in people's heads | AI features: machine-learned baselines, a knowledge base of troubleshooting workflows, a conversational assistant |

> **Exam trap.** Catalyst Center does not replace the device control plane: OSPF, BGP and spanning tree still run on the routers and switches. The controller configures them and analyses the data they send; it is not in the forwarding path.

<!-- section: traditional-configuration | objectives: 4.5.1 -->
## Traditional workflows: design, discover, provision and policy

The main menu follows the life of a network: **Design**, **Policy**, **Provision**, **Assurance**, plus Workflows, Tools, Platform and System.

**Design.** The network hierarchy is built from sites: **Global** at the root, **areas** (geographic regions with no address), **buildings** (with an address or coordinates) and **floors** (with optional floor maps, used mainly for wireless). Network settings are defined at Global and inherited by every site; a site can override them.

| Design element | Content |
| --- | --- |
| Network settings: servers | AAA (Cisco ISE or another AAA server; RADIUS or TACACS for network device authentication, RADIUS only for clients), DHCP, DNS, NTP, time zone, message of the day |
| Device credentials | CLI, SNMPv2c or SNMPv3, HTTP(S) and NETCONF values used to manage devices |
| IP address pools | Address ranges managed globally and reserved per site |
| Telemetry | Syslog and SNMP trap destinations (Catalyst Center itself or external servers), NetFlow collector, wired client data collection |
| Image repository | Software images; an image designated **standard** (some pages still say golden) is the validated version for a device family or role |
| Network profiles | Per device type, attach templates and settings to a group of sites |

**Discovery and inventory.** Existing devices are found with CDP, LLDP, an IP address range or a CIDR prefix, using the CLI and SNMP credentials; they then appear in Provision > Inventory, where they are assigned to sites. Hosts are discovered through the devices they connect to.

**Provision.**

| Tool | What it does |
| --- | --- |
| Plug and Play (PnP) | Zero-touch day-0: a new device contacts Catalyst Center (planned in advance, or listed as unclaimed), then gets its site, image and onboarding template |
| Onboarding (day-0) templates | Initial configuration applied during PnP; no variable binding to system variables |
| Day-N templates | CLI templates written in Velocity or Jinja, with variables, attached to network profiles and pushed to inventory devices over SSH; a failing line stops the rest of the template |
| Software Image Management (SWIM) | Readiness prechecks (management status, disk space), distribution, activation, postchecks (CPU, routes) |
| Provision a LAN underlay (LAN Automation) | Discovers and configures new devices below one or more seed devices to build the underlay |
| Compliance | Compares devices with the intent: configuration (including startup vs running), hardware and software (standard image, end of life), vulnerability (security advisories) |

**Policy.** Group-based access control (access contracts that define which traffic may pass from a source security group to a destination security group), IP-based and URL-based access control, application policies (application sets marked business-relevant, default or business-irrelevant, with marking, queuing and dropping based on RFC 4594) and traffic-copy policies are designed once and pushed to the devices that enforce them.

> **Exam tip.** "Deploy 200 new access switches with a consistent baseline and no console cable" points to Plug and Play with an onboarding template and a standard image. "Change the NTP server on every device of one region" points to the site's network settings, not to a CLI template.

<!-- section: assurance-monitoring | objectives: 4.5.1 -->
## Traditional monitoring and management with Assurance

Assurance collects telemetry in real time, correlates it and presents **health scores**, **issues** and troubleshooting tools for devices, clients, applications and SD-Access fabrics.

| Health score | How it is computed |
| --- | --- |
| Individual device | Lowest of its KPI scores: `MIN(System Health, Data Plane Connectivity, Control Plane Connectivity)`, on a 1 to 10 scale |
| Device category (Access, Distribution, Core, Router, Wireless) | Percentage of devices of the category with a score of 8 to 10, devices in maintenance mode excluded |
| Network | Percentage of all devices with a score of 8 to 10, devices in maintenance mode excluded, recalculated every 5 minutes |

The KPIs depend on the device type: for a switch, CPU and memory utilization (system health) and link errors and link status (data plane), for example.

**Issues** correlate several KPIs and events into one problem with its impact, root cause and suggested actions. Each issue has a priority, which an administrator can change in the issue settings (the window opens on the Global Profile tab):

| Priority | Meaning |
| --- | --- |
| P1 | Critical, needs immediate attention, can have a wider impact on network operations |
| P2 | Major, can potentially impact multiple devices or clients |
| P3 | Minor, localized or minimal impact |
| P4 | Warning, not an immediate problem, but addressing it can optimize network performance |

Some issues resolve automatically when the condition disappears (device unreachable, interface down, fan or power failure); others, such as an interface flapping or a device reboot, auto-resolve 24 hours after their last occurrence. Other tools: **Path Trace** computes and draws the path between two hosts or Layer 3 interfaces from the topology and routing data the controller collected; event views list device and endpoint events; dashboards can be customized.

> **Exam trap.** A network health score of 90 % does not mean the average device scores 9: it means 90 % of the devices have a score of 8 or more.

<!-- section: ai-powered-workflows | objectives: 4.5.1 -->
## AI-powered workflows

| Feature | What it does | How it works |
| --- | --- | --- |
| Cisco AI Network Analytics | AI-driven baselining and anomaly detection, trends and insights, comparisons with peer networks and across sites | Network event data is de-identified in Catalyst Center and sent over an encrypted channel to a Cisco cloud platform where machine learning models run |
| Machine Reasoning Engine (MRE) | Automated root cause analysis and corrective actions for wired client, Layer 2 loop and PoE issues; workflows in **Tools > Network Reasoner** (for example CPU utilization, SD-Access readiness checks) | An inference engine using a cloud-hosted knowledge base built by Cisco experts; requires the Machine Reasoning package |
| AI Endpoint Analytics | Identifies and groups endpoints (profiling labels, custom rules, trust scores) | Machine learning, AI-based groupings and crowdsourced labels; under Policy > AI Endpoint Analytics |
| AI Assistant | Conversational interface: ask in natural language to monitor ("Show me all the switches that rebooted today"), troubleshoot ("Troubleshoot client ..."), or find documentation ("How do I upgrade images using SWIM?") | Registered through the Cisco Catalyst Cloud external service with a cisco.com account; available for all license tiers, functions follow the tiers of the features it uses |
| Proactive remediation | Catalyst Center proposes a validated corrective action for a problem discovered on the controller itself; it is applied only after approval | Requires the connection to Cisco DNA Connect cloud |

AI Network Analytics changes how issues are raised: instead of fixed thresholds, it learns what is normal for each site at each time (the **baseline**) and raises an issue when the network deviates from it, for example excessive onboarding time, excessive DHCP or AAA failures, or low application throughput. These AI-driven issues are processed in batches in the cloud, so they can appear up to 5 hours after the event, unlike standard Assurance issues.

| Requirement | Answer |
| --- | --- |
| Alert on DHCP failures that are abnormal for this site at this hour, without tuning thresholds | AI Network Analytics (AI-driven baselines and issues) |
| Find the root cause of a Layer 2 loop with expert troubleshooting steps | Machine Reasoning Engine |
| Ask "what is the health of site X?" in plain English | AI Assistant |
| Group unknown IoT endpoints to apply segmentation policies | AI Endpoint Analytics |
| Compare the client experience of one building with the others | AI-driven network comparisons |
| Enforce one software version per device family | SWIM with a standard image (traditional) |

> **Exam trap.** AI output is a recommendation to verify, not a fact. The AI Assistant builds its answers from models tuned for networking, product documentation and live system data, and Cisco states that customer data is not used to train it; AI Network Analytics sends only de-identified event data to the cloud. The AI Assistant article also says that customer content and system information are processed and stored mainly in the United States, whatever the customer's location: a data-residency point to check before enabling it.

<!-- section: key-points -->
## Key points

- Catalyst Center (formerly DNA Center) is a controller: GUI and Intent REST API northbound; SSH/CLI, SNMP, NETCONF and telemetry southbound.
- Design: hierarchy Global, areas, buildings, floors; global network settings inherited and overridden per site; credentials, IP pools, telemetry, image repository, network profiles.
- Provision: discovery (CDP, LLDP, IP range, CIDR), inventory, PnP with onboarding templates, day-N Velocity or Jinja templates, SWIM with standard images, compliance.
- Policy: group-based, IP- and URL-based access control, application and traffic-copy policies.
- Assurance: device health = minimum of system, data plane and control plane KPIs; network health = % of devices scoring 8 to 10, every 5 minutes; issues P1 to P4; Path Trace.
- AI: AI Network Analytics (cloud ML, de-identified data, baselines, anomalies, up to 5 hours delay), MRE (knowledge base, Network Reasoner), AI Endpoint Analytics, AI Assistant (natural language).
