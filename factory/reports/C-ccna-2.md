# C-ccna-2 — CCNA course chapters 14, 15, 16, 21 (English only)

Files written:

- `content/ccna/course/chapters/14-wireless-principles.en.md` — sections bands-channels (1.5.1), rf-characteristics (1.5.2), security-protocols (1.5.3), interference (1.5.4), key-points
- `content/ccna/course/chapters/15-client-connectivity.en.md` — method, ip-configuration, reachability, wireless-parameters (all 1.6.1), key-points
- `content/ccna/course/chapters/16-dhcpv4.en.md` — dhcp-operation, dhcp-server, dhcp-relay, dhcp-client, dhcp-troubleshooting (all 1.7.1), key-points
- `content/ccna/course/chapters/21-trunks-etherchannel.en.md` — physical-interfaces (2.1.1), trunks (2.1.2), etherchannel (2.1.3), svi (2.1.4), key-points

Checks: `npx tsx factory/check-cert.ts ccna 14-wireless-principles 15-client-connectivity 16-dhcpv4 21-trunks-etherchannel` → 0 problems; `npm run content:validate -- --cert ccna --course --chapters ...` → 0 problem(s). Length (wc -w, code included): 2198 / 1708 / 1664 / 2208 words (prose only about 2000 / 1300 / 1300 / 1600).

## Sources fetched (2026-12-07)

- VLAN Configuration Guide, IOS XE 17.17.x (Catalyst 9300), Configuring VLAN Trunks — default `dynamic auto`, 802.1Q only, native VLAN 1, allowed 1–4094, `switchport nonegotiate`, allowed-vlan keywords.
- Layer 2 Configuration Guide, IOS XE 17.17.x (Catalyst 9300), Configuring EtherChannels — 128 channels, LACP 16 ports (8 active + 8 standby), modes and combinations, LACP priorities 32768, default load balance `src-mac`, Layer 3 steps, `show etherchannel summary` flags, `channel-group` auto-creates the port channel.
- Interface and Hardware Configuration Guide, IOS XE 17.17.x (Catalyst 9300), Configuring Interface Characteristics — ports Layer 2 by default, `no switchport`, `ip routing`, VLAN 1 SVI default and undeletable, `switchport autostate exclude`, `interface range` syntax, default speed/duplex auto, Auto-MDIX.
- IP Addressing: DHCP Configuration Guide, IOS XE 3S, Configuring the Cisco IOS XE DHCP Server — one-day default lease, `service dhcp` on by default, pool command syntax, conflict detection (2 pings, 2 s), show/clear syntax, `ip address dhcp`, relay enabled by `ip helper-address`.
- Cisco IOS IP Addressing Services Command Reference (reserved-only through show ip irdp) — `show ip dhcp binding` and `show ip dhcp conflict` output columns.
- Tech note "Troubleshoot DHCP in Enterprise Networks" (27470) — ports 67/68, DORA, giaddr, T1 = 0.5, failure causes, `no service dhcp`, multiple helpers.
- Tech note "Define Wi-Fi 6E Band Operations and Client Connectivity" (220526) — 59 / 14 / 7 channels, 15 PSCs, RNR, WPA3/OWE + PMF only in 6 GHz, only Wi-Fi 6E devices.
- WPA3 Deployment Guide (Catalyst 9800, PDF) — SAE, forward secrecy, offline dictionary protection, H2E mandatory in 6 GHz and Wi-Fi 7, transition mode, 802.1X-SHA256, 192-bit, PMF mandatory, WPA2 not permitted in 6 GHz.
- Design Zone for Mobility, WLAN RF Design Considerations — 2.4 GHz channel spacing and 1/6/11, U-NII sub-bands, dB / 3 dB / 10 dB rules, EIRP, antennas, CCI/ACI, non-Wi-Fi interferers.
- Cisco Wireless Controller Best Practices, RF Management — 2.4 GHz three non-overlapping channels, Bluetooth / microwave / cordless phones, TPC.
- Meraki, Troubleshoot Wireless Client Connections and Performance Issues — layered client workflow, security mode compatibility, 6 GHz client requirements.
- Tech note 200480, Troubleshooting Guide for Wireless Client Interoperability — `netsh wlan show interfaces`, `ipconfig /all`, `ifconfig en0`, Option-click Wi-Fi.

## Doubts and deviations

1. **Client OS commands (chapter 15)** cannot be verified on the allowed hosts beyond `netsh wlan show interfaces`, `netsh wlan show profiles`, `ipconfig /all`, `ifconfig en0`, Option-click Wi-Fi and Wireless Diagnostics (Cisco) and `iw dev` (Meraki). Written from well-established knowledge and unverified here: `scutil --dns`, `sudo dscacheutil -flushcache`, `sudo ipconfig set en0 DHCP`, `networksetup`, `netstat -rn`, `resolvectl`, `nmcli` (columns, `key-mgmt` values `wpa-psk`/`sae`/`wpa-eap`/`owe`), `ethtool`, `Get-NetAdapter`, `Get-NetIPConfiguration`, `Test-NetConnection -Port`, the Windows `(Duplicate)` marker. A human reviewer should check them against vendor documentation (Microsoft, Apple, NetworkManager), which BRIEF-CISCO rule 2 does not list.
2. Cisco tech note 200480 writes `netsh wlan show networks bssid`; the chapter uses the actual Windows syntax `netsh wlan show networks mode=bssid`. The macOS `airport -I` utility cited by Cisco is left out: it is no longer shipped in current macOS (not verifiable on the allowed hosts); `wdutil` is left out for the same reason.
3. **5 GHz channels**: the fetched Cisco design guide is old (lists 100–140 and says U-NII-3 requires DFS). The chapter uses current US rules: U-NII-2C 100–144 (12 channels), U-NII-3 149–165 without DFS, 25 channels of 20 MHz. Not confirmed on a current Cisco page.
4. 6 GHz range 5.925–7.125 GHz is not stated on the fetched Cisco page (it gives 1200 MHz in the US).
5. -67 dBm / -92 dBm noise floor / 25 dB SNR come from Cisco design-guide search excerpts (Unified Wireless Network Solution Guide, VoWLAN guide), not from a fully fetched page.
6. **SVI autostate conditions** (VLAN exists and active, SVI not shut, at least one port in the VLAN up and STP forwarding): the 17.17 interface guide only says an SVI needs an associated port; the three conditions are classic Catalyst behaviour, not re-verified.
7. EtherChannel guide inconsistency: overview says 8 ports per EtherChannel, LACP section says 16 (8 active + 8 standby); the chapter uses the LACP figure. LACP standalone default is contradictory on the page, so it is not mentioned.
8. `show etherchannel summary` output is shortened (flag legend partial, "Number of channel-groups" lines omitted); `show ip dhcp binding` uses the command reference columns (current IOS XE releases may add State/Interface columns).
9. DHCP T2 = 87.5 % is from RFC 2131 (not fetched); `debug ip dhcp server events` is from memory (only `packet` appears in the tech note).
10. Catalyst 9800 WLAN CLI (`security wpa akm sae` …) is deliberately not taught: WLC configuration is out of v2.0 scope per the profile.
11. `course.yaml` references for these chapters remain empty (not in this task's files).
