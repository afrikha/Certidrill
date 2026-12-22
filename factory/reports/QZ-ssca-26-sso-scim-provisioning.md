# QZ-ssca-26-sso-scim-provisioning — end-of-chapter quiz, 2026-12-22

10 questions: objective 2.6.1 (4: q1, q3, q4, q7) and 2.6.2 (6: q2, q5, q6, q8, q9, q10). 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in one of the five `single` questions.

## Sources

- duo.com/docs, full text with curl: sso, automated-provisioning, oktasync.
- www.rfc-editor.org, with curl: RFC 7643, RFC 7644.
- docs.oasis-open.org: SAML V2.0 Technical Overview, with curl.
- securitydocs.cisco.com, full text with curl: 118914, 118982, 118983, 119023, 119465, 119516, 119517, 119536, 119546, 120969, 120987, 121014, 121129, 130101, 136531, 136571, 136816.

## Doubts

- `ssca-qz-26-06`: page 121129 says that the credentials fail when the same IdP doesn't have the same metadata, certificate and re-authentication settings in all the VPN profiles. The page doesn't say which profile fails, so the stem says "some VPN logins".
- `ssca-qz-26-08`: the order between the profile and the metadata follows the procedure of page 130101, where the metadata is added in the last part of the profile.
- `ssca-qz-26-09`: the user principal name in the NameID comes from the chapter and the mock-exam bank. The pages read for this quiz only say that the provisioned users must match the identities obtained from SAML.
- `ssca-qz-26-10`: the responsibility of the administrators for the token is documented on the Entra ID page, so the stem names Entra ID.
- No question on the group limit, the import of ObjectGUID or guest users, as asked by the pipeline notes.

## Chapter to complete / correct

- Chapter 26, "VPN is separate: a VPN profile has its own SAML settings and its own metadata exchange.": add that the same IdP used in several VPN profiles must have the same metadata, certificate and re-authentication settings in all of them. https://securitydocs.cisco.com/docs/csa/olh/121129.dita
- Chapter 26, row "An **organization-specific entity ID**": add that the metadata URL must not be used for the certificate renewal in this case. https://securitydocs.cisco.com/docs/csa/olh/119546.dita
- Chapter 26, table "Requirement / Why" and "Configuration": add that traffic to the IdP must bypass the secure web gateway, to avoid an authentication loop. https://securitydocs.cisco.com/docs/csa/olh/119536.dita
- Chapter 26, "Create an **SSO authentication** profile: name, user directory, method, identity provider.": add that a user directory can be assigned to one profile only, and that the method can be SAML or OpenID Connect. https://securitydocs.cisco.com/docs/csa/olh/130101.dita
- Chapter 26, "Configuring provisioning", Groups: add that with **Use groups with SSO access** and an application open to all users, Duo provisions only the users who belong to at least one group. https://duo.com/docs/automated-provisioning
