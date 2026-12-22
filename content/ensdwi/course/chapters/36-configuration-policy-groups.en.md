Configuration groups replace device and feature templates with reusable building blocks in SD-WAN Manager (formerly vManage): a configuration group gathers feature profiles, a feature profile gathers features, and a feature holds the actual settings. Policy groups do the same for policies, and guided workflows walk you through creating and deploying both. Objective 3.7 asks you to **describe** these objects: what each one contains, what is mandatory, how devices are associated and deployed, which restrictions apply and how the new model maps to the classic templates and centralized policies that still exist.

<!-- section: groups-profiles-features | objectives: 3.7.1 -->
## Configuration groups, feature profiles and features

The configuration group model (introduced with IOS XE Catalyst SD-WAN 17.8.1a and SD-WAN Manager 20.8.1) has three levels, plus subfeatures:

| Object | What it is | Example |
| --- | --- | --- |
| Configuration group | Logical grouping of features or configurations applied to one or more devices; you define it by business need | "Retail store" group, "Distribution center" group, "EMEA" group |
| Feature profile | Flexible, reusable building block of configuration; can be shared by several configuration groups | System profile, Transport & Management profile, Service profile |
| Feature | An individual capability inside a profile | Logging, Banner, NTP, OMP, BFD, a transport VPN, a service VPN, BGP |
| Subfeature | A child of a feature, shown as a tree under it | Ethernet Interface under a transport VPN; Object Tracker under a service VPN |

Feature profiles available for the SD-WAN solution in SD-WAN Manager 20.15 and later:

| Feature profile | Typical content |
| --- | --- |
| System (mandatory) | AAA, BFD, Banner, Basic, Global, Logging, Multi-Region Fabric, NTP, OMP, SNMP, Remote Access, device access policies |
| Transport & Management (mandatory) | Transport VPN, Management VPN, Ethernet and cellular interfaces, BGP and OSPF routing, trackers, route policy, ACLs |
| Service | Service VPN, Ethernet and SVI interfaces, BGP, OSPF and EIGRP routing, DHCP server, multicast, object trackers, AppQoE, route policy, ACLs |
| Policy Object | Lists used by policies: AS path, class map, data prefix, prefix, communities, mirror, policer, VPN |
| CLI Add-On | Raw device commands for settings no feature covers |
| UC Voice and Other | Voice features; Other: ThousandEyes, TrustSec, Cyber Vision, custom applications |

Cisco's own use case: an "East Coast" and a "West Coast" configuration group share the same System profile and Service profile, but each uses its own Transport profile. Sharing profiles between configuration groups is supported from 17.15.1a / 20.15.1; the Feature Profiles tab shows, for each profile, how many configuration groups share it.

From 17.15.1a / 20.15.1 you can also create a configuration group directly from Configuration > Configuration Groups, without a workflow. You choose the solution (SD-WAN is the default), a name, and a **site type**: Single Router (the default) or Dual Router (two routers at one site, configuration split between EdgeDevice_01 and EdgeDevice_02). SD-WAN Manager then creates the group with its two mandatory profiles, System and Transport & Management; you add the Service, Policy Object, CLI Add-On and other profiles as needed. A **CLI Configuration Group** option builds the whole group from CLI instead of features (you can load the running configuration of a reachable device, create variables and encrypt values with Type 6).

> **Exam trap.** Configuration groups are supported only on IOS XE Catalyst SD-WAN devices. vEdge routers, which are end of life, keep device templates. A question that offers "configuration group" for a vEdge device is wrong.

<!-- section: parameter-scope-variables | objectives: 3.7.1 -->
## Parameter scope, device variables and the CLI Add-On profile

Many feature parameters have a scope drop-down:

| Scope | Meaning | Cisco's examples |
| --- | --- | --- |
| Global | One value applied to every device of the group | DNS server, syslog server, interface MTU |
| Device Specific | A variable (a key) whose value you supply per device when you associate or deploy devices | System IP, hostname, GPS location, site ID |
| Default | The default value is kept | Parameters that have a default setting |

From 17.15.1a / 20.15.1 a Device Specific parameter can also carry a **default value** with a description; SD-WAN Manager applies it if you give no device value at deployment. The **Change Device Values** workflow (from 17.11.1a / 20.11.1) changes device variable values without deploying the configuration group, which is useful for operators whose RBAC role does not allow deployment.

One configuration group can contain devices of different models: at deployment, each device receives only the features its model supports.

The **CLI Add-On profile** holds commands that no feature exposes:

