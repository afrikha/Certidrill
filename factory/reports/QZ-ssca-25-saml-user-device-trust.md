# QZ-ssca-25-saml-user-device-trust — end-of-chapter quiz, 2026-12-22

10 questions, objective 2.5.1: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in one of the five `single` questions.

## Sources

- duo.com/docs, full text with curl: sso-generic, policy, trusted-endpoints, trusted-endpoints-duo-mobile, trusted-endpoints-duo-desktop.
- docs.oasis-open.org: SAML V2.0 Technical Overview, with curl.
- securitydocs.cisco.com, full text with curl: 119546, 119536, 118760.

## Doubts

- `ssca-qz-25-06`: the Duo page describes the block of a device whose stored signature doesn't match. The virtual machine with copied identifiers is an application of this rule.
- `ssca-qz-25-07`: "None of the subsidiaries encrypts the assertions" is in the stem because the same renewal also concerns the encryption certificate.
- `ssca-qz-25-09`: the page doesn't say whether an exempted address also skips the Cisco Secure Endpoint check. No device of the exhibit combines the two.

## Chapter to complete / correct

- Chapter 25, "An IdP that reads the **metadata URL** imports the new certificate by itself. This is the preferred method.": add that this method must not be used when several Secure Access organizations use their own entity IDs with the same IdP; the certificate is then added by hand. https://securitydocs.cisco.com/docs/csa/olh/119546.dita
- Chapter 25, "**Desktop Registration as Trust** treats registration itself as the proof of trust.": add that it needs both registration options and Duo Desktop required, and that it can't be enforced during the enrollment of a new user. https://duo.com/docs/trusted-endpoints-duo-desktop
- Chapter 25, Trusted Endpoints: add the warning that deleting an integration while the policy still blocks untrusted endpoints can lock out users. https://duo.com/docs/trusted-endpoints-duo-desktop
