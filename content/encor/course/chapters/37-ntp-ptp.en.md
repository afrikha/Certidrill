Every log message, certificate check, NetFlow record and troubleshooting timeline depends on correct time. Enterprise networks use **NTP** (Network Time Protocol) for device clocks, and **PTP** (Precision Time Protocol, IEEE 1588) where applications need far more precise synchronization, such as audio-video or industrial systems. The ENCOR objective is to **interpret** their configurations: read a set of `ntp` or `ptp` lines and an output, then say which device is the time source, at which stratum or clock role, and why a device is or is not synchronized.

<!-- section: ntp-hierarchy | objectives: 3.3.1 -->
## NTP hierarchy and associations

NTP runs over **UDP port 123**; IOS XE uses NTP version 4 by default (`version` 1 to 4 can be set per server or peer). The **stratum** counts how many NTP hops a device is from an authoritative time source: stratum 1 servers are directly connected to a reference clock (GPS, atomic clock, called stratum 0), a client of a stratum 1 server is stratum 2, and so on. Strata 2 to 15 are secondary servers; RFC 5905 reserves stratum 16 for an unsynchronized device.

Two rules decide which source a device accepts:

- NTP does not synchronize to a machine that is not itself synchronized.
- NTP compares the time of several sources and does not synchronize to one whose time is significantly different from the others, even if its stratum is lower.

| Association | Command | Meaning |
| --- | --- | --- |
| Client / server | `ntp server 192.0.2.10` | This device takes its time from the server; the server never takes time from it |
| Symmetric peer | `ntp peer 10.0.0.2` | Each device can synchronize the other: used between two devices at the same level as mutual backup |
| Broadcast client | `ntp broadcast client` (interface) | Listens to NTP broadcasts on that interface instead of polling a server |
| Authoritative source | `ntp master [stratum]` | Uses the local clock as an authoritative source; default stratum **8** (1 to 15) |

Associations are usually configured statically. By default, a device polls each server every 64 seconds at first (minimum poll 2^6) and stretches the interval up to 1024 seconds (maximum poll 2^10) as the time stabilizes.

> **Exam trap.** `ntp master` makes a device claim to be synchronized at the configured stratum when it cannot reach a source with a lower stratum. Configured on a switch with a wrong clock, it can override valid time sources, especially with a low stratum number: Cisco documents it with "use this command with caution".

<!-- section: ntp-configuration | objectives: 3.3.1 -->
## Interpreting an NTP configuration

Distribution switch SW1 takes its time from two internal servers and serves the access layer:

```text
SW1(config)# ntp authenticate
SW1(config)# ntp authentication-key 10 md5 NtpKey10
SW1(config)# ntp trusted-key 10
SW1(config)# ntp server 192.0.2.10 key 10 prefer
SW1(config)# ntp server 192.0.2.11 key 10
SW1(config)# ntp source Loopback0
SW1(config)# ntp access-group peer 20
```

| Line | Interpretation |
| --- | --- |
| `ntp authenticate` | Turns on authentication: SW1 synchronizes only to sources whose packets carry a trusted key |
| `ntp authentication-key 10 md5 NtpKey10` | Defines key 10 (MD5 here; recent releases also offer SHA-based types) |
| `ntp trusted-key 10` | Key 10 is trusted: a source must use it for SW1 to synchronize to it |
| `ntp server 192.0.2.10 key 10 prefer` | Client of 192.0.2.10 with key 10; `prefer` makes it the preferred server among acceptable ones |
| `ntp server 192.0.2.11 key 10` | Second server, used if the first is unusable |
| `ntp source Loopback0` | All NTP packets are sourced from Loopback0's address (servers and ACLs must expect that address) |
| `ntp access-group peer 20` | Only addresses permitted by ACL 20 may exchange time with SW1 |

Authentication is checked by the **receiver**: the sender adds a cryptographic checksum computed with the key, and NTP packets without a matching trusted key are ignored. A client therefore authenticates its server. If `ntp authenticate` is configured but `ntp trusted-key` is missing, or the key number or string differs from the server's, the client stays unsynchronized.

