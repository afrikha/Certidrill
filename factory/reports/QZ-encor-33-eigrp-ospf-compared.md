# QZ-encor-33-eigrp-ospf-compared — report

Quiz `content/encor/quizzes/33-eigrp-ospf-compared.yaml`: 10 questions on 3.2.1 (difficulty 1, 1, 2, 2, 2, then 3 ×5). Types: 6 single, 2 multi (positions 6 and 9), 1 dragdrop (7), 1 ordering (8). `npx tsx factory/check-quiz.ts encor 33-eigrp-ospf-compared`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam
I read all 28 bank questions on 3.2.1 (`encor-3c-*`) and picked other decisions: EIGRP transport (protocol 88 and 224.0.0.10), adding up an OSPF path cost, preferring a path with `delay` while bandwidth stays fixed for QoS, equal OSPF costs as the only way to load-share, what `eigrp stub` advertises by default, what a summary does (AD 5 local, AD 90 on neighbors, query bounding), EIGRP neighbor roles under variance, ranking five route sources (AD plus OSPF route types), reading a totally-NSSA routing table, and EIGRP versus OSPF picking different paths on one topology.

Some overlap is close: Q7 uses the feasibility-condition rule from `encor-3c-eigrp-fc-compute` and `encor-3c-eigrp-variance-value`, but adds the variance limit and a trap where the non-feasible path has the better metric. Q8 combines decisions that the bank tests one at a time (`ad-eigrp-external`, `ospf-intra-vs-inter`, `ospf-e1-vs-e2`).

## Sources (all fetched on 2026-12-08)
- RFC 7868 (protocol 88, 224.0.0.10, the feasibility condition with RD strictly below FD, query propagation, summarization limiting the diffusing process) and RFC 2328 (protocol 89, 224.0.0.5, path-type order intra > inter > E1 > E2, E1 preferred over E2 whatever the cost).
- Cisco tech note 16406 "Understand and Use the Enhanced Interior Gateway Routing Protocol": the variance rule ("less than the best path multiplied by the variance"), the FS definition, delay in tens of microseconds, the summary route via Null0, a neighbor that sees the summary as an internal route, and queries bounded by manual summarization.
- "Understand Administrative Distance": EIGRP summary 5, internal 90, OSPF 110, external 170, floating static.
- EIGRP Stub Routing (IOS XE 16 guide, ASR 1000): by default only connected and summary routes; `eigrp stub` keywords.
- Catalyst 9300 17.12 OSPF guide: cost = reference bandwidth / bandwidth (100 Mbps default, set in Mbps), `ip ospf cost`, `area ... nssa no-summary`, `area range`.
- NSSA tech note 6208 and "How Does OSPF Generate Default Routes?": a totally NSSA gets a type 3 default; `default-information-originate` gives a type 7 default.
- Interface command reference (ISR 4000, D through E): `delay tens-of-microseconds`.

## Doubts and unverified points
- Q6 option e (a core router that knows only the summary answers the query without passing it on): Cisco shows this only in an example ("Router Four has no knowledge of the subnet… the query is bounded by the auto-summarization") and in a general sentence ("Queries can also be bound by manual summarization"). No fetched page states it as a general rule for manual summaries.
- Q6 option d (R1 keeps its component /24 routes): this is ordinary EIGRP behavior, but no fetched page says it in so many words.
- Q9 uses a technician's note, not `show ip route` output: none of the pages I fetched printed a routing table with O*IA or O N2 codes. The default route's LSA type is given in the note.
- Q4 does not rely on the default value of OSPF `maximum-paths` for IPv4. The Catalyst 9300 guide gives a default of 16 paths only in its OSPFv3 (IPv6) section, while the chapter gives no number.
- Q3: the fetched command reference gives the unit and syntax of `delay` but no usage note tying it to EIGRP. The link to the EIGRP metric comes from tech note 16406.

## Chapter remarks (for FIX-course, not edited)
- Load-balancing table: "up to four by default" for EIGRP `maximum-paths` was not checked on a fetched page. The Catalyst 9300 OSPF guide gives a default of 16 for OSPFv3 (IPv6) only, so the chapter should give no OSPF default unless one is checked.
- The Catalyst 9300 17.12 EIGRP guide shows a figure where a stub router advertises "connected, static, redistribution, and summary routes" (EIGRPv6 section). The figure probably reflects a stub configured with keywords, but it can be read as a default different from the one given by the chapter and the IOS XE stub routing guide (connected and summary). The quiz follows the stub routing guide and the chapter; no change is needed unless FIX-course finds otherwise.
