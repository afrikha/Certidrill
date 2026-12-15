A Cisco ACI fabric is built in two stages. First the fabric itself: the APIC cluster is bootstrapped, the leaf and spine switches are discovered and registered, and fabric-wide services such as the BGP route reflectors are set. Then the access policies: the objects that tell each leaf which ports exist, how they are bundled and which VLANs they may carry. Objective 1.4.1 covers the first stage, objective 1.4.2 the second. The menu paths below follow the Cisco APIC 6.x guides.

<!-- section: aci-fabric-building-blocks | objectives: 1.4.1 -->
## Fabric building blocks

| Component | Role |
| --- | --- |
| APIC cluster | Policy controller and single point of management; not in the data path. Cluster size 3 by default (the recommended minimum); 1 and 3 to 9 are supported |
| Spine switches | Connect to every leaf; hold the COOP endpoint database and act as MP-BGP route reflectors |
| Leaf switches | Connect servers, APICs, routers and other switches; every leaf connects to the spines |
| TEP pool | Private range the APIC hands out (by DHCP) as tunnel endpoint addresses of the switches |
| Infra VLAN | VLAN that carries fabric traffic toward the APICs |

Inside the fabric, IS-IS provides the underlay routes between TEP addresses and COOP carries endpoint information to the spines. MP-BGP distributes external routes learned on border leaves, with spines as route reflectors. Traffic between leaves is VXLAN-encapsulated and crosses one spine.

Cabling follows the leaf-and-spine rule: leaf to spine, never leaf to leaf or spine to spine in a basic fabric. LLDP checks the wiring, and a mismatch raises a fault and blocks the link.

<!-- section: apic-cluster-bringup | objectives: 1.4.1 -->
## Bootstrapping the APIC cluster

After the first APIC has its out-of-band address, you browse to it and run the **APIC Cluster Bringup GUI** (release 6.1(3) and later start with a Select Workflow screen: choose New cluster). It has four screens: **Connection Type**, **Cluster Details**, **Controller Registration** and **Summary**.

| Connection Type | Meaning |
| --- | --- |
| Directly connected to leaf switches (APIC fabric) | Classic physical or ESXi virtual APIC attached to leaves |
| Remotely attached through a Layer 3 network | APIC reaches the fabric over a routed network |

| Cluster Details field | Default and rule | Change later? |
| --- | --- | --- |
| Fabric Name | Free text | |
| Cluster Size | 3 (supported: 1, 3 to 9) | |
| GiPo Pool | 225.0.0.0/15; prefix length must be 15 | No: requires a fabric wipe |
| Pod ID | 1 for the first directly connected APIC (0 for a remotely attached APIC); range 1 to 128 | |
| TEP Pool | Subnet for internal fabric addressing; its size limits the pod scale | No: requires a fabric wipe |
| Infrastructure VLAN | 3914 (range 0 to 4093); reserve it for the APIC and use it nowhere else | No: requires a fabric wipe |

Controller Registration then adds each APIC: name, controller ID (1, 2, 3...), pod ID, out-of-band IPv4 address and gateway, and for a physical APIC the CIMC address and credentials. The fabric ID set during setup also cannot be changed without a clean reload.

> **Exam trap.** TEP pool, infra VLAN and GiPo pool are permanent choices. Pick a TEP pool that does not overlap the other addresses used in the fabric, including the in-band and out-of-band management ranges; fixing it later means rebuilding the fabric.

<!-- section: switch-discovery-registration | objectives: 1.4.1 -->
## Discovering and registering switches

Discovery is **cascaded**. Each APIC first discovers only the leaf it is attached to. Once that leaf is registered, the APIC discovers the spines connected to it; as each spine is registered, the APIC discovers the leaves behind it. A switch learns the infra VLAN through LLDP and gets its TEP address from the APIC by DHCP.

To register a switch, go to **Fabric > Inventory > Fabric Membership**, tab **Nodes Pending Registration**. A new switch appears with node ID 0 and its serial number. Right-click it, choose Register and fill in:

