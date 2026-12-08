"I can't get on the internet" is the most common ticket a support technician receives. The exam expects you to read a device's IP configuration, recognize what is missing (an address from DHCP, a global IPv6 address, a default gateway, a DNS server, the right SSID), pick the command that proves it, and know when a firewall, not the network, is the cause.

<!-- section: wired-vs-wireless | objectives: 3.3.1 -->
## Wired LAN or wireless WLAN

An end device reaches the network in one of two ways:

| | Wired LAN (Ethernet) | Wireless LAN (Wi-Fi) |
| --- | --- | --- |
| Medium | Copper cable (RJ45) to a wall jack or a switch port | Radio, through an access point (AP) |
| First thing to check | Cable plugged in at both ends, **link light** on the adapter and the switch port | Wi-Fi turned on, airplane mode off, connected to the **right SSID** |
| Typical faults | Damaged cable, wrong or disabled wall port, port not patched to a switch | Weak signal (distance, walls), interference, wrong password, wrong SSID, band not supported by the adapter |
| Performance | Stable speed and latency | Shared medium: speed drops with distance and the number of users |
| Security | Physical access needed | Encryption (WPA2 or WPA3) and the network password or the user's credentials protect access |

A laptop can be connected to both at once. Its operating system then prefers one interface (usually the wired one), so a test made "on Wi-Fi" may in fact use the cable. When a user says that the network works at the desk but not in the meeting room, compare the two paths: the problem is on the one that fails.

> **Exam tip.** Start with the physical layer. On a wired PC, no link light means a cable, wall jack or switch port problem: no IP command will fix it. On Wi-Fi, confirm the SSID and the signal before anything else.

<!-- section: dns | objectives: 3.3.2 -->
## The purpose of DNS

The **Domain Name System (DNS)** translates names that people use (`www.example.com`) into IP addresses that devices use (`192.0.2.80` or `2001:db8::80`). The client asks the **DNS servers** of its IP configuration (received from DHCP or set by hand); Windows keeps recent answers in a local **DNS client resolver cache**.

The classic diagnosis:

| Test | Result | Conclusion |
| --- | --- | --- |
| `ping 192.0.2.80` | Replies | IP connectivity works |
| `ping www.example.com` | "could not find host" | Name resolution fails: check the DNS server addresses, then `nslookup` |
| `nslookup www.example.com` | Answer from the DNS server | DNS works; look at the application, the proxy or the firewall |

`ipconfig /flushdns` empties the Windows resolver cache, useful when a site moved to a new address and the PC keeps the old one.

> **Exam trap.** If a ping to an IP address succeeds but a ping to the name fails, the network path is fine: the fault is name resolution (DNS server unreachable, wrong DNS address, missing record, stale cache). Replacing the cable or renewing the gateway does not help.

<!-- section: dhcp-apipa | objectives: 3.3.3 -->
## DHCP and self-assigned (APIPA) addresses

The **Dynamic Host Configuration Protocol (DHCP)** gives a client its IPv4 configuration automatically: **IP address, subnet mask, default gateway, DNS servers**, for a limited time (a **lease**). The exchange has four messages: Discover, Offer, Request, Acknowledge (DORA). The DHCP server can be a dedicated server, the router, or the home box.

When a Windows client set to obtain an address automatically gets **no answer** from any DHCP server, it assigns itself an address in **169.254.0.0/16** (mask 255.255.0.0). Microsoft calls this **Automatic Private IP Addressing (APIPA)**; the standard (RFC 3927) calls it an IPv4 link-local address. Such an address has no default gateway and works only with neighbors on the same link: routers never forward it.

