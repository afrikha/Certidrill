# QZ-wlcor-33-management-access — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/33-management-access.yaml`: 3.3.1 = 3, 3.3.2 = 5, 3.3.3 = 2 (question 09 also covers the access points and the dashboard).
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is the longest option in 1 of 6 singles (01). Positions of the right answers: d, b, a, c, b, d.
- `npx tsx factory/check-quiz.ts wlcor 33-management-access` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): 9800 configuration best practices (characters 0 to 200,000), note 214490 (RADIUS and TACACS+), configuration model (`m_configuring-profiles.html`), 17.18 guide `m_enabling_ap_console.html` (0 to 200,000, nothing on `mgmtuser` in this part).
- `documentation.meraki.com` with `curl`: Organization Settings, administrators and permissions, SAML single sign-on, Upstream Firewall Rules.

## Doubts and choices

- **01**: the best practices guide says that the wireless management interface terminates CAPWAP, and lists the protocols of the service port without CAPWAP. It doesn't write "the service port can't terminate CAPWAP" in the extract read. The chapter says it.
- **02**: the configuration model says that `mgmtuser` sets "an username, password and a secret for privileged AP management". The exact use (password for the session, secret for privileged access) comes from the chapter. Not seen in full words on a page today: to confirm in the correction pass.
- **04**: the page says that the password encryption must be configured on the new controller before the import. "With the same key" is in the chapter; the extract doesn't repeat it.
- **08**: the guide says that the default VTY lines can run out and recommends 50. The table of sessions is an illustration: 8 + 5 + 3 = 16 sessions for the lines 0 to 15. One line for each web user is a simplification.
- **10**: two rules together: security settings other than the idle timeout don't apply to SAML administrators, and the first role that matches is used. The second one isn't in the chapter (see below), but it is needed only to be sure about `emil`.
- No question on the method lists of NETCONF, on a wrong clock, on the default HTTPS port or on the firmware of the local status page account.

## Access

- **One slip**: the `www.cisco.com` WebFetch of note 214490 went out with a `curl` of Meraki pages in the same message. The others were alone, and there was no `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

The points of `Q-wlcor-3c.md` and of the pipeline notes on chapter `33-management-access` remain open (NETCONF method lists, Telnet on recent access points, self-signed certificate). Additions:

- **33**, section `dashboard-access`, "The provider sends a role name, and the dashboard grants the rights of the role with the same name." Add: if the provider sends several names (separated by `;`), the first one that matches is used. Question 10 needs it. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Managing_Dashboard_Access/Configuring_SAML_Single_Sign-on_for_Dashboard
- **33**, "**Login IP ranges** limit the source addresses of the dashboard, the API, or both." The page gives two options: dashboard and API together, or API only. There is no option for the dashboard alone. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Organizations_and_Networks/Organization_Settings
- **33**, "Local and SAML accounts can exist together". Add: at least one local organization administrator must remain, and a SAML administrator can't delete the last one. Source: same SAML page.
