Switches move frames inside a network; routers move packets between networks. A support technician must know which of the two a problem belongs to: a host that reaches its neighbors but not the internet points to the default gateway, while a host that reaches nothing on its own floor points to the switch port, its VLAN or the MAC address table. The exam tests these basic decisions, not routing protocols or switch configuration.

<!-- section: local-remote | objectives: 4.4.1 -->
## Local network or remote network

Before it sends a packet, a host compares the destination address with its own network, using its **subnet mask**:

| Destination | What the host does | Destination MAC address of the frame |
| --- | --- | --- |
| **Local**: same network as the host | Delivers directly; uses ARP to find the destination's MAC address | The destination host |
| **Remote**: any other network | Sends the packet to its **default gateway**; uses ARP to find the gateway's MAC address | The default gateway |

Example: PC1 is 192.168.10.25/24 with gateway 192.168.10.1.

- To 192.168.10.80: same network 192.168.10.0/24, so PC1 sends the frame straight to that host.
- To 192.168.20.15 or 203.0.113.7: other networks, so PC1 sends the frame to 192.168.10.1, the router.

Along the path, each router opens the frame, reads the destination IP address, chooses the next hop and builds a **new frame**. The **IP addresses stay the same** from end to end (unless NAT changes them at the edge); the **MAC addresses change at every router**, because a frame only crosses one link.

> **Exam trap.** A wrong subnet mask makes a host misjudge local and remote. With a /16 mask instead of /24, PC1 believes 192.168.20.15 is local, sends ARP requests that no one answers, and never uses its gateway for that address.

<!-- section: default-gateway | objectives: 4.4.1 -->
## The default gateway

The **default gateway** is the address of the router (or Layer 3 switch) interface on the host's own network. It must be in the **same subnet** as the host. A host gets it from DHCP or from a static setting.

| Symptom on the host | Cause |
| --- | --- |
| Reaches hosts in its subnet, nothing beyond | No default gateway, or a wrong one |
| Gateway set to an address in another subnet | Typing error in a static setting or wrong DHCP option |
| Gateway correct but does not answer `ping` | Router interface down, cabling, wrong VLAN, or ICMP filtered |
| Every host of the subnet loses the internet at once | The gateway itself or its upstream link, not the hosts |

A router has a default gateway too: its **default route**, used for every destination it has no more specific route for. `show ip route` names it "Gateway of last resort":

```text
R1# show ip route | begin Gateway
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.10.0/24 is directly connected, GigabitEthernet0/0/1
L        192.168.10.1/32 is directly connected, GigabitEthernet0/0/1
      203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C        203.0.113.0/30 is directly connected, GigabitEthernet0/0/0
L        203.0.113.2/32 is directly connected, GigabitEthernet0/0/0
```

`C` marks a network connected to an interface of R1 (local to the router), `L` the router's own address on it, and `S*` the static default route toward the provider at 203.0.113.1. Hosts of 192.168.10.0/24 use 192.168.10.1 as their gateway.

<!-- section: layer2-layer3-switches | objectives: 4.4.1 -->
## Layer 2 and Layer 3 switches

| Device | Forwards by | Between VLANs | Typical place |
| --- | --- | --- | --- |
| **Layer 2 switch** | MAC address, inside one VLAN | No: needs a router or a Layer 3 switch | Access layer, desks and phones |
| **Layer 3 switch** | MAC address inside a VLAN, IP address between VLANs | Yes, at wire speed, through a routed interface per VLAN (switched virtual interface, SVI) | Core or distribution of a campus, routing between internal VLANs |
| **Router** | IP address | Yes | Edge: internet and WAN links, NAT, VPN |

On a Layer 3 switch, routing must be enabled (`ip routing`) and each VLAN gets an SVI whose address is the hosts' default gateway:

```text
SW1# show ip interface brief | include Vlan
Vlan1                  unassigned      YES unset  administratively down down
Vlan10                 192.168.10.1    YES manual up                    up
Vlan20                 192.168.20.1    YES manual up                    up
```

Hosts of VLAN 10 use 192.168.10.1 as their gateway, hosts of VLAN 20 use 192.168.20.1. A Layer 2 switch can also have an IP address on a VLAN interface, but only to be managed (SSH, monitoring): it does not route users' traffic.

> **Exam trap.** A Layer 2 switch with an IP address is still a Layer 2 switch. Two VLANs on it cannot talk to each other until traffic goes through a router or a Layer 3 switch.

<!-- section: mac-address-table | objectives: 4.5.1 -->
## The MAC address table

A switch builds its **MAC address table** (also called the CAM table) by itself:

