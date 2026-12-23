"The network is down for my container", says the application team, while every port of the leaf pair is green. Between the process and Leaf101, the frame crosses a namespace, a virtual cable, a bridge, a bond and perhaps a subinterface, all inside the Linux host. Topic 4.7 asks you to troubleshoot that path. The method is always the same: draw the path, find the last interface where the packet is seen, and read the state of the next one. The examples use a Linux host whose two uplinks form an LACP bond.

<!-- section: path | objectives: 4.7.1 -->
## The path of a packet

```text
container c1                 host                                 leaf pair
[ eth0 ]====[ veth-c1 ]--[ br0 ]--[ bond0 ]--+--[ eth0 ]---- Leaf101 --+
10.1.10.11   VLAN 10,     VLAN     trunk     |                         | vPC 10
             untagged     filter   10,20     +--[ eth1 ]---- Leaf102 --+
```

| Object | What it is | What it does to the frame |
| --- | --- | --- |
| Network namespace | A separate network stack: interfaces, routes, ARP table, firewall rules | Nothing, but the host commands don't see inside it |
| veth pair | A virtual cable with two ends. If one end is down, the other loses its carrier | Carries it from one namespace to the other |
| Bridge | A software switch. The interfaces attached to it are its ports | Forwards by MAC address, and by VLAN **only** if `vlan_filtering` is 1 |
| Subinterface `bond0.30` | A VLAN device on top of a parent | Adds tag 30 on output, removes it on input |
| Bond | Several physical ports seen as one | Chooses one member per flow or per packet, according to the mode |

Two designs give a container its VLAN:

| | VLAN-aware bridge | One bridge per VLAN |
| --- | --- | --- |
| Uplink in the bridge | `bond0`, tagged | `bond0.10` in `br10`, `bond0.20` in `br20` |
| Where the VLAN is defined | On each bridge port, with `bridge vlan` | In the subinterface, with `ip link` |
| Typical fault | VLAN missing on one port, wrong PVID | Container attached to the wrong bridge, wrong VLAN ID in the subinterface |

> **Exam trap.** The kernel creates bridges with VLAN filtering **off**. `bridge vlan add` then changes nothing in forwarding: containers of "different VLANs" on the same bridge see each other's broadcasts.

<!-- section: build | objectives: 4.7.1 -->
## The commands that build it

The first design, for one container:

```bash
ip link add bond0 type bond mode 802.3ad miimon 100 lacp_rate fast xmit_hash_policy layer3+4
ip link set eth0 master bond0
ip link set eth1 master bond0
ip link add br0 type bridge vlan_filtering 1
ip link set bond0 master br0
bridge vlan add dev bond0 vid 10

ip link add veth-c1 type veth peer name eth0 netns c1
ip link set veth-c1 master br0
bridge vlan add dev veth-c1 vid 10 pvid untagged
bridge vlan del dev veth-c1 vid 1
```

`pvid` classifies untagged frames that **enter** the port; `untagged` removes the tag from frames that **leave** it. An access port needs both. On the trunk, `vid 10` alone keeps the tag. Each port also starts with PVID 1, hence the last command. For a frame that crosses the bridge, the rules of the input port apply first, then those of the output port.

Three other settings change what a port does:

- `isolated on`: the port exchanges frames only with ports that are **not** isolated.
- Spanning tree is off by default. If you enable it, a new port waits about 30 seconds (15 in listening, 15 in learning) before it forwards.
- To give the host its own address in VLAN 10 with an interface `br0.10`, the bridge itself must be a member of the VLAN: `bridge vlan add dev br0 vid 10 self`.

The second design replaces the VLAN filter:

```bash
ip link add link bond0 name bond0.30 type vlan id 30
ip link add br30 type bridge
ip link set bond0.30 master br30
ip link set veth-c1 master br30
```

On the NX-OS side, both designs expect the same trunk:

```text
Leaf101(config)# interface port-channel 10
Leaf101(config-if)# switchport mode trunk
Leaf101(config-if)# switchport trunk allowed vlan 10,20
Leaf101(config-if)# vpc 10
Leaf101(config-if)# interface ethernet 1/10
Leaf101(config-if)# switchport mode trunk
Leaf101(config-if)# switchport trunk allowed vlan 10,20
Leaf101(config-if)# channel-group 10 mode active
```

<!-- section: find-veth | objectives: 4.7.1 -->
## Find the host end of a container interface

Every container calls its interface `eth0`. The number after `@if` is the index of the other end:

```text
# ip netns exec c1 ip link show eth0
2: eth0@if7: ... link-netnsid 0
# ip link show veth-c1
7: veth-c1@if2: ... master br0 ... link-netns c1
```

`eth0` of c1 has interface 7 of the host as its peer: `veth-c1`, a port of `br0`. The file `/sys/class/net/eth0/iflink`, read in the container, gives the same number.

`ip netns` lists only named namespaces, and Docker doesn't put its own there. Use the process ID: `docker inspect -f '{{.State.Pid}}' web`, then `nsenter -t <PID> -n ip addr`. With `-n`, only the network namespace changes, so you keep the host's tools even if the image has none.

<!-- section: vlan-fault | objectives: 4.7.1 -->
## Worked example: same host yes, gateway no

Container c1 (10.1.10.11, VLAN 10) reaches c2 on the same host but not its gateway 10.1.10.1. Container c3, in VLAN 20, reaches its own gateway.

Before any command, this eliminates most causes. c1 to c2 works: the veth pair, the namespace and the PVID are good. c3 works: the bond, the cables and the leaf ports are good. What remains is VLAN 10, between the bridge and the leaf. Capture on both sides of the bridge:

```text
# tcpdump -enni veth-c1 arp
1e:2d:c8:70:7e:b2 > ff:ff:ff:ff:ff:ff, ethertype ARP (0x0806), length 42: Request who-has 10.1.10.1 tell 10.1.10.11, length 28
# tcpdump -enni bond0 arp
(nothing)
```

The request enters the bridge and doesn't leave it. Read the VLAN table:

```text
# bridge vlan show
port              vlan-id
bond0             1 PVID Egress Untagged
                  20
br0               1 PVID Egress Untagged
veth-c1           10 PVID Egress Untagged
veth-c2           10 PVID Egress Untagged
veth-c3           20 PVID Egress Untagged
```

VLAN 10 is missing on `bond0`. After `bridge vlan add dev bond0 vid 10`, the ping works and the capture shows the tag:

```text
veth-c1: ethertype IPv4 (0x0800), length 98: 10.1.10.11 > 10.1.10.1: ICMP echo request
bond0:   ethertype 802.1Q (0x8100), length 102: vlan 10, p 0, ethertype IPv4 (0x0800), 10.1.10.11 > 10.1.10.1: ICMP echo request
```

The four additional bytes are the 802.1Q tag. If the request had left `bond0` with its tag and without an answer, the next place to look would be the leaf: `show interface port-channel 10 trunk`, then `show mac address-table vlan 10`.

> **Exam tip.** Always use `tcpdump -e`: without it the VLAN tag isn't displayed. In a filter, put `vlan` first (`vlan 10 and icmp`), because this keyword shifts the offsets used by the rest of the expression.

<!-- section: bond | objectives: 4.7.1 -->
## Bonds and vPC

The mode of the bond and the configuration of the switch must agree:

| Bond mode | Switch side |
| --- | --- |
| `802.3ad` | LACP: `channel-group 10 mode active`, in a vPC if the host is connected to two switches |
| `balance-rr` (kernel **default**), `balance-xor`, `broadcast` | Static channel: `mode on` |
| `active-backup`, `balance-tlb`, `balance-alb` | Ordinary ports, no channel |

An interface that is up proves little here. Read `/proc/net/bonding/bond0`:

| | Healthy | Two leafs, no vPC | Switch without LACP |
| --- | --- | --- | --- |
| `Number of ports` (active aggregator) | 2 | 1 | 1 |
| `Partner Mac Address` | One system | One system for `eth0`, another for `eth1` | `00:00:00:00:00:00` |
| `Aggregator ID` of the members | 1 and 1 | 1 and 2 | 1 and 2 |
| `MII Status` of the members | up | up | up |

In the last two columns `bond0` is still up, with half of its bandwidth. The transmit policy chooses the member. The default, `layer2`, uses the MAC addresses, so all the traffic toward one gateway stays on one link; `layer3+4` also uses IP addresses and ports.

LACP combines only links that lead to the **same** system. With vPC, both leafs present one LACP system to the host, provided that the vPC number is the same on both.

The opposite error is a host left in `balance-rr`, the default mode, in front of an LACP port channel. The host sends no LACP packet, so by default NX-OS suspends the ports.

