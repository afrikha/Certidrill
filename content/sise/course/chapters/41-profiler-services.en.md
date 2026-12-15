Topic 4.1 is the ISE profiling service itself: where it runs, how an endpoint profiling policy turns collected attributes into a device type through certainty factors, how matched endpoints land in endpoint identity groups and logical profiles that authorization rules use, and how the profiler feed service keeps the Cisco policies current. The probes that collect the attributes are chapter 42; profiler CoA and endpoint management are chapter 43. Exam items show a profiling policy or an endpoint's attributes and ask which profile it matches, why a custom policy never wins, or which setting creates the group an authorization rule needs.

<!-- section: profiling-service | objectives: 4.1.1 -->
## The profiling service and where it runs

The profiling service identifies the devices that connect to the network and their location: it collects endpoint attributes from network devices and from the network (the probes), evaluates the **endpoint profiling policies**, stores each endpoint with its matched profile, and groups endpoints into **endpoint identity groups**. Authorization rules then grant access according to the profile or the group, which is how printers, IP phones or cameras that have no supplicant get the right VLAN or downloadable ACL after MAB.

| Item | ISE 3.5 behavior |
| --- | --- |
| License | Advantage ("profiling services, including basic asset visibility and enforcement features"; the feed service too) |
| Nodes | Only nodes with the Policy Service persona and **Enable Profiling Service** checked (Administration > System > Deployment > Edit node); on a standalone node with all personas, it runs there |
| Probe configuration | Per PSN, on the node's Profiling Configuration tab, from the primary Administration node only; Cisco recommends identical profiler settings on every PSN |
| Global settings | Administration > System > Settings > Profiling: CoA type, custom SNMP community strings for NMAP scans, Endpoint Attribute Filter, Enable Probe Data Publisher (pxGrid, off by default) |
| Work center | Work Centers > Profiler groups the profiler pages: Endpoint Classification dashboard, Node Config, Feeds, Manual Scans, Policy Elements, Profiling Policies, Settings |

**Endpoint ownership.** A PSN writes the endpoints it profiles to its local database and sends them to the PAN only when a **significant attribute** changes (for example `ip`, `EndPointPolicy`, `MatchedPolicyID`, `StaticAssignment`, `StaticGroupAssignment`, `PortalUser`, `BYODRegistration`); the PAN then replicates them to the other PSNs. The PSN that collects an endpoint's attributes owns it and reprofiles it. Put PSNs behind a load balancer in a node group so they exchange attributes for the same endpoint; in ISE 3.5, Light Data Distribution includes an Endpoint Owner Directory that shares endpoint ownership across the PSNs, so ownership changes only after a successful RADIUS authentication of that endpoint on another PSN.

**Endpoint Attribute Filter.** When enabled, the profiler keeps only the attributes on an allowed list (those used by profiling policies and needed for CoA, BYOD and Device Registration WebAuth) and drops the rest at collection, which reduces database writes and replication. Cisco recommends enabling it in production. An attribute becomes allowed when a profiler condition and policy use it.

> **Exam trap.** Profiling does not run on a node that is only Administration or Monitoring. "No endpoint is ever profiled" in a distributed deployment where the probes were enabled on the PAN points to the PSNs: Enable Profiling Service and the probes must be set on the Policy Service nodes that receive the data.

<!-- section: profiling-policies | objectives: 4.1.1 -->
## Profiling conditions and profiling policies

A **profiler condition** compares one collected attribute with a value. Conditions are Cisco Provided (cannot be deleted; also visible in the system dictionaries under Policy > Policy Elements > Dictionaries) or Administrator Created, of type DHCP, MAC, SNMP, IP, RADIUS, NetFlow, CDP, LLDP or NMAP. The MAC dictionary holds the `OUI` attribute, the vendor part of the MAC address, which is often the first clue to a device type.

An **endpoint profiling policy** (Policy > Profiling > Profiling Policies, Certainty Factor & Logical Profiling) has these fields:

| Field | Default and meaning |
| --- | --- |
| Policy Enabled | Checked; an unchecked policy is ignored during profiling |
| Minimum Certainty Factor | 10; valid range 1 to 65535 |
| Exception Action | NONE; action triggered by a rule set to Take Exception Action |
| Network Scan (NMAP) Action | NONE; scan triggered by a rule set to Take Network Scan Action |
| Create an Identity Group for the policy | Yes, create matching Identity Group; or No, use existing Identity Group hierarchy |
| Parent Policy | The policy whose rules must match first (for example Cisco-Device above Cisco-IP-Phone) |
| Associated CoA Type | Global Settings (follow the profiler configuration), No CoA, Port Bounce or Reauth |
| Rules | One or more conditions combined with AND or OR; each rule either adds a certainty value (Certainty Factor Increases), takes the exception action, or takes the network scan action |

