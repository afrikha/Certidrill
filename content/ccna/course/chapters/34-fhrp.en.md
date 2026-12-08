Hosts usually know a single default gateway. A first hop redundancy protocol (FHRP) lets two or more routers or Layer 3 switches share a **virtual IP address** and a **virtual MAC address** that hosts use as their gateway, so one device can fail without reconfiguring the hosts. The CCNA v2.0 objective is to **interpret the operational status** of HSRP and VRRP: read `show standby` and `show vrrp` output, say which device forwards traffic, and explain why a failover did or did not happen.

<!-- section: fhrp-concepts | objectives: 3.4.1 -->
## How an FHRP works

The members of a group elect one forwarder. It answers ARP requests for the virtual IP with the virtual MAC and forwards the frames sent to that MAC. The others monitor its hello or advertisement messages; when they stop, the next device in line takes over the same virtual IP and MAC, so the hosts' ARP caches stay valid.

```text
              hosts: default gateway 10.1.10.1
                         |
                 VLAN 10 (10.1.10.0/24)
          +--------------+--------------+
   DSW1 Vlan10 10.1.10.2         DSW2 Vlan10 10.1.10.3
   HSRP group 10, virtual IP 10.1.10.1
```

| Item | HSRP | VRRP |
| --- | --- | --- |
| Standard | Cisco proprietary | IETF, VRRPv3 in RFC 5798 (IPv4 and IPv6) |
| Forwarder / others | Active / Standby (more members: Listen) | Master / Backup |
| Default priority | 100 | 100 (backups 1-254, RFC 5798); 255 = owner of the virtual address |
| Preemption by default | **Disabled** | **Enabled** |
| Timers | Hello 3 s, hold 10 s | Advertisement 1 s (VRRPv3 shows 1000 msec) |
| IPv4 virtual MAC | v1 `0000.0c07.acXX`, v2 `0000.0c9f.fXXX` (XX/XXX = group in hex) | `0000.5e00.01XX` |
| Messages | v1 to `224.0.0.2`, v2 to `224.0.0.102`, UDP 1985 | `224.0.0.18` (IPv6 `FF02::12`), IP protocol 112 |
| Groups | v1 0-255, v2 0-4095 | 1-255 |
| Virtual IP = an interface address | No owner role: configure a spare address of the subnet | Allowed (RFC 5798): that router is the address owner, has priority 255 and is master whenever it is up |
| IPv6 | HSRP version 2 | VRRPv3 |

Election in both protocols: highest priority wins; on a tie, the highest interface IP address wins. Without preemption, a device that comes back with a higher priority does **not** take the role back.

> **Exam trap.** The hosts' default gateway must be the **virtual** IP. If DHCP hands out `10.1.10.2` (DSW1's own address), hosts lose their gateway when DSW1 fails, although HSRP fails over correctly.

<!-- section: hsrp-status | objectives: 3.4.1 -->
## Reading HSRP status

Configuration behind the outputs (DSW2 has the same lines with its own address, the default priority 100 and no `preempt`):

```text
DSW1(config)# interface Vlan10
DSW1(config-if)# ip address 10.1.10.2 255.255.255.0
DSW1(config-if)# standby version 2
DSW1(config-if)# standby 10 ip 10.1.10.1
DSW1(config-if)# standby 10 priority 110
DSW1(config-if)# standby 10 preempt
```

```text
DSW1# show standby Vlan10
Vlan10 - Group 10 (version 2)
  State is Active
    2 state changes, last state change 00:12:41
  Virtual IP address is 10.1.10.1
  Active virtual MAC address is 0000.0c9f.f00a (MAC In Use)
    Local virtual MAC address is 0000.0c9f.f00a (v2 default)
  Hello time 3 sec, hold time 10 sec
    Next hello sent in 1.216 secs
  Preemption enabled
  Active router is local
  Standby router is 10.1.10.3, priority 100 (expires in 9.344 sec)
  Priority 110 (configured 110)
  Group name is "hsrp-Vl10-10" (default)
```

```text
DSW2# show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl10        10   100   Standby 10.1.10.2       local           10.1.10.1
```

How to read them:

| Field | What it tells you |
| --- | --- |
| `State is Active` / `State` column | The role of **this** device in the group |
| `Active router is local` / `Active` = `local` | This device forwards for the virtual IP |
| `Standby router is 10.1.10.3` | The device that takes over first |
| `Virtual MAC ... 0000.0c9f.f00a` | Version 2, group 10 (`00a` hex); version 1 would show `0000.0c07.ac0a` |
| `Priority 110 (configured 110)` | Current and configured priority; a lower current value means a tracked object decremented it |
| `Preemption enabled` / `P` | This device takes the active role back when its priority is higher |
| `2 state changes` | Many changes with a recent timestamp suggest flapping |

HSRP states, in the order a device goes through them:

| State | Meaning |
| --- | --- |
| Init (Initial) | HSRP is not running: just configured, or interface down |
| Learn | No virtual IP configured locally and none learned yet from the active router |
| Listen | Knows the virtual IP, but is neither active nor standby (third member) |
| Speak | Sends hellos and takes part in the election |
| Standby | Next in line; monitors the active router |
| Active | Forwards traffic sent to the virtual MAC |

