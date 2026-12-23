# QZ-wlsd-36-mobility-data-path — quiz report (2026-12-23)

`content/wlsd/quizzes/36-mobility-data-path.yaml`: 10 questions, objective 3.3.1. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 36-mobility-data-path` → 0 problem, 0 warning. The right answer is the longest option in 2 of 7 `single` questions; positions a 1, b 2, c 2, d 2.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- 17.18 mobility chapter (`m_vewlc_mobility.html`): ports, DTLS, mismatch of the data encryption, FlexConnect local switching between controllers, mobility MAC address.
- Note 221707: the four states and what each one implies, static one-to-one NAT only.
- Note 226071, both parts: all the traffic of an anchored WLAN and DHCP go through the tunnel, PMTU and fragmentation.
- Note 213913: `N/A` for the local line, IP works while the ports are blocked, DTLS handshake failure = data path up and control path down.
- Best practices guide, characters 0 to 300,000: the VLAN decides the kind of roam, data link encryption.

## Calculations

- 05: 400 x 3 = 1,200 Mb/s.
- 08: 200 x 0.5 + 200 x 2 = 500 Mb/s in each direction after the move of the servers (before: 100 toward North, 400 toward South).
- 09: Cork 80, Oslo 100, Bari 150, Graz 200, Metz 300 Mb/s; with every change of controller counted, Oslo 900.
- 10: 860 Mb/s today; 660 with a second anchor; 635 with the gallery on WLC-1, but 510 access points; 500 with one VLAN.

## Doubts

- `04`: the pages read don't describe an anchored client whose data path is down. The symptom is in the stem, and the question asks what the association proves.
- `05`, `08`, `09`, `10`: sums on the documented path, not sentences of Cisco. The load per client and, in `08`, the passage through the anchor in both directions are in the stem.
- `06`: "large packets not proved" follows from the tests shown. No PMTU threshold is asked.
- `02`: the page shows `N/A` on the local line in its outputs; it doesn't explain it in a sentence.

## Neighbors in the bank

- `10` and `wlsd-3c-move-the-busy-border`, `wlsd-3c-two-ways-to-empty-the-tunnel`: here moving the border fails on capacity, and the anchor moves.
- `06` and `wlsd-3c-wrong-device-in-the-test`, `wlsd-3c-link-replaced-by-a-vpn`: here a whole plan is compared with the properties to prove.
- `09` and `wlsd-3c-warehouse-link-traffic`: same rule, five sites to order.

## Chapter to complete / correct

- `36-mobility-data-path`: no error found. The additions on PMTU (1385 at most, fragmentation beyond, degradation at 576) asked by Q-wlsd-3c are confirmed by the second part of https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html ; no question here depends on them.

## Access and rules

- **Rule slip, once**: the WebFetch of the second part of note 226071 (www.cisco.com) went out in the same message as a local shell command that listed mock-exam questions. Every other www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved in the repository.
