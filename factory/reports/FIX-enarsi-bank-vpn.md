# FIX-enarsi-bank-vpn — correction pass, ENARSI question bank, domain `vpn`

Scope: `content/enarsi/questions/vpn/` (137 files: 46 enarsi-2a, 46 enarsi-2b, 45 enarsi-2c). I reread all 137 files, the Q-enarsi-2a/2b/2c reports, QZ-enarsi-21, and the Decisions, enarsi Runs and Review / FIX notes of `factory/cisco4-pipeline.md`. 11 files changed. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Check (2026-12-15): `npm run -s content:validate -- --cert enarsi` reports `684 files, 0 problem(s), 0 warning(s)`, and with `--prefix enarsi-2` it reports `137 files, 0 problem(s), 0 warning(s)`. The 2 quiz problems that command also prints concern quiz files missing for chapters 41-46, which belong to the QZ agents.

## Changed files

- `enarsi-2a-label-bottom-of-stack.yaml`: the explanation of option d said explicit null is "legal only at the bottom of the stack". RFC 4182 removed that restriction, so it now says explicit null is allowed anywhere in the stack. Reference "MPLS FAQ For Beginners" replaced by RFC 4182. Source: https://www.rfc-editor.org/rfc/rfc4182.html
- `enarsi-2a-multi-explicit-null.yaml`: option e's explanation made the same "only at the bottom" claim. It now says that R4 advertises label 0 for its connected prefixes and that R3 swaps to it on the last hop. Sources: https://www.rfc-editor.org/rfc/rfc4182.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-overview.html
- `enarsi-2a-dd-reserved-labels.yaml`: "values 4 to 15 are reserved" and "15 has no assigned meaning" are out of date, because RFC 7274 assigns 15 as the Extension Label. The text now says the block 0-15 is reserved and that 15 has none of the four meanings in the question. Sources: https://www.rfc-editor.org/rfc/rfc3032.html and https://www.rfc-editor.org/rfc/rfc7274.txt
- `enarsi-2a-dd-ldp-timers.yaml`: the distractor explanation said 30 s "appears only as a configured example value", which is unverified. It now says 30 is not the default of any of the five timers. Defaults (5/15, 10/90, 180) checked. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m2.html
- `enarsi-2c-mgre-tunnel-key-mismatch.yaml`: the NHRP network ID is contradictory: the configuration guides say it is local, but the command reference says it should "in general" be the same on all stations. The exhibit now gives both routers network-id 1, so the answer rests on the tunnel key alone. Distractor a is now `ip nhrp registration no-unique`. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr/command/ipaddr-cr-book/ipaddr-i4.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html
- `enarsi-2c-multi-ipsec-spoke-match.yaml`: option b ("NHRP network ID" as a setting that need not match) depended on the same contradiction and could have made a third correct answer. It is replaced by the `ip tcp adjust-mss` value, which is applied locally and not negotiated with IKE or IPsec peers. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html
- `enarsi-2c-mgre-p2p-spoke-phase1.yaml`: option c's explanation no longer relies on the network ID being local. It now relies on the facts that R4 registers with the hub and that its tunnel has a fixed destination. Same source as above.
- `enarsi-2c-mgre-same-source-key.yaml`: option a's explanation no longer relies on the network ID being local. It now says that the network ID is not a GRE header field and that R1 demultiplexes GRE packets by the tunnel source and tunnel key pair. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-share-ipsec-w-tun-protect-0.html
- `enarsi-2c-multi-dyn-igp-multicast.yaml`: the default of `ip nhrp map multicast dynamic` is contradictory (not enabled per the command reference, enabled since 16.3 per the DMVPN guide and the tech note). Correct option a now names the command explicitly. Source: https://www.cisco.com/c/en/us/support/docs/security/dynamic-multipoint-vpn-dmvpn/111976-dmvpn-troubleshoot-00.html
- `enarsi-2c-dyn-hub-multicast-dynamic.yaml`: the explanation now says that, on releases where the command is on by default, the cleanup removed it with the `no` form. The answer is right either way. Same source as above.
- `enarsi-2c-mgre-tunnel-bandwidth.yaml`: the correct answer depended on a 9 kbps tunnel default. The DMVPN guide says 9, but the Cisco interface command reference shows a GRE tunnel with `BW 100 Kbit/sec`. The answer now says the tunnel keeps a low default of its own, not its source's bandwidth, and keeps the guide's recommendation (1000 or more, critical with EIGRP). Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/interface/command/ir-cr-book/ir-t2.html

## Checked and confirmed (no change)

- Pipeline notes, checked against every vpn question:
  - **NHRP holdtime default:** no question uses one. Every holdtime is configured in the stem, and the 300-600 s recommendation is confirmed on the NHRP guide and the command reference.
  - **`ip nhrp shortcut`:** enabled by default since IOS XE 16.6.2 (command reference, ipaddr-i4). No answer uses "shortcut missing" as a cause, and the phase 3 stems say the spokes have the command.
  - **LDP session-protection duration:** no question uses it.
  - **VPN label allocation mode:** `enarsi-2b-per-vrf-label-mode` states PE1's current per-prefix behavior. Its syntax `mpls label mode {vrf name | all-vrfs} protocol bgp-vpnv4 {per-prefix | per-vrf | per-ce | vrf-conn-aggr}` is confirmed on mp-m1.
  - **'No Label' / 'Pop Label' wording:** matches the `show mpls forwarding-table` field descriptions on mp-s2.
  - **max-send:** appears only as an exhibit line copied from the DMVPN guide sample.
  - **IPsec transform mode:** it is set explicitly in every stem.
