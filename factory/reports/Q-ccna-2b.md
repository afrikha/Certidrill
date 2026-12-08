# Q-ccna-2b — report

62 questions written in `content/ccna/questions/switching/`, prefix `ccna-2b-`, English only, all `status: draft`. `CERT=ccna npx tsx factory/validate.ts --prefix ccna-2b-`: 0 problem(s). `npm run content:validate -- --cert ccna --prefix ccna-2b-`: 0 problem(s), 0 warning(s).

- Per objective: 2.1.4 = 17, 2.2.1 = 12, 2.2.2 = 11, 2.2.3 = 11, 2.2.4 = 11.
- Types: single 46, multi 10, dragdrop 4, ordering 2. Difficulty: 19 easy / 31 medium / 12 hard. 20 questions with an exhibit. 4 AI-assistant stems (`ccna-2b-ai-*`). Correct `single` answers spread a 11 / b 12 / c 11 / d 12.

## Sources fetched (2026-12-07)

Catalyst 9300 IOS XE 17.12 guides: Configuring Interface Characteristics, Configuring Power over Ethernet, Configuring LLDP/LLDP-MED, Configuring VLANs, Configuring Voice VLANs, Configuring VLAN Trunks, Configuring EtherChannels, Configuring Optional Spanning-Tree Features, Configuring IP Unicast Routing, Port Security. Catalyst 9500 16.5.1a Configuring Interface Characteristics (SVI autostate conditions). Cisco Catalyst 9800 Series Configuration Best Practices. Meraki "VLAN Tagging on MR Access Points".

## Doubts and choices

1. **SVI line-state conditions**: the 17.12 Catalyst 9300 interface page only documents `switchport autostate exclude`; the three conditions (VLAN active, SVI not shut, one L2 port up and STP forwarding) come from the Catalyst 9500 IOS XE 16.5.1a guide, used as reference in `ccna-2b-ai-svi-up-down`, `-svi-up-conditions`, `-dd-svi-states`, `-svi-vlan-not-created`, `-svi-trunk-vlan-removed`, `-svi-autostate-exclude`.
2. **Not in a fetched page (classic IOS behaviour, from knowledge)**: IOS XE refusing an address that overlaps the subnet of another up interface (`ccna-2b-svi-overlap`); `show ip route` printing only "Default gateway is…" and the ICMP redirect cache when IP routing is disabled (`ccna-2b-svi-routing-off-output`). A reviewer should confirm both on a lab switch.
3. **`show power inline` exhibits** (`-poe-budget-deny`, `-ap-low-power-no-cdp`): column layout is the classic Catalyst 9300 format; the 17.12 page shows only the `upoe-plus`/`police`/`detail` variants. The `power-deny` row showing `Ieee PD` and class 4 is assumed.
4. **Port security with a voice VLAN**: the Voice VLAN guide says "two plus the maximum on the access VLAN", the Port Security guide says "two" for a phone plus one PC. Contradiction: no question written on that value.
5. **LACP without partner**: the 17.12 EtherChannel page says both "standalone mode is enabled by default" and "ports are moved to suspended state"; `ccna-2b-hv-teaming-mismatch` therefore says "neither member bundled" instead of showing the `I`/`s` flag.
6. **Course discrepancy** (`22-edge-ports.en.md`, section access-points, exam trap): it says a FlexConnect AP on an access port "puts every locally switched client in the AP's management VLAN". That holds only for a WLAN mapped to the native/management VLAN; a WLAN mapped to another VLAN is tagged by the AP and its frames are not carried by the access port. `ccna-2b-ap-flex-on-access` uses the tagged case. Suggest rewording the course trap.
7. `ccna-2b-ap-low-power-no-cdp` rests on the PoE page note: initial allocation 15.4 W for classes 0, 3, 4, more only through CDP or LLDP. "Reduced power mode" of the AP is generic Cisco AP behaviour, not quoted from a fetched page.
8. Meraki reference uses the URL the old `MR/Client_Addressing_and_Bridging/...` path now redirects to.
9. Overlap with other batches checked against `ccna-2a-*` (2.1.1–2.1.3): no question repeats the trunk `add`, inactive VLAN, LACP mode or `ip routing` on routed ports decisions with the same answer; PortFast appears only in its trunk form for hosts (2.4.1 belongs to `ccna-2d-`).
