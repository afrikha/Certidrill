# QZ-ccst-net-32-endpoints-connectivity — report

File: `content/ccst-net/quizzes/32-endpoints-connectivity.yaml`. 10 questions in English and French, ids `ccstnet-qz-32-01` to `-10`. `npx tsx factory/check-quiz.ts ccst-net 32-endpoints-connectivity`: 0 problems, 0 warnings, both before and after the candidate reread.

## Coverage and formats

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.4.1 | 1 | single | Linux command for interface addresses (`ip address show`) |
| 2 | 3.3.1 | 1 | single | IoT camera: replace the default admin password |
| 3 | 3.3.1 | 2 | single | Headless IoT sensor: find its address in the DHCP leases (by MAC) |
| 4 | 3.4.1 | 2 | single | Linux `ping -c 4` vs Windows `/n`, `/t`, Linux `-n`, `-t`, `-4` |
| 5 | 3.3.1 | 2 | single | Replaced printer: update the reservation's MAC address |
| 6 | 3.4.1 | 3 | multi (2 of 5) | Leaked passphrase: WPA3-Personal with a new passphrase, or WPA3-Enterprise; hidden SSID, MAC filtering and transition mode are traps |
| 7 | 3.3.1 | 3 | dragdrop | Static (DHCP server itself) vs reservation vs pool, APIPA distractor |
| 8 | 3.3.1 | 3 | single | Static configuration for an IoT door controller: outside the DHCP range, right mask, gateway in the subnet |
| 9 | 3.4.1 | 3 | ordering (5 of 7) | Windows check order: `netsh wlan`, `ipconfig /all`, ping the gateway, `tracert` to the IP, `nslookup` |
| 10 | 3.4.1 | 3 | single + exhibit | Gateway outside the subnet, delivered by DHCP to a whole scope: fix the scope's Router option |

Positions 6–10 use multi, dragdrop and ordering. I read all 39 mock-exam questions for 3.3.1 and 3.4.1 (`content/ccst-net/questions/endpoints/`). None of the quiz questions repeats their decisions (APIPA, DNS next step, no default route, `tracert` reading, ICMP blocked, PoE, voice VLAN, private MAC addresses, WPA3 transition for legacy devices, Enterprise credentials, hidden-SSID joining, forget network, creating a printer reservation).

## Sources fetched (2026-12-08)

man7 `ip-address(8)` and `ping(8)`; Microsoft Learn `ping`, `ipconfig`, "What is DHCP Server in Windows Server?" and "Install and configure DHCP Server on Windows Server" (static IPv4 prerequisite, reservations stored by MAC address, exclusions, Router (Default Gateway) option, Address Leases node); Meraki "WPA3 Encryption and Configuration Guide" and "How to Configure Hidden SSIDs" ("Hiding an SSID does not provide any security"); CISA "Home Network Security" (change default passwords); Cisco "Troubleshoot Wireless Client Interoperability Issues with CUWN" (read only, not cited).

## Doubts, unverified points

- Q1: the abbreviations `ip addr` and `ip a` (in the explanation and the chapter) are not on the fetched man page, which uses only `ip address`. They are standard iproute2 behaviour but were not checked online.
- Q3: the quickstart page names the Address Leases node and says reservations are stored with the MAC address. It does not explicitly say that the lease list shows each client's MAC address (it does in the DHCP console, from knowledge).
- Q6: "MAC addresses are sent in clear and can be copied" comes from the chapter and general knowledge, not from a fetched page. The Meraki hidden-SSID page still recommends "WPA2-PSK or WPA2-Enterprise" (an older page), and the explanation uses the WPA3 guide for the current recommendation.
- Q2 cites a CISA page about home networks (the only fetched page with an explicit "change default passwords" rule). No Cisco page found for IoT default passwords: the Cisco "What Is IoT" page does not mention them, and the OWASP IoT page only links to the 2018 PDF.
- Q9: the order "remote IP address, then names" follows the chapter's method. An expert could swap the last two steps, but the stem says the technician works from the laptop outward, and the explanation gives the reason (separate routing from DNS).
- Exhibit of Q10: a technician's note with values read in `ipconfig /all`, not a raw output, because no fetched page shows the `ipconfig /all` layout.

## Chapter remarks (not edited)

- The chapter says "`ip addr` (`ip a`)": correct in practice, but the man page documents `ip address`. FIX-ccst-net-course could add the full form.
- No error found in the chapter or in the mock-exam questions that were read.