- Commands are entered exactly as they appear in `show sdwan running-config`, and only qualified commands (those in the IOS XE Catalyst SD-WAN Qualified Command Reference) should be used.
- They are deployed together with the features, but where they overlap, the **CLI Add-On commands override** the corresponding feature settings, which makes the profile a way to override a setting temporarily without editing the feature.
- Values can become variables, written `{{variable-name}}`, filled per device at deployment (manually or from a CSV file).
- Only passwords should be encrypted with Type 6; encrypting a command can make the deployment fail.
- Use `exit` to leave a sub-mode, not `!`, which can cause parsing errors.

> **Exam tip.** "Which profile overrides a feature setting without changing the feature?" is the CLI Add-On profile. "Which scope lets each router get its own system IP and site ID from the same group?" is Device Specific.

<!-- section: associate-deploy | objectives: 3.7.1 -->
## Associating devices, deploying and restrictions

A configuration group does nothing until devices are associated and the group is deployed. The deploy option becomes available only after three steps:

1. The mandatory profiles (System, Transport & Management) exist.
2. Features are configured in them.
3. Devices are associated with the group.

Then you click **Deploy** and follow the **Deploy Configuration Group** workflow (in SD-WAN Manager 20.8.x it was called Provision WAN Sites and Devices), which also asks for device variable values such as system IP and site ID.

Devices are associated in two ways: manually (Associated Devices, Add Devices), or automatically with a **tag rule**. A rule uses a condition (Match All or Match Any, from 20.12.1), the device attribute Tags, an operator and tag values. Cisco's examples, with devices tagged CA1 to CA5:

| Operator with tags CA1, CA2 | Devices that match |
| --- | --- |
| Equal | Devices that carry both tags |
| Not equal | Devices that do not carry both tags |
| Contains | Devices that carry either tag |
| Not contain | Devices that carry neither tag |
| Starts with "CA" | Every device with a tag beginning with CA |

If you edit a rule so that a device no longer matches, the device leaves the group. A device added by a rule cannot be removed manually: edit or delete the rule instead.

Restrictions that questions use:

| Restriction | Consequence |
| --- | --- |
| A device is associated with a configuration group **or** a device template, never both | Detach the device template before moving the device to a configuration group |
| A device belongs to only one configuration group | Use shared feature profiles, not two groups, to reuse configuration |
| One tag rule per configuration group | Put all conditions in that rule |
| A tag cannot be added to a device attached to a device template | Tag-based association needs devices free of templates |
| A dual-router configuration group applies to a site with two devices or fewer | Use single-router groups for other devices of the site |
| A group can be deleted only when no device is associated | Remove devices (or the rule) first |

Configuration groups, policy groups and topologies can be exported together as one `tar.gz` file and imported elsewhere (do not rename or edit the file before importing it).

A Catalyst 8000V removed from a configuration group after deployment must also be dissociated on the device itself:

```text
Edge1# request platform software sdwan is-vmanaged disable
```

The dual-router site type supports two designs between the two routers: a **TLOC extension**, which Cisco recommends for failure scenarios and redundancy (each router has one uplink, for example MPLS on one and internet on the other), or a **full mesh**, where each router has its own uplink. When you combine a dual-router group with policy groups, give each router its own VPN value.

<!-- section: policy-groups-topology | objectives: 3.7.1 -->
## Policy groups and topologies

A **policy group** (IOS XE Catalyst SD-WAN 17.12.1a, SD-WAN Manager 20.12.1) is a collection of policies and policy parameters, built under Configuration > Policy Groups and associated with one or more sites, or with a single device at a site. Its building blocks:

| Policy group component | What it configures |
| --- | --- |
| Application Priority & SLA | A traffic policy that generates the application-aware routing policy, the data policy and the QoS map policy; a basic view with defaults, or an advanced layout with SLA classes, QoS queues and match-action rules |
| Embedded Security | The security (NGFW) policy: firewall and the other embedded security features |
| Secure Internet Gateway | A SIG policy; the SIG tunnels must be configured before traffic can be redirected to them |
| DNS Security | A DNS security policy |

Policy objects (applications, app probe classes, colors, communities, data prefixes, forwarding classes, policers, preferred color groups, prefixes, SLA classes, TLOC lists) are created under **Objects and Profiles**, called Groups of Interest in 17.18.x and earlier.

Rules for policy groups:

- Devices must be **managed by a configuration group** before a policy group can be deployed to them; a device managed by a device template cannot receive one.
- The VPNs a policy group uses must exist in the Service or Transport profile of the configuration group, because policy groups identify VPNs by VPN name. VPNs configured only through a CLI template (identified by VPN ID) cannot be read by policy groups.
- Policy groups do not support rewrite policies: add them with the CLI Add-On profile of the configuration group.
- Once you switch an Application Priority & SLA policy to the advanced layout, you cannot switch back.
- Changes to an Application Priority & SLA policy are pushed to **all** devices associated with the policy group and to the SD-WAN Controllers (formerly vSmart), whatever devices you select in the deployment workflow. Changes to NGFW, DNS Security and SIG policies go only to the selected devices.
- Dissociating a policy from a policy group does **not** remove it from the devices: remove the policy from the group and redeploy, or move the device to an empty policy group.
- Preview CLI shows the configuration difference for each device and for the Controller before deployment.
- From 26.1.1 / 26.1.1.1, devices can be added to a policy group with tag rules, and SD-WAN Manager validates policies before deployment.

The overlay **topology** is defined separately, on the Topology page (Configuration > Topology): Hub and Spoke, Mesh or Custom (route and TLOC control policy). A topology is activated, which deactivates any existing topology, and deployed to the Controllers. Chapter 43 covers the topology options.

> **Exam trap.** A policy group does not replace the configuration group: it needs one. Applying a policy group to a router that still uses a device template fails the prerequisite; the router must first be moved to a configuration group.

<!-- section: workflows-and-methods | objectives: 3.7.1 -->
## Workflows and choosing a configuration method

**Workflows** are guided procedures in SD-WAN Manager, under Workflows > Workflow Library. They validate entries as you go and let you review every setting on one page.

| Workflow | Purpose |
| --- | --- |
| Create Configuration Group (17.9.1a / 20.9.1) | Builds a configuration group for a single-router site, including WAN and LAN routing (BGP or static routes for the transport VPN; BGP, OSPF or static routes for a service VPN), so the result is immediately deployable |
| Deploy Configuration Group | Associates devices, collects device variables and deploys the group |
| Change Device Values (17.11.1a / 20.11.1) | Changes device variable values without deploying |
| Deploy Policy Group (Workflows > Deploy Policy Group) | Associates devices with an existing policy group, collects site IDs and other variables, and deploys it |

Before running the configuration group workflows, the Validator (formerly vBond) address must be set in Administration > Settings > Validator, and the user group needs read or write permissions on the feature profiles it will use (Administration > Manage Users > User Groups).

The two configuration models side by side:

| Need | Classic model | Configuration group model |
| --- | --- | --- |
| Device configuration | Feature templates assembled in a device template (Configuration > Templates) | Features in feature profiles assembled in a configuration group (Configuration > Configuration Groups) |
| Reuse | Feature templates reused across device templates | Feature profiles shared across configuration groups |
| Per-device values | Template variables | Device Specific parameters and device variables |
| Raw commands | CLI add-on feature template or CLI template | CLI Add-On profile or CLI configuration group |
| Network-wide policies | Centralized policy (Configuration > Policies), activated on the Controllers | Policy groups and topologies |
| Device-local policies | Localized policy attached to a device template | Route policy, ACL and QoS map features in the profiles, with lists from the Policy Object profile |

> **Exam tip.** Answer "describe" questions by the object's role: configuration group = which devices get which configuration; feature profile = reusable block; feature = one capability; policy group = which sites get which policies; workflow = guided procedure.

<!-- section: key-points -->
## Key points

- Configuration group > feature profile > feature > subfeature. System and Transport & Management profiles are mandatory; Service, Policy Object, CLI Add-On, UC Voice and Other are optional.
- Feature profiles can be shared between configuration groups (17.15.1a / 20.15.1); a device belongs to one configuration group only, and never to a configuration group and a device template at once.
- Parameter scope: Global, Device Specific (variables such as system IP and site ID, optional default value), Default.
- Devices join a group manually or through one tag rule (Match All or Match Any; Equal, Not equal, Contains, Not contain, Starts with, Ends with), then the Deploy Configuration Group workflow pushes the configuration.
- CLI Add-On commands use the `show sdwan running-config` format and override overlapping features.
- Policy groups (20.12.1) bundle Application Priority & SLA, Embedded Security, SIG and DNS Security, and require devices managed by configuration groups. Application Priority & SLA changes go to all associated devices and the Controllers.
- Dissociating a policy from a group leaves it on the device until you remove it and redeploy.
- Configuration groups and policy groups are for IOS XE Catalyst SD-WAN devices only.
