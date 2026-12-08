A first hop redundancy protocol (FHRP) gives hosts a **virtual gateway**: two or more routers or Layer 3 switches share a virtual IP address and a virtual MAC address, and one of them forwards for it. ENCOR expects you to **configure** HSRP and VRRP beyond the basics: version 2 and IPv6 for HSRP, VRRPv3 syntax, priority and preemption with a delay, object tracking, authentication and load sharing, then predict from an output which device forwards and why a failover did or did not happen.

<!-- section: fhrp-comparison | objectives: 3.3.3 -->
## HSRP and VRRP compared

| Item | HSRP | VRRPv3 |
| --- | --- | --- |
| Standard | Cisco proprietary | RFC 5798 |
| Roles | Active, Standby, other members in Listen | Master, Backup |
| Default priority | 100 (1-255) | 100; 255 = owner of the virtual address |
| Preemption | **Disabled** by default | **Enabled** by default |
| Timers | Hello 3 s, hold 10 s | Advertisement 1000 ms; master down after about three missed advertisements |
| Messages | v1 to 224.0.0.2, v2 to 224.0.0.102; UDP 1985 | 224.0.0.18 (IPv6 FF02::12); IP protocol 112 |
| Groups | v1 0-255, v2 0-4095 | 1-255 |
| IPv4 virtual MAC | v1 `0000.0c07.acXX`; v2 `0000.0c9f.f000` to `0000.0c9f.ffff` (group in hex) | `0000.5e00.01XX` |
| IPv6 | HSRP version 2 only; virtual MAC `0005.73a0.0000` to `0005.73a0.0fff` | Same VRRPv3 group syntax, `address-family ipv6`; MAC `0000.5e00.02XX` |
| Authentication | Text or MD5 | None in VRRPv3 |
| Tracking | `standby ... track`, default decrement 10 | `track ... decrement` |

Election in both: highest priority, then highest IP address. A device that comes back with a higher priority takes over only if **preemption** is configured on it (HSRP) or not disabled (VRRP).

HSRP states, in order: Initial (Init), Learn, Listen, Speak, Standby, Active. A third member of a group stays in Listen.

> **Exam trap.** HSRP version 1 and version 2 cannot interoperate on the same interface. If DSW1 runs `standby version 2` and DSW2 the default version 1, they do not hear each other and both become active.

<!-- section: hsrp-configuration | objectives: 3.3.3 -->
## Configuring HSRP with tracking

DSW1 and DSW2 are the distribution switches of VLAN 10 (10.1.10.0/24); hosts use 10.1.10.1. DSW1 must forward as long as its uplink Gi1/0/48 is up.

```text
DSW1(config)# track 1 interface GigabitEthernet1/0/48 line-protocol
DSW1(config-track)# exit
DSW1(config)# interface Vlan10
DSW1(config-if)# ip address 10.1.10.2 255.255.255.0
DSW1(config-if)# standby 10 ip 10.1.10.1
DSW1(config-if)# standby 10 priority 110
DSW1(config-if)# standby 10 preempt
DSW1(config-if)# standby 10 track 1 decrement 20
```

```text
DSW2(config)# interface Vlan10
DSW2(config-if)# ip address 10.1.10.3 255.255.255.0
DSW2(config-if)# standby 10 ip 10.1.10.1
```

| Command | Effect |
| --- | --- |
| `standby 10 ip 10.1.10.1` | Group 10 and its virtual IP; must be the same on every member |
| `standby 10 priority 110` | Higher than DSW2's default 100 |
| `standby 10 preempt` | DSW1 takes the active role back whenever its priority is the highest |
| `track 1 interface ... line-protocol` | Object 1 goes down when the uplink's line protocol goes down |
| `standby 10 track 1 decrement 20` | While object 1 is down, DSW1's priority is 110 - 20 = 90 (without `decrement`, the default is 10) |

The uplink fails. Output on DSW1:

```text
DSW1# show standby Vlan10
Vlan10 - Group 10
  State is Active
    2 state changes, last state change 01:15:22
  Virtual IP address is 10.1.10.1
  Active virtual MAC address is 0000.0c07.ac0a
    Local virtual MAC address is 0000.0c07.ac0a (v1 default)
  Hello time 3 sec, hold time 10 sec
    Next hello sent in 1.904 secs
  Preemption enabled
  Active router is local
  Standby router is 10.1.10.3, priority 100 (expires in 8.512 sec)
  Priority 90 (configured 110)
    Track object 1 state Down decrement 20
  Group name is "hsrp-Vl10-10" (default)
```

