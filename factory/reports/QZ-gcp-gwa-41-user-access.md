# QZ-gcp-gwa-41-user-access — report

Quiz: `content/gcp-gwa/quizzes/41-user-access.yaml` (10 questions, English only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: Enforce and monitor password requirements for users; Deploy 2-Step Verification; Protect your business with Context-Aware Access; Prebuilt administrator roles; Set session length for Google services.

## Chapter out of date or inaccurate against the current docs
- **SAML SSO and password policy**: the page now says "Password policies are currently enforced if you're using a SAML IdP" (a known issue) and recommends turning off password enforcement for SSO users and not requiring a change at next sign-in. The chapter's exception table reads as if SAML users were simply not subject to the rules, and its Exam tip ("password rules in the Admin console don't help") should mention the known issue.
- **Password expiration alerts**: the page adds that the pop-up stops after the user closes it 3 times; the chapter only says pop-ups appear 30 days before.
- **Context-Aware Access**: the page states that policies apply only to users with a license of a supported edition, and that service accounts' API access isn't restricted; the chapter omits both. Monitor/Active mode and the Admin-console lockout warning are not on the fetched CAA page (not verified; used only as a distractor in Q9).
- **Storage Admin**: the roles page says it also grants full access to Reports and Drive settings; the chapter's one-line description omits this.
- **Mobile Admin**: available only to customers who signed up after February 2018 (not in the chapter).
- **Session control**: Chrome on Android/iOS follows the setting only when the user isn't signed in to Chrome (not in the chapter).

## Doubts
- Q8 assumes no delegated custom privilege can reset an admin's password; the roles page says only super admins can manage other admins, including changing their passwords.
