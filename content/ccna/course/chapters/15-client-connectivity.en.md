The CCNA expects you to troubleshoot an end host, not only the network devices: read a client's IP configuration on Windows, macOS or Linux, test reachability step by step, and check the wireless security parameters the client uses against those of the SSID. Questions show a command output from the client and ask what is wrong or which command reveals it.

<!-- section: method | objectives: 1.6.1 -->
## A layered troubleshooting method

Work from the link up and find the **last step that succeeds**:

| Step | Question | Evidence on the client |
| --- | --- | --- |
| 1. Link / association | Is the cable up, or is the client associated to the right SSID and band? | Interface status, SSID, BSSID, signal |
| 2. Authentication | Did the wireless security exchange succeed (passphrase, 802.1X)? | Connection state, authentication type |
| 3. IP configuration | Correct address, mask, default gateway, DNS servers? | `ipconfig /all`, `ifconfig`, `ip addr` |
| 4. Local reachability | Can it reach its default gateway? | `ping` to the gateway, ARP table |
| 5. Remote reachability | Can it reach a remote IP address? Where does the path stop? | `ping`, `tracert` / `traceroute` |
| 6. Name resolution | Do names resolve to the right addresses? | `nslookup`, `dig`, `resolvectl` |
| 7. Application | Does the service port answer? | `Test-NetConnection -Port`, `curl` |

| Symptom | Most likely cause |
| --- | --- |
| Address in 169.254.0.0/16 (APIPA, link-local) | No answer from DHCP: server down, relay (`ip helper-address`) missing, wrong access VLAN, port blocked |
| Valid address, cannot ping the gateway | Wrong VLAN or subnet, wrong mask, gateway address typo, gateway interface down, duplicate IP |
| Gateway reachable, remote IP not reachable | Wrong default gateway, missing route upstream, ACL, NAT problem |
| Remote IP reachable, names fail | Wrong or unreachable DNS server, missing DNS record |
| Connected to Wi-Fi, no IP at all after authentication | DHCP or VLAN mapping of the SSID |
| Cannot join the SSID at all | Wrong passphrase, security mismatch (WPA2/WPA3, PMF), unsupported band, 802.1X failure |

> **Exam trap.** A 169.254.x.x address is not a wireless security problem: the client associated and has a link, but no DHCP server answered. Look at DHCP, the relay and the VLAN, not at the passphrase.

<!-- section: ip-configuration | objectives: 1.6.1 -->
## Reading the IP configuration

| Task | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Addresses, mask, MAC | `ipconfig /all` | `ifconfig en0` | `ip addr show` |
| Default gateway / routes | `ipconfig`, `route print` | `netstat -rn` | `ip route` |
| DNS servers | `ipconfig /all` | `scutil --dns` | `resolvectl status` |
| ARP / neighbor table | `arp -a` | `arp -a` | `ip neigh` |
| Renew the DHCP lease | `ipconfig /release` then `ipconfig /renew` | `sudo ipconfig set en0 DHCP` | `nmcli connection up "<name>"` or `sudo dhclient -r` then `sudo dhclient` |
| Clear the DNS cache | `ipconfig /flushdns` | `sudo dscacheutil -flushcache` | `resolvectl flush-caches` |

On macOS the interface name varies (`en0` is usually Wi-Fi on a laptop); `networksetup -listallhardwareports` maps names to hardware.

A Windows client on a /24 that cannot reach its gateway:

```powershell
ipconfig /all
#   IPv4 Address. . . . . . . . . . . : 10.10.20.57(Preferred)
#   Subnet Mask . . . . . . . . . . . : 255.255.255.0
#   Default Gateway . . . . . . . . . : 10.10.2.1
#   DNS Servers . . . . . . . . . . . : 10.10.1.10
```

The gateway 10.10.2.1 is outside 10.10.20.0/24: a typo in a static configuration or in the DHCP pool's `default-router`. The client can reach hosts in its own subnet but nothing beyond.

A Linux client:

```bash
ip addr show dev eth0
#   inet 192.168.30.40/27 brd 192.168.30.63 scope global eth0
ip route
#   default via 192.168.30.65 dev eth0
```

192.168.30.40/27 belongs to 192.168.30.32–192.168.30.63; the gateway 192.168.30.65 is in the next /27, so the default route is unusable. Compare the mask with the router interface: a mask mismatch between host and router produces exactly this kind of one-way or partial reachability.

PowerShell equivalents exist on Windows: `Get-NetIPConfiguration` (address, gateway, DNS in one view) and `Get-NetIPAddress`.

**Wired clients.** Before blaming IP, check the link itself: Windows `Get-NetAdapter` (status and link speed), Linux `ip link show eth0` (state `UP` or `DOWN`) and `ethtool eth0` (speed, duplex, link detected), macOS `ifconfig en1` (`status: active`). A link at 100 Mb/s on a gigabit port suggests a damaged cable or a pair problem; a duplex mismatch with the switch port shows as errors on the switch side. A **duplicate IP address** is reported by the operating system (Windows marks the address `(Duplicate)` in `ipconfig /all`) and makes connectivity intermittent for both hosts.

> **Exam tip.** Check three things in every IP configuration output: is the address in the expected subnet, is the gateway in that same subnet, and is a DNS server listed. Most client questions fail one of the three.

<!-- section: reachability | objectives: 1.6.1 -->
## Testing reachability and name resolution