`ntp access-group` types, from least to most restrictive: `peer` (time requests, control queries and synchronization with the device), `serve` (requests and queries, but the device does not synchronize to them), `serve-only` (time requests only), `query-only` (control queries only). When an address matches several types, the first type found grants access.

Other lines you may meet: `ntp update-calendar` copies NTP time to the hardware calendar on platforms that have one; `ntp server ... version 2` forces an older NTP version for an old server.

<!-- section: ntp-verification | objectives: 3.3.1 -->
## Reading NTP status

```text
SW1# show ntp associations

  address         ref clock       st   when   poll reach  delay  offset   disp
*~192.0.2.10      198.51.100.123   2     29     64   377    1.2    0.41    1.9
+~192.0.2.11      198.51.100.123   2     41     64   377    1.6   -0.37    2.1
```

| Field | Reading |
| --- | --- |
| `*` | The server SW1 is synchronized to (its system peer) |
| `+` | A server that passed the selection checks but is not the one in use |
| `#` | Selected as candidate, but the device is **not** synchronized to it |
| `~` | Configured association (as opposed to one learned dynamically) |
| `ref clock` | The server's own time source |
| `st` | The **server's** stratum (2): SW1 becomes stratum 3 |
| `poll` | Seconds between polls |
| `reach` | 8-bit history of the last eight polls, in octal: `377` = all answered, `0` = no answer at all |
| `offset` | Time difference with the server, in milliseconds |

The summary line of `show ntp status` confirms the result:

```text
SW1# show ntp status
Clock is synchronized, stratum 3, reference is 192.0.2.10
```

A switch configured with `ntp master` and no reachable server shows its local clock instead, for example `Clock is synchronized, stratum 8, reference is 127.127.1.1` (127.127.x.x addresses designate a local reference clock).

| Observation | Interpretation |
| --- | --- |
| `reach` 0 for every server | No NTP replies: routing, ACL or firewall blocking UDP 123, wrong source address, server down |
| `reach` below 377 after a reload or a new server | Normal during convergence; the register fills as polls succeed |
| `reach` 377 but no `*` | Packets exchanged but the source is rejected: authentication mismatch, unsynchronized server, or time too far from the other sources |
| Client stratum = server stratum + 1 | Expected |
| Stratum 8 and a 127.127.x.x reference | The device runs `ntp master` with the default stratum, using its own clock |

> **Exam tip.** In `show ntp associations`, `st` is the stratum of the **server** listed on the line. The local stratum is that value plus one, shown in `show ntp status`.

<!-- section: ptp-concepts | objectives: 3.3.1 -->
## PTP concepts

PTP (IEEE 1588; PTP version 2 is the IEEE 1588-2008 edition) synchronizes clocks with timestamps taken by hardware when messages reach or leave a port, so that queuing inside the network does not distort the result. It is used where NTP precision is not enough: audio-video over IP (AES67 profile), industrial automation, telecom (G.8275.1 profile). IEEE 802.1AS (gPTP) is a related profile for time-sensitive networking.

| Clock type | Role |
| --- | --- |
| Grandmaster | Primary time source of the PTP domain, elected by the BMCA |
| Ordinary clock | A single PTP port: an end device that is a source or a receiver of time |
| Boundary clock | Several PTP ports: synchronized to the grandmaster on one port, acts as time source for the devices on its other ports |
| Transparent clock | Does not synchronize itself: updates a correction field with the time each message spent inside the switch. End-to-end (E2E) measures residence time; peer-to-peer (P2P) also measures each link delay |

