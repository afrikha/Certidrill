# Q-ssca-2b — 40 questions, objectives 2.4.1 (21) and 2.5.1 (19), English only

Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-2b-` → 40 files, 0 problem(s).

- Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 20 medium, 10 hard. Exhibits: 13.
- Correct option the longest in 9 of the 29 `single`; positions a 7, b 7, c 7, d 8. `shuffle: false` on `nameid-transformation` (Set 1 to Set 4).

## Sources

- Read as full text (curl): duo.com/docs/duo-desktop, /policy, /adminapi, /trusted-endpoints, /trusted-endpoints-duo-mobile, /trusted-endpoints-duo-desktop, /trusted-endpoints-adds, /trusted-endpoints-generic-duo-desktop, /trusted-endpoints-cisco-amp, /trusted-endpoints-intune, /trusted-endpoints-manual, /sso, /sso-generic, /sso-cisco-secure-access; SAML 2.0 core, profiles and technical overview (docs.oasis-open.org).
- Read through WebFetch, one per message (extracts, not raw text): five Secure Access Help pages on www.cisco.com (zero trust posture profiles, VPN posture profiles, endpoint security, private access rules, client-based zero trust overview) and the SAML certificate renewal page (not used in a question).
- No access refused, no instruction addressed to an AI seen.

## Doubts

1. `prelogin-posture-limit`: the overview page says that before login posture is limited to the operating system type and version, and also "Posture profile does not apply to post-login access", next to "The profile also applies after the enrolled user signs in". The question uses only the limit before login.
2. `vpn-disk-encryption-meaning`: "presence of the software" is documented for the VPN profile; the stem says "default behavior", because Cisco can enable a check of the C: drive on request.
3. `client-profile-evaluation`: the names of the two agents in the profile are an example; the full agent list of Secure Access was not read. The answer rests on Any and on "all conditions".
4. `tile-unsolicited-response`: Duo says that the **Service Provider Login URL** can redirect to another URL when the application does not support IdP-initiated login. The stem says that the login page starts the SAML login.
5. `windows-11-version-unseen` uses versions listed on the Duo policy page in December 2026 (25H2 current, 23H2 end of life): recheck if the names age.
6. `compromised-laptop-check-gap` and the health checks depend on the Duo edition; the stems do not name an edition (licences are out of scope).
7. The batches 2a and 2c were not written yet when this batch was compared with the bank: compare `os-policy-precedence` with the policy questions of 2a, and `audience-mismatch`, `idp-certificate-replaced`, `tile-unsolicited-response` with the SAML questions of 2c.

## Chapter to complete / correct

- Chapter 24, "Duo Desktop and health checks", row "**Security agent installed and running**": "Windows, macOS, Linux; you choose the accepted agents". Add: a device passes when it has any one of the selected agents. https://duo.com/docs/duo-desktop
- Chapter 24, same section: add the Linux criteria (LUKS only, entire `/` and entire `/home`), and that ChromeOS health checks use a browser data source, not Duo Desktop. https://duo.com/docs/duo-desktop
- Chapter 24, "Operating systems, browsers and mobile devices in Duo", sentence "**Warn** and **block** have separate schedules: warn immediately and block after 30 days, for example, to give users time to update." Add: the period starts when the version of the user became out of date, not when the policy is saved. Also add that browsers report a frozen Windows version, so Duo Desktop is needed to evaluate it. https://duo.com/docs/policy
- Chapter 24, "Using the profile in an access rule", "It does not apply to destinations typed directly into the rule": add that in a rule with both kinds, posture covers the configured resources only. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/private-access-rules-intro/get_started_with_private_access_rules.html
- Chapter 24, "Before the user logs in": add that the profile must be set to run before login. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/zero-trust-access-intro/manage-client-based-zta-overview.html
- Chapter 25, "Configuring the trust between both sides": add **User access** (no active user can log in to a new application before access is granted), **Service Provider Login URL** and attribute transformations. https://duo.com/docs/sso-generic
- Chapter 25, "Roles and exchange": add `ForceAuthn`. https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf
- Chapter 25, "Adding device trust at the identity provider", row "Cisco Secure Endpoint integration | Also blocks a managed computer that Secure Endpoint reports as compromised": add that it does not verify that the connector is running; the security agent health check does. https://duo.com/docs/trusted-endpoints-cisco-amp
- Chapter 25, same section: add one integration per Active Directory domain, child domains included (https://duo.com/docs/trusted-endpoints-adds), one generic integration per operating system (https://duo.com/docs/trusted-endpoints-generic-duo-desktop), and that no registration takes place without an active second factor (https://duo.com/docs/duo-desktop).
