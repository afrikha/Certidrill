# Q-ccst-net-3b — questions CCST Networking, domain endpoints, objectives 3.3.1 and 3.4.1

Date: 2026-12-08. Files: 39 questions `content/ccst-net/questions/endpoints/ccstnet-3b-*.yaml` (EN + FR), all `status: draft`.

## Result

- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-3b-`: 39 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-net --prefix ccstnet-3b-`: 0 problem(s), 0 warning(s).
- Per objective: 3.3.1 = 20 (`ep-` ids), 3.4.1 = 19 (`cl-` ids).
- Types: single 28, multi 7 (six "Choose two.", one "Choose three."), dragdrop 3, ordering 1. All or nothing, no NOTE sentence.
- Difficulty: 14 easy / 19 medium / 6 hard (36 / 49 / 15 %).
- Exhibits: 12 of 39 (ipconfig, ipconfig /all excerpt, ip address + ip route, tracert, ping, netsh wlan show interfaces, ifconfig en0, ticket/technician notes ×3, PoE class list, wireless log summary).
- Correct single answers: a 8, b 8, c 6, d 6.
- Before writing, `content/ccst-net/questions/` held only addressing (2a, 2b) and concepts (1b) files; no endpoints question existed, so no overlap. The 3a batch (other objectives of the domain) was not yet on disk.
- Settled facts respected: no question depends on the Catalyst 9200 alternating port-LED meaning (no LED question at all in this batch).

## Sources fetched (2026-12-08)

- learn.microsoft.com: ipconfig, ping, tracert, nslookup (windows-commands); What is DHCP Server in Windows Server?
- support.microsoft.com: Fix Wi-Fi connection issues in Windows (en-us and fr-fr, for the French labels « Réseau & Internet > Wi-Fi > Gérer les réseaux connus »); Troubleshooting offline printer problems in Windows.
- support.apple.com: 102509 Use private Wi-Fi addresses on Apple devices; 111786 If you can't connect to Wi-Fi on your iPhone or iPad.
- support.google.com/android: 9075847 Connect to Wi-Fi networks; 9654714 Manage advanced network settings (randomized MAC, Android 10+).
- man7.org: ping(8), ip-address(8), ip-route(8), traceroute(8).
- www.cisco.com: Catalyst 9300 IOS XE 17.12 Configuring Power over Ethernet; Configuring Voice VLANs; What Is IoT; Endpoint security overview; Troubleshoot Wireless Client Interoperability Issues with CUWN (200480: netsh wlan show interfaces sample, macOS Option-click, ifconfig en0 sample).
- documentation.meraki.com: WPA3 Encryption and Configuration Guide (transition mode, SAE, 802.1X/RADIUS, WPA3 mandatory in 6 GHz). www.wi-fi.org: Security.
- Not found (404, not used): a Cisco IoT page under /site/, the Microsoft "share your network printer" article.

## Doubts and choices (for the reviewer)

1. **Output layouts from knowledge, not from a fetched page**: Windows `ipconfig` labels ("Autoconfiguration IPv4 Address", "(Preferred)", "Connection-specific DNS Suffix") in ccstnet-3b-cl-apipa-wired and ccstnet-3b-cl-dns-check-next; the `ping` header and statistics lines ("Pinging … with 32 bytes of data:", "Packets: Sent = 4, Received = 0, Lost = 4 (100% loss),") in ccstnet-3b-cl-ping-blocked-web-ok; the one-line `tracert` header for an IP target in ccstnet-3b-cl-tracert-read; the `ip address` lines (same layout as the existing 2b exhibit). The `netsh wlan show interfaces` fields and the `ifconfig en0` layout follow the Cisco 200480 samples (fields trimmed; "There is 1 interface" header left out).
2. **APIPA**: Learn's ipconfig page names APIPA as a configuration source but does not state "no DHCP answer → 169.254.x.x"; the questions keep the chapter 32 rule (Windows client set to obtain an address automatically).
3. **Endpoint references**: Cisco's endpoint-security page lists laptops, desktops, mobile devices, servers and IoT as endpoints, not printers or IP phones; ccstnet-3b-ep-m-which-endpoints rests on the chapter's definition (source or destination of traffic). The phone's "network port" / "PC port" names (ccstnet-3b-ep-phone-pc-port) are not on the voice VLAN page, which only says a device can be attached to the phone and the port carries mixed traffic.
4. **IoT**: no accepted page found for "default passwords / firmware" on IoT devices, so no question tests them. "Some IoT devices are 2.4 GHz only" (ep-iot-band-only) is stated for the device of the exhibit only. The HVAC-to-cloud question (ep-iot-cloud-blocked) is easy and rests on the Cisco IoT definition.
5. **WPA3-only vs WPA2 clients** (cl-wpa3-transition-legacy): Meraki says transition mode lets WPA2-only clients keep connecting; that a WPA2-only client cannot join a WPA3-only SSID is inferred, not quoted. The SSID is stated as 2.4/5 GHz to avoid the 6 GHz WPA3 requirement.
6. **Linux `traceroute -I`** (cl-traceroute-icmp-method, hard): the man page says ICMP may need privileges, so the options use `sudo`; distractor `-m` (default 30 hops) is from the same page.
7. **Windows ping keys**: Learn says Ctrl+Break interrupts and displays statistics, Ctrl+C interrupts and quits; the explanation keeps exactly that (French keeps "Ctrl+Break" rather than a French key name).
8. **French UI labels**: Android, iOS and macOS menu names stay in English, as in chapter 32 (« les noms de menus … de l'interface en anglais »); Windows 11 labels in French come from the fr-fr Microsoft Support page.
9. The `ccstnet-3b-ep-m-fixed-address` and `ep-printer-reservation` questions both involve fixed addresses but test different decisions (which devices vs. which fix); a reviewer may judge them close.