| Field | Rule |
| --- | --- |
| Pod ID | Pod of the switch |
| Node ID | Greater than 100: IDs 1 to 100 are reserved for APICs. **Cannot be changed** once assigned |
| Node Name | Such as leaf201 or spine101 |
| Role | spine, leaf, virtualleaf, virtualspine, remote leaf, tier-2-leaf; a non-default role reboots the switch during registration |
| Rack Name | Default or a new rack |

To **pre-provision** a switch, use Create Fabric Node Member with its serial number before it is cabled: its status is Undiscovered, then Discovered once connected, and you register it. A hybrid switch can change role before discovery with `acidiag setrole <leaf/spine>` on the switch console; the command does not work once the switch is discovered.

A switch stuck in discovery runs a built-in validation with `show discoveryissues`, which checks the system state, DHCP, APIC reachability, infra VLAN, LLDP adjacency, versions and policy download:

```text
spine101# show discoveryissues
Checking the platform type................SPINE!
Check01 - System state - in-service                [ok]
Check02 - DHCP status                [ok]
    TEP IP: 10.0.72.65 Node Id: 101 Name: spine101
Check03 - AV details check                [ok]
Check04 - IP reachability to apic                [ok]
    Ping from switch to 10.0.0.1 passed
Check05 - infra VLAN received                [ok]
    infra vLAN:3914
Check06 - LLDP Adjacency                [ok]
    Found adjacency with LEAF
```

> **Exam tip.** A `[FAIL]` on DHCP status ("IP not assigned by dhcp server") or LLDP adjacency points to cabling, the infra VLAN or a switch the APIC has not registered yet: work down the cascade from the leaf attached to the APIC.

<!-- section: first-time-setup | objectives: 1.4.1 -->
## First Time Setup and fabric-wide settings

On first login the APIC GUI offers the **First Time Setup** wizard, with pages Fabric Membership, Management, vPC Pairs, BGP, DNS, NTP, Proxy and Global Configurations. Register at least one leaf and one spine to proceed (two of each recommended), and configure **at least one BGP route reflector** before Proceed to Summary is enabled.

The same route reflector setting lives at **System > System Settings > BGP Route Reflector**: enter the fabric Autonomous System Number and add spine node IDs under Route Reflector Nodes. Configure more than one spine for redundancy. Without route reflectors, the fabric cannot distribute routes learned from external routers (L3Out).

DNS and NTP servers configured by the wizard go into the default DNS and NTP policies and use the out-of-band connection.

<!-- section: access-policy-model | objectives: 1.4.2 -->
## The access policy chain

**Fabric policies** (Fabric > Fabric Policies) govern fabric ports and fabric-wide behavior. **Access policies** (Fabric > Access Policies) govern leaf ports facing servers, routers, switches and hypervisors. A tenant EPG cannot use a port or a VLAN until the access policies beneath it exist.

| Object | Answers | Notes |
| --- | --- | --- |
| VLAN pool | Which VLANs? | Encapsulation blocks; allocation **static** or **dynamic** |
| Domain | Who may use them? | Physical, bridged external (L2), routed external (L3), VMM or Fibre Channel. **One domain uses one VLAN pool**; several domains may share a pool. A physical domain also serves hypervisor port groups created by hand and bound with static ports |
| Attachable Access Entity Profile (AAEP) | Where may the domain be used? | Links domains to interface policy groups; required to deploy VLAN pools on leaves |
| Interface policy group | How is the port configured? | Access port, port channel or vPC; bundles link level, CDP, LLDP, port channel and other policies, plus the AAEP |
| Interface profile and selectors | Which port numbers? | Applies a policy group to interfaces |
| Switch profile and selectors | Which leaves? | Applies interface profiles to node IDs |

Read the chain from a port upward: switch profile selects leaf 201, interface profile selects port 1/10, the policy group sets speed, LLDP and the AAEP, the AAEP permits a physical domain, and the domain points to a VLAN pool. The AAEP defines which VLANs are allowed on the port but provisions none: a VLAN appears only when an EPG is deployed there.

