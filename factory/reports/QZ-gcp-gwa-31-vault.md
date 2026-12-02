# QZ-gcp-gwa-31-vault — end-of-chapter quiz (2026-12-01)

## Result
- `content/gcp-gwa/quizzes/31-vault.yaml`: 10 questions (8 single, 2 multi "Choose two." with 5 options and no scoring NOTE, because the blueprint scores multi all-or-nothing). Difficulty 1,1,2,2,2,3,3,3,3,3. English only.
- Objectives: 3.1.1 (q3, q10), 3.1.2 (q1, q9), 3.1.3 (q2, q7), 3.1.4 (q6), 3.1.5 (q4), 3.1.6 (q8), 3.1.7 (q5).
- `npx tsx factory/check-quiz.ts gcp-gwa 31-vault`: 0 problem(s), 0 warning(s).
- I read the 35 mock-exam questions for 3.1.x first. The quiz tests other decisions: no rules means no automatic purge, holds live in matters, archiving keeps add-on licenses, the 20-export limit applies to the whole organization, Access All Logs vs Manage Audits, OU rules with "Include items from shared drives" can't delete files, Drive holds with the associated shared drives option, the linked Drive files export option with Europe, pilot OU plus hold before a purge rule, and archiving in a Business edition while keeping the Vault add-on.

## Pages fetched (knowledge.workspace.google.com)
Export data from Vault; Get started with holds in Google Vault; How retention works; Archive former employee accounts; Vault log events; Set up Vault privileges; Choose a location for your Vault export data; Retain Drive files with Vault.

## Chapter issues (content/gcp-gwa/course/chapters/31-vault.en.md)
- The services table says Drive rules cover "Meet and Sites by default". "Retain Drive files with Vault" says Sites are covered by **Sites** retention rules by default, unless the Sites retention setting is changed. Meet data does follow Drive rules by default, and turning on Meet-specific rules removes that coverage. This was already reported in Q-gcp-gwa-3a.
- "Use **Count** to size the result": Count is documented for Gmail and Groups only (reported in Q-gcp-gwa-3a).
- Drive retention: the chapter doesn't say that a custom rule on an OU with "Include items from shared drives" can only **extend** retention. Only the All shared drives and Specific shared drives scopes can delete shared drive files. This is a classic trap; quiz q6 tests it and the chapter should state it.
- The export section doesn't mention that multi-party approval is triggered only by exports started from the Vault UI, not by API exports, and that a request not approved within 15 days is removed. These are minor additions.
- The "Choose a location" page still lists "G Suite Business" as a supported edition, a legacy name. The chapter's Enterprise/Education list is consistent.

## Unverified or from knowledge
- q4: the page says to keep "no more than 20 simultaneous exports", but it doesn't say whether admins can raise the limit. The distractor "ask a super admin to raise the limit in the Vault settings" is wrong according to knowledge only; no such setting is documented.
- q9 (option d): there is no admin restore of data purged by a Vault rule. This is inferred from "immediately and irreversibly purge". I didn't fetch the admin restore-data page (25-day window for user-deleted data).
- q10: the stem states that the studio's Archived User subscription doesn't include Vault, so that the answer doesn't depend on Business AU contents. Those contents were not verified.
