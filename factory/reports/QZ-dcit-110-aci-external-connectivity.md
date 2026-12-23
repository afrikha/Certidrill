# QZ-dcit-110-aci-external-connectivity (2026-12-23)

`content/dcit/quizzes/110-aci-external-connectivity.yaml`: 10 questions, objective 1.4.6. `check-quiz.ts dcit 110-aci-external-connectivity`: 0 problem, 0 warning.

- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: b, d, a, c, d, b. The right answer is never the longest option.
- Decisions: what a successful `iping` proves, MTU faults, network type, eBGP between loopbacks, Auto State of an SVI, longer prefix from another L3Out, longest match across external EPGs, subnet not announced (scope, route profile, stub area, bridge domain not deployed), path of an external prefix to the server leaf, 0.0.0.0/0 in two external EPGs.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), one fetch per message, with the slip below: note 218046 (two reads, whole page), note 221994, ACI L3Out white paper (characters 0 to 100,000 of 280,143).
- **Rule slip, once:** the fetch of the ACI L3Out white paper was sent in the same message as a local search. No effect on the facts.
- No page refused access, and no extract contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits use fictional values. The route output of question 6 has the layout of note 218046, shortened; the other exhibits are summaries, not command output. The two faults of question 2 are quoted from note 221994.
- Question 2 uses the same faults as the worked case of the chapter, on purpose (position 2, consolidation).
- Question 8: "the subnet isn't permitted for redistribution" replaces the name of the route map and its prefix list, so that the answer doesn't depend on an output. With the association present, the `default-export` deny is the cause that note 218046 gives.
- Question 9: the order of the tables is the order of the workflow of note 218046 (protocol database, routing table, MP-BGP, reflectors, import on the other leaf). No page gives the five checks as one list.
- Question 10: class 49153 for traffic under 0.0.0.0/0 is quoted by note 218046. The note doesn't state the fix; the more specific prefix follows from its explanation, from the longest match rule and from the advice of the white paper against 0.0.0.0/0 in several external EPGs.
- Not used: router ID per VRF (doubt 1 of C-dcit-3), enforcement leaf (doubt 7).

## Chapter to complete / correct

- `110-aci-external-connectivity`, section `bgp-eigrp`, row "eBGP between loopbacks, route present, no session | TTL of 1 | Raise the EBGP multihop TTL": add **Disable Connected Check**, which the white paper gives as the alternative for a peer loopback on a directly connected router. https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html
- `110-aci-external-connectivity`, section `external-epg`, row "F0467 when a prefix is added": name the exception, 0.0.0.0/0, which is accepted in several external EPGs of a VRF (the worked case depends on it). Same source, and https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218046-troubleshoot-aci-external-forwarding.html
- No mock-exam question of 1.4.6 was found wrong.