```text
Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes
   Link-local IPv6 Address . . . . . : fe80::1c2d:3e4f:5a6b:7c8d%12(Preferred)
   Autoconfiguration IPv4 Address. . : 169.254.23.7(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

What to do, in order:

1. Check the link (cable, Wi-Fi association): a client that is not connected cannot reach DHCP.
2. Ask for a new lease: `ipconfig /release` then `ipconfig /renew`.
3. If other users on the same network have the same symptom, the DHCP server (or the relay toward it) is down or out of addresses: **escalate** to the network team with the affected location and the time.

> **Exam trap.** A `169.254.x.x` address means "no DHCP answer". It is not a DNS problem, not a public address and not an attack. Flushing the DNS cache does nothing for it.

<!-- section: ipv6-dhcpv6 | objectives: 3.3.4 -->
## IPv6 addresses and DHCPv6

Every IPv6 interface **always** has a **link-local address** in `fe80::/10`, created by the device itself as soon as IPv6 is on. It is valid only on the local link, like APIPA, but its presence is normal. To reach other networks, the device also needs a **global** address (the global unicast addresses in use today start with `2` or `3`, in `2000::/3`).

The global address comes from the local router's **Router Advertisements**:

| Router Advertisement says | The client gets its global address from | Other settings (DNS servers) from |
| --- | --- | --- |
| Prefix for autoconfiguration | **SLAAC**: it builds the address itself from the advertised prefix | The advertisement, or stateless DHCPv6 if the **O** flag is set |
| **M** flag set (managed) | **DHCPv6** server (stateful) | DHCPv6 |

`ipconfig /renew6` and `ipconfig /release6` act on the DHCPv6 configuration of Windows adapters.

A Linux client that only shows a link-local address has no global IPv6 address:

```text
$ ip address show dev eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.25/24 brd 192.168.10.255 scope global eth0
       valid_lft forever preferred_lft forever
    inet6 fe80::5054:ff:fe12:3456/64 scope link
       valid_lft forever preferred_lft forever
