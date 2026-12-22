# Q-sncf-1a — 46 questions, objectives 1.1.1 (23) and 1.1.2 (23), 300-710 SNCF v1.2, English only

- Files: `content/sncf/questions/deployment/sncf-1a-rt-*.yaml` (routed mode, 23) and `sncf-1a-tr-*.yaml` (transparent mode, 23).
- Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: easy 11, medium 23, hard 12. Exhibits: interface, route, rule and ARP tables, `show nameif zone`, `show interface ip brief`, `show mac-address-table`, `show arp-inspection`, a trace drop reason.
- Checks: `factory/validate.ts` and `content:validate`, 0 problem.

## Sources

All pages were read with WebFetch on 2026-12-22, about 20 seconds apart, a few follow-up questions on a page just read excepted. No refusal; one guessed command reference address (`show_b.html`) was 404. WebFetch returns answers written by a small model, not the page, and several long chapters were read in part only.

- Device Configuration Guide 10.x: `get-started-tfw`, `interfaces-settings-ifcs-firewall`, `-ifcs-overview`, `routing-static`, `routing-ecmp`, `network-policies-qos`, `ha-scale-high-availability` (also read, not cited: `network-policies-nat`, `access-rules`).
- Threat Defense command reference: `c_3` (`configure firewall`), `s_1`, `s_2`, `s_4`, `s_5`, `s_6`, `s_7`.
- Tech note 215530 (transparent mode troubleshooting), dated 2020-05-19: used for the drop reason `dst-l2_lookup-fail` only.

## Doubts

1. **Exhibits.** Field names, headers and separators come from the Cisco samples; names, addresses, values and part of the column spacing are mine. `show route` is reduced to two connected routes, and the stem says so. The trace in `tr-first-packet-lost` is limited to the two lines of the tech note. The length of the dashes in `show mac-address-table` is mine.
2. **`rt-etherchannel-member`.** The firewall mode chapter excludes Threat Defense EtherChannels from bridge groups in routed mode; the interface chapter lists EtherChannels among the possible members without naming the mode. The question follows the explicit restriction, as the course does.
3. **`tr-slash30-link`.** The answer rests on arithmetic (a /30 has no third host address for the BVI) and on Cisco's warning about small subnets. The ARP drop is only mentioned in the explanation.
4. **`tr-from-device-manager`.** The order delete, convert, add comes from the command reference. The last two steps (add the device in the Management Center, create the bridge group) are my continuation.
5. **`rt-dhcp-no-default-route`.** The guide says that the default route can be obtained from the DHCP server; that nothing is installed when the option is off is my reading.
6. **`tr-bfd-echo-dropped`.** Cisco says that the packets look like a LAND attack; the reason given (same source and destination IP address) wasn't seen as a quote.
7. **`tr-secondary-network`.** The guide says that secondary networks aren't supported; the loss of connectivity is the consequence I describe.

## Chapter to complete (`11-firewall-modes`)

- Option to obtain the default route through DHCP (`rt-dhcp-no-default-route`), and when to choose PPPoE (`rt-ip-type-match`; the chapter only lists the three IP types).
- Reason for the BFD echo drop: the packets look like a LAND attack (`tr-bfd-echo-dropped`; the chapter only says that they are dropped).
- Secondary networks: the chapter says that they aren't supported; the symptom could be added (`tr-secondary-network`).
- Order of the steps from Device Manager to transparent mode: `configure manager delete`, `configure firewall transparent`, `configure manager add` (`tr-from-device-manager`).
- Reading `show arp-inspection` (`miss` column), `show nameif zone`, and the drop reason `dst-l2_lookup-fail`.
