Endpoints are the devices people actually use: computers, phones, printers, servers and a growing number of IoT devices. A support technician must know how each kind connects and gets its address, then check its connectivity with the tools of its operating system: commands on Windows, Linux and macOS, settings screens on Android and Apple iOS. The exam gives a device and a symptom and asks which setting, command or reading explains it.

<!-- section: endpoint-types | objectives: 3.3.1 -->
## Endpoint devices

An **endpoint** (end device, host) is the source or the final destination of traffic. Switches, routers and access points carry that traffic; endpoints create and consume it.

| Endpoint | Usual connection | Address | What the technician checks first |
| --- | --- | --- | --- |
| **Computer** (desktop, laptop) | Ethernet or Wi-Fi | DHCP | Link or Wi-Fi association, IP settings, gateway, DNS |
| **Mobile device** (smartphone, tablet) | Wi-Fi, cellular | DHCP | Correct SSID and security, Wi-Fi turned on, private (random) MAC address |
| **IP phone** | Ethernet, powered by PoE from the switch | DHCP | Power (PoE), link, the call server it registers with |
| **Printer** | Ethernet or Wi-Fi | Fixed: static or DHCP reservation | Same address as in the users' print queues |
| **Server** | Ethernet, often two links | Static | Service running, address and name record (DNS) unchanged |
| **IoT device** (camera, sensor, badge reader, smart display) | Ethernet with PoE, Wi-Fi (often 2.4 GHz only), sometimes other radios | DHCP or static | Supported band and security, firmware, default password changed |

**Client and server roles.** A client starts a request (a browser, a mail app); a server listens and answers (web, file, DHCP or DNS service). Devices that others must find, such as servers and printers, keep the **same address**: a static address, or a **DHCP reservation** that always gives the same address to the same MAC address. When the address of a printer changes, every computer that prints to the old address fails while the printer itself looks healthy.

**IP phones.** A desk phone usually takes power from the switch port (PoE), so it needs no power adapter. Many phones have a second Ethernet port for a computer: the phone sits between the wall jack and the PC, and the switch can put voice and data in different VLANs on the same cable.

**IoT devices** have little or no screen, so they are set up through an app, a web page or a management platform. They often run old firmware, ship with default passwords and support only some bands or security modes. Networks usually place them in their own VLAN or SSID, separated from users' computers.

**Mobile devices and private addresses.** Apple devices and Android (since Android 10) use a **randomized MAC address** per Wi-Fi network instead of the hardware address. On an iPhone the **Private Wi-Fi Address** setting has three values: **Off** (hardware address), **Fixed** (default on WPA2 or stronger networks) and **Rotating** (changes every two weeks, default on open or weak-security networks). A random address breaks anything tied to a MAC address: MAC filtering, DHCP reservations, captive-portal sessions.

> **Exam trap.** A phone "known" to the network (allowed MAC, reserved address) that suddenly gets refused or a new address is not necessarily faulty: check whether it now presents a private or rotating Wi-Fi address for that network.

<!-- section: client-utilities | objectives: 3.4.1 -->
## Networking utilities by operating system

On desktop systems you run the utilities from a command line: **Command Prompt** or **PowerShell** on Windows, **Terminal** on Linux and macOS. Android and Apple iOS have no built-in command line: you read and change the network settings in the **Settings** app.

| Task | Windows | Linux | macOS |
| --- | --- | --- | --- |
| Show IP address, mask, gateway | `ipconfig` (`/all` adds MAC, DHCP, DNS) | `ip address` (short forms `ip addr`, `ip a`), `ip route` | `ifconfig`, `netstat -rn` |
| Renew a DHCP address | `ipconfig /release`, then `ipconfig /renew` | Reconnect the interface (for example with `nmcli`) | Renew the lease in System Settings, or reconnect |
| Test reachability | `ping` (4 echoes) | `ping` (runs until Ctrl+C; `-c 4` for four) | `ping` (runs until Ctrl+C) |
| Show the path | `tracert` | `traceroute` | `traceroute` |
| Query DNS | `nslookup` | `nslookup`, `dig` | `nslookup`, `dig` |
| Wi-Fi details | `netsh wlan show interfaces` | `nmcli device wifi list` | Option-click the Wi-Fi icon |

| Mobile system | Where to look |
| --- | --- |
| **Android** | Settings > Network & internet > Internet, then tap the network (connection details, privacy, IP settings). The Wi-Fi MAC address is under Settings > About phone; menu names vary by manufacturer |
| **Apple iOS / iPadOS** | Settings > Wi-Fi, then the **More Info** button next to the network: IP settings, DNS, proxy, Private Wi-Fi Address |

> **Exam tip.** Match the command to the system named in the question: `tracert` is Windows only, `traceroute` is Linux and macOS; `ipconfig /release` and `/renew` are Windows; `ip address` is Linux. On a phone, the answer is a Settings path, not a command.

<!-- section: checking-connectivity | objectives: 3.4.1 -->
## Running the checks in order

Check from the device outward, and stop at the first step that fails:

