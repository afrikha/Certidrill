# QZ-dccor-54-mds-port-security-fabric-binding — end-of-chapter quiz report

Date: 2026-12-15. File: `content/dccor/quizzes/54-mds-port-security-fabric-binding.yaml`, 10 questions `dccor-qz-54-01` to `-10`, English only, all `status: draft`.

- Objectives: 5.3.2 port security 6 (Q1, Q3, Q4, Q6, Q8, Q9); 5.3.3 fabric binding 4 (Q2, Q5, Q7, Q10).
- Types: single 6, multi 2 (Q7 choose two, Q10 choose three), dragdrop 1 (Q6). Positions 6–10: dragdrop, multi, single, single, multi.
- Difficulty: 1, 1, 2, 2, 2, then 3 for 6–10.
- Check: `npx tsx factory/check-quiz.ts dccor 54-mds-port-security-fabric-binding` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources fetched (2026-12-15, full pages downloaded from www.cisco.com and read)

- Cisco MDS 9000 Series Security Configuration Guide, Release 9.x: Configuring Port Security (updated 2026-03-05) and Configuring Fabric Binding. The reference titles are the exact `<title>` of each page, with the " - Cisco" suffix. The bank questions of Q-dccor-5c cite the same pages without that suffix.

## Not repeating the bank (36 questions dccor-5c on 5.3.2/5.3.3, all read)

New decisions: Q1 (which database is enforced and read-only), Q3 (`any-wwn` as the answer for unknown devices with learning kept off), Q4 (activation rejected because PortChannel members differ, fixed by binding to the port-channel), Q5 (per-VSAN lists on a TE trunk with both VSANs active, "sWWN not found"), Q6 (verification commands: status, database active with its Learnt column, statistics, pending-diff), Q7 (chassis replacement: new sWWN on the other switches plus fabric binding on the new switch), Q8 (learned entries cleared by a shutdown while learning is on), Q9 (CFS: one commit applies activation and learning-off together, so nothing was learned and the hosts are logged out), Q10 (reading the configuration database against the active database: violation reason, direction of the database copy, overwrite and not merge).
Partial overlap: statement f of Q10 (forced activation logs out the violating switch and resets the denied one) is the same fact as `dccor-5c-multi-fb-after-activation`. Here it is one statement among three, and it is applied to switches the candidate must identify from the exhibit.

## Exhibits

Every output follows a layout printed on the fetched pages: `show fabric-binding database active` (the all-VSAN form, with no Total line, as on the page), `show fabric-binding database vsan` and `show fabric-binding database active vsan` (with a Total line), `show fabric-binding violations`, and `show port-security status`. Q5 and Q10 each show two outputs, each in its own seen layout, as `dccor-5c-fb-ps-both-checked` does. Q4 shows configuration commands only. WWNs, domains, VSANs and dates are invented.

## Doubts and contested facts (no correct answer depends on them)

1. **Domain ID in Fibre Channel VSANs** (contradictory, see Q-dccor-5c doubt 2). Every fabric binding entry in Q5, Q7 and Q10 has an explicit domain ID, so no answer depends on whether one is optional or required. The explanation of Q5's option b says what an entry without a domain ID means: any domain in the same VSAN, as in the guide's "for all domains" step and its "Any" output. That option is wrong for another reason (it never extends an entry to another VSAN).
2. **Q7, option d**: the guide does not say whether the ISL would come up if the replacement switch had no fabric binding at all. The stem therefore adds a second requirement (the new chassis must enforce the same list), and that requirement makes d necessary. Option e (domain "reserved" for the old sWWN) is a false claim that no Cisco page makes.
3. **Q8** relies on condition 4 of the guide's authorization table: an unconfigured device on an unconfigured port is denied when auto-learning is off. The chapter implies this rule but does not state it. The chapter could add one sentence or the table row (FIX-dccor-course).
4. **Q9** relies on the guide's Table 3 (distribution on: activate, disable learning, commit → active database = configured entries only, logged-in devices logged out, "equal to an activation with auto-learning disabled"). The chapter says that activation and learning changes are "remembered actions" and recommends a commit after each, but it does not give this consolidated result. The chapter could add it (FIX-dccor-course).
5. **Activation rejection wording**: the guide's first rejection case ("missing or conflicting entries exist in the configuration database but not in the active database") is odd, as noted in Q-dccor-5c doubt 8, and the chapter paraphrases it. Q3 asks only which entry to add, not whether the next activation succeeds. Q4 rests on the clear PortChannel case.
6. **`pwwn <wwn>` with no logging-in point**: the guide says "any port in the fabric" and the command reference says the local switch (Q-dccor-5c doubt 4). In Q3, option a is wrong in both readings (it admits only one device). Its explanation avoids the contested scope.
7. **Guide inconsistency, not used**: the port security page introduces "the `port-security clear vsan` command" but its example is `clear port-security session vsan 5`.
8. **Chapter versus guide**: the chapter agrees with the fetched guide on every point the quiz uses. The chapter's "Domain ID optional in FC" matches the guide ("Domain ID authorization is not required in Fibre Channel VSANs"); the contradiction is only in the command reference.