DSW1 is still active at priority 90, below DSW2's 100. The reason is on **DSW2**: it has no `standby 10 preempt`, so it does not take over from a working active router with a lower priority. DSW1's own `Preemption enabled` only allows DSW1 to take the role back. Fix: `standby 10 preempt` on DSW2. The MAC `0000.0c07.ac0a` confirms version 1, group 10 (0x0a).

> **Exam trap.** Tracking alone never causes a failover: the decrement must bring the priority **below** the peer's, and the peer must preempt. With `decrement 10` (the default), DSW1 would fall to 100, equal to DSW2: no takeover, since a tie does not move the active role.

<!-- section: hsrp-options | objectives: 3.3.3 -->
## HSRP options: version 2, IPv6, timers, authentication, load sharing

```text
DSW1(config)# interface Vlan10
DSW1(config-if)# standby version 2
DSW1(config-if)# standby 10 preempt delay minimum 60
DSW1(config-if)# standby 10 timers msec 250 msec 750
DSW1(config-if)# standby 10 authentication md5 key-string HsrpKey10
DSW1(config-if)# exit
DSW1(config)# interface Vlan30
DSW1(config-if)# standby version 2
DSW1(config-if)# standby 30 ipv6 autoconfig
```

| Command | Effect |
| --- | --- |
| `standby version 2` | Groups 0-4095, MAC `0000.0c9f.fXXX`, 224.0.0.102; required for IPv6. Must match on all members |
| `preempt delay minimum 60` | Waits 60 s before preempting (default 0), so that routing and uplinks are ready after a reload; `reload` and `sync` delays also exist |
| `timers msec 250 msec 750` | Hello 250 ms, hold 750 ms for faster failover (defaults 3 s and 10 s). In version 1, non-active members learn the timers from the active router, but not millisecond timers: configure them on every member, or use version 2, which advertises timers in milliseconds |
| `authentication md5 key-string ...` | MD5 authentication; a `key-chain` can be used instead. A mismatch means the peers ignore each other's hellos |
| `standby 30 ipv6 autoconfig` | IPv6 group with a virtual link-local address derived from the virtual MAC; needs `ipv6 unicast-routing` |

**Load sharing.** One HSRP group has a single active forwarder, so the standby device's uplink is idle. Two ways to use both:

- **Per VLAN:** DSW1 active for VLAN 10 (priority 110), DSW2 active for VLAN 20, both with `preempt`, usually aligned with the spanning tree root of each VLAN.
- **MHSRP (multiple HSRP groups) on one subnet:** groups 1 and 2 with two virtual IPs; DSW1 active for group 1, DSW2 for group 2; half the hosts use each virtual IP as gateway (usually through two DHCP scopes). Cisco recommends `preempt` so the sharing is restored after a failure.

```text
DSW1# show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl10        10   110 P Active  local           10.1.10.3       10.1.10.1
Vl20        20   100 P Standby 10.1.20.3       local           10.1.20.1
```

The `P` column shows preemption; `local` shows the role of the device where the command runs.

<!-- section: vrrpv3-configuration | objectives: 3.3.3 -->
## Configuring VRRPv3

On IOS XE, VRRPv3 is enabled globally, then each group is created per address family under the interface:

```text
DSW1(config)# fhrp version vrrp v3
DSW1(config)# interface Vlan20
DSW1(config-if)# ip address 10.1.20.2 255.255.255.0
DSW1(config-if)# vrrp 20 address-family ipv4
DSW1(config-if-vrrp)# address 10.1.20.1 primary
DSW1(config-if-vrrp)# priority 110
DSW1(config-if-vrrp)# preempt delay minimum 30
DSW1(config-if-vrrp)# track 1 decrement 20
```

| Command | Effect |
| --- | --- |
| `fhrp version vrrp v3` | VRRPv3 syntax; when VRRPv3 is in use, VRRPv2 is unavailable |
| `vrrp 20 address-family ipv4` | Group 20 for IPv4 (`ipv6` for IPv6; an IPv6 group needs a primary link-local virtual address) |
| `address 10.1.20.1 primary` | Virtual IP; `secondary` adds more addresses |
| `priority 110` | Default 100 |
| `preempt delay minimum 30` | Preemption is already on by default; this only delays it |
| `track 1 decrement 20` | Lowers the priority by 20 while object 1 is down |
| `timers advertise 1000` | Advertisement interval in ms (1000 is the default) |
| `vrrpv2` | Also sends VRRPv2 to interoperate with devices that support only VRRPv2 |

