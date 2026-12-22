# QZ-ensdwi-44-application-aware-routing — report

10 questions (objective 4.4.1), all `status: draft`: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Check: `npx tsx factory/check-quiz.ts ensdwi 44-application-aware-routing` → 0 problem(s), 0 warning(s).

## Sources (www.cisco.com, fetched 2026-12-22)

- Policies Configuration Guide 26.x: AAR overview, SLA, data plane tunnel performance monitoring, configure AAR policies, application probe classes, default DSCP values, EAAR overview and configuration, configure centralized policies.
- Qualified command reference (BFD commands), Catalyst SD-WAN Design Guide, Catalyst SD-WAN Analytics guide.
- WebFetch returns summaries and short quotes of these pages, not the full text.

## Points for the reviewer

1. **Averaging period (06, 08).** The 26.x monitoring page says that the default values "take action only every hour". The Design Guide says that the averages over the last `multiplier` intervals are reviewed after each poll interval: best case 10 minutes, worst case 60 minutes, with a worked latency example. Chapter 44 and both questions follow the Design Guide. The arithmetic of 08 uses other numbers than Cisco's example.
2. **Data policy and AAR (09).** Two rules exist: the AAR overview page (AAR preferred color ignored, SLA class kept, ECMP over the local TLOC list if none of its colors is compliant) and the SLA page since 17.6.1a (common preferred colors chosen first). They can differ when the two policies share a color, so 09 uses policies with no common color. It also leaves out `strict`, because Cisco does not say how a retained `strict` combines with the ECMP rule. The data policy is described in prose: I did not see a `local-tloc-list` CLI example.
3. **SLA dampening (10).** The EAAR page gives a default of 120 seconds, but its mode table gives windows of 20, 40 and 60 minutes. 10 relies on the table only.
4. **App probe class (10).** Cisco says that the class sets the per-color DSCP of the probes and that probes are sent separately for each class. That SLA classes without a probe class keep the default DSCP is deduced from this; the page does not state it explicitly.
5. **`ignore-local-loss` (04).** The command reference gives it as available from 17.12.6, 17.15.5 and 17.18.2. The stem gives no release.

## Chapter 44

- "PPR is not supported for Cloud OnRamp for SaaS traffic", reported as not found by FIX-ensdwi-bank-policies, is confirmed on the 26.x page "Configure centralized policies" ("Application of WANI recommendations for Cloud OnRamp for SaaS is not supported"). The sentence can stay. No question depends on it.
- The 2-minute poll interval with a multiplier of 6 comes from the Design Guide, not from the configuration guide: "the lowest setting the guide recommends" should name it. I did not find the multiplier of 5 on the pages I read.
- The chapter could say that automation works only for application lists already used in an AAR policy, and that other recommendations are treated as not valid (same 26.x page). Its Scope row only implies it; 05 tests it.
- The chapter does not say what happens when no color of a local TLOC list meets the SLA (ECMP over the list). "The data policy takes precedence" is enough to answer 09, but one explicit sentence would help.
- The table of app probe classes does not explain why they are needed (probes in the same provider queue as the application), which 10 uses.

## Mock-exam questions

No error found in the 27 questions on 4.4.1.