> **Exam trap.** An EPG with no domain association is accepted, but the APIC raises a fault and the deployment may not work. An EPG statically bound to a port also needs its encapsulation VLAN in a **static** block of the domain's pool.

<!-- section: configuring-access-ports | objectives: 1.4.2 -->
## Configuring access ports and vPCs

Since APIC 6.0(1), the **per-port configuration** (also called interface configuration) hides the profiles and selectors: you pick a node and an interface, and the APIC creates and maintains read-only switch and interface profiles for you. Cisco recommends it. Entry points:

- Fabric > Access Policies > Interface Configuration
- Fabric > Access Policies > Quick Start > Configure Interfaces
- Fabric > Inventory > pod > switch > Interface tab > Configure Interfaces

When an interface that a multinode selector (one selector in a profile applied to several leaves) already configures moves to the per-port configuration, configure the same interface on every node of that selector at once; otherwise a validation failure blocks the migration. The profiles-and-selectors method remains under Fabric > Access Policies > Switches > Leaf Switches > Profiles and Interfaces > Leaf Interfaces > Profiles.

A typical bare-metal setup:

1. In **Quick Start > Configure Interfaces**, choose node type Leaf, port type Access, aggregation Individual (or vPC), the node and interfaces, and create a leaf access port policy group with the needed link level, LLDP and port channel policies.
2. Under **Physical and External Domains > Physical Domains**, create domain PHYS-SRV with a new VLAN pool, static allocation, VLANs 1000 to 1099.
3. Under **Global Policies > Attachable Access Entity Profiles**, create SRV-AAEP, add domain PHYS-SRV, and reference SRV-AAEP from the policy group.

**vPC in ACI** has no peer link: the two leaves exchange vPC state over the fabric (IS-IS reachability, ZMQ messaging). Declare the pair under **Policies > Switch > Virtual Port Channel default**, Explicit vPC Protection Groups: a name such as Leaf201_202, a logical pair ID and the two switches. The **Virtual IP** shown is taken from the TEP pool and is the anycast TEP of the pair; remote leaves send traffic for vPC endpoints to it. A vPC interface policy group then bundles the member ports on both leaves.

> **Exam tip.** For a server that needs its links up before LACP negotiates (some boot cases), edit the port channel policy of the vPC policy group: keep LACP active and remove Suspend Individual Port.

<!-- section: deploying-epg-on-ports | objectives: 1.4.2 -->
## Deploying an EPG on ports

With access policies in place, the tenant side is short:

1. Associate the EPG with the domain (PHYS-SRV); both the port and the EPG must use the same domain, whose pool contains the VLAN.
2. Under the EPG, right-click **Static Ports**, choose **Deploy to Port**, and select pod, leaf or vPC path, and VLAN.

| Static port setting | Values | Default |
| --- | --- | --- |
| Mode | Trunk (traffic tagged with the VLAN ID), an 802.1p mode (Trunk (Native) on the 6.2 AEP page), Access (Untagged) | Trunk |
| Deployment Immediacy | On Demand, Immediate | On Demand |

An EPG deployed on a vPC must use the domain (and pool) assigned to the ports on both legs. Instead of per-port bindings, you can also associate an EPG with an AAEP to deploy it on every port that uses that AAEP.

<!-- section: key-points -->
## Key points

- APIC bringup screens: Connection Type, Cluster Details, Controller Registration, Summary. GiPo pool (225.0.0.0/15), TEP pool and infra VLAN (3914) cannot change without wiping the fabric.
- Discovery cascades from the APIC's leaf to the spines to the other leaves; register in Fabric Membership with node IDs above 100, which never change.
- At least one spine route reflector (System > System Settings > BGP Route Reflector) before external routing works.
- Access chain: VLAN pool, domain, AAEP, interface policy group, interface profile, switch profile. One pool per domain; static path bindings need static VLANs.
- Per-port interface configuration (6.0(1)+) is recommended; ACI vPC needs a protection group, not a peer link.