| Test | Windows | macOS / Linux |
| --- | --- | --- |
| Echo test | `ping 192.0.2.10` (4 echoes by default) | `ping 192.0.2.10` (continuous until Ctrl+C; `-c 4` for four) |
| Path | `tracert 192.0.2.10` | `traceroute 192.0.2.10` (Linux also `tracepath`) |
| Name lookup | `nslookup www.example.com` | `nslookup`, `dig www.example.com` |
| TCP port | `Test-NetConnection www.example.com -Port 443` | `nc -zv www.example.com 443` |

Interpreting the results:

- `Request timed out` / no reply: the packet or the reply is lost or filtered (ACL, firewall, missing return route). ICMP may be blocked even though the application works.
- `Destination host unreachable` from the client's own address: the client could not resolve the next hop with ARP, so the problem is local (gateway or same-subnet host absent, wrong mask).
- `Destination host unreachable` or `!H` from a router: that router has no route or is filtering.
- `tracert` stops after a given hop: the problem is at or just after the last hop that answered (route, ACL, or the return path).
- `ping` by IP works but by name fails: DNS. `nslookup` shows which server answered and what it returned.

```bash
nslookup intranet.example.com
#   Server:   10.10.1.10
#   Address:  10.10.1.10#53
#   ** server can't find intranet.example.com: NXDOMAIN
```

The DNS server answered (reachability is fine) but has no record: fix the record, not the client.

> **Exam trap.** Windows `ping` stops after four echoes, while Linux and macOS `ping` run until interrupted. A question about "the command that traces each hop on a Linux host" wants `traceroute`, not `tracert`.

<!-- section: wireless-parameters | objectives: 1.6.1 -->
## Wireless security parameters on the client

A wireless client connects only if its saved profile matches the SSID in name (case-sensitive), security type, key or credentials, and a band it supports.

**Windows**

```powershell
netsh wlan show interfaces
#   State                  : connected
#   SSID                   : Corp-WiFi
#   BSSID                  : 00:11:22:33:44:55
#   Radio type             : 802.11ax
#   Authentication         : WPA3-Personal
#   Cipher                 : CCMP
#   Channel                : 36
#   Signal                 : 82%
netsh wlan show profiles
netsh wlan show profile name="Corp-WiFi"
netsh wlan show networks mode=bssid
```

`show interfaces` gives the current SSID, the BSSID (the AP radio's MAC address), radio type, authentication, cipher, channel and signal; `show profile name=` shows the saved security settings of a profile; `show networks mode=bssid` lists the networks in range with their security and channel.

**macOS**: Option-click the Wi-Fi icon in the menu bar for the SSID, BSSID, channel, band, security, RSSI and noise; the Wireless Diagnostics application gives more detail and can capture frames. `ifconfig en0` and `networksetup -getinfo "Wi-Fi"` show the IP side.

**Linux** (NetworkManager):

```bash
nmcli device status
nmcli -f SSID,CHAN,RATE,SIGNAL,SECURITY device wifi list
#   SSID        CHAN  RATE        SIGNAL  SECURITY
#   Corp-WiFi   36    540 Mbit/s  78      WPA3
nmcli connection show "Corp-WiFi" | grep key-mgmt
#   802-11-wireless-security.key-mgmt:  wpa-psk
iw dev wlan0 link
```

The saved profile uses `wpa-psk` (WPA2-Personal) while the SSID now advertises WPA3 only: the profile must change to `sae`. Other `key-mgmt` values: `wpa-eap` (802.1X Enterprise), `owe` (Enhanced Open). `iw dev wlan0 link` shows the associated BSSID, frequency and signal in dBm.

| Client symptom | Likely mismatch |
| --- | --- |
| Joins at home, fails after the SSID moved to WPA3-only | Old client or driver without SAE support, or profile still set to WPA2-PSK; use transition mode or update the client |
| Fails only since PMF was set to Required | Client without 802.11w support |
| SSID visible on others' devices, not on this laptop | SSID only on 6 GHz (or 5 GHz) and the client lacks that radio |
| Prompts repeatedly for the password | Wrong passphrase (or a changed PSK) |
| Enterprise SSID: credentials correct, still rejected | Server certificate not trusted, wrong EAP method, RADIUS reject |
| Connected, weak signal, low rate, frequent drops | Coverage or interference, not security |

> **Exam trap.** A client that does not even list a 6 GHz-only SSID has a hardware or band limitation (no Wi-Fi 6E radio). A client that lists the SSID but fails to join it has a security mismatch.

<!-- section: key-points -->
## Key points

- Find the last working step: link or association, authentication, IP configuration, gateway, remote IP, DNS, application.
- 169.254.x.x means no DHCP answer: check DHCP, relay and VLAN.
- Address and gateway must be in the same subnet with the same mask as the router interface.
- Windows: `ipconfig /all`, `/release`, `/renew`, `/flushdns`, `tracert`, `netsh wlan show interfaces`. macOS: `ifconfig`, `netstat -rn`, `scutil --dns`, Option-click Wi-Fi. Linux: `ip addr`, `ip route`, `resolvectl status`, `nmcli`, `iw`.
- `ping` by IP works but not by name: DNS. `tracert`/`traceroute` locate where the path stops.
- A client joins only with the same SSID, security type (WPA2-PSK, SAE, 802.1X, OWE), credentials, PMF support and a supported band.
