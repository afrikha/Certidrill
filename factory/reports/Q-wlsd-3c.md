# Q-wlsd-3c — questions report (2026-12-23)

40 questions in `content/wlsd/questions/mobility/`, prefix `wlsd-3c-`, English only, all draft.

| | Count |
|---|---|
| Objectives | 3.3.1: 20, 3.3.2: 20 |
| Types | single 29, multi 7, dragdrop 3, ordering 1 |
| Difficulty | easy 10, medium 20, hard 10 |
| Exhibits | 16 |
| Correct option is the longest | 3 of 29 `single` |
| Position of the answer (`single`) | a 6, b 7, c 10, d 6 |

Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-3c-` → 40 files, 0 problem(s).

## Pages read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`. WebFetch returns extracts: check the wording before quoting.

| Page | Used for |
|---|---|
| `CG/m_vewlc_mobility.html` | Ports, DTLS, mismatch of data encryption, same keepalive values, mobility MAC, hash for a 9800-CL, RSA only, separate control and data keepalive counters |
| `CG/m_conf_mob_nat_support.html`, `SD/221707-configure-9800-wireless-lan-controller-m.html` | One-to-one NAT, unique private and public addresses, no PAT, no IPv6 translation, the four states |
| `SD/213913-building-mobility-tunnels-on-catalyst-98.html` | Group or MAC mismatch, keepalives lost although IP works, DTLS handshake failure = data path up and control path down |
| `SD/226071-understand-traffic-flow-in-foreign.html` (both parts) | Path of the guest traffic, DHCP in the tunnel, PMTU and fragmentation |
| `CG/m_pol_guest_foreign_vewlc.html` (first 100,000 characters) | Roles, supported platforms |
| `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 100,000 and 200,000 to 300,000) | VLAN decides the roam, encryption over an untrusted network, one management interface |
| `SD/213912-configure-mobility-anchor-on-catalyst-98.html` | Read, not cited |

## Calculations redone

- 640 x 0.25 x 2 + 300 x 1 = 620 Mb/s; 640 x 2 + 300 = 1,580.
- Buildings: 120 + 110 = 230 (limit 250), 320 for the three; people who change controller: 940 today, 70 after.
- One direction of the link: 300 x 2 + 200 x 0.5 = 700; the other: 200 x 2 + 300 x 0.5 = 550; total 1,250.
- Entries to encrypt: 4 x 2 = 8; 12 inside; 20 in total.
- Tunnels through the DMZ: 4 x 2 = 8; + 3 = 11; pairs of six controllers = 15.
- Entries with a hash: 3 x 4 = 12; 5 x 4 = 20 in total. Public addresses: 2 + 3 = 5.
- Keepalives: 3,600 / 10 = 360 in an hour.

## Doubts

- `guests-without-address`: the pages say that DHCP of an exported client crosses the tunnel. They don't describe a client whose data path is down, so the symptom is in the stem.
- `link-load-in-one-direction` and `warehouse-link-traffic`: sums on the documented path, not sentences of Cisco. The stem gives the load per client.
- `data-keepalives-one-way-count`, `capture-at-both-ends`: the counts are invented; the first uses the counters that the guide shows (control and data are separate).
- `slow-pages-at-one-site`: no threshold is asked; the page itself names 576 as a low value and 1385 as the maximum.
- `address-for-the-firewall-team`: the best practices guide asks for IP connectivity "between their management interfaces"; no page read says in so many words that the mobility tunnel ends on the wireless management interface.
- `new-management-address`: the pages don't describe a renumbering. The answer follows from the peer entry, which holds the address of the other controller.
- `order-prove-the-data-path`: the order isn't a Cisco list. The stem gives the rule: each test relies only on what the earlier ones proved.

## Neighbors to compare in the correction pass

Four drafts were replaced because batch 3a already had the decision (controller removed for good, path of a guest packet, load of one port, role Export Foreign). Still close, with other decisions:

- `warehouse-link-traffic`, `link-load-in-one-direction` / `3b-leased-line-tunnel-share`
- `dd-observation-to-conclusion` / `3a-role-read-two-client-roles`, `3b-acceptance-walk-foreign-role`
- `move-the-busy-border`, `two-ways-to-empty-the-tunnel` / `3b-every-second-access-point`
- `only-the-new-building` / `3a-grp-three-things-to-align`
- three NAT questions in this batch: `public-addresses-to-reserve` (count), `merger-address-sheet` (unique addresses), `translation-for-a-hosted-anchor` (kind of NAT)

## Chapter to complete / correct

- **`35-mobility-control-path`**, section `identity`, after "**A virtual controller.** The hardware models have a certificate installed at the factory. …": add that the certificate for wireless management must be RSA, because mobility tunnels don't support ECDSA certificates or trustpoints. Source: `CG/m_vewlc_mobility.html`. The question `certificate-for-three-controllers` tests it. About 200 words of margin.
- **`36-mobility-data-path`**, section `half-up`, "In Cisco's examples, a healthy tunnel over a normal network shows 1385.": note 226071 (second part) now supports more: 1385 bytes is the maximum, larger packets are fragmented, late or disordered fragments make some websites fail, and a PMTU that drops to 576 degrades performance. Source: `SD/226071-understand-traffic-flow-in-foreign.html`. This also settles the doubt of C-wlsd-7 on the meaning of PMTU. Only about 40 words of margin: cut first.

## Access and rules

- **Rule slip, once**: the WebFetch of note 226071 (first part) and that of note 213912, both on www.cisco.com, went out in the same message. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository.
