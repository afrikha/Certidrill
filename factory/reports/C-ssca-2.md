# C-ssca-2 — course report (2026-12-22)

Chapters written (English only, `wc -w` at most 2,200): `14-private-cloud-kubernetes-ebpf` (1.5.1, 1.6.1), `21-identity-intelligence` (2.1.1), `22-identity-certificates` (2.2.1), `23-mfa-duo` (2.3.1). `check-cert.ts` and `content:validate`: 0 problem on the four.

## Sources read

WebFetch returns extracts, not raw pages: reread a page before quoting it.

- **14:** NIST SP 800-145 (PDF text); kubernetes.io concepts (overview, components, network policies, Pod Security Standards and admission, Secrets); docs.cilium.io stable (overview, policy intro, layer 3, layer 7, deny, identity, encryption, WireGuard, Hubble, Hubble CLI, demo); tetragon.io (overview, events, tracing policy, selectors, hooks, enforcement, mode, enforcement guide); techdocs.broadcom.com vSphere 9.0 security (hypervisor, general recommendations, networking, isolation), 8.0 (security policy) and 7.0 (forged transmits).
- **21:** docs.oort.io (integrations, checks and nine check pages, user trust level, posture scores, linking, User 360, remediation, customizing, reviewing, MFA FAQ, Duo, Secure Access, SSF); duo.com/docs/identity-security; Secure Access help: `integrate-cisco-identity-intelligence.html`, `manage_user_trust_profile_zero_trust_access.html`; Secure Access data sheet.
- **22:** Secure Access help: `manage_ca_certificates_for_vpn_connections_and_zero_trust_access_enrollment.html`, `certificates-for-user-and-device-authentication-vpn.html`, `manage_zero_trust_access_using_cisco_secure_client.html`, `manage-virtual-private-networks.html`; tech note 223193 (machine tunnel); RFC 8446, 5280, 6960.
- **23:** duo.com/docs: authentication-methods-security-guide, policy, passwordless, risk-based-auth, enrolling-users, administration-users, administration-reporting, adminapi (authentication log values), trusted-endpoints, duo-desktop, rdp, universal-prompt, radius, sso-cisco-secure-access-vpn.

## Doubts: no question may depend on these

- **Verified Duo Push code length:** the policy page gives a default of 3 digits for the policy option, the risk-based page 6 for risk-based factor selection. The chapter gives the range (3 to 6) and the recommendation (6), not the default.
- **Duo Desktop authentication:** Duo describes origin binding for it but does not list it as phishing-resistant. The chapter says exactly that.
- **CII factor classes:** the MFA FAQ rates passkeys "Medium" and FIDO2/WebAuthn "High"; the check "No Strong MFA Configured" counts authenticator applications as strong. Only the second point is in the chapter.
- **CII trust level:** no page read gives the recalculation frequency. The trust level setting of each level in the Secure Access table of chapter 21 is an **example**; the page only gives the possible settings (allowed, reauthentication with an interval, blocked) and says that Untrusted is blocked. A question must show the profile.
- **User trust profile and browser-based access:** the data sheet limits it to client-based ZTNA and announces browser-based support for later.
- **Revocation in Secure Access:** the page names OCSP (AIA and manual) and the CRL distribution point; it does not say what happens when the server cannot be reached, nor the order when both are selected.
- **VPN certificate fields:** the help page states CN and OU as defaults; it does not list the other fields. Email and UPN come from the machine tunnel tech note.
- **SAML renewal for ZTA:** the page says that both methods need periodic renewal and that it is automatic for certificates; it does not describe the SAML case in the part read.
- **Tetragon modes:** the page writes both `monitoring` and `monitor`; do not test the exact keyword.
- **vSphere virtual switch defaults:** Reject since 7.0 for MAC changes and forged transmits, but some host client pages still show Accept: no default is given in the chapter.
- **Authentication log extract (23):** the values are those of the Admin API; the Admin Panel shows other wording.

## Access and rules

- `securitydocs.cisco.com` returned only its menu; the same topics were read on `www.cisco.com`.
- 404: duo.com/docs/duo-verified-push, trusted-endpoints-sync, device-registration, reports, cisco-secure-access-radius, administration-reports is not the current address (administration-reporting is); one vSphere 9.0 security policy page.
- **Rule not respected once:** one message held a `www.cisco.com` fetch (CA certificates page) and a `securitydocs.cisco.com` fetch. Every other `www.cisco.com` fetch was alone in its message; none used `curl`.
- No instruction addressed to an AI was seen in the pages.