1. **Learn**: for each frame received, it records the **source** MAC address, the port and the VLAN.
2. **Forward**: it looks up the **destination** MAC address. Known address: the frame leaves only by that port. Unknown address, broadcast (`ffff.ffff.ffff`) or most multicasts: the frame is **flooded** out of every port of the same VLAN except the one it came in on.
3. **Age**: an entry not refreshed is removed after the aging time, **300 seconds** by default on Catalyst switches.

An engineer can also add **static** entries, which never age out.

```text
SW1# show mac address-table vlan 10
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.56aa.0101    DYNAMIC     Gi1/0/3
  10    0050.56aa.0102    DYNAMIC     Gi1/0/48
  10    0050.56aa.0103    DYNAMIC     Gi1/0/48
Total Mac Addresses for this criterion: 3
```

One address on Gi1/0/3 is a directly connected device. Several addresses on Gi1/0/48 mean that port leads to more devices: another switch, an access point, or a phone with a PC behind it.

> **Exam trap.** The MAC address table (switch: MAC address → port) is not the ARP table (host or router: IP address → MAC address). A switch floods a frame for an unknown destination; it does not send an ARP request for it.

<!-- section: mac-filtering | objectives: 4.5.1 -->
## MAC address filtering

MAC address filtering allows or blocks devices by their MAC address:

| Where | Feature | Behavior |
| --- | --- | --- |
| Cisco switch port | **Port security** | Limits the number of MAC addresses on a port, optionally to listed addresses; disabled by default; once enabled, the defaults are one address and **shutdown** on violation (the port goes err-disabled) |
| Home router or access point | Allow list or block list of MAC addresses | Only listed devices may join, or listed devices are refused |

Limits: a MAC address is easy to copy, so filtering is no substitute for WPA2/WPA3 or 802.1X; Apple recommends leaving it disabled on Wi-Fi routers. Phones and laptops with **private (random) Wi-Fi addresses** no longer match the list. A device moved to a port that allows only another address triggers a violation.

> **Exam tip.** A desk where a user plugged a small switch or a second computer and the port went dark (LED off, `err-disabled`) points to port security, not to a broken cable.

<!-- section: vlans | objectives: 4.5.1 -->
## VLANs

A **VLAN** splits one physical switch into separate logical networks. Each VLAN is its **own broadcast domain** and usually its own IP subnet: a broadcast in VLAN 10 never reaches VLAN 20, and traffic between them must be routed.

| Term | Meaning |
| --- | --- |
| **VLAN 1** | Default VLAN: every port belongs to it until assigned elsewhere |
| VLAN IDs | Normal range 1–1005 (1002–1005 reserved), extended range 1006–4094 |
| **Access port** | Carries one VLAN, for an endpoint |
| **Trunk port** | Carries several VLANs between switches, routers or access points, with an IEEE 802.1Q tag that names the VLAN of each frame |
| Voice VLAN | Second VLAN on an access port, for an IP phone, while the PC behind it stays in the data VLAN |

Typical uses: separate staff, guests, phones, printers and IoT devices so that each group gets its own addressing and security rules, and so that broadcasts stay small.

```text
SW1# show interfaces status
Port         Name               Status       Vlan       Duplex  Speed Type
Gi1/0/1      PC-Accounting      connected    10         a-full a-1000 10/100/1000BaseTX
Gi1/0/2      Printer-2F         notconnect   10           auto   auto 10/100/1000BaseTX
Gi1/0/5      Guest-Kiosk        connected    30         a-full  a-100 10/100/1000BaseTX
```

The `Vlan` column shows the VLAN of each access port (`trunk` for a trunk). A computer moved to the guest port Gi1/0/5 gets a guest address and loses access to internal servers: the cable is fine, the VLAN is different.

<!-- section: key-points -->
## Key points

- The host compares the destination with its own network (mask): local = ARP for the destination; remote = frame to the default gateway.
- IP addresses stay end to end; MAC addresses change at each router.
- The default gateway is in the host's subnet; without it, only local traffic works. A router's default route is its "Gateway of last resort".
- Layer 2 switch: forwards by MAC inside a VLAN. Layer 3 switch: also routes between VLANs with SVIs and `ip routing`. Router: edge, WAN, NAT.
- MAC table: learn source, forward on destination, flood unknown and broadcast in the VLAN, aging 300 s by default.
- MAC filtering: port security on switches (default one address, shutdown), allow or block lists on home routers; easy to bypass, broken by private Wi-Fi addresses.
- VLAN = broadcast domain; VLAN 1 by default; access port = one VLAN, 802.1Q trunk = several; inter-VLAN traffic needs routing.
