Twenty-eight switches arrive next month, and forty others have been running for three years. Can one tool deploy the first group and take over the second without an outage? Cisco Nexus Dashboard can do both, but not with the same method. This chapter covers objective 4.4.1: the ways to deploy a network automatically with Nexus Dashboard, what each one asks for, what it does to the existing configuration, and how changes stay under control afterwards. The cluster itself, its size and its networks are in chapter 111. The choice between Ansible, Python and Terraform is in chapter 43.

<!-- section: intent-model | objectives: 4.4.1 -->
## What is automated: from intent to switch

You describe a **fabric**: its type, its address ranges, the role of each switch. Nexus Dashboard turns this description into the expected configuration of every switch, called the **intent**. It compares the intent with the running configuration, shows the difference, and sends it when you ask.

| Phase | Without Nexus Dashboard | With Nexus Dashboard |
| --- | --- | --- |
| Day 0: first boot | Console cable, one switch at a time | Bootstrap: the new switch gets its address and enters the fabric |
| Day 1: underlay and overlay | Files prepared by hand for each switch | Generated from the fabric settings and the roles |
| Day 2: changes | A command on each leaf | One network or VRF attached to many switches, then deployed |
| Replacement | Search for the last backup | *Provision RMA*: the intent of the old switch is deployed on the new one, of the same model, by bootstrap |

> **Exam trap.** Automatic doesn't mean without approval. Nexus Dashboard detects a difference by itself, but Cisco's [compliance article](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html) is clear that it deploys no correction by itself. Someone, or a program, starts each deployment.

<!-- section: fabric-type | objectives: 4.4.1 -->
## Choose the type of fabric first

The type decides what is generated. It is the least reversible choice of the project.

| Situation | Fabric type | Limit |
| --- | --- | --- |
| New or existing VXLAN EVPN on Nexus 9000 | **Data Center VXLAN EVPN** | The richest automation, on Cisco's model of a fabric |
| Routed fabric with BGP, without overlay | **Routed** | No import of an existing fabric |
| Access, aggregation and core with vPC, no VXLAN | **Classic LAN**, also named Enhanced Classic LAN | No flow telemetry and no in-band management |
| Edge routers, switches of another model, devices with their own configuration | **External and inter-fabric connectivity** | You add policies; Nexus Dashboard doesn't generate the design |
| Two or more VXLAN EVPN fabrics joined by border gateways | **VXLAN fabric group** over the member fabrics | Each member is still a fabric to design (chapter 110) |
| Cisco ACI | ACI fabric, **onboarded** | The APIC stays the controller. Nexus Dashboard adds telemetry and orchestration between fabrics |
| AI clusters | AI fabric types | New fabrics only |

The [fabric article](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html) of Release 4.3.1 describes them. When a stem says "ACI" and "automatic discovery of the leaf switches", the answer is the APIC, not a Nexus Dashboard bootstrap.

<!-- section: onboarding-options | objectives: 4.4.1 -->
## Five ways to bring switches in

| Method | State of the switch | What happens to its configuration | Meets |
| --- | --- | --- | --- |
| **Discovery with Preserve Config** (the default) | Running, reachable | Kept, and learned as intent | "Take over the fabric without reinstalling it" |
| **Discovery without Preserve Config** | Running, reachable | **Cleaned** | Reuse of switches from an old project |
| **Bootstrap (POAP)** | New, no startup configuration | None to lose: address and credentials first, then the fabric configuration | "Nobody types on a console" |
| **Pre-provisioning** | Not delivered yet | The intent waits for the switch, known by its serial number, model and role. On Nexus 9000, a dummy serial number can be corrected later | "Everything is ready before the hardware" |
| **Fabric Designer** | Not bought yet | Creates the pre-provisioned switches, the topology and a cabling file | Planning a new VXLAN EVPN fabric, with its cabling list |

The [inventory article](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html) gives the conditions: IP reachability to the switch, an account with the `network-admin` role, and for bootstrap a DHCP service with an address range and a default gateway. DHCP can be local to Nexus Dashboard or external. A pre-provisioned switch has an intent, but Preview and Deploy stay unavailable until it can be reached: plan the check for the day of the installation.

> **Exam trap.** The box *Preserve Config* separates two opposite projects. Without it, a production switch loses its configuration. "Existing", "running" or "no reinstallation" in a stem means that the box stays checked.

**Fabric Designer has its own limits** in [Release 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-fabric-designer.html): Data Center VXLAN EVPN only, at most four border switches, enabled when the fabric is created and not later, no telemetry on that fabric, and no manual pre-provisioning of other switches. Real serial numbers are entered later with *Bulk swap*. There is no way back from production mode to design mode. If the requirements ask for telemetry from the first day, choose pre-provisioning in a normal fabric.

<!-- section: brownfield | objectives: 4.4.1 -->
## Taking over an existing fabric

Importing a running VXLAN EVPN fabric is attractive: no reinstallation, and full automation afterwards. It works if the fabric resembles what Nexus Dashboard would have built. Check these points of the [fabric settings article](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-data-center-vxlan.html) before promising it:

- Nexus 9000 switches, with a supported NX-OS release.
- Underlay with **OSPF or IS-IS**. An eBGP underlay and super spines aren't supported for this import.
- Stable switches, all links up, vPC pairs healthy.
- Route reflectors, and multicast rendezvous points if used, on the spines.
- Fabric settings equal to the existing values, such as the BGP AS number.
- All the switches in the first import, **except the ToR switches**: these are added afterwards, with *Preserve Config*. No new switch joins during the migration.
- The same VLAN names and route map names for an overlay network on all the switches.
- No other tool writes to the switches during the import, and a backup of each configuration exists.

