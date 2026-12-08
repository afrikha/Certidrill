# QZ-ccna-15-client-connectivity — report

Quiz: `content/ccna/quizzes/15-client-connectivity.yaml`, 10 questions on 1.6.1 (formats: 8 single, 1 dragdrop, 1 multi). Check: `npx tsx factory/check-quiz.ts ccna 15-client-connectivity` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07)

- ping(8) and ip-neighbour(8), man7.org: `-c`, `-n`, `-W`, `-i`, `-w`; neighbour states (FAILED = max probes exceeded without success; STALE = valid but suspicious).
- learn.microsoft.com Windows commands: `route` (`route print`, lowest metric wins), `tracert` (TTL, time exceeded, routers that do not return it show as asterisks, `/d`), `ipconfig` (`/all`, `/displaydns`, `/release`, `/renew`, APIPA mentioned in the remarks).
- Cisco "Understand Ping and Traceroute Commands": ICMP unreachable codes (net 0, host 1) sent by a router that cannot deliver, `*` = probe timed out.
- Cisco "Troubleshoot Wireless Client Interoperability Issues with CUWN": `netsh wlan show interfaces`, `netsh wlan show networks bssid`, `show drivers`, macOS `ifconfig en0` and Option-click.
- WPA3 Deployment Guide (6 GHz security requirements), already fetched for chapter 14.

## Doubts and unverified points

- Q3: the Cisco page writes `netsh wlan show networks bssid`; the quiz and the chapter use `netsh wlan show networks mode=bssid`, the usual form. No allowed learn.microsoft.com page documents `netsh wlan` (the path is outside the Cisco vendor's allowed Microsoft paths), so the exact keyword form was not checked on Microsoft's site.
- Q6: the macOS outputs (`ifconfig` hexadecimal netmask, `networksetup -getinfo` "Manual Configuration" / "Router:" lines) follow the real formats but were not checked on support.apple.com (no Apple page found for these CLI tools). The reference is the Cisco page that names `ifconfig en0`.
- Q6 and Q10 rely on the CCNA convention that a host cannot use a gateway outside its own subnet (as the chapter and mock question ccna-1d-cli-gw-wrong-subnet state). Some operating systems can be forced to use an off-link gateway; the stems state the observed symptom so that the answer does not depend on it.
- Q7: the Windows strings "Destination net unreachable." and "Ping request could not find host … Please check the name and try again." are the usual Windows outputs; Microsoft's ping page was not fetched.

## Chapter issues (not edited)

- None found against the pages fetched. Unverified in the chapter (not used by the quiz): macOS `sudo ipconfig set en0 DHCP`, `scutil --dns`, `sudo dscacheutil -flushcache`, and the NetworkManager `key-mgmt` values (`wpa-psk`, `sae`, `wpa-eap`, `owe`): man7.org does not host the NetworkManager settings page (404), so they could not be checked on an allowed host.

## Mock-exam overlap

All 34 mock-exam questions of 1.6.1 were read. The quiz uses other decisions: Linux `ping -c`, Windows `route print`, `netsh wlan show networks mode=bssid`, Linux neighbour state FAILED, a listed-but-failing 6 GHz SSID (security mismatch, not radio), a hexadecimal macOS netmask with a gateway in the previous /26, ping messages matched to conclusions, a trace with a silent but forwarding hop, an AI recommendation on 169.254.x.x after successful 802.1X, and a wrong mask (not a wrong gateway) on Windows.