```

`scope link` marks the link-local address; a global IPv6 address would show `scope global`. Here IPv4 works, but no router advertisement or DHCPv6 server gave the host a global IPv6 address: the host can reach IPv6 sites only if that is fixed.

> **Exam trap.** A `fe80::` address alone is the IPv6 equivalent of APIPA: the device did not obtain a global address. A `fe80::` address **next to** a global address is normal and is not a fault.

<!-- section: ip-ranges | objectives: 3.3.5 -->
## IP address ranges: right subnet, public or private

Two devices talk directly only if they are in the **same subnet**: the same network part of the address, given by the mask (or the `/prefix`). For a `/24` mask (255.255.255.0), the first three numbers must match.

| PC | Gateway | Same subnet? |
| --- | --- | --- |
| `192.168.10.25/24` | `192.168.10.1` | Yes: `192.168.10` in both |
| `192.168.11.25/24` | `192.168.10.1` | No: the PC cannot reach its gateway (typing error in a static address, or wrong network) |

Private addresses (RFC 1918) are used inside organizations and homes and are not routed on the internet; a router performs **NAT** to reach it:

| Range | Prefix | Type |
| --- | --- | --- |
| `10.0.0.0` – `10.255.255.255` | `10.0.0.0/8` | Private |
| `172.16.0.0` – `172.31.255.255` | `172.16.0.0/12` | Private |
| `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` | Private |
| `169.254.0.0` – `169.254.255.255` | `169.254.0.0/16` | Link-local (APIPA) |
| `127.0.0.0` – `127.255.255.255` | `127.0.0.0/8` | Loopback (the device itself) |
| Other unicast addresses | | Public, routed on the internet |

In IPv6: `fe80::/10` link-local, `fc00::/7` unique local (private use), `::1` loopback, `2000::/3` global.

> **Exam trap.** `172.32.0.1` is **public**: the private block stops at `172.31.255.255`. And `169.254.x.x` is not a private address handed out by a server: it is self-assigned.

<!-- section: default-gateway | objectives: 3.3.6 -->
## Default gateway

The **default gateway** is the router interface, in the device's own subnet, to which it sends every packet for another network (other sites, the internet). It must be in the same subnet as the device.

| Symptom | Likely cause |
| --- | --- |
| Local printer and file server in the same subnet work; nothing outside works | Gateway missing, wrong, or down |
| Default gateway field empty and address `169.254.x.x` | No DHCP answer (APIPA) |
| `ping` to the gateway fails, but the link is up | Wrong subnet, wrong VLAN or port, or the gateway is down |
| Gateway answers, a public IP answers, names fail | DNS |

Test in order, from near to far: the loopback address (`ping 127.0.0.1`, the device's own TCP/IP stack), the gateway, an address beyond it, then a name.

> **Exam tip.** "Can reach local resources but not the internet" points to the default gateway; "can reach internet addresses but not names" points to DNS.

<!-- section: wlan-ssid | objectives: 3.3.7 -->
## WLAN SSID

The **Service Set Identifier (SSID)** is the name of a wireless network (up to 32 bytes). Points that matter for support:

- Offices often broadcast several SSIDs on the same access points: for example a **corporate** SSID (company devices, sign-in with the user's account or a certificate) and a **guest** SSID (internet only, isolated from internal resources). A user on the guest SSID cannot reach the file server or the intranet: that is the design, not a fault.
- A **hidden SSID** is not broadcast: the user must type its exact name (case-sensitive) to join. Hiding the name is not a security measure.
- Devices remember networks and join them automatically. A saved network with an old password keeps failing: **forget** the network, then join it again with the new credentials.
- The same SSID can be offered on 2.4 GHz and 5 GHz (and 6 GHz on Wi-Fi 6E and later). 2.4 GHz goes farther; 5 and 6 GHz are faster but shorter-range. An older adapter may not see a 5 or 6 GHz-only network.

> **Exam trap.** An internal application that fails "only on Wi-Fi" for one user is often a wrong SSID: check whether the device joined the guest network before you open a ticket for the network team.

<!-- section: addressing-commands | objectives: 3.3.8 -->
## Commands that show the IP configuration

| Platform | Command | Shows |
| --- | --- | --- |
| Windows | `ipconfig` | IPv4 and IPv6 addresses, mask, default gateway of each adapter |
| Windows | `ipconfig /all` | Full configuration: MAC (physical) address, DHCP enabled, DHCP server, lease times, DNS servers |
| Windows | `ipconfig /release`, `ipconfig /renew` | Release and renew the DHCP lease (`/release6`, `/renew6` for DHCPv6) |
| Windows | `ipconfig /flushdns`, `ipconfig /displaydns` | Empty or display the DNS client resolver cache |
| macOS; Linux with the net-tools package | `ifconfig` | Interfaces and their addresses (`inet`, `inet6`) |
| Linux | `ip address` (abbreviated `ip addr` or `ip a`) | Addresses and their scope (`global`, `link`, `host`) |
| Linux | `ip route` | Routing table, including the default gateway (`default via ...`) |

Linux's **iproute2** package provides `ip` and `ss`; the object names can be abbreviated (`address` as `addr` or `a`).

```powershell
ipconfig /all
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```

```bash
ifconfig en0
ip address show
ip route
```

<!-- section: path-commands | objectives: 3.3.8 -->
## Commands that test reachability, path, names and connections

| Command | What it does | Platform notes |
| --- | --- | --- |
| `ping` | Sends ICMP echo requests and shows replies and round-trip times | Windows sends **4** requests by default (`/t` until stopped, `/n` sets the count); macOS and Linux continue until Ctrl+C (`-c` sets the count) |
| `ping /6`, `ping -6` | Ping over IPv6 | Windows: `ping /6` or an IPv6 address; Linux: `ping -6` (the former `ping6` program is merged into `ping`; a `ping6` link gives the same result) |
| `tracert` (Windows), `traceroute` (macOS, Linux) | Lists the routers on the path, hop by hop, up to **30 hops** by default | A row of `*` means that hop did not answer in time; `/d` (Windows) or `-n` (Linux) skips name lookups |
| `traceroute6` | Traceroute over IPv6 | Linux: same as `traceroute -6`; Windows: `tracert /6` |
| `nslookup` | Queries DNS: `nslookup name` uses the default server, `nslookup name server` asks a given server | Error "Nonexistent domain": the name does not exist; "timed out": the server did not answer |
| `netstat` | Lists TCP connections and listening ports | Windows: `-a` all connections and listening ports, `-n` numeric, `-o` process ID, `-b` executable (fails without sufficient permissions), `-r` routing table |
| `ss` | Linux replacement for `netstat` | `-t` TCP, `-u` UDP, `-l` listening only, `-n` numeric, `-p` process, `-a` all |

```powershell
ping 192.0.2.80
ping /t 192.168.10.1
tracert /d www.example.com
nslookup www.example.com
nslookup www.example.com 198.51.100.53
netstat -ano
```

```bash
ping -c 4 192.0.2.80
ping -6 2001:db8::80
traceroute www.example.com
traceroute6 www.example.com
ss -tlnp
```

A `tracert` that stops answering after hop 2 tells you where to look:

```text
Tracing route to www.example.com [203.0.113.10]
over a maximum of 30 hops:

  1     1 ms     1 ms     1 ms  192.168.10.1
  2     9 ms     8 ms     9 ms  198.51.100.1
  3     *        *        *     Request timed out.
  4     *        *        *     Request timed out.