On the leaf, `show port-channel summary` gives the state of each member and `show vpc` the consistency. The command behind this suspension is `lacp suspend-individual`. A server that needs the port before its bond exists, for example to boot from the network, can therefore fail to start; `no lacp suspend-individual` on the port channel solves it.

<!-- section: mtu-routing | objectives: 4.7.1 -->
## MTU, PVID and routing faults

**MTU.** The container and its veth are at 9000, `br0` and `bond0` at 1500:

```text
ping -M do -s 1472 10.1.10.1    success
ping -M do -s 8972 10.1.10.1    100% packet loss, no error message
ping -M do -s 8973 10.1.10.1    ping: local error: message too long, mtu=9000
```

Small packets work, sessions open, and transfers freeze. A bridge doesn't fragment and sends no ICMP message: it drops in silence. The local error of the last line concerns only the container's own interface. The MTU must be consistent on veth, bridge, bond, its members **and** the switch ports. A Layer 2 interface of NX-OS has an MTU of 1500 bytes by default, can use the system jumbo MTU (9216 by default), and drops larger frames. Subtract 28 bytes (IP and ICMP headers) to choose the size of the ping.

**PVID.** A port has only one PVID. Adding `vid 20 pvid untagged` to a port that already had PVID 10 moves the container to VLAN 20 and leaves VLAN 10 in the list without its `PVID` flag. The table looks almost correct; the ping fails.

**Routing and NAT.** Docker's default bridge network isn't an extension of the VLAN. The host **routes** and hides the containers behind its own address:

| Network type | Address and MAC address seen by the leaf | Check on the host |
| --- | --- | --- |
| Docker bridge (default) | Those of the host | `sysctl net.ipv4.ip_forward`, `iptables -t nat -L`, published ports |
| Linux bridge that includes the uplink | Those of the container | `bridge vlan show`, `bridge fdb show br br0` |
| macvlan | Those of the container | Several MAC addresses per port must be allowed on the switch. The container can't reach its own host: this is by design |
| ipvlan | The address of the container, with the MAC address of the parent interface | Suits a switch port that accepts one MAC address only |

Docker also sets the default policy for forwarded packets to drop when it enables forwarding itself. On a host that didn't forward packets before, other traffic between its interfaces is then dropped too. Put your own rules in the chain `DOCKER-USER`, which is evaluated before the rules of Docker.

<!-- section: method | objectives: 4.7.1 -->
## From symptom to command

| Symptom | Probable cause | Check |
| --- | --- | --- |
| No carrier on `eth0` in the container | Other end of the veth down | `ip link show` on the host |
| Containers of one host talk, nothing outside | VLAN missing on the uplink, or uplink not in the bridge | `bridge vlan show`, `bridge link show` |
| One VLAN fails, the others work | Allowed VLANs, on `bond0` or on the leaf trunk. To add VLAN 30 on the leaf, use `switchport trunk allowed vlan add 30`: without `add`, the list is replaced | `bridge vlan show dev bond0`, `show interface trunk` |
| About half of the flows fail | One bad member, or bond mode different from the switch | `/proc/net/bonding/bond0`, `show port-channel summary` |
| Ping works, transfers hang | MTU | `ping -M do -s` with a large size |
| Request seen on `bond0` with the tag, no answer | Switch, gateway or return route | `show mac address-table`, `show ip arp` |
| Answer seen on `bond0`, not on the veth | VLAN or MAC table of the bridge, host firewall | `bridge fdb show br br0` |

`ip neigh` in the container gives a quick first separation. `FAILED` for the gateway: the problem is at Layer 2, before any routing. `REACHABLE`: Layer 2 works, look at routes, NAT and filters.

> **Exam trap.** The capture point changes the conclusion. "No packet on `eth1`" isn't a fault on a bond: the hash may have chosen `eth0`. Capture on `bond0`, or on both members.

<!-- section: key-points -->
## Key points

- Path: namespace, veth, bridge, optional subinterface, bond, physical port, leaf. Look for the last interface where the packet appears.
- `@ifN` gives the other end of a veth; `nsenter -t <PID> -n` enters the network of a Docker container.
- `vlan_filtering` is off by default. An access port needs `pvid` **and** `untagged`; the uplink needs each VLAN, tagged.
- 802.3ad needs LACP on the switch, and vPC if there are two switches. Check the number of ports in the active aggregator, not only that the bond is up.
- An MTU mismatch on a bridge drops large frames without any message.
- Docker's default bridge routes and translates; a bridge that contains the uplink, or macvlan, shows the container's MAC address to the leaf.
