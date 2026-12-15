# QZ-scor-15-intelligence-zero-trust-safe — quiz report (2026-12-15)

File: `content/scor/quizzes/15-intelligence-zero-trust-safe.yaml`, 10 questions `scor-qz-15-01` to `-10`, English only, `status: draft`.

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 1.8.1 | single | 1 | PDP = policy engine + policy administrator |
| 2 | 1.9.1 | single | 1 | SAFE Key: PINs (infrastructure) and secure domains (operations) |
| 3 | 1.7.1 | single | 2 | TLP:AMBER+STRICT (organization only, clients excluded) |
| 4 | 1.8.1 | single | 2 | Lateral movement inside a VLAN: micro-segmentation of workloads |
| 5 | 1.8.1 | single | 2 | Logically separate control plane; PEPs on both planes |
| 6 | 1.7.1 | dragdrop | 3 | STIX 2.1 Observed Data, Indicator, Opinion, Malware Analysis, Note (Sighting, Report, Grouping unused) |
| 7 | 1.8.1 | ordering | 3 | Agent/gateway model: request, PE decision, PA configuration, data plane, PA-triggered termination |
| 8 | 1.9.1 | dragdrop | 3 | Concrete controls to SAFE secure domains (Secure Services twice, Segmentation, Security Intelligence, Threat Defense) |
| 9 | 1.7.1 | multi (2 of 5) | 3 | STIX 2.1 Indicator exhibit; TID 7.6 reads STIX 1.x only, flat-file URL observable |
| 10 | 1.7.1 | single | 3 | TID simple/complex indicators: fully vs partially realized across separate transactions |

Check: `npx tsx factory/check-quiz.ts scor 15-intelligence-zero-trust-safe` → 0 problem(s), 0 warning(s) (run after the candidate reread). `npm run -s content:validate -- --cert scor` reports no problem for this file; it does report quizzes that other agents have not written yet.

## Sources fetched (2026-12-15)

FMC Device Configuration Guide 7.6, Threat Intelligence Director (realization, simple/complex indicators, action levels, STIX 1.0–1.2, flat-file types, observation and incident generation example) and Security Intelligence; Cisco SAFE Overview Guide; FIRST TLP 2.0; OASIS "Introduction to STIX" and "Indicator for Malicious URL"; NIST SP 800-207 PDF (nvlpubs; components, agent/gateway model, section 3.4 network requirements, micro-segmentation). csrc.nist.gov did not answer during the run, so the NIST references use the nvlpubs PDF (title "Zero Trust Architecture").

## Overlap with the mock exam

I read all 66 bank questions of 1.7.1, 1.8.1 and 1.9.1 (scor-1c-ti-*, scor-1c-zt-*, scor-1d-dind-*, scor-1d-safe-*). These decisions are not repeated: Do Not Block, monitor-only, DNS policy, prefilter fastpath, TID source-level Block, TTL, Sighting, SROs, the TLP RED/GREEN/AMBER cases, deployment models, trust algorithms, PA termination, Cisco zero trust areas and steps, PIN vs domain, phases order. Two partial overlaps:
- Q8 uses the Security Intelligence and Threat Defense domains, which are also answers in `scor-1d-safe-domain-match`. Here they are applied to concrete controls, with reuse and Secure Services twice, rather than matched to definitions. The SI/TD boundary is thin: SAFE also gives Threat Defense "reputation". So t4 (global research aggregated into dynamic block lists) and t5 (telemetry with context, evasive transfer) are worded to follow each domain's own SAFE description.
- Q9 makes "TID cannot read STIX 2.1" a correct statement. `scor-1c-ti-tid-vs-si` uses the same fact only in a wrong distractor.

## Doubts and points for FIX-course (chapter 15)

- Q10 relies on two facts from the TID page that the chapter does not state explicitly: an incident is opened at the first observable, and the observables of a complex indicator can be matched in different transactions over time. The chapter only says that a complex indicator "stays partially realized until its whole pattern has been matched". FIX-course could add these two facts in one sentence.
- Q7: the chapter does not say that, in the agent/gateway model, the agent forwards the request to the PA, which passes it to the PE. NIST SP 800-207 section 3.2.1 says so. The action text states it, so the order does not depend on it.
- The TID page also gives an action priority (SI Do Not Block > TID Block > SI Block > TID Monitor > SI Monitor), and says incidents come only from real traffic, not from a URL that is merely displayed. Neither fact is in the chapter, and no question uses them. FIX-course may add them.
- Pipeline notes respected: no question maps a Cisco product to the zero trust workforce/workplace/workloads areas, and no question depends on the number of SAFE PINs. Q2 lists the six PINs of the overview guide only in its explanation, as examples ("such as").
- Retired names are not used. FMC 7.6 and TID are current documentation. TID's STIX 1.x-only support is taken from the 7.6 page; I did not look for a later release that adds STIX 2.x.
