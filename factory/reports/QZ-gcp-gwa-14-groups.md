# QZ-gcp-gwa-14-groups — report

File: `content/gcp-gwa/quizzes/14-groups.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-gwa 14-groups` → 0 problem(s), 0 warning(s).

Coverage: 1.3.1 (q3, q10), 1.3.2 (q4, q7), 1.3.3 (q5), 1.3.4 (q1, q6, q9), 1.3.5 (q2, q8). Multi at q8, q9. The 25 mock-exam questions of 1.3.x were read; no decision is reused with the same answer.

Pages fetched (2026-12-01): dynamic groups, security groups, Collaborative Inbox (Learning Center), configuration groups, Create a group in your organization, Add features and manage conversations in Google Groups (moderation and delivery sections not returned).

## Chapter issues (chapter not edited)

- Dynamic groups section, "Typical uses": says a dynamic group can be used as a configuration group, but does not say that a dynamic group must have the **Security label** to be used as one (configuration groups page). Quiz q9 relies on it; add it to the chapter.
- Configuration groups: the chapter omits two facts from the configuration groups page: settings are **not combined** across groups (the highest-priority group wins), and a **2SV policy on a child OU** takes precedence over a group setting. Worth one line each.
- Distribution lists: the delivery option names (Each email / Digest / Abridged / No email) and the moderation options could not be verified (help pages truncated). The Admin console page says members added there get the "All email" subscription. Not used in the quiz.
- Collaborative Inbox: "members add the group as a Send mail as address" was not verified; not used. The Collaborative Inbox page points to Gmail **delegated accounts** for more advanced shared-inbox needs (it mentions 40 to 1,000 users); the chapter could mention this.
- "Turning off Groups for Business ... groups created by admins still work as mailing lists": not verified; not used.

## Doubts

- q5 (delegation vs Collaborative Inbox): delegation facts (delegates read, send, organize mail of a licensed account) come from general knowledge and the chapter; its reference is the Collaborative Inbox page, which only points to delegated accounts. A Gmail delegation page was not fetched (fetch budget).
- q10: the SCIM restriction for dynamic groups is verified; that an Admin console static group is accepted as the provisioning scope is standard but was not re-checked on the SSO/auto-provisioning page.