Policies are **hierarchical**: to be classified as a Cisco-IP-Phone 7960, an endpoint must first match the parent Cisco-Device, then Cisco-IP-Phone, then the 7960 policy. Cisco recommends a generic parent for a family of devices so that children inherit its rules.

Policy types: **Cisco Provided**, **Administrator Modified** (a Cisco policy you edited) and **Administrator Created** (new or duplicated). Cisco Provided policies, parents of other policies and policies used in an authorization rule cannot be deleted. Cisco recommends at most 1000 profiling policies, with 2000 as the upper limit.

<!-- section: certainty-factor | objectives: 4.1.1 -->
## Certainty factor and policy selection

Each matching rule adds its certainty value; the sum is the endpoint's **total certainty factor** for that policy, and it must exceed the policy's minimum certainty factor for the policy to match. When several policies match, the one with the greater certainty wins, which leads to the most common design mistake: a custom policy that checks the same attributes as a Cisco policy with smaller increments is never assigned. Many Cisco policies use increments of 10, 20 and 30.

Example: a custom policy for a badge reader, minimum certainty factor 20.

| Rule | Condition (on collected attributes) | Certainty added |
| --- | --- | --- |
| 1 | MAC OUI equals the vendor of the reader | 10 |
| 2 | DHCP class identifier contains the vendor's string | 20 |
| 3 | NMAP operating system attribute contains the vendor's OS | 5 |

A reader seen only through RADIUS (OUI only) totals 10 and stays at its parent or Unknown; once the DHCP probe sees its DHCP request the total reaches 30 and the policy matches. NMAP OS detection is unreliable on some devices, so Cisco recommends low certainty values for rules on the NMAP `operating-system` attribute and an AND with another condition.

**Overlapping Classification Priority** (Work Centers > Profiler > Settings > Profiler Settings, since ISE 3.3): when both a Cisco-provided and an administrator-created policy match, **Admin First** (the default) or **Cisco First** alone decides, whatever the certainty factors. With Admin First, an admin policy at 5 beats a Cisco policy at 10.

An endpoint that matches nothing gets the **Unknown** profile and the Unknown endpoint identity group.

> **Exam trap.** "The custom policy is correct but endpoints keep the Cisco profile" has two classic causes: the Cisco policy accumulates a higher certainty factor, or the Overlapping Classification Priority is set to Cisco First. For a policy used in authorization rules, Cisco also requires that its parent policies stay enabled.

<!-- section: groups-logical-profiles | objectives: 4.1.1 -->
## Identity groups, logical profiles and authorization

Profiling results reach authorization in three ways:

| Construct | Created by | Typical authorization condition |
| --- | --- | --- |
| Matching endpoint identity group | **Yes, create matching Identity Group** in the policy: a group with the policy's name, child of **Profiled** (for example Xerox-Device) | Identity group of the endpoint |
| Existing group hierarchy | **No, use existing Identity Group hierarchy**: the endpoint goes to the nearest matching parent group (Cisco-IP-Phone and Workstation exist under Profiled, otherwise Profiled; Unknown when nothing matches) | Identity group of the endpoint |
| Logical profile | Policy > Profiling > Logical Profiles: a container of profiling policies (default **IP-Phone**: IP-Phone, Cisco-IP-Phone, Nortel-IP-Phone-2000-Series, Avaya-IP-Phone) | `LogicalProfile` attribute of the Endpoints dictionary |

The Endpoints dictionary also offers `EndPointPolicy` (the matched profile), `BYODRegistration` and `PostureApplicable` (set automatically to Yes for Windows and macOS, No for iOS and Android). A logical profile keeps one authorization rule valid when Cisco adds new phone models: add the policy to the logical profile instead of editing rules. A matching identity group cannot be deleted while the policy still maps to it.

**Multi-Factor Classification (MFC)**, enabled by default since ISE 3.3 on the PSNs and the primary PAN with an Advantage license, adds four normalized endpoint attributes usable in authorization rules: MFC Endpoint Type, MFC Hardware Manufacturer, MFC Hardware Model and MFC Operating System. Cisco advises the "contains" or "starts with" operators on manufacturer labels so later label improvements do not break rules. With Cisco AI Analytics enabled (Advantage, smart licensing, pxGrid), ISE also proposes profiling rules for unknown endpoints, which the administrator accepts or rejects.

