# QZ-enarsi-19-bgp-path-selection-policies: report

File: `content/enarsi/quizzes/19-bgp-path-selection-policies.yaml`. It has 10 questions (`enarsi-qz-19-01` to `-10`), in English only. I ran `npx tsx factory/check-quiz.ts enarsi 19-bgp-path-selection-policies` before and after the candidate reread. Both runs gave 0 problem(s) and 0 warning(s).

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.11.3 | 1 | single | NEXT_HOP is well-known mandatory. LOCAL_PREF is never sent to eBGP peers, MED is optional non-transitive and AGGREGATOR is optional transitive. |
| 2 | 1.11.5 | 1 | single | `neighbor ... filter-list n in` applies an AS-path list. A distribute list takes an IP ACL and a prefix list takes a prefix list. |
| 3 | 1.11.3 | 2 | single | Origin IGP beats incomplete, ahead of path age and router ID. The step "locally originated" is not about received redistributed routes. |
| 4 | 1.11.5 | 2 | single | `set community` without `additive` replaces the communities received from the provider. |
| 5 | 1.11.3 | 2 | single | Paths from the same neighboring AS: a missing MED counts as 0 and beats MED 30. `missing-as-worst` is not configured. |
| 6 | 1.11.5 | 3 | multi (2 of 5) | Two faults on the same route map. `ge 25` never matches the /24 itself, and the missing empty permit clause lets the implicit deny drop all R4 routes. |
| 7 | 1.11.3 | 3 | single | A `neighbor weight` on the other border router overrides the LOCAL_PREF 200 that R1 sets. |
| 8 | 1.11.5 | 3 | multi (2 of 5) | `no-export` outbound plus `send-community`, compared with `no-advertise`, an inbound direction and `new-format` |
| 9 | 1.11.5 | 3 | dragdrop (reuse) | Route-map evaluation: AND of the match commands in a deny clause, `ge 24` without `le`, `_65010$`, the default LOCAL_PREF 100, and an implicit-deny distractor |
| 10 | 1.11.3 | 3 | ordering (4 of 5) | Ranking five paths. A path with an inaccessible next hop is excluded, then LOCAL_PREF, origin, and eBGP over iBGP decide. |

## How it differs from the mock exam (8 questions on 1.11.3 and 1.11.5 read, plus the BGP route-map questions of 1.2.1)

- None of the quiz questions reuses a mock decision with the same answer. The mock questions cover these decisions: LOCAL_PREF outbound to eBGP (prepend), the first five best-path steps, the no-transit policy (`^$` and inbound `no-export`), reading LOCAL_PREF in `show ip bgp`, weight as the local attribute, `always-compare-med`, a matching of attributes to goals, and `_65010$` as a single question.
- Q5 and `enarsi-1d-bgp-med-different-as` both deal with MED. Q5 uses the same neighboring AS and a missing MED, and its answer is a path, not a command.
- Q8 and `enarsi-1a-rm-bgp-send-community` (1.2.1) both use `send-community`. Q8 combines it with the choice of the well-known community and the direction of the route map.
- Q10 and `enarsi-1d-order-bgp-best-path` are both ordering questions. Q10 ranks concrete paths and includes the next-hop exclusion; it does not list the steps.

## Facts and sources (all fetched on 2026-12-15)

- Best-path steps are from "Select BGP Best-path Algorithm" (13753-25). They cover inaccessible next hops being ignored, an absent LOCAL_PREF counted as 100, local origination preferred over `aggregate-address`, the origin order, MED compared only for the same neighboring AS, a missing MED counted as 0, and eBGP over iBGP.
- The `bgp bestpath med missing-as-worst` default (a missing MED counts as 0) is from the BGP command reference, A through B.
- The `neighbor send-community` default (no community is sent), the `neighbor soft-reconfiguration inbound` behavior (stores updates unmodified) and the `neighbor weight` defaults (learned 0, local 32768) are from the BGP command reference, M through N.
- `ip prefix-list` comes from the BGP command reference, C through I. It says that with `ge` only, the range runs from ge to 32, that the first match wins, and that a prefix matching no entry is denied. `ip bgp-community new-format` changes only how communities are displayed (same page).
- `set community ... additive` adds to the existing communities and `local-as` exists as a keyword: BGP command reference, O through show bgp. That `set community` without `additive` replaces the existing communities, the outbound `no-export` plus `send-community` example, the definitions of `no-export` and `no-advertise`, `filter-list` and the regex characters `^ $ _`: "Examine Border Gateway Protocol Case Studies" (26634).
- In a route-map clause, all the match commands must pass, and a route that matches no clause is not accepted inbound: Protocol-Independent Command Reference A through R (IOS XE 17), entry `route-map`. That an empty permit clause matches all remaining routes is from "Configure Route Maps Applied with Redistribution Command" (49111).
- RFC 4271 gives the categories of ORIGIN, AS_PATH and NEXT_HOP (mandatory), MED and AGGREGATOR. It also says that LOCAL_PREF is not sent to external peers and that MED is not propagated to other neighboring ASs. RFC 1997 covers NO_EXPORT and NO_ADVERTISE.
- None of the questions shows command output. The path data of Q3, Q5 and Q10 is given in prose or in a table. Exhibits are configurations only.

## Doubts and notes for FIX

- In the chapter's prefix-list table, `permit 10.20.0.0/16 ge 24 le 24` conflicts with Cisco's documented formula. The `ip prefix-list` reference gives "length < ge-length < le-length <= 32" (strict between ge and le). The 9300 IOS XE 17.17 BGP guide even writes "len < ge-value < le-value < 32", which also excludes `le 32`, although the command reference uses `le 32` in its examples. Equal ge and le values are not confirmed on a fetched page. No quiz answer uses ge = le: Q6 uses `ge 25` on a /24 and Q9 uses `ge 24` on a /16, both within the documented formula. FIX-course should check the chapter's line, and FIX-bank should check `enarsi-1a-rm-prefix-list-ge-le` if it relies on `ge 24 le 24`.
- The chapter's attribute table calls LOCAL_PREF "well-known discretionary". RFC 4271 (section 5.1.5) calls it only "well-known", required on iBGP and not sent to eBGP peers. Its category table names ATOMIC_AGGREGATE as the discretionary example. Q1 depends only on NEXT_HOP being mandatory and on LOCAL_PREF not being sent to eBGP peers.
- The 9300 IOS XE 17.17 BGP guide describes `clear ip bgp ... soft out` as resetting "the inbound routing table", which is inconsistent. No question depends on that wording.
- The `set community` reference says "You must have a match clause ... if you want to set tags". That note seems to be about tags. Q8's clause 10 has a match anyway.
- The mock question `enarsi-1d-order-bgp-best-path` explains step 3 as "locally originated paths (`network`, `redistribute` or `aggregate-address`)". The Cisco page says `network` and redistribution are preferred over `aggregate-address` at that step. The wording is loose but the answer is unaffected. FIX-bank could reword it.
