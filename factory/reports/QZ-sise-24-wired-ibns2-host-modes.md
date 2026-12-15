# QZ-sise-24-wired-ibns2-host-modes

File: `content/sise/quizzes/24-wired-ibns2-host-modes.yaml`. 10 questions, objective 2.4.4. Formats: single 7, multi 1 (Q6), dragdrop 1 (Q7), ordering 1 (Q9). Difficulty: 1,1,1,2,2, then 3 for Q6-Q10. English only.

Check: `npx tsx factory/check-quiz.ts sise 24-wired-ibns2-host-modes` gives 0 problems and 0 warnings. `npm run content:validate -- --cert sise` reports problems only for the quizzes of other chapters that are not written yet.

## What each question tests (not in the mock exam)

The six 2.4.4 bank questions cover these points: the IBNS 2.0 default host mode, moving from MDA to multi-auth, the multi-auth VLAN mismatch, the multi-host VLAN, the two host modes for a phone and a PC, and legacy `authentication violation restrict`. The quiz avoids those decisions:

1. Class-map `match-none`.
2. `show access-session interface` for verification.
3. Previewing the conversion with `authentication display new-style`, and why the other commands make it permanent.
4. The `agent-found` event, which stops MAB when a supplicant appears.
5. `access-session mac-move deny`.
6. Template without `access-session port-control auto` (default force-authorized) and without `access-session closed`.
7. IBNS 2.0 violation actions (`err-disable`, `restrict`, `protect`, `replace`).
8. Choosing MDA over the default multi-auth so that a third device is a violation. The exhibit uses the `show access-session` layout of the 17.18 command reference.
9. Order of the critical-authorization flow: agent-not-found, then MAB, then aaa-timeout, then critical template, then `aaa-available` with `clear-session`.
10. A `match-any` class-map combined with `match-first`, which sends rejected 802.1X users to MAB.

## Sources (fetched 2026-12-15, www.cisco.com)

- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Configuring Identity Control Policies, 802.1X Port-Based Authentication, Interface Templates, Critical Voice VLAN Support, Identity Service Templates.
- Catalyst 9300 IOS XE 17.18 Security Command Reference: `access-session mac-move deny`, `access-session host-mode multi-host [peer]`, `authentication host-mode`, `authentication violation`, `show access-session`.
- Tech note "Configure IBNS 2.0 for Single-Host and Multi-Domain Scenarios" (recertified 04-Dec-2025). It gives the meanings of the keywords in Cisco's own words: match-all "Evaluate all the classes", match-first "Evaluate the first class", do-all, do-until-failure and do-until-success, and class-map match-all, match-any and match-none. It also lists the events, including `violation` and `aaa-available`. This fills the gap noted in C-sise-2 doubt 2. The lab hardware is old (3750-X, IOS 15.2E), but the syntax is the same as on the 9300 17.15 page.
- Tech note 220919 (Troubleshoot Dot1x on Catalyst 9000): the details layout of `show authentication sessions`, used for checking only.

## Doubts and unverified points

- **Result types.** No fetched page defines `aaa-timeout`, `agent-not-found` or `authoritative` in words. The meanings come from Cisco's examples and class names:
  - AAA-SVR-DOWN with `aaa-timeout` in the Critical Voice VLAN chapter;
  - DOT1X_NO_RESP and DOT1X_NO_AGENT with `agent-not-found`;
  - DOT1X_FAILED and MAB_FAILED with `authoritative`, described in the tech note as "if dot1x endpoint ... fails".

  Q9 and Q10 depend on these readings, which are the ones the chapter teaches. Q9 also assumes that 802.1X toward a host with no supplicant ends with `agent-not-found` even when ISE is down, because no RADIUS request is sent. A distractor built on the other reading was left out.
- **Violation event.** The event is named `violation` ("session violation event") in the tech note's list. Q7 refers to "the violation event" and does not write the `event violation` command line.
- **MAC move default contradiction (Cisco).** The 17.18 command reference gives the default of `access-session mac-move deny` as "MAC move is enabled". It gives the default of the legacy `authentication mac-move permit` as "MAC move is disabled". The 802.1X guide says MAC move must be enabled globally in either mode. Q5 depends only on the IBNS 2.0 command, not on the legacy default.
- **Multi-auth and voice.** The command reference says one voice device; the configuration guide says multiple. C-sise-2 doubt 3 already reports this. No question depends on it.

## Chapter remarks (for FIX-sise-course, not edited here)

- **Chapter 24, interface template example.** The template contains both `switchport mode access` and `access-session ...` commands. The 17.15 Interface Templates chapter warns that stateful switchover fails when both are in a template, and says to configure `switchport mode access` on the interface instead. The example should be changed, or the chapter should mention this restriction. Q6 follows the documented layout: `switchport mode access` is on the interface.
- **Chapter 24, MAC move.** The sentence "MAC move is allowed by default" is correct for IBNS 2.0. It could note that the legacy command reference documents the opposite default.
- **Chapter 24 does not say that `match-first` evaluates only the first matching class.** The tech note above can now be cited for this, and for the class keywords.
