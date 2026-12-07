Network diagrams drift away from reality: a cable is moved, a switch is replaced, a port is renumbered. CDP and LLDP let you check the documentation against what each device actually sees on each port. Once the topology is confirmed, a short set of tools finds most Layer 2 and Layer 3 faults: `show` commands and the log, ping and extended ping, traceroute, and packet captures. CCNA items show the output of one of these tools and ask what is wrong, where, or which command proves it.

<!-- section: cdp-lldp | objectives: 2.3.1 -->
## CDP and LLDP compared

Both protocols send periodic advertisements out of every enabled port to the directly connected neighbor only (they are never forwarded by the receiving device). Each device keeps what it receives for a hold time.

| | CDP | LLDP |
| --- | --- | --- |
| Standard | Cisco proprietary | IEEE 802.1AB, multivendor |
| State on Catalyst 9000 by default | Enabled globally and on interfaces | Disabled globally |
| Advertisement timer / hold time | 60 s / 180 s | 30 s / 120 s (reinit delay 2 s) |
| Global on / off | `cdp run` / `no cdp run` | `lldp run` / `no lldp run` |
| Per interface | `cdp enable` / `no cdp enable` | `lldp transmit` and `lldp receive` (separately) |
| Timers | `cdp timer`, `cdp holdtime` | `lldp timer`, `lldp holdtime`, `lldp reinit` |
| Summary / details | `show cdp neighbors` / `show cdp neighbors detail` | `show lldp neighbors` / `show lldp neighbors detail` |
| Endpoint extension | Voice VLAN and power negotiation with Cisco phones | LLDP-MED: network policy (voice VLAN), power, inventory |

```text
SW1(config)# lldp run
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# no cdp enable
SW1(config-if)# no lldp transmit
SW1(config-if)# no lldp receive
```

Both protocols reveal device names, models, software versions and addresses: disable them on ports that face untrusted networks (an internet uplink), and keep them on ports facing phones that depend on them.

> **Exam trap.** LLDP is off by default on IOS XE switches. A third-party neighbor that only speaks LLDP does not appear anywhere until `lldp run` is configured, even though `show cdp neighbors` works for the Cisco neighbors.

<!-- section: validate-documentation | objectives: 2.3.1 -->
## Validating the documentation

Compare each line of the neighbor table with the diagram: **Local Intrfce** is your port, **Port ID** is the neighbor's port, **Device ID** is the neighbor's hostname.

```text
SW1# show cdp neighbors
Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone,
                  D - Remote, C - CVTA, M - Two-port Mac Relay

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
R1.example.com   Gig 1/0/48        152              R I   C8200-1N  Gig 0/0/1
SW2              Gig 1/0/1         131             S I    C9300-48P Gig 1/0/2
SW3              Gig 1/0/2         163             S I    C9200L-24 Gig 1/0/1
```

Suppose the diagram says "SW1 Gi1/0/1 to SW2 Gi1/0/1, SW1 Gi1/0/2 to SW3 Gi1/0/1". The output proves that SW1 Gi1/0/1 reaches **SW2 Gi1/0/2**, not Gi1/0/1: the diagram (or the cabling) must be corrected. SW3 matches.

| Documentation item | Where to read it |
| --- | --- |
| Which device is at the end of a cable | Device ID (`show cdp neighbors`, `show lldp neighbors`) |
| Port at both ends | Local Intrfce / Local Intf and Port ID |
| Model, role | Platform, Capability codes |
| Management IP address, software version | `show cdp neighbors detail` (`Entry address(es)`, `Version`), `show lldp neighbors detail` (`Management Addresses`, `System Description`) |
| Native VLAN and duplex of the neighbor port | `show cdp neighbors detail` (`Native VLAN`, `Duplex`) |

CDP also compares settings across the link and logs mismatches, for example `%CDP-4-NATIVE_VLAN_MISMATCH` and `%CDP-4-DUPLEX_MISMATCH`.

> **Exam trap.** A neighbor that is missing from the table proves nothing about cabling by itself: CDP may be disabled on either end, LLDP may not run, or the hold time has not expired yet after a change (up to 180 s for CDP, 120 s for LLDP). A neighbor that still appears after you moved the cable may be a stale entry: check the Holdtme column decreasing.

