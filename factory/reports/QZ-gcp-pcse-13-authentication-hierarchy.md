# QZ-gcp-pcse-13-authentication-hierarchy

File: `content/gcp-pcse/quizzes/13-authentication-hierarchy.yaml` (10 questions, 8 single + 2 multi; check: 0 problem(s), 0 warning(s)).

## Chapter issues (against the official docs, fetched 2026-12-01)

- **2SV and SSO users** (section two-step-verification): "Users who sign in through SSO don't get Google 2SV by default" is true only for the **legacy SSO profile**. "Protect Google Workspace accounts with security challenges" says the default for other SSO profiles is to **apply** login challenges and 2SV after SSO. The setting is under Security > Authentication > Login challenges > Post-SSO verification, set per OU. The chapter should name the profile type.
- **SAML trap "user doesn't exist"** (section saml-oauth): the current "Troubleshoot single sign-on (SSO)" page has no message with that wording. A NameID that doesn't match a username falls under "the login credentials could not be verified", which is the same message as a certificate or signature mismatch. Suggest rewording the trap. The quiz uses the documented "login credentials have expired" message instead: it points to the IdP clock, not the certificate.
- **Super admins and SSO**: the "About 2SV enforcement for admins" page says admins who sign in through a third-party IdP must still turn on 2SV in their Google Account, and Google is enforcing 2SV for admin accounts. The chapter could mention this.
- Admin help URLs `support.google.com/a/answer/...` now redirect to `knowledge.workspace.google.com/admin/...`. The quiz references use the new URLs. Mock-exam questions and the course still use the old URLs, which redirect.
- `sql.restrictPublicIp` now has a managed counterpart, `sql.managed.restrictPublicIp`, and the constraint is documented as not retroactive. The chapter table could list it.

## Doubts / not verified explicitly

- Q7: no page says in so many words that Admin console session settings don't apply to Workforce Identity Federation users. This follows from the federation being "sync-less" and storing no user accounts in Google Cloud. The workforce pool session duration (default 1 hour, 15 minutes to 12 hours, set on the pool) was verified.
- Q8: the page doesn't say whether app access control can be set per group (it describes OUs). The question doesn't depend on this.
- Q10: no page states outright that `compute.skipDefaultNetworkCreation` leaves existing default networks in place. It follows from the documented wording ("during … Project resource creation").
