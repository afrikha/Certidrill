# QZ-sncf-32-packet-capture-packet-tracer — end-of-chapter quiz, SNCF, chapter `32-packet-capture-packet-tracer`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/32-packet-capture-packet-tracer.yaml`, all `status: draft`. Objectives: 3.3.1 six times, 3.3.2 four times. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Objective | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | single | 3.3.1 | 1 | Egress packets are recorded just before transmission |
| 2 | single | 3.3.2 | 1 | By default, the simulated packet isn't sent |
| 3 | single | 3.3.1 | 2 | Filter by port: CLI `match`, not the Management Center form |
| 4 | multi | 3.3.1 | 2 | SYN on ingress, empty egress capture: dropped or sent elsewhere |
| 5 | single | 3.3.2 | 2 | Wrong input interface: `rpf-violated` |
| 6 | dragdrop | 3.3.1 | 3 | Four trace results to the next step |
| 7 | ordering | 3.3.1 | 3 | From an unknown Lina drop to a capture with one drop code |
| 8 | single | 3.3.2 | 3 | NAT rule with a destination decides the egress interface before the route |
| 9 | multi | 3.3.1 | 3 | Six capture filters: NAT, Fastpath, Lina or Snort side |
| 10 | multi | 3.3.2 | 3 | Conditions of a valid PCAP replay for VPN traffic |

Check: `npx tsx factory/check-quiz.ts sncf 32-packet-capture-packet-tracer`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

- Administration Guide 10.x, Troubleshooting chapter (whole page, in two parts).
- Threat Defense command reference: `a - clear e` (`capture`, `capture-traffic`) and `d - r` (`packet-tracer`).
- Tech notes 212321, 212474, 214574, 215092 (first 100,000 characters) and 217802.
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Exhibits**: the traces of Q5 and Q8 are assembled from the line formats of the command reference and of tech note 217802, with our own names and addresses. They aren't real captures. The tables of Q8, Q9 and Q10 are summaries written for the quiz.
2. **Q2**: no page says explicitly that the simulated packet isn't sent by default. This follows from the existence of the `transmit` option ("Allow the simulated packet to transmit from the device").
3. **Q3**: that the Management Center form has no port field comes from tech note 212474 and from the fields listed in the 10.x guide. It wasn't checked on a 10.x screen.
4. **Q8**: tech note 217802 shows the diversion by a destination translation (UN-NAT) and the order: existing connection, destination NAT, policy-based routing, routing table. The effect of each wrong change is deduced from this order.
5. **Q9**: that a fastpathed connection is visible in a Lina capture on ingress comes from tech note 212321. The stem says "virtual device" and "new connections" so that hardware flow offload plays no role.
6. **Q10**: the command reference lists `decrypted` among the options of a PCAP replay. No Cisco page shows this complete case.

## Mock-exam questions

No error found in the 30 questions of objectives 3.3.1 and 3.3.2. Nearest neighbours, with a different decision: `sncf-3b-cap-asp-drop-code` (Q7), `sncf-3b-cap-nat-empty-outside` and `sncf-3b-cap-lina-only-flows` (Q9), `sncf-3b-pt-inside-tunnel` and `sncf-3b-pt-valid-pcap` (Q10).

## Chapter to complete / correct

Chapter `32-packet-capture-packet-tracer`. No error found. Four additions, all used by the quiz:

1. Section `capture-trace`, sentence "**Route and NAT phases.** Look for an unexpected egress interface or translation." Add: a NAT rule that translates the destination, even to itself, is checked before policy-based routing and the routing table. The trace then shows a `UN-NAT` phase with "NAT divert to egress interface". Used by Q8. Source: `https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/217802-troubleshoot-firepower-threat-defense-ro.html`
2. Section `asp-drop`, sentence "When a counter increases, capture the packets behind it:". Add the first steps: clear the counters with `clear asp drop`, repeat the test, then see which counter increases. Used by Q7. Source: `https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/215092-analyze-firepower-firewall-captures-to-e.html`
3. Section `packet-tracer`, sentence "The `input` interface is where the packet would **enter**, and the addresses are those of the packet as it arrives there." Add: a wrong input interface can give the drop reason `(rpf-violated) Reverse-path verify failed`. Used by Q5, whose exhibit shows the reason. Source: `https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/dr.html`
4. Section `packet-tracer`, table row "Allow the simulated packet to transmit from the device | `transmit` | Really send the packet out of the egress interface". Add that the packet isn't sent without this option. Used by Q2 (see doubt 2). Source: the 10.x Administration Guide, `https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/health-troubleshoot.html`

For the pipeline note on the CLI outputs of chapter 32: the phases, "sent to snort" sentence, Snort verdict and drop reasons of the two examples agree with the extracts read from tech note 212321 and the command reference. A comparison with the full original text is still to be done.
