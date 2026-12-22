# QZ-ensdwi-41-control-policies — report

- File: `content/ensdwi/quizzes/41-control-policies.yaml`, 10 questions, all `status: draft`, objective 4.1.1. `check-quiz`: 0 problems, 0 warnings.
- Formats: 1-3 single, 4 multi, 5 dragdrop, 6 multi (exhibit), 7 ordering, 8 dragdrop (exhibit, results can be reused), 9 single (exhibit), 10 multi "Choose three" (exhibit).
- All cited pages were downloaded with curl on 2026-12-22 and read as text (not with WebFetch, which truncates the long pages). Titles are the pages' own titles, including Cisco's "Cisco Cisco Catalyst SD-WAN Controller policy operation".

## Facts avoided (contradictory Cisco sources)

- Which preference wins in a TLOC list, `set preference` ranges, overlapping site lists, VPN membership default action, `export-to` versus route leaking. No answer depends on them. All preference values used (50 to 200) are inside both documented ranges.

## Points for review

- Question 4 needs that rejected TLOCs leave no tunnel and no BFD session. The behavior is taught in the chapter and used by the bank (`ensdwi-4a-cp-reject-spoke-tlocs`); the policy pages I read give the TLOC and OMP mechanism but don't state the BFD consequence in one sentence. The same applies to question 6, option e. No `show` output is reproduced.
- Questions 6, 9 and 10: the policies are our own, built from the documented match conditions, actions, first-match rule, default reject and direction rules (same remark as C-ensdwi-4, doubt 4). The CLI layout is the compact one of Cisco's change-tloc example, with `apply-policy site-list NAME control-policy NAME in|out`.
- Questions 9 and 10: the effect of an inbound `set tloc` on the hub itself is deduced from "the modified routes are also sent to all other devices"; no Cisco page describes this exact mistake.
- Question 8: that an outbound policy matches the attributes set by an inbound policy is deduced from the operation page (inbound changes the route table, outbound works on a copy of it). The exhibit is our own summary table, not a Cisco screen.
- Question 10: the exhibit has about 20 lines, above the 15-line guideline, because the three errors must be visible in one policy.
- Question 5: the TLOC action behaviors come from the command reference, whose text still uses vEdge names; the 26.x policy architecture page confirms end-to-end tracking and strict as the default method.
- Nearest bank questions, kept different: `cp-tloc-action-primary` (question 5 leaves `primary` unused and starts from observed behavior), `cp-default-reject-all` (question 6 asks what an allow-list policy lets through), `cp-first-match-wins` (question 7 builds the order), `ensdwi-5a-si-site-list-wrong` (question 9 completes the return direction).

## Chapter points

- Already reported by FIX-ensdwi-bank-policies: "the one with the highest preference is used" for TLOC lists, and "makes the commit fail" for overlapping site lists. Nothing new found.
