# Q-ccna-1d — CCNA questions, domain `infrastructure` (2026-12-07)

## Output
- 69 standalone questions in `content/ccna/questions/infrastructure/`, prefix `ccna-1d-`, English only, `status: draft`.
- Per objective: 1.5.2 = 12, 1.5.3 = 12, 1.5.4 = 12, 1.6.1 = 33.
- Types: single 50, multi 12 ("Choose two.", 5 options), dragdrop 5 (4 targets, 6 items, `reuse: false`), ordering 2 (5 of 7 and 3 of 6). No scoring NOTE.
- Difficulty: 21 easy / 34 medium / 14 hard (30 / 49 / 20 %). Correct option of the singles: a 12, b 13, c 13, d 12.
- Exhibits (```` ```text ```` blocks in the stem): 22 questions (32 %). Four stems ask the candidate to evaluate an AI assistant's recommendation (`sec-ai-per-user`, `intf-ai-more-power`, `cli-ai-no-default-route`, `cli-ai-nxdomain`).
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1d-` → 69 files, 0 problem(s); `npm run content:validate -- --cert ccna --prefix ccna-1d-` → 0 problem(s), 0 warning(s).

## Sources fetched
- Cisco, "WPA3 Deployment Guide" (SAE, forward secrecy, PMF mandatory with WPA3 and optional in transition mode, WPA3-Enterprise 802.1X-SHA256 and 192-bit GCMP-256, OWE, 6 GHz: no WPA2, SAE H2E, PMF required, no Hunting-and-Pecking).
- Cisco, "Wireless RF Reference Guide" (9800 technical reference; 3 dB / 10 dB rules, dBm, dBi, multipath, attenuation of materials, omni vs directional antennas, 1/6/11, 2.4 GHz non-Wi-Fi interferers, DFS radar behaviour, RRM).
- Meraki, "Signal-to-Noise Ratio (SNR) and Wireless Signal Strength" (SNR = signal - noise floor, 20 dB data / 25 dB voice).
- Meraki, "Common Sources of Wireless Interference" (sources, 5 GHz list with cordless phones and radar, co-/adjacent-channel).
- Meraki, "Troubleshoot Wireless Client Connections and Performance Issues" (last-successful-step method, PSK, 802.1X certificate trust, DHCP/VLAN, DNS, WPA3/PMF legacy clients, band support).
- Meraki, "Using Packet Capture to Troubleshoot Client-side DHCP Issues" (`ipconfig /release` / `/renew`).
- Cisco tech note "Troubleshoot Wireless Client Interoperability Issues with CUWN" (`netsh wlan show interfaces` / `networks` / `drivers`, `ipconfig /all`, macOS `ifconfig en0`, Option-click on the Wi-Fi icon, Wireless Diagnostics).
- Cisco tech note "Understand Ping and Traceroute Commands"; RFC 3927 "Dynamic Configuration of IPv4 Link-Local Addresses".

## Doubts and points to review
- **Client OS commands have no source on the allowed hosts.** Windows (`ipconfig` switches, `Test-NetConnection`, `route print`, `(Duplicate)` marker, "Reply from <own address>: Destination host unreachable", Windows `nslookup` output layout, `netsh wlan show profile` layout), Linux (`ip`, `nmcli` key-mgmt values `wpa-psk`/`sae`/`owe`/`wpa-eap`, `nmcli device show` IP4.ADDRESS, `resolvectl`, `ethtool`, `ip link` NO-CARRIER line) and macOS (`netstat -rn`, `scutil --dns`, `arp -a`) are documented by Microsoft, freedesktop/man pages and Apple, none of them on the CCNA reference hosts. The questions use well-established behaviour, consistent with the course chapter `15-client-connectivity`; references point to the Cisco/Meraki pages that cover the troubleshooting method. Please confirm the exhibits on real hosts.
- macOS Option-click field names (`PHY Mode`, `Channel: 44 (5 GHz, 80 MHz)`, `RSSI`, `Noise`, `Tx Rate`) in `ccna-1d-rf-snr-macos`, and the mention of noise in `ccna-1d-cli-mac-optionclick`: the CUWN page only says Option-click shows "detailed information" (RSSI, BSSID, channel listed for `airport -I`). The deprecated `airport` utility was deliberately not used.
- **Course conflict (6 GHz and transition mode).** The WPA3 Deployment Guide says that since IOS XE 17.12.1 a WPA2/WPA3 transition WLAN can include the 6 GHz band, where only the WPA3 settings apply. Chapter `14-wireless-principles` says a transition-mode SSID "cannot be offered on 6 GHz". The questions avoid the point (`ccna-1d-sec-6ghz-settings` uses a 6 GHz-only WLAN); the chapter's exam trap should be nuanced by the course owner.
- RF behaviours (refraction, diffraction, scattering, free space path loss, water absorption, metal reflection) and wavelengths: the fetched Cisco and Meraki pages cover attenuation, reflection and multipath but not refraction/scattering/FSPL definitions; written from standard RF physics as in the course chapter. Bluetooth frequency hopping across the 2.4 GHz band and 5.8 GHz cordless phones on U-NII-3 likewise (Meraki lists cordless phones among 5 GHz interferers).
- Hidden node (`ccna-1d-intf-hidden-node`) is classic 802.11 knowledge, not on a fetched page.
- Overlap with other batches checked and removed: my first versions duplicated `ccna-1c-w6-wifi6-client` (Wi-Fi 6 laptop vs 6 GHz-only SSID), `ccna-1c-w5-dfs-cause` (radar on a DFS channel) and `ccna-1a-two-pair-gigabit` (100 Mb/s link from a two-pair fault); they were replaced by `ccna-1d-cli-wrong-ssid`, `ccna-1d-intf-cordless-5ghz` and `ccna-1d-cli-no-carrier`. `ccna-1d-intf-aci-channels` asks for the cause (adjacent channel interference), not the 1/6/11 plan tested by `ccna-1c-w24-nonoverlap`. `ccna-1d-cli-apipa` (client-side reading of a 169.254 address) stays close to the 1.7.1 server-side DHCP questions of `ccna-1e-`.
- Inside the batch, the two 1.6.1 dragdrops partly recap decisions tested by singles (DNS failure, wrong gateway, WPA3/PMF support), unavoidable with 33 questions on one objective.
