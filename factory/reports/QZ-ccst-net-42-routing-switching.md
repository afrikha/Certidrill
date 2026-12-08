# QZ-ccst-net-42-routing-switching — report

File: `content/ccst-net/quizzes/42-routing-switching.yaml`. It holds 10 questions in English and French, all `draft`.
Check: `npx tsx factory/check-quiz.ts ccst-net 42-routing-switching` → 0 problem(s), 0 warning(s). The check passed before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.4.1 | 1 | single | Which setting decides local or remote (subnet mask) |
| 2 | 4.5.1 | 1 | single | Which address the switch looks up to forward a frame (destination MAC) |
| 3 | 4.5.1 | 2 | single | Count of broadcast domains on the user ports of a switch with 3 VLANs |
| 4 | 4.4.1 | 2 | single | Gateway for 172.16.33.70/27 (.65, not .1, .64 or .97) |
| 5 | 4.5.1 | 2 | single | Switch port for an AP whose 2 SSIDs tag VLANs 10 and 30 → 802.1Q trunk |
| 6 | 4.4.1 | 3 | multi (2 of 5) | Destinations sent through the gateway with a /23 mask (traps: .11.x and .10.255 are local) |
| 7 | 4.5.1 | 3 | single + technician's notes | Uplink between switches set as access ports in VLAN 1 → make it a trunk for both VLANs |
| 8 | 4.5.1 | 3 | ordering (5 of 8) | Learn the source → flood the unknown destination → learn the reply → forward → age out after 300 s |
| 9 | 4.4.1 | 3 | dragdrop (reuse) | Destination MAC of PC1's frames: same VLAN on either floor → the host; other VLAN or internet → the Layer 3 switch's SVI, not R1 or SW2 |
| 10 | 4.4.1 | 3 | multi (2 of 5) + audit sheet | Which PCs reach the internet: wrong /25 and /16 masks still work for distant destinations. No gateway, a gateway nobody uses and an err-disabled port all fail |

Both objectives are tested 5 times. Positions 6–10 use multi, ordering and dragdrop.

I read the 42 mock-exam questions for 4.4.1 and 4.5.1 (`ccstnet-4b-*`) first. None of their decisions is reused. The mock exam already covers:
- the outage scope, gateway definition, missing gateway and gateway in the wrong subnet;
- the wrong router as gateway, the /16 mask trap and the local destination with /24;
- ARP for the gateway, frame addresses for a remote destination, IP vs MAC addresses per hop and the ordered remote-send steps;
- the router default route, inter-VLAN routing needing a router or Layer 3 switch, Layer 3 switch facts, `ip routing` disabled, SVI admin down, the management gateway of a Layer 2 switch and a Layer 3 switch at the campus core;
- MAC learning from the source, unknown unicast flooding, aging at 300 s, per-VLAN tables and static entries;
- finding a port in the MAC table, MACs on an uplink, and broadcast ports;
- the guest-port VLAN, the same subnet in different VLANs, VLAN 1 by default, voice VLAN, trunk facts and the VLAN glossary;
- port security defaults, err-disabled and a replaced PC;
- MAC block list, allow-list advice and private Wi-Fi addresses.

Q8 and Q9 combine facts that the mock exam tests one at a time (learning, flooding, frame addresses), but in a new decision: a full sequence, and frames sent through a Layer 3 switch to 4 destinations.

## Pages fetched (2026-12-08), all cited

- Microsoft Learn, "TCP/IP addressing and subnetting": the mask decides local or remote; remote traffic goes to the default gateway; the first and last address cannot be assigned; a wrong mask "will fail to some nearby networks but not to distant ones" (Q10).
- Catalyst 9300 17.12 guides:
  - Configuring VLANs: packets are flooded only within the VLAN, an SVI is needed to route, VLAN ID ranges.
  - Administering the Device: learning from the source, forwarding by destination, per-VLAN tables, aging at 300 s by default, static entries never age.
  - Configuring VLAN Trunks: 802.1Q, native VLAN 1, all VLANs allowed. The default mode is dynamic auto, which is why Q7 states that the ports are configured as access ports.
  - Configuring IP Unicast Routing: different VLANs need a Layer 3 device; SVI; IP routing is disabled by default.
  - Port Security: an err-disabled port forwards no traffic and its LED is off.
- Cisco tech note "Unicast Flooding in Switched Campus Networks": an unknown unicast destination is flooded to all forwarding ports of the VLAN except the ingress port; an entry that is not refreshed ages out.
- Meraki "VLAN Tagging on MR Access Points": the switch port should be an 802.1Q trunk that allows every VLAN the SSIDs tag.
- Not usable: the Catalyst 9300 17.15 "Interface and Hardware Commands" page. Its first 100,000 characters show no `show interfaces status` example, and curl gets Access Denied (Akamai).

## Exhibits

No command-output exhibit. I could not check the layout of `show interfaces status` or `show mac address-table` on a fetched page. Q7 therefore uses a technician's notes and Q10 an audit sheet: plain text, not device output. In French, the content of both is translated. Port states `connected` / `err-disabled` stay in English because they are IOS keywords.

## Doubts / unverified

1. **Q10, PC-D (gateway 192.168.10.254, which no device uses).** The answer assumes no one answers the ARP request. Proxy ARP, which is on by default on IOS interfaces, does not answer for an address in the subnet of the interface the request came in on. I know this from general knowledge, not from a fetched page.
2. **Q10, PC-A (/25) and PC-B (/16).** These rest on the Microsoft statement about wrong masks and on the host's comparison logic. The return traffic works because SW1 sends an ARP request for the PC's own address, and the PC answers whatever its mask. This is standard ARP behaviour, not taken from a fetched page.
3. **Q8, "about 300 seconds later".** The aging of an entry is approximate. The question says the PCs stay connected because Catalyst switches remove the dynamic entries of a port when its link goes down. That last point is general knowledge and was not fetched; the stem avoids depending on it.
4. **Q5, voice VLAN distractor.** It is wrong for the AP case, and that is clear from the chapter. No Cisco page fetched here explicitly rules out a voice VLAN for an AP.
5. **Q3, unknown unicast and multicast flooded within the VLAN.** The Configuring VLANs page says this for "unicast, broadcast, and multicast packets".

## Chapter / mock-exam remarks (no edit made)

- Chapter 42, VLANs table: "VLAN 1 … every port belongs to it until assigned elsewhere". The fetched VLAN page says only that VLAN 1 is the default VLAN, created at startup and not deletable. It does not say that ports belong to it by default (true in practice). Minor; a FIX could cite a page that says it.
- Chapter 42 does not mention that the default switchport mode on Catalyst 9300 is **dynamic auto** (Configuring VLAN Trunks). This is not needed at CCST level. However, "access port" in the chapter's table reads as the default mode, which it is not.
- Chapter 42, MAC table: the Administering the Device page also says that a frame whose destination is on the incoming port is filtered. The chapter does not say so, and no question relies on it.
- No error found in the 42 mock-exam questions that I read for these objectives. I read their stems and the options of the multi, dragdrop and ordering questions.
