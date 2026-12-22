# QZ-dcaci-51-management-access — end-of-chapter quiz, DCACI chapter 51

File: `content/dcaci/quizzes/51-management-access.yaml`, 10 questions `dcaci-qz-51-01` to `-10`, objective 5.1.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 51-management-access` → 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Tenant that holds both management networks |
| 2 | 1 | single | In-band when the switches cannot be cabled |
| 3 | 2 | single | New leaf in service without an out-of-band address |
| 4 | 2 | single | Effect of a preference change on incoming in-band sessions |
| 5 | 2 | multi (2 of 5) | In-band addresses and gateway against a /26 bridge domain subnet |
| 6 | 3 | single | One APIC not reachable: its leaf port is not in the interface profile |
| 7 | 3 | ordering (5 of 7) | Migration of APIC sessions to in-band without a refused session |
| 8 | 3 | multi (2 of 5) | Same filter in an out-of-band and in a standard contract |
| 9 | 3 | dragdrop (5 targets, 5 items, reuse) | Source address of packets sent by the APIC and by a leaf |
| 10 | 3 | multi (3 of 6) | Review of an in-band L3Out before the first test |

## Mock-exam overlap

The 26 bank questions `dcaci-5a-mgmt-*` were read. The closest pairs:

- 4 and `mgmt-apic-exit-interface`: same reply rule, but the quiz asks for the effect of a change of preference.
- 6 and `mgmt-inband-vlan-pool-fault`: the pool is right; the port selection is missing for one APIC.
- 7 and `mgmt-inband-procedure`: order of a migration, not of the configuration procedure.
- 8 and `mgmt-oob-effective-access`: the comparison with the standard contract is new; the rule on TCP 22 is the same.
- 9 and `mgmt-apic-exit-interface`, `mgmt-apic-static-route`, `mgmt-switch-protocol-epg`: the three rules are combined.
- 10 and `mgmt-inband-vrf-not-on-leaf`: the missing address of the border leaf is one of the three gaps; the two others are not in the bank.

## Sources

Read with WebFetch on 2026-12-22, which returns summaries and short quotes, not the raw page: Management Access in Cisco ACI 6.2(x), ACI Design Guide (management part only), tech notes 221867 and 218028. Reference titles are those already used in the bank for the same pages.

## Doubtful points avoided

- Default connectivity preference and its metrics (doubt 5 of C-dcaci-5, chapter correction in FIX-dcaci-bank-management): questions 4, 7 and 9 state the preference, and no metric appears.
- ICMP through an out-of-band contract, SNMP client entries, strict security, reachability EPG of AAA providers: no answer depends on them.

## Not confirmed

- Question 6: the symptom (cluster fit, one APIC unreachable in-band) is deduced from the documented access policy chain. Not tested on a fabric.
- Question 7: the sequence is deduced from the documented effect of the preference, and the two firewall rules are invented to make the order unique.
- Question 8: the refusal of SSH on the in-band address is deduced from the use of a standard contract in an enforced VRF; no page read shows this exact case.
- Question 10: the three requirements are documented separately; the combined case is not.
- The exhibits are tables written for the quiz, not device output.

## Chapter 51 and bank, points to check (not edited)

- "Verification": the correction listed in FIX-dcaci-bank-management (metric 32 with the preference `ooband`) is still not applied.
- "Configuring out-of-band access": the 6.2(x) page also says that the subnets and contracts of the external instance profile do not affect HTTP, HTTPS and SSH traffic, while its guidelines restrict the ports that cannot be denied to the configured subnets. The chapter, `mgmt-oob-profile-subnet-apic`, `mgmt-oob-effective-access` and `mgmt-oob-strict-security` follow the second statement. To check on an APIC. In question 8, the SSH source is in the profile, so its answer holds with both statements.
- "Node management addresses": the page says that in-band addresses must be assigned statically to each node, but its procedure also uses node management address policies for in-band. The chapter's description of the policies does not separate the two networks.
- The chapter does not say that static routes on a node management EPG win because they are more specific than the default routes (question 9); one sentence would help.
