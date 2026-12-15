# QZ-dccor-25-ucs-server-management — end-of-chapter quiz, DCCOR, chapter 25

## Result

- `content/dccor/quizzes/25-ucs-server-management.yaml`: 10 questions `dccor-qz-25-01` to `-10`, English only, all `status: draft`, objective 2.2.5 (the only objective of the chapter) in every question.
- Types: single 6 (positions 1–5, 9), multi 2 (7, 10), dragdrop 1 (6), ordering 1 (8). Difficulty 1, 1, 2, 2, 2, then 3 for positions 6–10. No scoring NOTE.
- Exhibits: one UCS Manager CLI configuration session (position 10). It follows the template creation example of the CLI guide and chapter (`create service-profile … updating-template`, `set boot-policy`, `set identity uuid-pool`, `set maint-policy`). No command output is shown.
- Check: `npx tsx factory/check-quiz.ts dccor 25-ucs-server-management` gives 1 quiz file, 0 problems, 0 warnings, both before and after the candidate reread.

## Sources (cisco.com, fetched 2026-12-15)

- UCS Manager Server Management Guide 4.3 (GUI): Server Boot, Server Pools (UUID suffix pools, IP pools), Service Profiles, Server-Related Policies (scrub, autoconfiguration, discovery, hardware change discovery, inheritance, server pool policy, qualifications).
- UCS Manager Server Management Using the CLI 4.3: Service Profile Configuration (`associate {server chassis/slot | server-pool pool qualifier} [restrict-migration]`, template creation syntax).
- UCS Manager Administration Management Guide 4.3: Deferred Deployments of Service Profile Updates (maintenance policy, schedules, Pending Activities).

## Not repeated from the bank

The nine 2.2.5 bank questions (`dccor-2b-srv-*`, `dccor-2b-dd-maintenance-reboot-policy`) and the 2.4.1 maintenance-policy questions (`dccor-2d-on-next-boot`, `-user-ack-manual-reboot`, `-default-hfp-immediate-reboot`) were read first. The quiz tests other decisions. It does not use the autoconfiguration-policy answer, the policy that runs when a server matches several pools, the reboot-policy definitions, the actions that cannot be deferred, the initial-template rebind, the boot policy facts (default policy, M7/UEFI, Secure Boot, Enforce name), override vs inherit, or the LVM local-disk case. The autoconfiguration policy appears only as a dragdrop distractor.

## Doubts and points for review

1. **Q10 (UUID pool of an updating template).** The answer rests on the Cisco note "If you change the UUID suffix pool assigned to an updating service profile template, Cisco UCS Manager does not change the UUID assigned to a service profile created with that template… you must reset the UUID". The note is on the GUI and CLI Service Profiles pages. Chapter 25 mentions only "Pool IDs on Reset" in its template table and does not state this exception. The question combines that row with the updating-template rule. FIX-dccor-course could add the sentence to the chapter.
2. **Q9 (named boot policy used by initial-template profiles).** No Cisco sentence describes this exact case. The answer combines three documented facts: named boot policies can be included in several service profiles; "Reboot on Boot Order Change" reboots all servers that use the policy; and the initial-template rule applies to changes made to the template. To avoid relying on any interplay between Reboot on Boot Order Change and the maintenance policy, the stem sets the maintenance policy to Immediate.
3. **Q7 (iSCSI initiator IP pool).** The Server Boot page is inconsistent. Its "Pool" option of the Initiator IP Address Policy says that the IPv4 address comes "from the management IP address pool", while its "Creating an iSCSI Initiator IP Pool" procedure and the Server Pools page name `iscsi-initiator-pool`. The correct option only says "from an IP pool", so no answer depends on which pool. The IPv6 distractor rests on the Server Pools note "You cannot create iSCSI boot IPv6 pools".
4. **Q8 (order schedule → maintenance policy).** The maintenance policy dialog has a "Create Schedule" link, so the schedule can be created from within the dialog. Even then the schedule exists before the policy is saved with it, and Cisco's "Before you begin" says to create the schedule first. The order is therefore unchanged.
5. **Q6 (hardware change discovery policy distractor).** Cisco describes it as a global policy for hardware component changes (inventory mismatch faults). Its value "User Acknowledged" has the same name as a server discovery policy action, which is the trap. The server discovery policy page says it applies when "you add a new UCS Blade Server and UCS Mini".
6. **Chapter vs guide wording.** The UUID suffix pool page says "Derived—The system creates the suffix" for the *Prefix* field, a Cisco wording slip that chapter 25 renders as a prefix created by the system. Q2 does not depend on it: the answer is the Assignment Order (Sequential = lowest available identity).
7. Facts from the pipeline log that are marked as contradictory (6536 unified ports, IMM menu paths, FC switching-mode reboot sequence, UCS Manager 6.0 SPAN facts) are not used.
