# QZ-ssca-21-identity-intelligence — end-of-chapter quiz, 2026-12-22

10 questions, objective 2.1.1: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in no more than one of the five `single` questions.

## Sources

- docs.oort.io pages read as full text (curl): user-trust-level, identity-posture-score, understanding-check-failures, customizing-checks, reviewing-check-results, remediation-actions, linking-user-accounts, user-360, twelve check pages.
- duo.com/docs/authentication-methods-security-guide (full text).
- Secure Access help, "Manage User Trust Profile Zero Trust Access", on www.cisco.com (WebFetch extracts, two parts).

## Doubts

- `ssca-qz-21-08`: the group, the policies and the release through Okta are the documented steps. "Investigate" between the action and the release follows from the purpose of the quarantine, which the stem states.
- `ssca-qz-21-09`: the profile, the levels and the bypass duration (1 to 7 days, ends by itself) are documented. The assignment of settings to levels is an example, given in the exhibit. The need for a private access rule is given in the stem.
- `ssca-qz-21-10`: the timeline is a fictional layout with documented check names.
- Each docs.oort.io page starts with a line that tells agents about a search server. Ignored.

## Chapter to complete / correct

- Chapter 21, "it lowers the posture score": correct; add that the organization score weighs users 40 %, MFA 50 % and non-human identities 10 %. https://docs.oort.io/identity-posture-score
- Chapter 21, "**Mark as normal** one event that proves legitimate: only this occurrence is closed": incomplete. Observations with the same context raise no failure for the next 30 days; a different context does. The action exists only for event-based checks. https://docs.oort.io/understanding-your-users/remediation-actions
- Chapter 21, table of remediation actions, "**Quarantine User** … the group and its policies must exist first": add that only Okta is supported and that the user is released in Okta, not in Identity Intelligence. Same page.
- Chapter 21, "**Reset MFA** | Remove factors": add that the reset applies to all the connected providers of the user. Same page.
