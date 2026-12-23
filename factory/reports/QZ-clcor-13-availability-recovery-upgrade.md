# QZ-clcor-13-availability-recovery-upgrade — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/13-availability-recovery-upgrade.yaml`: 10 questions. Objectives: 1.1.5 (3), 1.1.6 (4), 1.3.1 (3). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions (the numeric one, where all lengths are equal, isn't counted).

## Sources read

- www.cisco.com pages, through WebFetch, which returns extracts: Administration Guide 15 (backup, restore), Upgrade Guide 15 (planning, tasks, sequencing), System Configuration Guide 15, chapter 0111. PDF saved by WebFetch and searched as text: Preferred Architecture 15 and Preferred Architecture for Webex Calling.

## Doubts and choices

- **Changes between the installation and the switch**: the guide says both that they are lost and that they are blocked (C-clcor-1, doubt 7). Question 10 has changes only before the upgrade and after the switch.
- **Return to the old version** (07): the fifth step, the check of the replication state, comes from the restore page and from the chapter. The procedure of the upgrade guide ends with `utils dbreplication reset all`.
- **State 4** (06): the restore page asks for the state 2 and gives the reset as the repair. The meaning of 4 is in the replication note cited by the mock exam (200396), not opened again today.
- **Prime Collaboration Provisioning and Assurance** are named as retired in a wrong option (03), from R-cisco-30; the page wasn't opened today.
- The mock exam covers this chapter closely. Nearest questions: `clcor-1b-return-to-old-version` (07 and 10 ask the order of all nodes, and the use of a backup of another version), `clcor-1a-node-loss-overload` (08 has three-node groups and two buildings), `clcor-1a-replacement-node-match` (09 is a plan to review).

## Access

- Every www.cisco.com WebFetch for this chapter was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **13-availability-recovery-upgrade**, section `going-back`: complete. "A migration doesn't offer this switch back." is right, but the planning page adds that a rollback COP file exists for the fresh installation with data import. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html .
- **13-availability-recovery-upgrade**, section `restore`: optional. The page also asks to disable an IPsec policy before the restore, and to register the product again with Cisco Smart Software Manager after it. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/adminGd/cucm_b_administration-guide-15/cucm_m_restore-the-system.html .
