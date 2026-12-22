Servers behind Cisco UCS fabric interconnects reach the network through two more devices that need a lossless class, the right MTU and the right time. In Cisco Intersight, these settings do not belong to the server: they belong to the **domain profile**, which configures the pair of fabric interconnects. This chapter covers objectives 3.2.1, 3.2.5 and 3.2.6: what a domain profile contains and how it is deployed, the system classes and the vNIC QoS policy that selects one, and the NTP policy. It concerns FI-attached servers, such as X-Series nodes. Chapter 33 covers the Nexus side, and chapter 37 the other vNIC settings.

<!-- section: domain-profile | objectives: 3.2.1 -->
## What a domain profile configures

One domain profile is assigned to one fabric interconnect domain, that is, one pair. The [creation wizard](https://intersight.com/help/saas/configure/fabric_interconnects) follows this order:

| Step | Content | Per fabric interconnect? |
| --- | --- | --- |
| 1. General | Organization, name | No |
| 2. Domain assignment | The switch pair, or **Assign Later** | No |
| 3. VLAN and VSAN configuration | VLAN policy, VSAN policy | **Yes**, one choice for A and one for B |
| 4. Ports configuration | Port policy: server ports, uplinks, port channels | **Yes** |
| 5. UCS domain configuration | Management: NTP, Syslog, Network Connectivity, SNMP. Network: System QoS, Switch Control | No, shared by the pair |
| 6. Summary | Check, then **Deploy** | No |

The first deployment also starts the discovery of the servers. Until server ports exist, Intersight sees no chassis and no server.

A frequent question is **which profile owns a setting**:

| Requirement | Profile | Policy |
| --- | --- | --- |
| Define a no-drop class and its MTU | Domain | System QoS |
| Put one vNIC in that class | Server | Ethernet QoS, through LAN Connectivity |
| PFC mode on an uplink | Domain | Flow Control, in the port policy |
| Time of the fabric interconnects | Domain | NTP |
| Power supply redundancy of the chassis | Chassis | Power (chapter 36) |
| Power priority of one node | Server | Power (chapter 36) |

> **Exam trap.** A server profile cannot create a no-drop class. It can only point to a class of the domain. If the class is not enabled in the System QoS policy of the domain profile, a perfect server profile does not make the traffic lossless.

<!-- section: deploy-and-templates | objectives: 3.2.1 -->
## Deployment states and templates

Saving a policy changes nothing on the hardware. The state of the profile says what is missing:

| Status | Meaning | Action |
| --- | --- | --- |
| **Not Assigned** | No fabric interconnect pair | Assign a domain |
| **Not Deployed** | Pair assigned, configuration never sent | Deploy |
| **Not Deployed Changes** | A policy changed after the last deployment | Review with **View Changes**, then deploy |
| **OK** | Policies deployed | None |
| **Failed** | Validation, configuration or deployment failed | Read the errors, correct, deploy again |

A policy can be attached to many domain profiles. One edit therefore affects every domain that uses it, and each domain needs its own deployment. This is useful for a standard, and dangerous for a test: **clone** the policy first.

An AI cluster often grows by identical domains. A **domain profile template** holds the common policies:

- You derive profiles from it, at most 25 in one action and 80 per template.
- When you attach an existing profile to a template, the settings of the template replace those of the profile.
- A profile attached to a template cannot be edited. Change the template, or **detach** the profile.
- A change in the template is inherited by its profiles, which then show *Not Deployed Changes*. Each one still has to be deployed.
- A template can be deleted only when no profile is attached to it.

Some domain changes also need work on the servers. If you change the VLANs in the domain profile, a server profile takes them into account only after its own redeployment.

> **Exam trap.** "The administrator changed the MTU in the System QoS policy and saved it, and the drops continue." The first check is the status of the domain profile. *Not Deployed Changes* means that the fabric interconnects still run the old value.

<!-- section: system-qos | objectives: 3.2.5 -->
## System QoS policy: the classes of the domain

The fabric interconnects divide each link into eight virtual lanes. Two are internal, and six are the **system classes**:

| Class | Enabled | Packet drops | Typical AI use |
| --- | --- | --- | --- |
| Platinum | You decide | You decide | RoCEv2, no-drop |
| Gold, Silver, Bronze | You decide | You decide | NFS or iSCSI, backup, live migration |
| Best Effort | Always | **Always allowed** | Management, everything else |
| Fibre Channel | Always | **Never** | vHBA and FCoE traffic |

Fields of the [System QoS policy](https://intersight.com/help/saas/resources/domain_policies):

| Field | Values | Remember |
| --- | --- | --- |
| CoS | 0 to 6, unique for each class | This value goes to the upstream switch |
| Weight | 1 to 10 | A relative share, not a percentage |
| Allow Packet Drops | On or off | **Off** makes the class no-drop |
| MTU | 1500 to 9216, default 1500. Fibre Channel: 2240 | Use 9216 for RoCEv2 and storage |
| PFC watchdog | Interval 100 to 1000 ms, default **500**. Shutdown multiplier 1 to 10, default 1 | One setting for the domain. Interval × multiplier must not exceed 1000 |

**Why CoS 5 and not 3?** Chapter 33 uses priority 3 on the Nexus switches. Inside a UCS domain, Fibre Channel traffic has its own class, with CoS 3 as the default of its QoS policy, and another traffic type that uses the CoS of FCoE is re-marked to 0. Cisco's RoCEv2 procedures for the VIC therefore use Platinum with CoS 5.

**Weights.** Intersight calculates the percentage. With Platinum 10, Gold 5, Best Effort 3 and Fibre Channel 2, the total is 20:

| Class | Weight | Share | On a congested 100 Gbps link |
| --- | --- | --- | --- |
| Platinum | 10 | 50 % | 50 Gbps |
| Gold | 5 | 25 % | 25 Gbps |
| Best Effort | 3 | 15 % | 15 Gbps |
| Fibre Channel | 2 | 10 % | 10 Gbps |

If you enable Silver with a weight of 5, the total becomes 25 and Platinum falls to 40 %, although nobody changed its weight.

**Watchdog arithmetic.** The product must be at most 1000: 500 ms × 2 and 200 × 5 are accepted, 500 × 3 is refused. The meaning isn't the one of NX-OS. The Help Center describes the product as the total time that a queue **remains in the shutdown state**, while NX-OS uses it as the time **before** the shutdown (chapter 31). The default interval is also different (500 ms, not 100 ms), so read which product the question names.

Changes to the MTU, drop setting or CoS of an active class are not harmless: the UCS Manager [guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01000.html) warns of brief interruptions "for all traffic". In Intersight Managed Mode, plan the same change in a maintenance window.

<!-- section: ethernet-qos | objectives: 3.2.5 -->
## Ethernet QoS policy: the choice of the vNIC

The [Ethernet QoS policy](https://intersight.com/help/saas/resources/server_policies) is part of the server profile. It applies to one vNIC, for the traffic that the server **sends**:

| Field | Values | Applies to |
| --- | --- | --- |
| Priority | Best Effort, Platinum, Gold, Silver, Bronze, Fibre Channel | FI-attached servers |
| Class of Service | 0 to 6, default 3 | **Standalone** servers only |
| MTU | 1500 to 9158, default 1500. Above 9000: VIC 15000 with recent firmware | All |
| Rate Limit | 0 to 100,000 Mbps. **0 means no limit** | All |
| Burst | 1,024 to 1,000,000 bytes, default 10,240 | FI-attached servers |
| Enable Trust Host CoS | Keeps the CoS set by the operating system | All |

- **The vNIC MTU must not be larger than the class MTU.** A vNIC at 9000 in a class at 1500 loses its large frames.
- **Trust Host CoS** is needed when one vNIC carries several kinds of traffic that the host marks itself. When it is off, all the traffic of the vNIC takes the CoS of its class.
- One vNIC for RoCEv2 and another for management is the simpler design: each has its own QoS policy.

> **Exam trap.** "Class of Service 5" in the Ethernet QoS policy has no effect on an FI-attached node: that field is for standalone servers. Behind fabric interconnects, set **Priority: Platinum**, and define the CoS of Platinum in the System QoS policy.

<!-- section: end-to-end | objectives: 3.2.5 -->
## One lossless path from the vNIC to the Nexus

An inference cluster of X-Series nodes reads its data over RoCEv2. Four settings must agree:

| Where | Setting | Value |
| --- | --- | --- |
| Server profile | Ethernet QoS policy of the storage vNICs | Priority **Platinum**, MTU 9000 |
| Domain profile | System QoS policy, class Platinum | Enabled, CoS **5**, drops **not** allowed, MTU **9216** |
| Domain profile | Flow Control policy of the uplink port channel | Priority Flow Control **Auto** (default) or **On** |
| Nexus switches | Class for **CoS 5**, no-drop, jumbo MTU | See below |

The uplinks of fabric interconnects are trunks, so the frames are tagged and the Nexus uses their 802.1p value for PFC (chapter 31):

```text
class-map type qos match-any UCS-ROCE
  match cos 5
policy-map type qos FROM-UCS
  class UCS-ROCE
    set qos-group 5
policy-map type network-qos UCS-NQ
  class type network-qos c-8q-nq5
    pause pfc-cos 5
    mtu 9216
```

In the Flow Control policy, **Off** disables PFC and allows link-level flow control instead, which pauses the whole link. The two are exclusive on a port.

Two different numbering plans, CoS 5 for UCS storage and DSCP 24 for the GPU backend, can coexist because they are different fabrics. If both reach the same switch, each needs its own class, and you must check how many no-drop classes the platform accepts.

| Symptom | Setting to check |
| --- | --- |
| Drops in Best Effort, Platinum empty | Priority missing in the Ethernet QoS policy, or server profile not deployed |
| Platinum used, still drops inside the domain | *Allow Packet Drops* still selected |
| Lossless in the domain, drops on the Nexus | CoS not matched, or PFC inactive on the uplink |
| `ping` with 9000 bytes fails, 1500 works | MTU of the class, then of the vNIC, then of the upstream switch |

<!-- section: ntp | objectives: 3.2.6 -->
## NTP policy

The NTP policy gives the fabric interconnects a time source and a time zone:

| Field | Rule |
| --- | --- |
| Enable NTP | Turns the service on |
| NTP servers | At least **one**, at most **four** (**three** for standalone C8XX servers), by address or host name |
| Time zone | Used by the services of the fabric interconnects |

- **A host name needs DNS.** The DNS servers are in another domain policy, **Network Connectivity**. If the policy is missing, the names of the NTP servers cannot be resolved.
- **The policy depends on the type of server.** For FI-attached servers, NTP is a **domain** policy and does not exist in the server profile. For standalone C-Series servers, it is a policy of the **server** profile.
- **It does not set the clock of the operating system.** Linux on the GPU nodes needs its own NTP client, with the same sources.
- **It has no PTP setting.** Precision Time Protocol, for a higher precision, is an option of the Ethernet Adapter policy on VIC 15000 adapters.

Why does an AI cluster need accurate time? To explain a slow training step, you compare the log of the job, the counters of the switches, the events of Intersight and the metrics of the GPUs. The stall may last a few milliseconds. If the clocks differ by 40 seconds, the PFC storm seems to come **after** the failure that it caused. Fabric interconnect metrics in Intersight also need a valid NTP configuration, and a missing NTP configuration is one of the checks when a target loses its connection to Intersight.

Use the same servers for fabric interconnects, switches, hosts and log collectors, and four independent ones where the policy allows it: with two, nobody can tell which one is wrong. [RFC 8633](https://www.rfc-editor.org/rfc/rfc8633) recommends at least four sources that don't share one reference. Use UTC everywhere if sites are in several time zones: the time zone changes the display, not the synchronization.

> **Exam trap.** Logs that differ by **exactly one or several hours** show a time zone problem. A difference of some seconds or minutes, or one that grows, shows that NTP does not work on one of the devices.

<!-- section: key-points -->
## Key points

- A domain profile configures one pair of fabric interconnects. VLAN, VSAN and port policies are chosen for each one; NTP, System QoS and the other policies are shared.
- Nothing changes before **Deploy**. *Not Deployed Changes* means that the hardware runs the old values.
- Templates: 25 profiles in one action, 80 in total. Attached profiles are edited through the template.
- System QoS defines the classes: unique CoS, relative weight, drop or no-drop, MTU up to 9216. Best Effort always drops, Fibre Channel never.
- The Ethernet QoS policy puts a vNIC in a class with **Priority** (FI-attached) or **Class of Service** (standalone). Its MTU must fit in the class MTU.
- RoCEv2 in UCS: Platinum, CoS 5, no drops, MTU 9216, PFC on the uplinks, and the same CoS on the Nexus.
- Domain PFC watchdog: 500 ms by default, and interval × multiplier up to 1000. The product is the duration of the shutdown, not the delay before it.
- NTP policy: one to four servers (three on standalone C8XX), DNS for host names, domain profile for FI-attached servers.