1. **Link or association**: cable connected and link light on, or Wi-Fi connected to the right SSID.
2. **IP configuration**: valid address, mask, default gateway and DNS server.
3. **Gateway**: `ping` the default gateway.
4. **Remote address**: `ping` an address outside the network, then `tracert` or `traceroute` to see where the path stops.
5. **Names**: `nslookup` a name; if addresses work but names do not, the problem is DNS.

A Windows laptop on Wi-Fi cannot reach anything. In the `ipconfig` output for its Wi-Fi adapter, the technician reads an **Autoconfiguration IPv4 Address** of 169.254.37.112, a subnet mask of 255.255.0.0 and an empty **Default Gateway** line.

An address in **169.254.0.0/16** (APIPA, automatic private IP addressing) with no gateway means the laptop asked for an address and **no DHCP server answered**. The Wi-Fi association worked; look at DHCP, not at the Wi-Fi password. Run `ipconfig /release` and `ipconfig /renew` once the cause is fixed.

A Linux client, checked with three commands:

```bash
ip address show dev wlan0
ip route
ping -c 4 192.168.1.1
```

The first command shows the address 192.168.1.40/24 on `wlan0`; the second shows a `default` route via 192.168.1.1. The address is in 192.168.1.0/24 and the default route points to 192.168.1.1 in the same subnet: the configuration is consistent, so the next test is the gateway itself.

| Reading | Meaning |
| --- | --- |
| 169.254.x.x address | No answer from DHCP |
| Valid address, no default gateway | Local traffic works, nothing beyond the subnet |
| Gateway in another subnet than the address | Wrong static setting or wrong DHCP option |
| Pings to IP addresses work, names fail | DNS server missing or unreachable |
| `ping` fails but the web page loads | ICMP blocked by a firewall: the host is up |

<!-- section: wireless-settings | objectives: 3.4.1 -->
## Wireless client settings

A client joins a wireless network only when three settings match the network:

| Setting | What it is | Typical mistake |
| --- | --- | --- |
| **SSID** | The network name, case-sensitive | Wrong network chosen (guest instead of staff), or a typing error for a hidden SSID |
| **Authentication** | **Personal**: one passphrase shared by all users. **Enterprise**: each user signs in with an account or a certificate, checked by a RADIUS server (802.1X) | Typing a personal password on an Enterprise network, or the reverse |
| **WPA mode** | WPA3, WPA2/WPA3 transition, or WPA2 (AES) | A saved profile still set to WPA2 after the network moved to WPA3 only; an old device that does not support WPA3 |

Recommended security, from strongest: **WPA3-Personal**; **WPA2/WPA3 transitional** when older devices must join; **WPA2-Personal with AES** only when neither WPA3 mode works. WEP, WPA (version 1), TKIP and WPA/WPA2 mixed modes are no longer secure.

**Joining a hidden network.** A hidden SSID is not shown in the list, so you enter it by hand: on Android, Settings > Network & internet > Internet > **Add network**, then the SSID, the security type and, under **Advanced options**, **Hidden Network** set to **Yes**; on Windows and Apple devices, the equivalent "other network" or "add network" dialog. Hiding the SSID does not secure the network.

**Forget and rejoin.** When the passphrase or the security mode changed, the saved profile keeps the old values: forget the network on the device and join it again with the new settings.

| Symptom | Likely cause |
| --- | --- |
| Asks for the password again and again | Wrong passphrase, or the passphrase was changed |
| Network not listed on this device, listed on others | Band not supported (for example a 6 GHz or 5 GHz network on a 2.4 GHz-only IoT device) or hidden SSID |
| Connected, then a 169.254.x.x address | Association worked; DHCP did not answer |
| Enterprise network: correct password, still refused | Account, certificate or RADIUS problem, not the Wi-Fi passphrase |

> **Exam trap.** MAC address filtering and a hidden SSID are not security settings: MAC addresses can be copied, and a hidden SSID is still sent by clients. Security comes from the WPA mode and the authentication.

<!-- section: key-points -->
## Key points

- Endpoints: computers, mobile devices, IP phones (PoE, PC port), printers and servers (fixed addresses), IoT devices (limited interface, firmware, default passwords, separate VLAN or SSID).
- Mobile devices use private, randomized MAC addresses per network (iPhone: Off, Fixed, Rotating), which breaks MAC filtering and reservations.
- Windows: `ipconfig /all`, `/release`, `/renew`, `ping`, `tracert`, `nslookup`, `netsh wlan show interfaces`. Linux: `ip address`, `ip route`, `ping -c`, `traceroute`, `nmcli`. macOS: `ifconfig`, `netstat -rn`, `traceroute`.
- Android: Settings > Network & internet > Internet. Apple iOS: Settings > Wi-Fi > More Info.
- Order: link, IP configuration, gateway, remote address, names. 169.254.x.x means no DHCP answer.
- A wireless client needs the right SSID, authentication (Personal or Enterprise) and WPA mode; prefer WPA3-Personal, then WPA2/WPA3 transitional, then WPA2 AES.
