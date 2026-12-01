# QZ-gcp-gwa-42-security-investigation — report

Quiz: `content/gcp-gwa/quizzes/42-security-investigation.yaml` (10 questions, English only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: About the audit and investigation tool; About the security investigation tool; Use the security dashboard; Get started with the security health page; Create and manage activity rules.

## Chapter out of date or inaccurate against the current docs
- **Log names**: the audit and investigation page lists **User** log events, not "Login log events" (chapter table and key points). The bank already uses "User log events"; the quiz does too. The page also lists many more sources (Access Evaluation, Admin data action, Gemini, Multi-party approvals, Policy compliance…).
- **Security dashboard "Authentication" panel**: on the current page it shows DKIM/SPF-authenticated vs unauthenticated **messages**, not 2SV/security keys. The chapter's panel list ("authentication (2SV, security keys)") and the scenario row "Measure what share of users use security keys → Security dashboard (authentication)" are wrong; only the Security user report fits.
- **Dashboard edition gaps**: with Frontline Standard or Enterprise Standard, File exposure, Authentication, Encryption, Message delivery, Spam filter, User reports, Suspicious attachments, Spoofing and others are unavailable; the chapter only says "some reports".
- **Dashboard retention**: 30 days for mail-related panels (Authentication, Spam filter, User reports…), 180 days for File exposure, User login attempts, OAuth, device and Chrome panels; the chapter gives only "up to 180 days".
- **Panel → investigation tool**: the dashboard page documents "View Report" only; the chapter's "open the investigation tool already filtered" wasn't confirmed.
- **Activity rules**: not in the chapter: date filters aren't allowed; Drive log events don't support actions; nested conditions up to 3 levels; Cloud Identity Premium and Chrome Enterprise Premium allow unlimited conditions; threshold emails/alerts carry no event description; up to 100 activity rules in selected editions. The page lists "Every time the event occurs" among advanced trigger options, while the chapter's table presents it as a general mode (not tested).
- **Security health**: Gmail attachment, links and spoofing safety and security key enforcement for **users** are limited to Frontline Plus, Enterprise Plus (and Education / Enterprise Essentials Plus for Gmail); the chapter lists them without the edition caveat.

## Unverified / not used
- Alert center facts (alert types) were not fetched; no question relies on them.