<!-- section: show-commands-logs | objectives: 2.4.1 -->
## Show commands and the log

Work up the layers: physical port, VLAN and trunk, MAC and ARP, IP, routing.

| Question | Command | What to look for |
| --- | --- | --- |
| Is the port up, in which VLAN, at which speed? | `show interfaces status` | `connected`, `notconnect`, `err-disabled`, `disabled`; VLAN or `trunk`; `a-full`/`a-1000` |
| Physical errors? | `show interfaces GigabitEthernet1/0/5` | CRC and input errors (cabling, interference), late collisions (duplex mismatch), output drops (congestion) |
| Why is the port err-disabled? | `show interfaces status err-disabled`, `show logging` | Reason: `bpduguard`, `psecure-violation`, and so on |
| Is the VLAN present and assigned? | `show vlan brief` | Access ports listed in the VLAN; VLAN missing = no forwarding |
| Is the VLAN carried between switches? | `show interfaces trunk` | Allowed, active and forwarding VLAN lists; native VLAN on both sides |
| Did the switch learn the host? | `show mac address-table address 0050.56aa.0101` or `interface` | Port and VLAN of the MAC |
| Layer 3 interface state | `show ip interface brief` | Status / Protocol columns |
| Did the router resolve the next hop or host? | `show ip arp` | `Incomplete` = no ARP reply |
| Is there a route? | `show ip route` | Longest match, next hop (chapter on the routing table) |

Status and Protocol in `show ip interface brief`:

| Status | Protocol | Meaning |
| --- | --- | --- |
| up | up | Working at Layers 1 and 2 |
| administratively down | down | `shutdown` is configured |
| down | down | No link: cable, remote port shut, speed mismatch |
| up | down | Link but Layer 2 fails (for example encapsulation mismatch on a serial link, or an SVI whose VLAN exists but has no port up and forwarding) |

The log tells you when and why things changed. `show logging` displays the buffer with a severity in every message (`%FACILITY-SEVERITY-MNEMONIC`):

```text
SW1# show logging | include Gi1/0/5|GigabitEthernet1/0/5
%SPANTREE-2-BLOCK_BPDUGUARD: Received BPDU on port Gi1/0/5 with BPDU Guard enabled. Disabling port.
%PM-4-ERR_DISABLE: bpduguard error detected on Gi1/0/5, putting Gi1/0/5 in err-disable state
%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet1/0/5, changed state to down
%LINK-3-UPDOWN: Interface GigabitEthernet1/0/5, changed state to down
```

Here a switch was plugged into a user port protected by BPDU guard: the fix is to remove the switch, then `shutdown` and `no shutdown` the port (or let `errdisable recovery` bring it back).

> **Exam tip.** `notconnect` in `show interfaces status` means no link at all (Layer 1); `err-disabled` means the switch shut the port itself, and the log says which feature did it.

<!-- section: ping-traceroute | objectives: 2.4.1 -->
## Ping, extended ping and traceroute

Cisco IOS prints one character per echo request:

| Character | Meaning |
| --- | --- |
| `!` | Echo reply received |
| `.` | Timed out waiting for a reply |
| `U` | ICMP destination unreachable received (a router has no route, or an ACL rejected it) |
| `Q` | Source quench |
| `M` | Could not fragment (DF bit set, packet too big for a link) |
| `?` | Unknown packet type |
| `&` | Packet lifetime exceeded (TTL) |

A first period followed by replies (`.!!!!`) is normal on the first ping to a new next hop: the first packet is dropped while ARP resolves the MAC address.

A standard ping uses the address of the exit interface as its source, so it only proves the path in one direction to that subnet. **Extended ping** sets the source, count, size or DF bit, either in one line or through the interactive dialog (type `ping` alone, then answer `Extended commands [n]:` with `y`):

```text
R1# ping 10.2.2.2 source loopback0 repeat 10 size 1500 df-bit
Type escape sequence to abort.
Sending 10, 1500-byte ICMP Echos to 10.2.2.2, timeout is 2 seconds:
Packet sent with a source address of 10.1.1.1
Packet sent with the DF bit set
!!!!!!!!!!
Success rate is 100 percent (10/10), round-trip min/avg/max = 1/1/2 ms
```