- Exhibit layouts checked against fetched pages:
  - `ping mpls ipv4` with `QQQQQ` and its codes legend: LSP Ping guide, IOS XE 17. Q means the target is missing from the RIB, LIB or LFIB.
  - `show mpls interfaces [detail]`: mp-s2.
  - `debug crypto isakmp`, `show crypto isakmp sa`, `show crypto ipsec sa`, `show crypto ipsec transform-set`, `show ip nhrp nhs detail` and the EIGRP `retry limit exceeded` log: tech note 111976.
  - `show dmvpn` and `show ip nhrp traffic`: DMVPN guide.
  - `H ... [250/1]` NHRP route: Shortcut Switching page.
- Command reference and guide facts confirmed:
  - `mpls ldp explicit-null to` takes the peer's LDP ID, and explicit null is not needed with two or more labels (LDP guide, IOS XE 17).
  - `mpls ldp igp sync holddown` is in milliseconds, with an indefinite wait by default; the delay timer starts after synchronization (mp-m2).
  - `no mpls ldp igp autoconfig`; parallel links must advertise the same transport address (mp-m2).
  - `no mpls ip propagate-ttl [forwarded | local]` and `mpls ip ttl-expiration pop` (mp-m1).
  - `mpls label range`: minimum 16, 0-15 reserved, used by all applications (mp-m1).
  - `mpls mtu`: the default is the interface MTU and includes the label stack; the `override` rule applies (mp-m2).
  - BGP dynamic neighbors: 100 by default, `alternate-as` up to five (BGP Dynamic Neighbors guide).
  - IKEv2 DPD disabled by default (IKEv2 guide).
  - GRE keepalives unsupported on DMVPN, OSPF point-to-multipoint /32 filter, all DMVPN routers in one subnet, wildcard key or certificates for spoke-to-spoke, MTU 1400 / MSS 1360 (DMVPN guide).
  - PAT on both spokes blocks the session, and transport mode is required with NAT (NAT page).
  - NHS declared down after three retransmissions (7 s) (NHRP guide).
  - `ip nhrp authentication`: 8 characters, not encrypted; `ip nhrp redirect` disabled by default; `ip nhrp nhs ... nbma ... multicast` since 15.1(2)T (ipaddr-i4).
  - Hubs do not answer resolution requests on behalf of spokes (NAT page).
  - `no ip next-hop-self eigrp` on a phase 3 hub (tech note 111976).
  - `neighbor as-override` (BGP CR M-N and the 15M&T MP-BGP page).
  - `encryption aes 256` and `group 14` IKE policy syntax (Security CR E and F-H). This was an open doubt in Q-enarsi-2c.
- Reference titles: every Cisco reference title matches the page's `<title>` (fetched 2026-12-15). RFC pages have no `<title>`, so the "RFC nnnn: title" form is kept.
- Near-duplicates: each batch covers a single objective, so no two batches share an objective. The pairs whose answers look opposite are each right for their stem: `2a-router-id-no-force` / `2a-multi-router-id-force`, `2a-acl-tcp-646` / `2a-disc-hold-timer-expired`, and `2c-ipsec-nat-transport-mode` / `2c-s2s-both-spokes-pat`.

## Not confirmed / left as is

- **RFC reference titles:** rfc-editor.org HTML pages carry no `<title>` element. The titles used ("RFC 4364: BGP/MPLS IP Virtual Private Networks (VPNs)", etc.) are the RFC document titles.
- **LIB retention, "last adjacency" rule, LSP direction:** label retention mode is still not named on any Cisco page. `enarsi-2a-multi-lib-contents` relies on RFC 3031, the allocation-filtering page and the outputs. The rule that a session ends when its last hello adjacency is deleted rests on RFC 5036 (`2a-session-protection`, option c explanation). Both are left as is.
- **`ip tcp adjust-mss` (new distractor in `2c-multi-ipsec-spoke-match`):** the statement that it is applied locally to forwarded SYN segments is not quoted from a fetched command reference entry. The DMVPN guide shows it only as a per-interface setting with a recommended value. The distractor is wrong whatever the exact wording, because the value is not an IKE or IPsec parameter.
- **`2b-dd-concepts` and `2b-vpn-label-identifies-vrf`:** both test the VPN label's role. They are in the same batch (2.2.1), outside the "across batches" check, so both are left. FIX-course or a later pass may vary one.
- **For FIX-course (chapters, not edited here):**
  - ch21/ch22 should not say explicit null is legal only at the bottom of the stack (RFC 4182).
  - ch23 should not give 9 kbps as the tunnel bandwidth default: the DMVPN guide says 9, while the command reference shows `BW 100 Kbit/sec` on a GRE tunnel.
  - ch23 should treat the NHRP network ID as contradictory: configuration guides say it is local, the command reference says it should be the same.
