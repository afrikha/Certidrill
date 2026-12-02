# QZ-gcp-gwa-21-gmail-routing-compliance — report

File: `content/gcp-gwa/quizzes/21-gmail-routing-compliance.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-gwa 21-gmail-routing-compliance` → 0 problem(s), 0 warning(s).

Coverage: 2.1.1 (q1, q6), 2.1.2 (q4), 2.1.3 (q5, q7, q8), 2.1.5 (q3, q10), 2.1.10 (q2, q9). Multi at q9, q10. The 20 mock-exam questions of these objectives were read; no decision is reused with the same answer.

Pages fetched (2026-12-01): Set up MX records, Set up rules for advanced email content filtering (both halves), Filter messages with attachments, Add a standard footer, Set up email quarantine, Deliver email to multiple inboxes with dual delivery (first part only).

## Chapter issues (chapter not edited)

- Content compliance table: "Simple content match — a word or phrase anywhere in the message" is misleading. The help page says a simple match works like Gmail search: `a word` matches any message that contains both words anywhere; an advanced content match compares the exact string. Quiz q5 tests this; reword the chapter.
- Inheritance: compliance settings apply to child OUs, and a **child OU can disable an inherited setting** (content and attachment compliance pages). Not in the chapter; quiz q7 relies on it.
- Address lists: for outgoing messages an address list checks the **recipient**, for incoming the sender. Not in the chapter (q7 distractor).
- Quarantine table: "Who sets them up: Super admins; Manage quarantines needs the Gmail Settings privilege" — the quarantine page says you must be signed in as a **super administrator** to set up a quarantine; the second half of the cell was not confirmed. "Up to 201 custom quarantines" was not on the part of the page that was returned (no maximum stated there): check it.
- Quarantine "Not quarantined: Messages to Groups (each recipient copy is quarantined instead)": the page says both that messages sent to Groups can't be quarantined and that a quarantined group or list message creates one copy per recipient. The chapter's wording is a reasonable reading but should be checked; not used in the quiz.
- Missing quarantine facts: a custom quarantine **can't be deleted while a setting references it**, and deleting one **moves its messages to the default quarantine**; **Vault** can keep quarantined messages longer than 30 days (quiz q9).
- Attachments: Gmail detects renamed file types, scans file names inside archives (including encrypted and nested unencrypted ones), but **can't scan inner archives of an encrypted archive** or open password-protected files. The chapter only says executables are blocked "also inside archives" (q10).
- Modify message options: "Bypass spam filter" is incoming only and not available for Groups or Unrecognized/Catch-all; "Add more recipients" is limited to 100 and each recipient gets its own message. Worth adding.
- Inbound size limit (50 MB, 70 MB for Enterprise Plus) and 500 attachments were not re-verified (receiving limits page not fetched).

## Doubts

- q4 uses the Routing setting with the Unrecognized/Catch-all account type and Change envelope recipient. These account types and the action are verified on the content compliance page (shared options); the Routing setting page itself was not fetched (fetch budget). Default routing would also be a valid way, and it isn't among the options.
- q6: the Activate Gmail step and its Domain settings privilege are verified; that the Manage domains page shows Gmail as "not activated" is a paraphrase of the console state.