```

The local gateway (hop 1) and the provider's first router (hop 2) answer; beyond, nothing does. Some routers never answer traceroute probes, so stars in the middle of a trace that still reaches the destination are not a fault.

> **Exam trap.** `netstat` and `ss` show connections and listening ports on the device; they do not test reachability. To prove a path, use `ping` and `tracert`/`traceroute`; to prove name resolution, `nslookup`.

<!-- section: firewall | objectives: 3.3.9 -->
## Firewalls and their impact on connectivity

A **firewall** allows or blocks traffic according to rules (addresses, ports, protocols, applications). There are two places it can act:

- **Host firewall** on the device: Windows Firewall (profiles **Domain**, **Private**, **Public**), the macOS firewall, `nftables`-based firewalls on Linux. It controls mostly **incoming** connections to the device.
- **Network firewall** between networks (at the internet edge, between departments): it controls what can leave and enter a whole network.

How a firewall shows up in a ticket:

| Symptom | Firewall explanation |
| --- | --- |
| `ping` to a PC fails, but you can open its shared folder | The host firewall blocks ICMP echo requests, not the share |
| A new application works for the developer but not for other users | A rule allows it on one machine or one network only |
| A website works at home but not at the office | The network firewall or web filter blocks the site or the port |
| A connection worked on the **Private** profile and fails after joining a café's network | Windows applies the stricter **Public** profile |

The support technician does not open ports alone: document the application, source, destination and port, then **escalate** to the team that owns the firewall. Turning a firewall off "to test" exposes the device and breaks policy.

> **Exam trap.** A failed `ping` does not prove that a host is down: many hosts and firewalls drop ICMP. Test the real service (open the share or the web page) before concluding.

<!-- section: key-points -->
## Key points

- Check the physical link (cable, link light) or the Wi-Fi association (right SSID, signal) first.
- DNS turns names into addresses: ping by IP works, ping by name fails = DNS.
- DHCP gives address, mask, gateway and DNS; `169.254.x.x` (APIPA) = no DHCP answer; `ipconfig /release` then `/renew`.
- `fe80::` alone = no global IPv6 address (no router advertisement or DHCPv6); `fe80::` next to a global address is normal.
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; the gateway must be in the device's subnet.
- Local works, remote fails = default gateway; guest SSID = no internal resources.
- `ipconfig`/`ifconfig`/`ip address` show the configuration; `ping`, `tracert`/`traceroute`, `nslookup` test; `netstat`/`ss` list connections.
- A firewall can block ping without blocking the service; escalate rule changes.
