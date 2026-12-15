# QZ-dccor-52-aci-contracts-microsegmentation

File: `content/dccor/quizzes/52-aci-contracts-microsegmentation.yaml`. 10 questions, objective 5.1.2, English only, all draft. Check: `npx tsx factory/check-quiz.ts dccor 52-aci-contracts-microsegmentation` → 0 problem(s), 0 warning(s).

- Types: single 6 (Q1–Q5, Q9), dragdrop 1 (Q6), multi 2 (Q7 "Choose three.", Q10 "Choose two."), ordering 1 (Q8). Difficulty 1,1,2,2,2,3,3,3,3,3.
- No exhibit: the only command-output layout seen (`show zoning-rule` in the Contract Guide) is already used by the chapter and by two bank questions; Q10 describes the contracts in prose.

## Sources fetched (2026-12-15)

- Cisco ACI Contract Guide White Paper (read in four parts: scope, subject options, filter entries, unenforced VRF, preferred group, vzAny, inheritance, intra-EPG isolation and contracts, uSeg, ESG, priority table and tie rules, deny priorities, contract reuse). curl gets an Akamai 403; WebFetch works.
- APIC Security Configuration Guide 6.2(x): Contracts in the ACI fabric security policy model, Security policy enforcement, Taboo contracts, Endpoint security groups, ESG selectors, Contracts for endpoint security groups, EPG-to-ESG migration strategy.
- ACI Virtualization Guide 6.2(x): Microsegmentation with Cisco ACI, Intra-EPG Isolation Enforcement and Cisco ACI.

## Overlap with the mock exam (avoided)

The 11 bank questions on 5.1.2 (dccor-5a-aci-*, dccor-5a-dd-aci-filter-options) test egress enforcement, ESG–L3Out contracts, the intra-EPG contract, preferred group statements, Global scope across tenants, taboo direction, uSeg precedence and requirements, vzAny as inter-VRF consumer, the isolation zoning rule and the filter options. The quiz tests other decisions: provider/consumer roles, the default intra-EPG permit, the consumer-side filter entry, Application Profile scope against crosstalk, isolation for "never talk", feature choice, inheritance direction and ESG/vzAny/uSeg support, ESG migration order, PVLAN on intermediate blade switches, and vzAny deny vs. EPG-pair permit priority. Taboo appears in Q6 (choosing the feature), not its direction. Q3 and Q4 do not use a Contract Guide example. No inter-VRF scope answer (pipeline note on contradictory passages).

## Points to review (inferred or not stated on one page)

- Q1, option c: "two providers create no rule" follows from the provider/consumer model; no Cisco page says it in those words.
- Q8: the order follows the Cisco migration strategy page (review, ESG with EPG selector, replacement contract between ESGs, verify, remove legacy relationships). The page creates the replacement contract (its step 6) and assigns it (step 7) separately; the quiz joins them in one step. The stem mentions the documented brief disruption when an EPG is matched to an ESG (the pcTag changes), which the chapter does not teach.
- Q9: Cisco says PVLANs must be configured on blade switches between the ESXi hosts and the leaves (Virtualization Guide) or on the intermediate switch (Contract Guide). The reason in the explanation (without PVLANs the blade switches switch the traffic between hosts locally and the leaf never sees it) is inferred, not quoted.
- Q10: the priorities come from the Contract Guide table (src_dst_any 9 for an EPG pair with the default filter, any_dest_filter 14 for vzAny to EPG with a specific filter, any_any_any_permit 20 for the preferred group). For option a, the deny at its default level gets "the same priority as the one with a permit for the same EPG pair". Whether that is 7 or 9 here, it is not weaker than the permit (9), and deny wins a tie. Either way the answer holds. The deny action needs -EX or -FX leaves (Taboo contracts page), which the stem states.

## Chapter remarks (not edited)

- The chapter's priority table puts "13 to 16" together for EPG-to-vzAny and vzAny-to-EPG. The Contract Guide splits them: 13 EPG-to-vzAny specific filter, 14 vzAny-to-EPG specific filter, 15 and 16 with the default filter. It also has ESG–vzAny rules at 10–11 and preferred-group denies at 18–19. The chapter's exhibit text agrees with the guide; the table is just coarser.
- The chapter does not say that contract inheritance works one way (master to child only) or that it does not apply to vzAny (both in the Contract Guide). Q7 option b relies on the first point, which follows from the chapter's "inherits the contracts of its EPG Contract Master".
- The ESG selector table in the chapter misses the External EPG selector (5.2(1), with the EPG selector), the External subnet selector (6.1(2)) and the VXLAN BD selector (6.1(2)) listed on the 6.2(x) ESG selectors page. It also does not say that the matched EPG must be in the same tenant and VRF as the ESG, or that it can no longer provide or consume new contracts once the selector is configured.
