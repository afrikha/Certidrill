# QZ-sise-63-posture-work-center — end-of-chapter quiz, SISE chapter 63 (6.3.1), English only

Date: 2026-12-15. File: `content/sise/quizzes/63-posture-work-center.yaml` (10 questions, `sise-qz-63-01` to `-10`, all `status: draft`, objective 6.3.1).

- Types: single 6 (1-5, 9), multi 2 (6 "Choose three.", 10 "Choose two."), dragdrop 1 (7), ordering 1 (8). Difficulty 1, 1, 2, 2, 2, then 3 x5.
- Check: `npx tsx factory/check-quiz.ts sise 63-posture-work-center` gives 0 problem(s), 0 warning(s), before and after the candidate reread.
- Exhibits: Q9 (authorization rules summary) and Q10 (posture lease and reassessment configuration excerpt). These are GUI summaries, not command output. Field labels in Q10 (Use Reassessment Enforcement?, Enforcement Type, Interval, Grace time, Select User Identity Groups, Perform posture assessment every n days) come from the 3.5 guide's field tables.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Compliance chapter: read with WebFetch (offsets 0 and 100000), and the full page downloaded from www.cisco.com and read as text (WebFetch truncates it). All 10 references point to this page.
- ISE 3.5 release notes: checked which features are patch-only.

## Avoiding the mock exam

I read the 22 sise-6b questions on 6.3.1, and the sise-6a and sise-6b questions on 6.1.1 and 6.2.1 that touch the Work Center (Default Posture Status, lease expiry, PRA Remediate choice, state-sync dACL purpose, stealth posture type, agentless prerequisites). The quiz tests other decisions: the Work Center page for portal settings, the reauthentication timer for stuck NonCompliant clients, automatic updates needing an initial download, Continuous Monitoring Interval sizing, an optional requirement under Remediate (Continue), the configuration elements of a stealth deployment, a symptom-to-fix matching, the order of the agentless flow, the Temporal Agent on macOS with VLAN changes (dACL), and what happens after a mandatory PRA failure under Remediate.

## Doubts and points for review

1. **PRA failure and the posture lease.** In the base 3.5 text, a failed PRA "resets" the posture lease. The table saying that Remediate or Logoff *invalidates* the lease and Continue preserves it belongs to "Extend posture lease when reassessment is compliant", which the release notes list as a **patch 5** feature. "Reset" is ambiguous (restarted or cancelled), so no answer depends on what happens to the lease after a failed PRA. Q10 was rewritten for this reason. Chapter 63 ("A PRA failure also resets the posture lease") and `sise-6b-pra-continue` ("nor invalidate the existing posture lease") rely on this point. FIX-sise-bank-compliance should check that question: its "invalidate" wording comes from the patch 5 table.
2. **PRA grace time.** The 3.5 field table says the grace time "should be greater than the PRA interval" and also gives 5 to 60 minutes, with the interval at 60 to 1440 minutes. These cannot both hold. Q10 shows a 15-minute grace time with a 240-minute interval, and no answer depends on whether that pair is valid.
3. **Agentless plug-in removal.** The agentless process flow says ISE removes the plug-in after the evaluation. The general setting "Remove Agentless Plugin after each run" (disabled, and Cisco recommends keeping it disabled so the plug-in is reused) suggests otherwise. Q8 therefore ends at the status report, without a removal step.
4. **Q8 order (connect before client provisioning).** The 3.5 flow lists: connect over PowerShell or SSH, push the certificate, run the client provisioning policy, push and launch the plug-in. The chapter does not teach the flow itself. The connect step mentions OS identification (Endpoint Scripts settings: "retries for OS identification") so that a candidate can reason that the OS-based client provisioning rule comes afterwards.
5. **Stealth workflow.** The guide's agent configuration step selects both the ISE Posture and Network Access Manager modules. Q6 does not ask whether NAM is required; its correct option only says that the agent configuration selects the stealth posture profile for the ISE Posture module.
6. **Continuous Monitoring Interval** (Q4): base feature (default 15 minutes "for Cisco ISE 3.2 and above"), with the recommendation of at least 1 minute per 3,000 postured endpoints. Not a patch feature.
7. **Chapter 63** is consistent with the guide on the facts used. Item 1 is the only wording to revisit.