<!-- section: exception-scan-actions | objectives: 4.1.1 -->
## Exception actions and network scan actions

An **exception action** is a single action triggered when the policy matches and one of its exception rules matches. Cisco-provided exception actions (not editable):

| Action | Trigger |
| --- | --- |
| Authorization Change | An endpoint is added to or removed from an endpoint identity group used by an authorization policy; a CoA is issued |
| Endpoint Delete | An endpoint is deleted from the system in the Endpoints page, or reassigned to the unknown profile from the edit page; a CoA is issued |
| FirstTimeProfiled | An endpoint is profiled for the first time (Unknown to a known profile) without having authenticated successfully; a CoA is issued |

An administrator-created exception action (Policy > Policy Elements > Results > Profiling > Exception Actions) has a **CoA Action** check box and a **Policy Assignment**: it moves the endpoint to a static profile, for example when a device that claims to be a printer shows workstation behavior.

A **network scan action** scans one endpoint with NMAP when its rule matches (the NMAP probe must be enabled). The predefined, non-editable actions are **OS-scan**, **SNMPPortsAndOS-scan** and **CommonPortsAndOS-scan**; custom ones can add custom ports, service version information, the SMB discovery script (ports 445 and 139) and Skip NMAP Host Discovery. One scan action per policy; once the endpoint is classified, the action no longer runs against it.

<!-- section: feed-service | objectives: 4.1.1 -->
## Profiler feed service

The feed service downloads new and updated Cisco profiling policies and the MAC OUI database from the Cisco feed server.

| Item | Behavior |
| --- | --- |
| Where | Work Centers > Profiler > Feeds (also Administration > FeedService > Profiler), configured on the PAN |
| Prerequisites | QuoVadis Root CA 2 enabled in Trusted Certificates; outbound HTTPS from the primary PAN to `ise.cisco.com` on TCP 8443; Test Feed Service Connection checks both |
| Schedule | Online Subscription Update daily at 1:00 AM local time by default; Update Now runs it immediately and reprofiles every endpoint, which can change authorizations |
| Offline | Download the package from the feed server and upload it; IPv6 deployments support only offline feed updates |
| OUI only | The OUI database can be downloaded without policy updates |
| Undo Latest | Reverts the last update and **disables** the feed service |
| License | Updates stop once the license has been out of compliance for 45 days within a 60-day window |

What the feed keeps: a CoA type changed in a Cisco-provided policy survives feed updates, while the policy's other attributes are updated. The 3.5 guide is not consistent about other edits (one passage says Administrator Modified policies are replaced by the current Cisco version, another that they and their children are not overwritten), and an ISE upgrade overwrites changes saved in predefined policies. The safe design is the one Cisco recommends: duplicate the Cisco policy and edit the copy (Administrator Created).

> **Exam tip.** To keep visibility current without touching existing policies, download **OUI updates only**: new vendors are recognized, and customized Cisco conditions are not replaced.

<!-- section: key-points -->
## Key points

- Profiling runs only on PSNs with Enable Profiling Service; probes are set per PSN from the PAN; Advantage license.
- Endpoint profiling policy: Policy Enabled, minimum certainty factor 10 by default (1 to 65535), exception action, network scan action, matching identity group or group hierarchy, parent policy, associated CoA type, rules with certainty increments.
- The total certainty factor of the matching rules must exceed the minimum; the highest certainty wins; parents must match before children; Overlapping Classification Priority (Admin First by default) overrides certainty between Cisco and admin policies.
- Results in authorization: matching identity group (child of Profiled), group hierarchy (Profiled, Cisco-IP-Phone, Workstation, Unknown), logical profiles (default IP-Phone), `EndPointPolicy`, MFC attributes.
- Exception actions: Authorization Change, Endpoint Delete, FirstTimeProfiled (Cisco) and admin-created with CoA and static policy assignment. Scan actions: OS-scan, SNMPPortsAndOS-scan, CommonPortsAndOS-scan.
- Feed service: daily 1:00 AM, PAN to `ise.cisco.com` TCP 8443, QuoVadis Root CA 2, OUI-only option, Undo Latest disables the feed. Duplicate Cisco policies instead of editing them.
- Endpoint Attribute Filter keeps only allowed attributes; recommended in production.