Interface **tracking** lowers the priority when an uplink fails, so that a better-connected peer can take over:

```text
DSW1(config)# track 1 interface GigabitEthernet1/0/48 line-protocol
DSW1(config)# interface Vlan10
DSW1(config-if)# standby 10 track 1 decrement 20
```

If the uplink fails, DSW1 drops from 110 to 90, below DSW2's 100. DSW2 becomes active **only if DSW2 has `standby 10 preempt`**: with the configuration above it does not, so DSW1 stays active with a dead uplink.

> **Exam trap.** A router with priority 150 that shows `Standby` while a router with priority 100 is `Active` is not a fault when the `P` flag is missing: HSRP preemption is off by default, and the first router to come up kept the role.

<!-- section: vrrp-status | objectives: 3.4.1 -->
## Reading VRRP status

On IOS XE, the current syntax is VRRPv3, enabled globally before the groups are configured:

```text
DSW1(config)# fhrp version vrrp v3
DSW1(config)# interface Vlan20
DSW1(config-if)# vrrp 20 address-family ipv4
DSW1(config-if-vrrp)# address 10.1.20.1 primary
DSW1(config-if-vrrp)# priority 120
```

```text
DSW1# show vrrp
Vlan20 - Group 20 - Address-Family IPv4
  State is MASTER
  Virtual IP address is 10.1.20.1
  Virtual MAC address is 0000.5E00.0114
  Advertisement interval is 1000 msec
  Preemption enabled
  Priority is 120
  Master Router is 10.1.20.2 (local), priority is 120
```

```text
DSW2# show vrrp
Vlan20 - Group 20 - Address-Family IPv4
  State is BACKUP
  Virtual IP address is 10.1.20.1
  Virtual MAC address is 0000.5E00.0114
  Advertisement interval is 1000 msec
  Preemption enabled
  Priority is 100
  Master Router is 10.1.20.2, priority is 120
```

| Field | What it tells you |
| --- | --- |
| `State is MASTER` / `BACKUP` | Forwarder or waiting member (`INIT`: not running, interface down) |
| `Master Router is ... (local)` | This device is the master; without `(local)`, the address of the current master |
| `0000.5E00.0114` | VRRP IPv4 MAC, group 20 = `0x14` |
| `Preemption enabled` | Default: a higher-priority backup takes over as soon as it hears a lower-priority master |
| `Advertisement interval is 1000 msec` | One advertisement per second; a backup declares the master down after about three missed advertisements |

With preemption enabled by default, VRRP role changes follow priority changes immediately: if DSW2 is raised to 130, it becomes master without any other command. VRRP has no separate "standby" role: every non-master member is a backup, and the highest-priority backup wins when the master fails.

> **Exam trap.** VRRP's master is "master", never "active"; HSRP's forwarder is "active", never "master". A question asking which `show` command confirms the VRRP master expects `show vrrp` (or `show vrrp brief`), not `show standby`.

<!-- section: fhrp-troubleshooting | objectives: 3.4.1 -->
## Interpreting abnormal states

| Observation | Likely cause | What to check |
| --- | --- | --- |
| Both devices `Active` (HSRP) or both `MASTER` (VRRP) | They do not receive each other's messages | VLAN allowed on the trunk between them, link up, ACL, same group number, same HSRP version |
| Higher priority, but `Standby` | HSRP preemption not configured | `P` flag in `show standby brief` |
| Uplink down, device still active | No tracking, or decrement too small, or peer without preemption | Current priority versus the peer's; `preempt` on the peer |
| Frequent state changes | Hellos lost (congestion, errors, flapping link) | `state changes` counter and its timestamp, interface errors |
| State `Init`/`Initial` | Interface down or group not fully configured | `show ip interface brief`, virtual IP present |
| `Listen` on a third device | Normal: neither active nor standby | Nothing |
| Hosts fail although one device is active | Hosts use a physical address as gateway, or virtual IP differs between devices | DHCP `default-router`, virtual IP in each output |

Questions often combine two facts: for example "DSW1 priority 110, tracked uplink with decrement 20, DSW2 priority 100 with preemption, uplink fails": DSW1 falls to 90, so DSW2 becomes active; when the uplink returns, DSW1 goes back to 110 and becomes active again only if DSW1 also preempts.

> **Exam tip.** Do the arithmetic before reading the options: current priority = configured priority minus every active decrement. Then apply the preemption rule of the protocol (HSRP off, VRRP on by default).

<!-- section: key-points -->
## Key points

- Hosts use the virtual IP as gateway; the forwarder answers ARP with the virtual MAC.
- HSRP: Cisco, Active/Standby, priority 100, preemption off, hello 3 s / hold 10 s, MAC `0000.0c07.acXX` (v1) or `0000.0c9f.fXXX` (v2).
- VRRP: RFC 5798, Master/Backup, priority 100 (255 = owner), preemption on, 1 s advertisements, MAC `0000.5e00.01XX`, virtual IP may be an interface address.
- Election: highest priority, then highest IP; no takeover without preemption.
- Two active/master devices = they cannot hear each other (trunk, VLAN, group, version).
- Tracking lowers priority; the peer still needs preemption to take over.
- `show standby [brief]` for HSRP, `show vrrp [brief]` for VRRP.
