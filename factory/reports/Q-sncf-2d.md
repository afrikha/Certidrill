# Q-sncf-2d — questions, SNCF (300-710 v1.2), domain `configuration`, English only

Date: 2026-12-22. 57 standalone questions in `content/sncf/questions/configuration/sncf-2d-*.yaml`, all `status: draft`.

| Objective | Count | Types |
| --- | --- | --- |
| 2.5.2 (NAT) | 12 | 8 single, 2 multi, 1 dragdrop, 1 ordering |
| 2.5.3 (QoS and routing) | 9 | 7 single, 1 multi, 1 dragdrop |
| 2.5.4 (VPN) | 11 | 8 single, 2 multi, 1 ordering |
| 2.5.5 (zero trust network access) | 8 | 6 single, 1 multi, 1 dragdrop |
| 2.6.1 (Snort) | 17 | 12 single, 4 multi, 1 dragdrop |

Total 41 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty 14 easy / 29 medium / 14 hard. 17 questions have an exhibit. Correct single answers: a 11, b 9, c 11, d 10.

Checks: `CERT=sncf npx tsx factory/validate.ts --prefix sncf-2d-` and `content:validate -- --cert sncf --prefix sncf-2d-`: 57 files, 0 problem(s), 0 warnings.

## Sources

- WebFetch, 10.x device guide: NAT, QoS, policy-based routing, virtual routers, static routes, OSPF, BGP, site-to-site VPN, remote access VPN, DAP, clientless and universal ZTNA, deployment, elephant flow. Snort 3 guide, Snort 3 inspector reference, SnortML white paper, command reference (`s_3`, `s_6`, `s_7`, `s_8`).
- Read as full text, from the copies that R-cisco-15 downloaded the same day: "Intrusion Prevention" and "Zero Trust Network Access Overview" (10.x guide), SnortML white paper, tech note 212321 (lines on Lina, Snort and `show snort statistics`), `show route` samples.
- Everything else comes through WebFetch, which returns the answers of a small model with short quotes, not the page. Very long pages (NAT, both VPN chapters, OSPF) were not read to the end.
- **Deviation:** pages were requested one per call, but several calls were sent in the same step, without a pause between them. No 403. Two guessed addresses returned 404 (`routing-pbr`, `routing-virtual-routers`); the right ones came from the table of contents.

## Doubts

1. **Exhibits.** Command outputs use the layouts of the Cisco samples, with our own names, addresses and counters, and only selected lines; they are not real captures. `show nat detail` uses `Origin` / `Translated` as in the course; the sample returned by WebFetch says `Real` / `Mapped`. The column spacing of `show snort statistics` is mine.
2. **`translate_hits` / `untranslate_hits`**: the command reference does not define them. Three questions rely on the meaning given in chapter 29 (direction of the rule, opposite direction): `nat-catch-all-in-section-1`, `nat-exemption-zero-hits`, `nat-mapped-subnet-routing`.
3. **`nat-access-rule-address`**: the real address rule was not found in the parts of the Management Center page that I read; it rests on chapter 29 (Device Manager guide). The reference given is the NAT page.
4. **`snort-restart-changes`**: the page lists what restarts Snort. That the three other changes do not restart it is deduced from their absence in this list.
5. **`snort-ml-statements`, `snort-asymmetric-flow`**: the wrong options (cloud lookup, learning period, exchange between firewalls) are not denied word for word by Cisco; they contradict the described mechanism.
6. **`snort-two-processes-6170`** applies to version 10.0 and to the 6160/6170 only; the stem says so.
7. **`vpn-dvti-hub-missing-route`**: the exchange of IKEv2 routes is described in chapter 211; the page extract I read confirms the option, not the full procedure.
8. **`rt-identity-nat-egress`**: the symptom is built from the documented rule (NAT egress interface before the routing table); no Cisco page shows this case.

Not tested, as the notes ask: clientless ZTNA and the access control policy, place of the automatic VPN exemptions, dynamic VTI with ECMP, base policies that enable SnortML, EVE. Also left out: "cloud or local" enforcement of universal ZTNA (chapter 212), because the universal ZTNA page did not confirm these terms when I asked.

## Chapter to complete

Tested, but not taught in the course:

- Chapter 25: an inspector raises an event only if its accompanying rule is enabled in the intrusion policy (most are disabled by default).
- Chapter 25: asymmetric flows: Snort inspects the direction it sees, with fewer normalizations, without extra configuration.
- Chapter 25: inspection order of allowed traffic (discovery, malware and files, intrusions); discovery is the only policy that cannot block.
- Chapter 25: a custom policy based on another custom policy is still affected by LSP updates.
- Chapter 25: rule latency threshold (suspends slow rules) and packet latency threshold (stops the inspection of the packet).
- Chapter 25 or 33: counters of `show snort statistics`.
- Chapter 25 or 22: elephant flows, bypass and throttle (Snort 3 only; not applicable to trusted or prefiltered flows).
- Chapter 25: decoder, inline normalization and rules engine as separate components.
- Chapter 29: block allocation reduces translation logging.
