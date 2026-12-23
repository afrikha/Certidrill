# C-ssca-3 — Course chapters 24, 25, 26, 31 (300-740 SSCA v2.0), English only

## Files written

| File | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `24-endpoint-posture.en.md` | 2.4.1 | 2195 |
| `25-saml-user-device-trust.en.md` | 2.5.1 | 2048 |
| `26-sso-scim-provisioning.en.md` | 2.6.1, 2.6.2 | 1940 |
| `31-cloud-encryption.en.md` | 3.1.1 | 2083 |

`check-cert.ts` and `content:validate --course --chapters …`: 0 problems for the four chapters.

## Sources read (for `references:` in course.yaml, which this task may not edit)

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

- **24:** duo.com/docs/duo-desktop, /policy, /trusted-endpoints; `CSA`zero-trust-access-intro/manage_zero_trust_access_posture_profiles.html, `CSA`vpns-and-proxies-intro/manage_vpn_connection_posture_profiles.html, `CSA`endpoint-security-intro/manage_endpoint_security.html, `CSA`private-access-rules-intro/get_started_with_private_access_rules.html, `CSA`zero-trust-access-intro/manage-client-based-zta-overview.html.
- **25:** OASIS SAML 2.0 technical overview (docs.oasis-open.org), core and profiles (PDF text read locally); duo.com/docs/sso-generic, /trusted-endpoints, /trusted-endpoints-duo-desktop, /trusted-endpoints-duo-mobile, /sso-cisco-secure-access; `CSA`saml-identity-providers-intro/saml_certificate_renewal_options.html; tech notes 225917 and 222353.
- **26:** duo.com/docs/sso, /automated-provisioning, /oktasync, /directorysync, /duo-directory, /sso-cisco-secure-access, /sso-cisco-secure-access-vpn; `CSA`saml-identity-providers-intro/configure_integrations_with_saml_identity_providers.html and configure_microsoft_entra_id_for_saml.html, `CSA`identity-providers-intro/provision_users_and_groups_from_microsoft_entra_id.html; RFC 7643, RFC 7644; learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works.
- **31:** RFC 9846, 9325, 4301, 2784; AWS KMS (concepts, kms-cryptography, rotate-keys), Amazon S3 (UsingEncryption, UsingEncryptionInTransit), Direct Connect encryption-in-transit; Microsoft encryption-overview, encryption-atrest, expressroute-about-encryption; Google Cloud default-encryption, encryption-in-transit, kms/docs/cmek.

WebFetch returns extracts written by a small model for most Duo, Cisco and RFC pages: options and values were kept only when the extract was explicit, and the wording was not copied.

## Doubts: no question should depend on these

1. **Order of the renewal of the Secure Access service provider certificate (25).** Tech note 222353 activates the new certificate in Secure Access first, then updates the IdP; a Cisco Community notice (search result only) says to update the IdP first. The chapter gives no order.
2. **Group-only limits (24).** The rule page says posture options apply only to User and User Group sources. SCOR chapter 41 also lists enrolled endpoint devices as sources: not checked for posture.
3. **VPN posture profile and grace period (24).** The Endpoint Posture page for VPN shows no grace period, and no **Any**/**All** choice for agents. The chapter does not mention them for VPN.
4. **Disk encryption check (24).** Presence of the software only is documented for the VPN profile and on the general endpoint page; requiring the C: drive on Windows needs Cisco's help. The chapter states it for VPN only. Do not test it for zero trust.
5. **Duo Desktop and iOS/Android (24, 25).** "Devices that cannot run the application bypass the policy" is documented. The advice to close the gap with **Operating Systems** combines two documented settings.
6. **Mobile applications with SAML (25).** The Duo page describes the check when the user authenticates from the mobile browser. No page read says how each native application opens the login page: do not test embedded against system browser.
7. **Duo editions (24, 25).** Health checks, operating system rules and mobile conditions depend on the edition; the chapters do not name editions except in general terms (profile: licences out of scope).
8. **Duo synchronization interval (26).** The directory synchronization page says 30 minutes, other Duo pages say twice a day (search extract). Not in the chapter.
9. **Existing application sessions after `active: false` (26).** Not covered by the pages read: the chapter does not say whether they end.
10. **Behavior of an expired SCIM token (26).** "Requests fail" is documented for Okta to Duo; for Secure Access, the page says only that a valid token is required.
11. **Exhibits** (assertion, access rules, routing rules, Duo policy) are fictional layouts, not screens.

## Access

- `www.cisco.com`: one WebFetch per message, no refusal. `docs.sse.cisco.com` redirected to `securitydocs.cisco.com`, which answered error 500 for "Prerequisites for SAML Authentication"; the page `configure_integrations_with_saml_identity_providers.html` on www.cisco.com was used instead.
- `duo.com/docs/scim` does not exist (404): `/oktasync` and `/directorysync` cover inbound SCIM.
- No instruction addressed to an AI was seen in the pages.