The **Best Master Clock Algorithm (BMCA)** elects the grandmaster by comparing, in order: priority1, clock class, clock accuracy, clock variance, priority2, then the clock identity; the first attribute that differs decides. For priority1 and priority2 (0 to 255) the lower value wins, and a priority1 of 255 means the clock can never be grandmaster. Clock class describes the traceability of the time: a GPS-locked grandmaster (class 6 in Cisco's examples) beats a switch running on its own oscillator (class 248), since Cisco's guide treats GPS as the highest quality. Priority1 and priority2 default to 128; the default domain is 0. Only clocks of the same domain synchronize together.

| Messages | Type |
| --- | --- |
| Sync, Delay_Req, Pdelay_Req, Pdelay_Resp | Event messages: timestamped by hardware |
| Announce, Follow_Up, Delay_Resp, Pdelay_Resp_Follow_Up | General messages: not timestamped |

The master sends Sync and then Follow_Up with the precise transmit time (two-step clock; Cisco Catalyst switches support only two-step). The slave sends Delay_Req and receives Delay_Resp; the four timestamps give both the offset from the master and the mean path delay, assuming the same delay in both directions. Announce messages carry the BMCA attributes.

<!-- section: ptp-configuration | objectives: 3.3.1 -->
## Interpreting a PTP configuration

On a Catalyst 9300, PTP runs over Layer 2 or over UDP on IPv4 (Layer 3), with multicast messages only. The global mode sets the clock type; the table also interprets lines found in other configurations:

```text
SW1(config)# ptp mode boundary delay-req
SW1(config)# interface GigabitEthernet1/0/45
SW1(config-if)# ptp enable
```

| Command | Interpretation |
| --- | --- |
| `ptp mode boundary delay-req` | Boundary clock using the end-to-end delay request mechanism (`pdelay-req` = peer delay) |
| `ptp mode e2etransparent` | End-to-end transparent clock, the default clock mode of the default profile |
| `ptp mode p2ptransparent` | Peer-to-peer transparent clock |
| `ptp priority1 120` | Lower than the default 128, and priority1 is compared first: the switch would win the BMCA against every clock left at 128 and become grandmaster |
| `ptp priority2 120` | Tie-breaker used only after class, accuracy and variance are equal |
| `ptp enable` (interface) | The port takes part in PTP |

```text
SW1# show ptp clock
 PTP CLOCK INFO
  PTP Device Type: Boundary clock
  PTP Device Profile: Default Profile
  Clock Identity: 0xCC:46:D6:FF:FE:C5:24:0
  Clock Domain: 0
  Number of PTP ports: 52
  Priority1: 128
  Priority2: 128
  Clock Quality:
        Class: 248
        Accuracy: Unknown
        Offset (log variance): 16640
  Offset From Master(ns): 0
  Mean Path Delay(ns): 0
  Steps Removed: 1
```

Reading it: a boundary clock in the default profile and the default domain 0, with default priorities; `Steps Removed: 1` means one communication path away from the grandmaster; `Offset From Master(ns)` is the measured offset from the master, in nanoseconds. `show ptp parent` names the grandmaster in boundary mode and shows nothing in transparent mode; `show ptp port` gives each port's state.

> **Exam trap.** On Catalyst 9300 switches, PTP does not set the switch's system clock and the system clock does not feed PTP. Log timestamps still depend on NTP; enabling PTP is not a replacement for `ntp server`.

| Question | NTP | PTP |
| --- | --- | --- |
| Standard | NTPv4 (RFC 5905) | IEEE 1588 (PTPv2) |
| Transport | UDP 123 | Ethernet (Layer 2) or UDP over IPv4, multicast |
| Hierarchy | Stratum (hops from the reference) | Grandmaster, boundary and transparent clocks |
| Source selection | Compares several servers, stratum, `prefer` | BMCA: priority1, class, accuracy, variance, priority2, identity |
| Timestamps | Software | Hardware, at the port |
| Typical use | Device clocks, logs, certificates | Audio-video, industrial, telecom timing |

<!-- section: key-points -->
## Key points

- NTP: UDP 123, version 4 by default, stratum = hops from the reference clock; 16 = unsynchronized (RFC 5905).
- `ntp server` = client; `ntp peer` = mutual; `ntp master` = local clock as source, default stratum 8, use with caution.
- Authentication: `ntp authenticate` + `ntp authentication-key` + `ntp trusted-key` + `key` on the server line; the receiver checks.
- `show ntp associations`: `*` = synchronized source, `st` = the server's stratum, `reach 377` = last eight polls answered.
- `show ntp status`: local stratum and reference.
- PTP: IEEE 1588, hardware timestamps, grandmaster elected by BMCA (priority1, class, accuracy, variance, priority2, identity; lower priority wins, GPS-locked class beats free-running).
- Clock types: ordinary, boundary, transparent (E2E, P2P); Catalyst 9300 default clock mode e2etransparent, two-step only.
- `show ptp clock`: device type, domain, priorities, offset from master, steps removed.
