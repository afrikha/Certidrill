# Q-ssca-2a: report

59 questions in `content/ssca/questions/identity/` (prefix `ssca-2a-`), all `status: draft`.

| Objective | single | multi | dragdrop | ordering | Total |
|---|---|---|---|---|---|
| 2.1.1 | 11 | 2 | 1 | 0 | 14 |
| 2.2.1 | 13 | 3 | 1 | 1 | 18 |
| 2.3.1 | 19 | 5 | 2 | 1 | 27 |
| Total | 43 | 10 | 4 | 2 | 59 |

- Difficulty: 15 easy, 29 medium, 15 hard. Exhibits: 22 questions.
- Correct answers of the `single` questions: a 11, b 11, c 11, d 10. The correct answer is the longest option in 13 of 43.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-2a-`: 59 files, 0 problem(s).

## Doubts for the human review

- `ssca-2a-zta-upn-precedence`: the precedence of the UPN over the RFC 822 name is stated by the Secure Client 5.1 administrator guide only. The Secure Access page gives both as accepted values without an order.
- `ssca-2a-zta-cert-wrong-store`: the page 121612 has a sentence "machine or user-specific keystore", but its list for each system and the matrix of page 173222 ask for the user store. The question follows the matrix and says "after login".
- `ssca-2a-zta-permanent-removal`: the order is the one of page 121637 ("perform the following steps in order"), with the additional steps for certificates after the two general steps.
- `ssca-2a-passwordless-rollout`: the order is the one of the Duo quick start. The authentication source is given as already configured, and the stem refers to the journey that Duo recommends.
- `ssca-2a-trust-profile-result`: the levels and the three settings are documented. The assignment in the exhibit is an example. That a 30-hour-old authentication exceeds "every 24 hours" is a plain reading of the setting.
- `ssca-2a-location-checks-phone`: the policy page says that both locations are evaluated by default. The countries and the remote desktop are an example.
- `ssca-2a-normal-context-changes`: the page speaks of "the same context" without a full list of what the context contains. In the exhibit, the country, the network and the device all differ.
- The exhibits are text representations written for the questions, with documented setting names slightly shortened. They aren't screen captures.

## Overlaps checked

- `ssca-2b-prelogin-posture-limit` asks what posture can check before login. `ssca-2a-zta-prelogin-limits` was changed so that it no longer mentions posture before login.
- `ssca-2b-os-policy-precedence` covers application policy against group policy. `ssca-2a-group-policy-order` covers the order of two application-group policies.
- No file `ssca-2c-*` existed at the time of the check: to compare when that batch is ready.

## Sources and access

- Read: docs.oort.io, duo.com/docs, securitydocs.cisco.com, www.rfc-editor.org (RFC 8446, 5280, 6960) and some pages of www.cisco.com.
- One rule was broken once: a message held a WebFetch to www.cisco.com and a WebSearch together. The later fetches to www.cisco.com were made alone in their message.
- Text addressed to AI agents: each page of docs.oort.io starts with a line that says that agents can search the documentation through an MCP server. It was ignored.

## Chapter to complete / correct

- Chapter 23, authentication log extract and the bullet "**chen** is in Bypass status": the Admin API describes the reason `bypass_user` as a login where a bypass code was used. Source: https://duo.com/docs/adminapi
- Chapter 23, "**Bypass** | No MFA, and policy restrictions do not apply to this user": add that this status doesn't skip Duo Passwordless. Sources: https://duo.com/docs/policy and https://duo.com/docs/passwordless
- Chapter 23, table row "Roaming authenticator (FIDO2 security key…)" marked as resisting phishing: Duo's list requires PIN or biometric verification for this method. Source: https://duo.com/docs/authentication-methods-security-guide
- Chapter 23, to add: Risk-Based Device Registration (preview mode by default, quarantine with automatic enforcement). Source: https://duo.com/docs/risk-based-device-registration
- Chapter 22, "To remove one device or user from ZTA for good…" (remove the file and the certificate, revoke): the procedure starts with removing the user from the identity provider and unenrolling the device in Secure Access. Source: https://securitydocs.cisco.com/docs/csa/olh/121637.dita
- Chapter 22, to add: the enrollment mode with access before login and its limits. Source: https://securitydocs.cisco.com/docs/csa/olh/173222.dita
- Chapter 22, to add: the UPN takes precedence over the RFC 822 name when both are present. Source: https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html
- Chapter 21, "Access From Dormant Account: An account not used for a long time": the check concerns Priority Accounts with no login in any integration for 30 days. Source: https://docs.oort.io/understanding-check-failures/oort-insights/identity-threat-detection-insights/access-from-dormant-account
- Chapter 21, to add: the providers that support each remediation action (Quarantine: Okta only; Log Out User: Okta, Entra ID, Google). Source: https://docs.oort.io/understanding-your-users/remediation-actions
