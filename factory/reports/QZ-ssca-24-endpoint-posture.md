# QZ-ssca-24-endpoint-posture — end-of-chapter quiz, 2026-12-22

10 questions, objective 2.4.1: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option (a tie) in one of the five `single` questions.

## Sources

- securitydocs.cisco.com (Secure Access help), full text with curl: 118770, 118785, 118806, 118918, 118919, 119727, 119728, 120525, 120565, 121397, 121421, 160823.
- duo.com/docs, full text with curl: policy, duo-desktop.

## Doubts

- `ssca-qz-24-04` and `ssca-qz-24-10`: "Endpoint posture is not evaluated for branch connections" is quoted from page 120525. What the rule does otherwise for such traffic is not asked.
- `ssca-qz-24-07`: the default behavior of the disk encryption check is given in the stem, because Cisco can require the C: drive on request.
- `ssca-qz-24-08`: the sequence follows the rollout text of the Duo Desktop page; correcting the computers during the review is the purpose of the review in the stem.
- The names of processes and files are fictional.

## Chapter to complete / correct

- Chapter 24, "Zero trust posture profiles in Secure Access": add that client-based profiles also apply to internet access through zero trust access, but only at the global level, not in a rule. https://securitydocs.cisco.com/docs/csa/olh/119727.dita
- Chapter 24, table of the two profiles, row "Browser and browser version": add that with the "latest" choice, a browser that is not on the latest version is refused, with a chosen period to update. https://securitydocs.cisco.com/docs/csa/olh/121421.dita
- Chapter 24, "Use Intune or Jamf, configure the integration first": the integrations are configured in Security Cloud Control. https://securitydocs.cisco.com/docs/csa/olh/160823.dita
- Chapter 24, the user authentication interval of a rule is not mentioned: it must be disabled in the rules that apply to iOS devices. https://securitydocs.cisco.com/docs/csa/olh/120565.dita
- Chapter 24, "**Endpoint security agent**" for VPN: the page read does not give an Any or All choice (doubt already in C-ssca-3).
