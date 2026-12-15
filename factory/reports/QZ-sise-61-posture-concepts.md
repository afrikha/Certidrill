# QZ-sise-61-posture-concepts — end-of-chapter quiz, SISE chapter 61 (6.1.1)

Date: 2026-12-15. File: `content/sise/quizzes/61-posture-concepts.yaml`, 10 questions `sise-qz-61-01` to `-10`, English only, all `status: draft`, objective `"6.1.1"`. Written for Cisco ISE 3.5.

Check: `npx tsx factory/check-quiz.ts sise 61-posture-concepts` → 1 quiz file, 0 problem(s), 0 warning(s), run twice (before and after the reread).

Mix: single 6 (1, 2, 3, 4, 5, 9), multi 2 (7, 10), dragdrop 1 (6), ordering 1 (8). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Exhibits: Q3 (MDM authorization rules), Q10 (switch redirect ACL and DACL configuration). There is no command-output exhibit.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Compliance chapter: fetched with WebFetch (the HTML stops early) and as the chapter PDF read with pdftotext (posture types, Temporal Agent limits, agentless prerequisites, flow and reauthentication note, general settings, posture lease, compliance module table, client provisioning resources and policies, Secure Client integration, standard authorization profiles).
- ISE 3.5 Administrator Guide, Secure Access chapter: WebFetch with offset and PDF (MDM default attribute values, polling interval).
- ISE 3.5 Administrator Guide, Deployment of Cisco ISE: WebFetch (what the PSN persona provides).
- Tech note 113362, Central Web Authentication with a Switch and ISE: WebFetch (redirect ACL: permit = redirect, deny = not redirected but not blocked; the DACL decides what is allowed).

## Not repeating the mock exam

The 23 `sise-6a-*` questions were read first. The quiz tests other decisions: PSN persona (Q1), the attribute behind the three posture rules (Q2), MDM default UnBroken (Q3; 6a tests the NonCompliant default and polling), client provisioning policy vs other pieces (Q4), why Manual remediation is grayed out for Agent Stealth (Q5; 6a tests choosing Stealth), component roles (Q6), Temporal Agent macOS VLAN limit and disk encryption check (Q7; 6a tests choosing the Temporal Agent and its compliance module), agentless flow order (Q8; 6a tests its prerequisites), agentless and reauthentication (Q9), redirect ACL vs DACL for remediation traffic (Q10; 6a tests port 8905 in a pre-posture DACL).

## Doubts and points for review

1. **Default posture rule result name.** Chapter 61 names the result of the default Unknown and NonCompliant rules `AnyConnect_Temporal_Onboard`. The 3.5 guide's continuous reassessment sample shows `Cisco_Temporal_Onboard`, and its agentless steps use other results. No question uses the name. For FIX-sise-course: check the name on a 3.5 default policy set.
2. **Agentless plug-in removal.** Step 10 of the guide's agentless flow says ISE removes the plug-in, but the General Settings option "Remove Agentless Plugin after each run" is recommended to stay disabled. Q8 leaves out the removal step for this reason.
3. **Q8 order.** The order "connect to the endpoint, then run the client provisioning policy" comes from the guide's numbered flow (steps 5 and 7). The explanation's reason (ISE identifies the OS first) is inferred from the "OS identification" retry settings.
4. **Q9.** The answer rests on the guide's note that ISE starts the agentless flow on a reauthentication only if the NAD sends an Accounting Start. The quiz does not say whether IOS XE sends one on a reauthentication (not checked).
5. **Q10.** Redirect ACL semantics come from tech note 113362 (2016, Catalyst 3560 era), the same source as quiz 31. The exhibit uses only TCP 80 (`www`), so the answer does not depend on the open HTTPS redirect question logged in the pipeline. "Link remediation" is a remediation type in the 3.5 guide. The DACL lines are standard ACE syntax; they are not copied from a Cisco page.
6. **Posture lease units.** The 3.5 guide gives 1–365 days in the Posture Lease section but "days, hours, or minutes" in the General Settings table. It also gives 1–30 days for the cache (the pipeline already logs 200 vs 30 days). Not used.
7. **MDM polling.** The guide gives a range of 15–1440 minutes and also says that 0 disables polling. The chapter repeats both. Not used.
8. **MDM default spelling.** The guide's table writes the JailBrokenStatus default as "Unbroken" and the expected values as "Broken or UnBroken". Q3 writes UnBroken, and its answer does not depend on letter case.
9. No patch-only feature is used: sessionless posture, posture mTLS, continuous reassessment and the extended posture lease are left out.

No error was found in chapter 61 that a question depends on.