The order is: create the fabric, import the switches, set the roles, recalculate, preview, deploy. Choose the **overlay mode** before: with `config-profile`, the overlay is deployed again as profiles; with `cli`, the existing commands stay nearly unchanged.

Overlay settings that don't fit Cisco's profiles are kept as **freeform** text. Nothing is lost, but a fabric full of freeform lines is only half automated: each line is still maintained by a person.

If the conditions aren't met, there are two other ways. Watch the fabric without managing it, or build a new fabric beside it and move the workloads.

**In-band or out-of-band?** For a Data Center VXLAN EVPN fabric, in-band management doesn't support the import of an existing fabric. It also needs an IPv4 underlay with OSPF. An existing fabric is therefore imported through `mgmt0`.

<!-- section: change-control | objectives: 4.4.1 -->
## Keep control after the deployment

| Requirement | Function | Point to know |
| --- | --- | --- |
| See the commands before they are sent | Preview | Read it, above all for the first deployment after an import |
| Detect a manual change | Configuration compliance | Every 24 hours by default; the interval can be set from 30 to 3,600 minutes. It reports lines that contradict or miss the intent, not extra lines |
| Remove everything that isn't in the intent | **Strict** compliance | Off by default; only for Data Center VXLAN EVPN and Routed fabrics. Dangerous just after an import: unknown lines are marked for removal |
| Two people for each change | **Change control** | Off by default. A designer prepares a ticket, an approver accepts it, a support engineer deploys it |
| Go back after a bad change | Rollback of a deployed ticket | It creates a new ticket, which also needs an approval. Refused if a pending ticket or a newer change concerns the same object |

[Change control](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html) doesn't cover everything: the creation of a fabric and changes to its settings can't be rolled back, and backup and restore are outside the tickets. Disabling change control ends the rollback of the tickets already deployed, even if it is enabled again. A fabric administrator can both approve and deploy, so give that role to few people if the audit asks for separate duties. Build first, enable change control next, then open the service. Keep a backup of Nexus Dashboard as well, because the intent is now the reference.

**One writer.** If Nexus Dashboard owns a fabric, a script that configures the leaf switches directly creates drift. A team that wants files in Git automates **Nexus Dashboard**, through its API, Ansible or Terraform, and lets it configure the switches.

| Way to drive it | Suits | Weak point |
| --- | --- | --- |
| Web interface | Few changes, small team | Nothing outside the tool explains why a change was made |
| API, Ansible or Terraform toward Nexus Dashboard | Many repeated networks, review in Git | Skills, and one more system to maintain |
| Ansible directly to the switches | Fabrics that Nexus Dashboard doesn't manage | Nobody owns the whole state |

<!-- section: worked-example | objectives: 4.4.1 -->
## Worked example: one fabric to import, one to build

A logistics company has a VXLAN EVPN fabric of 40 Nexus 9000 switches in site A (IS-IS underlay, configured by hand). Site B receives 4 spines and 24 leaves in eight weeks.

```text
R1  Site A keeps its configuration and isn't reinstalled
R2  The staff of site B can cable, but can't configure a switch
R3  The design of site B is entered before the delivery of the switches
R4  Telemetry runs in site B from the first day
R5  After the opening, each change is approved by a second person
```

| Option | Result |
| --- | --- |
| A. Files per switch, loaded through the console by the local staff | Fails R2 |
| B. Discovery of both sites with *Preserve Config* cleared | Fails R1: site A is cleaned |
| C. In-band management for both sites | Fails for site A: an existing fabric, with IS-IS |
| D. Site A imported; site B planned with Fabric Designer | Fails R4 |
| E. **Out-of-band. Site A: discovery with Preserve Config. Site B: pre-provisioning, then bootstrap. Change control at the opening** | Meets all |

**Count the management addresses of site B.** The 4 + 24 = 28 switches each need a final address, and a temporary one from the DHCP range during the bootstrap. If all of them start on the same day in one subnet:

```text
28 final + 28 temporary + 1 gateway = 57 addresses
/27 = 30 usable  -> too small
/26 = 62 usable  -> enough, 5 free
```

A /25 leaves room for growth. Starting the switches in two groups of 14 also reduces the need: 28 + 14 + 1 = 43.

**Order of work.** In site A: backup, stop the other tools, import, read the preview line by line, keep strict compliance off. In site B: collect the serial numbers from the supplier, pre-provision, cable, power on, deploy, check the telemetry. Then enable change control for both.

**What remains exposed.** The freeform lines of site A need a cleaning plan. And the fabrics now depend on a correct intent: a wrong setting reaches 28 switches as easily as a right one.

<!-- section: key-points -->
## Key points

- Nexus Dashboard builds an intent, shows the difference and deploys on request. It never corrects a switch by itself.
- Fabric type first: Data Center VXLAN EVPN, Routed, Classic LAN, External, or ACI onboarded with its APIC.
- Running switch: discovery with *Preserve Config*. New switch: bootstrap. Not delivered: pre-provisioning. Not bought: Fabric Designer, without telemetry.
- Import needs Nexus 9000, an OSPF or IS-IS underlay, and healthy links. Unusual overlay lines become freeform text.
- Existing VXLAN EVPN fabric: out-of-band management.
- Compliance runs every 24 hours. Strict mode and change control are off by default.
- One writer per fabric: automate Nexus Dashboard, not the switches behind it.
