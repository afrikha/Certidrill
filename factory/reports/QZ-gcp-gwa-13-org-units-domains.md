# QZ-gcp-gwa-13-org-units-domains — end-of-chapter quiz (2026-12-01)

File: `content/gcp-gwa/quizzes/13-org-units-domains.yaml`. 10 questions (8 single, 2 multi in positions 7 and 10), English only. `check-quiz`: 0 problem(s), 0 warning(s).

Objectives: 1.2.1 (q1, q3, q6, q8, q10), 1.2.2 (q5), 1.4.1 (q2, q7), 1.4.2 (q4, q9). The mock-exam questions of these objectives were read; the quiz avoids their decisions (config group for an exception, OU for a domain, separate device OUs as single answer, OU deletion blockers, alias domain behaviour/rebrand/send-as, TXT record removal, re-adding after removal...).

## Pages fetched (knowledge.workspace.google.com)
advanced/how-the-organizational-structure-works, advanced/customize-service-settings-using-configuration-groups, add-a-user-alias-domain-or-secondary-domain, change-your-primary-domain-for-google-workspace, verify-your-domain-with-a-txt-record, add-or-delete-an-alternate-email-address-email-alias.

## Doubts / unverified
- q4: an individual email alias at a secondary domain is assumed (chapter says aliases can use the primary domain, a secondary domain or an alias domain; the alias page summary didn't quote it).
- q7 (wrong option b): "a user alias domain can't be selected as the new primary" is inferred from the change-primary page (the new domain must be added as a secondary domain) and from the mock question gcpgwa-1c-alias-to-primary.
- q3 relies on the stem's statement that the setting can't be applied to groups (generic, no named service), to stay exact.

## Chapter vs current docs
- Alias/secondary page doesn't state that alias domains can be added only to the primary domain in the Admin console (it says an alias of a secondary domain needs the Directory API), nor that an alias domain can't be converted to a secondary domain; the chapter's wording is consistent but not quoted there.
- Change-primary page lists more blockers than the chapter: unverified domain, G Suite legacy free edition, Cameyo by Google licenses; some services (Meet hardware, Kiosk & Signage Upgrade, Nonprofits) need support. Old primary domain defaults to staying as a secondary domain.
- Configuration groups also cover Keep, Tasks, Google Voice Premier, age groups and less secure apps (chapter lists a subset, fine).
