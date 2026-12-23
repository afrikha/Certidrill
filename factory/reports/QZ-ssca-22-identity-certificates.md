# QZ-ssca-22-identity-certificates — end-of-chapter quiz, 2026-12-22

10 questions, objective 2.2.1: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option (tied) in one of the five `single` questions.

## Sources

- securitydocs.cisco.com (Secure Access help), full text with curl: 119818, 119819, 119846, 121089, 121106, 121129, 121135, 121136, 121612, 121613, 121629, 121630, 121631, 121637.
- www.cisco.com: "Manage CA Certificates for VPN Connections and Zero Trust Access Enrollment" (WebFetch, extracts).
- RFC 8446 (4.4.3), RFC 5280, RFC 6960.

## Rule not respected once

One message held the www.cisco.com fetch above and a securitydocs.cisco.com fetch. The other www.cisco.com fetches were alone in their message; none used curl. One www.cisco.com address answered 404 (`manage_zero_trust_access_using_cisco_secure_client.html` under `zero-trust-access-intro`): the securitydocs pages were used.

## Doubts

- `ssca-qz-22-06`: the documentation lists "SAML + Multiple CA Certificates" and says that multiple certificates means the machine and the user certificate. The stem states that the profile requires all the elements.
- `ssca-qz-22-07`: the page says "Machine Certificate Store (Windows)". The usage check follows RFC 5280 and the check table of the chapter.
- `ssca-qz-22-08`: the last two events describe what the client and Secure Access do with the file, as the pages explain it.
- `ssca-qz-22-10`: the mapping of a UPN is documented in general terms ("other fields in the client certificate").
- Machine store for ZTA enrollment: page 121612 has a sentence "machine or user-specific keystore" and then the user store for each system. Not tested.

## Chapter to complete / correct

- Chapter 22, "Preparing Secure Access", "If intermediate CAs sign the certificates, upload what completes the chain of trust.": correct; the page says "Uploads must include the intermediate certificates". https://securitydocs.cisco.com/docs/csa/olh/121629.dita
- Chapter 22, "Enrolling devices": add that SSO is the default enrollment method and is always enabled as long as the file is absent. https://securitydocs.cisco.com/docs/csa/olh/121613.dita
- Chapter 22, "**TPM 2.0** on Windows, **Secure Enclave** on macOS": for SSO enrollment the page also asks for TPM 2.0 on Linux. Same page.
- Chapter 22, "Lifecycle": the table covers a CA certificate that expires; the page also asks for a new configuration file when it is replaced, deleted or revoked. https://securitydocs.cisco.com/docs/csa/olh/121631.dita
- Chapter 22, "Machine tunnel": add that it is triggered when the endpoint is off-premises, comes back when the user disconnects the VPN, and does not support proxies. https://securitydocs.cisco.com/docs/csa/olh/121106.dita
