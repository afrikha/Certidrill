# QZ-sise-62-posture-conditions-policy — end-of-chapter quiz, SISE chapter 62 (6.2.1), English only

Date: 2026-12-15. File: `content/sise/quizzes/62-posture-conditions-policy.yaml` (10 questions, `sise-qz-62-01` to `-10`, all `status: draft`, objective 6.2.1).

- Types: single 7, multi 1 (Choose three), dragdrop 1, ordering 0. Positions 6–10: single, dragdrop, single, multi, single.
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Exhibits: Q6 (client provisioning policy rules) and Q10 (posture rules, requirements and condition results): simplified text renderings of ISE GUI tables, no `show` output.
- Check: `npx tsx factory/check-quiz.ts sise 62-posture-conditions-policy` gives 0 problems, 0 warnings (run after writing and again after rereading).

## Decisions tested (none repeats a sise-6b 6.2.1 decision)

1. Cisco-defined `pc_` condition: cannot be edited or deleted, so create a custom condition.
2. Dictionary conditions saved from a posture rule's Other Conditions are not displayed in authorization policies.
3. Patch management Enabled check type (the 6b question tests Up To Date).
4. Disk encryption System Location versus Specific Location and All Internal Drives.
5. Linux application condition: Process only, Not Running.
6. Client provisioning rules are evaluated top to bottom: a broader rule above a specific one matches first.
7. Condition type matching: registry Version data, osquery rpm_packages, External DataSource (AD only), file SHA-256.
8. Agent Stealth mode reported by the agent: the requirement and rule posture type must be Agent Stealth.
9. Conditions the temporal agent does not support (PM Up To Date, PM Enabled, macOS Daemon or User Agent).
10. Compound condition evaluation (`&`, `|`, `!`) across two matching rules with Mandatory and Optional requirements.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Compliance chapter (WebFetch, offsets 0, 100000, 185000 and 200000). WebFetch only reads the first 202,814 characters. The page stops after "Configure posture policies", so requirements, remediations, Configure Agent Workflow and every client provisioning section were not readable. `curl` gets 403.
- ISE 3.4 Administrator Guide, Compliance chapter (offsets 150000 and 170000): posture assessment requirements, Mandatory and Optional.
- ISE 3.5 book table of contents.

## Doubts and unverified points

1. **Q6, client provisioning rule order.** The 3.5 sentence "Rules are evaluated from top to bottom" and the advice to check for broader rules above that "could match first" sit in the Posture mutual TLS section. That section concerns a feature whose patch level is unclear (C-sise-6 report). The statement describes the Client Provisioning policy in general, and chapter 62 recommends mutually exclusive rules, but no general client provisioning section of 3.5 could be read.
2. **Q8, posture type matching.** It rests on "Agent can send information related to the selected mode to Cisco ISE during the initial posture request" and "Cisco ISE can match the right policy, based on the mode and other factors", plus the TOC entry "Create Posture Requirement in Stealth Mode". No sentence says outright that a rule of type Agent does not match a stealth agent. The stem states the symptom (the requirement never appears in results), so the answer does not depend on what ISE does when no rule matches. That behavior is left out.
3. **Q9.** The supported conditions (antimalware Installation, Windows FileExistence) are inferred from their absence on Cisco's list of conditions the temporal agent does not support. The answer rests only on the listed conditions.
4. **Q10.** Mandatory and Optional behavior is quoted from the 3.4 guide, because the 3.5 requirements section was not readable. Several matching posture policies applying together is inferred from the 3.5 sentence on several policies with different grace periods. The exhibit's per-condition results are a teaching rendering, not an ISE report layout. Both rules use compliance module Any Version, to avoid the open question of which conditions a 4.x requirement lists.
5. **Not used, because the guide text was not readable:** Is Upgrade Mandatory, client provisioning rule Behavior values (Enable, Disable, Monitor), client provisioning resource types, the Audit requirement type, Link, Launch Program and Script remediation details, and the certificate-attribute prerequisite. The posture redirect ACL (port 443 contradiction) and the posture cache maximum were avoided, as the pipeline notes ask.
6. **Chapter 62 for FIX-sise-course:**
   - The chapter lists only Process for Linux application conditions; the guide agrees.
   - The chapter's file-path list omits SYSTEM_DRIVE, SYSTEM_ROOT and USER_DESKTOP. The agentless exception covers USER_DESKTOP and USER_PROFILE.
   - The guide says osquery has existed since 3.4 patch 2 for Linux and Windows, while the chapter says Windows osquery came in a 3.5 patch.
   - The guide adds that a script run by agentless posture always uses Administrator privileges, and one run by the temporal agent always uses Logged-in User. The chapter omits this.
   - The firewall condition's compliance module options read "3.x or later" on the guide page, probably a guide typo.
