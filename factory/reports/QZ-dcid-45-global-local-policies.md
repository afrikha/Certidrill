# QZ-dcid-45-global-local-policies: end-of-chapter quiz, DCID, chapter 45

File: `content/dcid/quizzes/45-global-local-policies.yaml`, 10 questions, all on 4.2.4. `npx tsx factory/check-quiz.ts dcid 45-global-local-policies`: 0 problem, 0 warning.

- Types: 8 single, 1 multi, 1 dragdrop.
- Right answers of the `single` questions: a 2, b 2, c 2, d 2. The right answer is the longest option in 2 of 8.
- Calculation redone: 1 + 2 + 3 + 1 = 7 policies (9).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): UCS Central operations guide, policy differences (twice); getting started guide 2.0, working with UCS Manager; user guide 2.1, introduction and domain management.
- Intersight Help Center (Playwright, because it needs JavaScript): configuration sharing across organizations.

## Doubts

- Question 6: rests on the search order given by the operations guide (local organization, its parents up to the root, global organization, its parents, then the default objects). WebFetch gave this list as a paraphrase, and the guide dates from 2016. No newer page read contradicts it.
- Question 9: the inheritance between domain groups, and the exception in a subgroup, are given as a rule in the stem. The introduction of the user guide speaks only of a hierarchical relationship between a group and its subgroups.
- Question 7: "access rights are given per organization" is in the stem. The other rules (server of the same organization, no transfer of a profile, read access to the source) are in the guidelines of the help page.
- Question 4: "outside a window" follows from the sentence that identical configurations avoid a disruption, and different ones can cause one.
- No question depends on the default resolution, on the behavior of a domain when UCS Central can't be reached, or on the restart caused by a different policy.
- Nearest mock-exam questions: `dcid-4c-gl-invalid-design` and `dcid-4c-gl-approval-place` (10: a combination of three requirements instead of one rule), `dcid-4c-gl-mu-local-categories` (9: number of definitions instead of the choice of categories), `dcid-4c-gl-naming-rule` (6: result of the search instead of the rule to adopt).

## Chapter to complete / correct

- `45-global-local-policies`, section `who-can-reference`, sentence "When a name could mean both, UCS Manager prefers the local object.": add the complete order for a local profile (local organization, its parents up to the root, then the global organization and its parents, then the default objects), and say that a global profile searches only the global objects. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Operations/b_UCSC_Ops_Guide/b_UCSC_Ops_Guide_chapter_0111.html
- Same section, sentence "If they differ, the server may need a restart.": the guide speaks of a disruption, with a new association of the service profile. Use its words. Same source.
- Same chapter, section `local-or-global`, first table, row "Seen in the domain | Editable | Read-only copy": "read-only" wasn't found again on the pages read today. The getting started guide says only that a global policy is determined and managed by UCS Central. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Getting-Started/2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0_chapter_0100.html
- Same chapter, section `intersight-equivalent`, table row "Change reaches every domain": add that a template of the source organization works in the same way (profiles derived in the other organizations wait for a deployment). Source: https://intersight.com/help/saas/resources/config_sharing_across_orgs

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
