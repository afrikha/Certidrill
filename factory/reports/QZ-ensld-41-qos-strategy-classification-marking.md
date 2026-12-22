# QZ-ensld-41-qos-strategy-classification-marking — report

File: `content/ensld/quizzes/41-qos-strategy-classification-marking.yaml`. 10 questions, English only.
Objectives: 4.1.1 (01, 04, 06, 09), 4.2.1 (02, 03, 05, 07, 08, 10).
Types: 6 single, 2 multi (06, 10), 1 dragdrop (07), 1 ordering (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: c, a, b, d, c, b.
`npx tsx factory/check-quiz.ts ensld 41-qos-strategy-classification-marking`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 28 bank questions on the two objectives were read first (stems, options, answers). Nearest pairs:

- 03 and `outer-dscp-only`: the bank changes the outer DSCP; here classification before encapsulation is the answer (a wrong option in the bank).
- 06 and `satellite-delay`, `saturated-by-business`: the bank asks for the cure of one site; the quiz sorts five causes, two of them (LAN uplink congestion, router CPU) absent from the bank.
- 07 and `dd-classification-method`, `merged-marking-plans`: the bank matches a classification method; the quiz matches a trust decision. Connection 4 uses the same principle as the merged plans, without naming a class.
- 09 and `fixed-call-limit`, `clinic-backup-admission`: the bank has one link per site, or a path that changes; here the limits per site are correct and a shared link behind them is oversubscribed.
- 10 and `phone-port-policy`, `clinic-backup-admission`: the unmarked rest of the user port is one flaw of three; the fixed call limit is correct here.

Points of the "Review / FIX notes": no question depends on the CS3/CS5 difference or on the 33 % priority limit.

## Sources (read 2026-12-22)

- RFC 2212, 2475, 2998, 4594 (first 100,000 characters), 8622, with WebFetch (extracts made by a small model).
- www.cisco.com, one WebFetch call per message: Catalyst 9300 QoS guide 17.14 (two parts, up to character 190,000 of 199,759), tech note 10106, IOS XE 17.x QoS Packet Marking, EasyQoS design guide and Collaboration System 10.x SRND, chapter 13 (text extracted from the PDF copies saved by WebFetch, relevant sections only).
- Two guessed addresses returned 404 (tech note 18902 and the introduction of the Enterprise QoS SRND). They aren't used.

## Doubts

- The EasyQoS guide (retired tool) and the SRND (10.x) are old. They are cited for principles only; no question names these tools.
- 02: the guide says that the port loses its trusted setting when the phone isn't detected. That the detection "isn't strong security" (explanation only) comes from the chapter.
- 03 and 10: the marking page describes the copy of the DSCP for GRE, and the extract says nothing about IPsec alone. The questions therefore say "GRE over IPsec".
- 06: the five diagnoses are deduced from the chapter and from the principles of the sources; the figures are invented. No single page describes them.
- 07: RFC 2475 supports the control of markings at the boundary and pre-marking by the source. The choice of each policy is deduced from it and from the chapter.
- 08: the order is deduced from the constraints of the stem. No Cisco procedure describes this migration.
- 09: the SRND describes limits per link in a network model and says that the model is static. The branch and regional figures are invented (12 x 10 = 120 above 80; 12 x 6 = 72).
- 10: the provider's classes are invented. The EasyQoS guide does show provider models where scavenger traffic is re-marked from CS1 to AF11 or to 0.

## Chapter to complete / correct

Chapter `41-qos-strategy-classification-marking`. No error found that affects a question. Points to complete:

1. Section `requirements-first`, "Common planning targets for voice are 150 ms one-way delay, 30 ms jitter and 1 % loss.": the sentence has no source. The text of the EasyQoS guide, linked just above it, has no match for these figures. No other source was found in this pass, so no question uses them. A source must be added in the correction pass.
2. Section `requirements-first`, "An executive sponsor settles disputes, not the network team.": no match for "sponsor" or "executive" in the EasyQoS guide either. Add a source or present it as advice. Checked in: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Dec2017/APIC-EM-EasyQoS-DesignGuide-Dec2017.pdf
3. Section `diffserv-intserv`, "The call agent counts calls per location and refuses the next one. It is simple, but static: it doesn't see the real path or a failed link.": add that a call agent can also count calls per link of a network model, and that limits per site don't protect a link shared by several sites (question 09). Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/srnd/collab10/collab10/cac.pdf
4. Section `key-points`, "An oversubscribed priority class degrades all calls: size it and control admission.": add that every application in the priority class must be counted, not only voice (question 10). Source: the EasyQoS guide, chapter 2, "admission to this class should be controlled".
5. Section `trust-boundary`, table row "Conditional: trust only if a Cisco phone is detected": add that the port loses its trust when the phone is no longer detected (question 02). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/qos/b_1714_qos_9300_cg/configuring_qos.html
6. Section `class-model`, "Follow the plan that your platforms and provider honor.": add the example of a provider that places CS1 above its default class, with the re-marking of the outer header at the WAN edge (question 10). Source: https://www.rfc-editor.org/rfc/rfc8622.txt, section 6, for the inversion.

No error noticed in the bank questions of these objectives; their facts weren't checked again.
