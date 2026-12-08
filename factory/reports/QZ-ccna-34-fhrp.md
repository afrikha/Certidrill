# QZ-ccna-34-fhrp — report

File: `content/ccna/quizzes/34-fhrp.yaml` (10 questions, English only, all objective 3.4.1). `npx tsx factory/check-quiz.ts ccna 34-fhrp` → 0 problem(s), 0 warning(s). Positions 6–10: multi, single, dragdrop, single, dragdrop.

## Pages fetched (2026-12-07)

- Network Services Configuration Guide, Cisco IOS XE 17.x - Configuring HSRP: state descriptions, v2 groups 0–4095 and MAC 0000.0C9F.F000–FFFF, default priority 100, ties to the higher IP address, no takeover without `preempt`, default decrement 10, **decrements of several tracked objects are cumulative**, sample `show standby` lines (`Priority 110 (configured 120)`, `Track object 1 state Down decrement 10`).
- VRRPv3 Protocol Support (Catalyst 9600, IOS XE 17.17): default priority 100, 1–254 configurable, preemption on by default, tie to the higher IP address, `fhrp version vrrp v3` required, `show vrrp detail` sample format.
- RFC 5798: owner priority 255, a backup ignores a master only when the master's priority is lower (equal priority means no preemption), Master state tie broken by the higher primary address, Preempt_Mode default True.

## Doubts and unverified points

- Chapter table "Virtual IP = an interface address: HSRP No": the IOS XE 17 HSRP guide gives no such rule (its examples just use different addresses). Not used in the quiz; the correction pass may want a source.
- Chapter calls the first HSRP state "Initial"; the IOS XE 17 guide names it "Init or Disabled" (the CLI shows `Init`). Minor; q1 says "Init (Initial)".
- Chapter "VRRP ... 255 = owner of the virtual address": correct per RFC 5798; the Cisco VRRPv3 page does not mention 255. q4's `Priority is 255` line for the owner follows the RFC and the IOS XE output format; I saw no Cisco sample with an owner.
- `show vrrp brief` column format: the Cisco VRRPv3 page has no sample, so the quiz uses only `show vrrp`.
- q7 (equal priority, existing master kept) rests on RFC 5798 section 6.4.2. The Cisco page only states the higher-address tie-break for an election, with no IOS XE-specific statement for a late joiner.
- The case of HSRP preemption with equal priority and a higher IP address was avoided (not stated on a fetched page).

No chapter or mock-exam question edited.
