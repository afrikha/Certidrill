# Q-ccst-net-4b — report

## Result
- 42 standalone questions, en + fr, in `content/ccst-net/questions/infrastructure/`, prefix `ccstnet-4b-`, all `status: draft`.
- Objectives: 4.4.1 = 21, 4.5.1 = 21.
- Types: single 31, multi 7, dragdrop 3, ordering 1 (all or nothing, no NOTE sentence).
- Difficulty: 14 easy / 22 medium / 6 hard (33 / 52 / 14 %).
- Exhibits in 13 questions: `ipconfig`, `show ip interface brief | include Vlan`, `show ip route | begin Gateway`, `show mac address-table`, `show interfaces status` (only the commands that topic 5.5 names).
- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-4b-` → 42 files, 0 problem(s); `npm run content:validate -- --cert ccst-net --prefix ccstnet-4b-` → 0 problem(s), 0 warning(s).
- No ccst-net question existed before this batch (the folder was empty), so there was nothing to compare against. Batch 4a works on other objectives (4.1.1, 4.2.1, 4.3.1).

## Sources fetched (2026-12-08)
- Catalyst 9300 IOS XE 17.12: Administering the Device (MAC table: aging time 300 s by default, static entries do not age, one logical table per VLAN, dynamic entries learned from source addresses); Port Security (disabled by default; once enabled, max 1 address and shutdown mode; err-disabled port with LED off; dynamic secure addresses lost at restart; aging disabled by default; violation modes); Configuring VLANs (VLAN 1 default and not deletable, 1–1005 / 1006–4094, 1002–1005 reserved, flooding stays within the VLAN, SVI needed to route); Configuring VLAN Trunks (802.1Q, native VLAN 1 untagged, all VLANs 1–4094 allowed by default); Configuring Voice VLANs (voice and data VLAN on one access port, CDP, PC traffic untagged through the phone); Configuring IP Unicast Routing (IP routing disabled by default; SVI; `ip default-gateway` when routing is disabled).
- Microsoft Learn: TCP/IP addressing and subnetting (local or remote decision, wrong mask, wrong default gateway with two routers).
- Apple: Recommended settings for Wi-Fi routers and access points (set MAC filtering to Disabled; MAC addresses can be copied); Use private Wi-Fi addresses on Apple devices (different address per network; Fixed by default on WPA2 or stronger).

## Doubts and deviations
- The exhibit output formats (`ipconfig`, `show mac address-table`, `show interfaces status`, `show ip interface brief`, `show ip route`) follow chapter 42 and the usual IOS XE / Windows layout. None of the fetched Cisco pages shows sample output, so the column layout was not checked against a fetched page (same open point as C-ccst-net-4).
- Flooding of unknown unicast frames within the VLAN (`ccstnet-4b-mac-unknown-unicast`, `-vlan-broadcast-ports`) is standard bridging behaviour. The 9300 page only says that traffic is "forwarded and flooded only to end stations in the VLAN"; it does not name unknown unicast explicitly.
- Some explanation details come from general knowledge, not from a fetched page: a damaged cable shows `notconnect` rather than `err-disabled` (`portsec-errdisabled`); a DHCP reservation, used as a matching target in `dd-mac-controls`.
- "IP routing disabled by default" comes from the Catalyst 9300 17.12 page (`ip-routing-disabled`, and the "routing is disabled" stem of `switch-mgmt-gateway`). Other platforms were not checked; the stems say "Catalyst".
- I wrote a dragdrop on the port security violation modes (protect / restrict / shutdown), then replaced it with a matching question on MAC-based controls. The modes are verified, but I judged them deeper than this entry-level exam. Only the default (one address, shutdown, err-disabled) is tested. The Port Security page contradicts itself on whether shutdown mode sends a syslog message or SNMP trap; no question relies on that.
- The Catalyst 9200 alternating LED meaning (pipeline decision) is not used in any question.
- `ccstnet-4b-gw-wrong-subnet` is close in theme to `ccstit-3b-static-wrong-subnet` (CCST IT Support bank), but the error is different: here the gateway was mistyped and the host address is right, while there the host address was mistyped.