| Extended ping option | Proves |
| --- | --- |
| `source` (interface or address) | The far side has a return route to the LAN or loopback behind R1, not just to the link |
| `repeat` | An intermittent loss rate (default 5 echoes) |
| `size` with `df-bit` | The path carries packets of that size without fragmentation (MTU problems) |

> **Exam trap.** If a ping from R1 to a remote LAN works but a ping **sourced** from R1's LAN interface fails, the remote router lacks a route back to R1's LAN. The forward path is fine.

**Traceroute** on IOS sends UDP probes with TTL 1, 2, 3 and so on (three probes per TTL). Each router where the TTL expires answers with ICMP time exceeded, which reveals the hop; the destination answers with ICMP port unreachable, which ends the trace.

```text
R1# traceroute 10.2.2.2 source loopback0
Type escape sequence to abort.
Tracing the route to 10.2.2.2
  1 10.0.12.2 1 msec 1 msec 1 msec
  2 10.0.23.3 2 msec 1 msec 2 msec
  3  *  *  *
  4  *  *  *
```

The path stops after 10.0.23.3: the next router has no route onward, drops the probe, or has no return route to 10.1.1.1 (its replies never come back). Look at the routing table of 10.0.23.3 and of the next hop. Letters replace times when a router returns an error: `A` administratively prohibited (an ACL), `H` host unreachable, `N` network unreachable, `P` protocol unreachable, `U` port unreachable.

> **Exam trap.** Hosts trace differently: Windows `tracert` uses ICMP echo, while IOS and most Linux and macOS `traceroute` implementations use UDP. A firewall that allows ICMP but blocks UDP gives a complete `tracert` and a broken IOS traceroute.

<!-- section: packet-capture | objectives: 2.4.1 -->
## Packet captures

When the tools above show a symptom but not its cause, capture the packets. Catalyst 9000 switches and IOS XE routers include Embedded Packet Capture, configured in privileged EXEC mode (not configuration mode):

```text
SW1# monitor capture CAP interface GigabitEthernet1/0/5 both
SW1# monitor capture CAP match ipv4 any any
SW1# monitor capture CAP buffer circular size 10
SW1# monitor capture CAP start
SW1# monitor capture CAP stop
SW1# monitor capture CAP export flash:cap.pcap
```

The `.pcap` file opens in Wireshark. What exam items ask you to read in a capture:

| Captured pattern | Conclusion |
| --- | --- |
| ARP requests for the gateway, no ARP reply | Gateway absent from that VLAN: wrong VLAN, wrong gateway address, SVI down |
| DHCP Discover, no Offer | No server or relay: missing `ip helper-address` on the client VLAN interface, or DHCP server unreachable |
| TCP SYN repeated, no SYN-ACK | Packet blocked or server not listening; a TCP RST answer means the host is reachable but the port is closed |
| ICMP echo request leaves, echo reply arrives on another path or never | Asymmetric routing or missing return route |
| TTL of received packets lower than expected | More routed hops than the documentation shows |

> **Exam tip.** Capture as close to the problem as possible and in both directions: seeing the request leave and no reply arrive at the same point locates the fault beyond that point.

<!-- section: key-points -->
## Key points

- CDP: Cisco, on by default, 60 s / 180 s. LLDP: IEEE 802.1AB, off by default on IOS XE (`lldp run`), 30 s / 120 s, `lldp transmit` / `lldp receive` per port.
- Validate a diagram with Device ID, Local Intrfce and Port ID; `detail` adds IP address, version, native VLAN and duplex.
- `show interfaces status` (link, VLAN, err-disabled), `show interfaces` (CRC, late collisions), `show interfaces trunk`, `show mac address-table`, `show ip interface brief`, `show logging`.
- Ping: `!` reply, `.` timeout, `U` unreachable, `M` could not fragment; extended ping with `source` tests the return path.
- Traceroute: the last answering hop locates the fault, `* * *` beyond it; IOS uses UDP probes.
- Embedded Packet Capture: `monitor capture` in privileged EXEC, export to `.pcap`.
