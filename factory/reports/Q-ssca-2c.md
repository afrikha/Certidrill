# Q-ssca-2c — QUESTIONS, SSCA (300-740 v2.0), domain identity, 2026-12-22

## Result

- 38 questions in `content/ssca/questions/identity/`, prefix `ssca-2c-`: 2.6.1 = 18, 2.6.2 = 20.
- Types: 28 single, 6 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 19 medium, 9 hard. 16 questions have an exhibit.
- `CERT=ssca npx tsx factory/validate.ts --prefix ssca-2c-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 7, b 7, c 7, d 7; it is the longest option (or tied for the longest) in 6 of 28.

## Sources (read 2026-12-22)

- Duo (curl, its own User-Agent): /docs/sso, /automated-provisioning, /oktasync, /directorysync, /sso-cisco-secure-access, /sso-cisco-secure-access-vpn, /sso-generic.
- RFC 7643 and RFC 7644 (text). Microsoft Learn: how-provisioning-works, quarantine status, on-demand provisioning, known issues, tutorial "Cisco User Management for Secure Access".
- Cisco Secure Access help on www.cisco.com, one WebFetch per message: SAML identity providers, Entra ID for SAML, user authentication profiles, cloud identity providers, imported users and groups, provisioning from Entra ID. WebFetch returns extracts: only explicit statements were used.
- No access was refused on the pages used. No instruction addressed to an AI was seen.

## Doubts and choices

- **Number of groups from Entra ID to Secure Access: the sources disagree.** Cisco's help says 1,000; Microsoft's tutorial for the same connector (updated 2026-04-13) says 200. No question uses a number; none should.
- **ObjectGUID import:** Cisco's page and Microsoft's tutorial give conditions by client version that are hard to reconcile. Not tested.
- **Guest users from Entra ID:** the overview and the steps of Cisco's page name different source attributes. Not tested.
- **`vpn-with-duo-sso`:** rests on Duo's guide for Secure Access VPN (separate application, SAML metadata exchanged in the VPN profile). Cisco's own VPN profile page was not read.
- **`entra-quarantine-expired`:** Microsoft says that the job is disabled after more than four weeks in quarantine, and that provisioning must be restarted once the cause is fixed. The exhibit covers six weeks.
- **`organization-entity-id`:** the refusal of a duplicate entity ID by the identity provider is given in the stem.
- **`membership-read-only`:** RFC 7644 asks for "the appropriate" status for a read-only attribute; the 400 `mutability` answer is given in the exhibit.
- Close to batch 2b, with other decisions: `upn-not-mail` (UPN expected by Secure Access) and `ssca-2b-nameid-transformation` (transformation rules in Duo); `assertion-encryption-profile` (order and scope of encryption) and `ssca-2b-encrypted-assertion-certificate`. `okta-suspended-user` and `ssca-2a-synced-user-disable` have opposite answers on purpose: Duo's Okta page says that an administrator may set an imported user to Disabled in Duo, while 2a concerns Active Directory synchronization, where the source decides. Each stem names its source. The rest of 2a tests other subjects.

## Chapter to complete / correct

- **26-sso-scim-provisioning**, "At most **1,000 groups**; no limit on the number of users.": add that Microsoft's tutorial gives 200, or remove the number. Same for the key point "Entra ID to Secure Access: 1,000 groups". Sources: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/identity-providers-intro/provision_users_and_groups_from_microsoft_entra_id.html and https://learn.microsoft.com/en-us/entra/identity/saas-apps/cisco-user-management-for-secure-access-provisioning-tutorial
- **26**, "Do not provision the same users and groups from Entra ID and from the on-premises Active Directory connector at the same time: access rules would be enforced inconsistently.": add that the connector is turned off first, that group names lose the domain prefix (rules to reconfigure), and that the mapping of private IP addresses to users still needs the connector. Source: the same Cisco page.
- **26**, table of requirements, "The IdP's own domains excluded from decryption | Recommended": the requirement on Cisco's page is stronger, traffic to the identity provider must bypass the secure web gateway to avoid an authentication loop. Add also: whole assertion encrypted, signed first and then encrypted. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/saml-identity-providers-intro/configure_integrations_with_saml_identity_providers.html
- **26**, "Create an **SSO authentication** profile: name, user directory, method, identity provider.": add one directory and one identity provider per profile. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/user-auth-profiles-intro/manage_user_authentication_profiles.html
- **26**, section on Duo sources: add username normalization, the status "No routing rule", rules disabled by default, and one SAML source only in the default rule. Source: https://duo.com/docs/sso
- **26**, "**Exclude group information** sends the users without their groups.": add that it must stay cleared for Secure Access, and that **Use groups with SSO access** leaves out users without a group. Sources: https://duo.com/docs/sso-cisco-secure-access and https://duo.com/docs/automated-provisioning
- **26**, section on deprovisioning: add the quarantine of an Entra ID job (daily cycles, disabled after four weeks), and what deleting a directory does (Duo keeps the users, Secure Access removes them). Sources: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-quarantine-status, https://duo.com/docs/oktasync and https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/user-directories-devices-intro/manage_cloud_identity_providers.html