Output on DSW2 (default priority 100):

```text
DSW2# show vrrp
Vlan20 - Group 20 - Address-Family IPv4
  State is BACKUP
  State duration 1 mins 41.856 secs
  Virtual IP address is 10.1.20.1
  Virtual MAC address is 0000.5E00.0114
  Advertisement interval is 1000 msec
  Preemption enabled
  Priority is 100
  Master Router is 10.1.20.2, priority is 110
  Master Advertisement interval is 1000 msec (learned)
  Master Down interval is 3609 msec (expires in 3297 msec)
```

DSW2 is backup because the master (DSW1, 10.1.20.2) has priority 110. `0000.5E00.0114` = VRRP IPv4 MAC of group 20 (0x14). The master down interval is three advertisement intervals plus a skew that is shorter for higher priorities (RFC 5798): with priority 100, 3000 + 609 ms. If DSW1's tracked object goes down, DSW1 falls to 90; DSW2 preempts **by default** and becomes master.

**Address owner.** If the virtual address is the real address of a member's interface, that member is the owner: priority 255 (`Priority is 255 (owner mode)`), master whenever it is up.

> **Exam trap.** VRRP's forwarder is the **master**, HSRP's is the **active** router. The VRRP command that verifies it is `show vrrp` (or `show vrrp brief`), never `show standby`. And VRRPv3 has no `authentication` command: a requirement to authenticate FHRP messages points to HSRP.

<!-- section: fhrp-troubleshooting | objectives: 3.3.3 -->
## Troubleshooting FHRP configurations

| Observation | Likely cause |
| --- | --- |
| Both devices Active (HSRP) or both MASTER (VRRP) | They do not receive each other's messages: VLAN missing on the trunk between them, different group numbers, HSRP version mismatch, authentication mismatch, ACL |
| Higher priority device stays Standby | HSRP preemption not configured on it |
| Uplink down, device still forwarding | No tracking, decrement too small (equal priority is not enough), or the peer does not preempt |
| Failover after a reload happens before routing is ready | No preempt delay: add `preempt delay minimum`. A reloaded switch that has not yet heard any hello becomes active without preempting, so Cisco also recommends `standby delay minimum 30 reload 60` (delays group initialization after the interface comes up or the device reloads), in particular on VLAN interfaces |
| Flapping state changes | Hellos lost (congestion, errors) or aggressive millisecond timers |
| VRRP group configured but the old `vrrp ... ip` syntax rejected | `fhrp version vrrp v3` is configured: use `vrrp ... address-family` |
| Hosts lose their gateway when one switch fails | Hosts use a physical address as gateway, or the virtual IP differs between members |

> **Exam tip.** Compute the current priority first (configured value minus every active decrement), compare it with the peer's, then apply the preemption rule of the protocol: HSRP needs `preempt` on the device that should take over; VRRP preempts unless told otherwise.

<!-- section: key-points -->
## Key points

- HSRP: Cisco, Active/Standby, priority 100, preemption off, hello 3 s / hold 10 s, UDP 1985; v1 groups 0-255, v2 0-4095.
- HSRP MACs: v1 `0000.0c07.acXX`, v2 `0000.0c9f.fXXX`; v1 and v2 do not interoperate; IPv6 needs version 2.
- VRRPv3: RFC 5798, Master/Backup, priority 100 (owner 255), preemption on, 1000 ms, 224.0.0.18, MAC `0000.5e00.01XX`, no authentication.
- VRRPv3 syntax: `fhrp version vrrp v3`, `vrrp <group> address-family ipv4`, `address <ip> primary`.
- Tracking: `track <n> interface ... line-protocol`, then `standby <g> track <n> decrement <x>` (default 10) or `track <n> decrement <x>` under VRRP.
- A tracked failure moves the role only if the new priority is lower than the peer's and the peer preempts.
- `preempt delay minimum` delays the takeover; MHSRP or per-VLAN groups share the load.
- Verify with `show standby [brief]` and `show vrrp [brief]`.
