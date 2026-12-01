# QZ-gcp-gwa-62-troubleshoot-mail-calendar (2026-12-01)

File: content/gcp-gwa/quizzes/62-troubleshoot-mail-calendar.yaml (10 questions, 8 single + 2 multi; objectives 6.2.1–6.2.7). check-quiz: 0 problem(s), 0 warning(s).

## Pages fetched (all references)
knowledge.workspace.google.com: Protect Google Workspace accounts with security challenges; Find messages with Email Log Search; Let users automatically forward their own Gmail emails; Set Google Calendar sharing options; Set up DMARC; About Calendar Interop; Deploy 2-Step Verification; Recover an account protected by 2-Step Verification (read, not cited). support.google.com/calendar/answer/99358 (Add Google Calendar events to Apple Calendar).

## Mock-exam overlap
The bank questions gcpgwa-6a-* (written at the same time) already covered syncselect, external ceiling, Interop with Exchange Online, login challenge for 10 minutes, older-than-30-days search, DKIM alignment for a third-party sender and backup codes. The quiz now tests other decisions instead: verify-it's-you challenge, partial search rules, the Apple Calendar feature limits, admin visibility, DMARC pass meaning "look elsewhere", the 1,000-result limit and case-insensitive subjects, internal free/busy, the new user enrollment period, and the ceiling plus propagation.

## Doubts / not verified
- Q1: context-aware access is used as a distractor. Its behaviour was not fetched; it is only described generically.
- Q3: the page says that when Automatic forwarding is off, the option isn't available in Gmail. What users see with "internal addresses only" was not verified, so the stem says the option is missing (off).

## Chapter issues (62-troubleshoot-mail-calendar.en.md)
- Automatic forwarding: when it is on, admins can now allow forwarding to any address or to internal addresses only (primary and secondary domains, subdomains). The chapter only presents on/off.
- Email Log Search also returns up to 15,000 log entries per message, and group addresses can't be used for searches older than 30 days. Both are missing from the chapter.
- Calendar Interop also lets users book rooms across systems and supports Exchange 2016 or newer and Exchange Online. The chapter row on the Google Calendar Connector / `FreeBusyURL` registry value for GWSMO was not verified (not fetched). Please check it.
- Only super administrators can turn off a user's login challenge, and never for the whole organization. The chapter doesn't say who can do it.
