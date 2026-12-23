# C-wlsi-6 — course WLSI, chapters 61, 62, 63, 64 (English only, 2026-12-23)

## Result

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `61-client-profiling` | 6.1.1 | 2141 |
| `62-cwa-self-registration` | 6.2.1 | 2166 |
| `63-lwa-controller-certificates` | 6.2.2, 6.2.4 | 2043 |
| `64-byod-supplicant-provisioning` | 6.2.3 | 2103 |

`npx tsx factory/check-cert.ts wlsi` with the four chapter ids: 0 problem. `course.yaml` not edited (its `references: []` stay empty: use the pages below).

## Pages read (WebFetch returns extracts: check the wording before quoting)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`.

- **61**: `CG/m_native_profile_ewlc.html`, `CG/m_radius_accounting.html`, `CG/m_device_classifier_dynamic_xml_support.html`, `SD/215661-in-depth-look-into-client-profiling-on-9.html`, `https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/221050-understand-wifi-analytics-for-endpoint-c.html`.
- **62**: `SD/213920-central-web-authentication-cwa-on-cata.html`, `CG/m_vewlc_central_web_authentication.html`, `SD/220852-troubleshoot-central-web-authentication.html`, `SD/216500-catalyst-9800-central-web-authenticati.html`.
- **63**: `CG/m_vewlc_sec_webauth_cg.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-l-wireless-controller/220405-configure-local-web-authentication-with.html`, `SD/224922-configure-local-web-with-local.html`, `SD/217457-configure-and-troubleshoot-external-web.html`, `SD/213917-generate-csr-for-third-party-certificate.html`, `SD/221047-understand-certificate-and-trustpoint-ty.html`, `CG/m-pki-management.html`, the trustpoint guide (`.../9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/c-workflow-to-configure-a-trustpoint-for-a-third-party-certificate-on-catalyst-9800.html`), the web authentication guide (`.../9800/config-guide/web-authentication/b-configuring-web-based-authentication-on-cisco-catalyst-9800-series-controllers/m-local-web-authentication-configuration.html`).
- **64**: `SD/222841-configure-ise-byod-with-single-and-dual.html`, ISE 3.5 guide `b_ISE_admin_byod.html`, `CG/m_dns_based_acls.html`, FlexConnect branch deployment guide (`.../9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`), captive bypassing (26.1 guide, `.../26-1/configuration-guide/wl-26-1-cg/utilities/info-about-captive-bypassing.html`).

Not reread, taken from the SISE course (chapters 31, 32, 33, 42, 43, 51, 52): the pages of the ISE guest and BYOD portals, the default **No CoA** of the profiler, Port Bounce for a wireless endpoint, the My Devices and GuestEndpoints groups, the content of the native supplicant profile. The profiler part of `b_ISE_admin_asset_visibility.html` did not come out in the extracts (first 200,000 characters read).

## Doubts (no question may depend on them)

**61**
- **TLV caching**: note 215661 says that classification works without it; the guide asks for "HTTP Profiling and DHCP Profiling" first. The chapter says to enable both. No question on "is caching mandatory".
- **Parameter map**: the procedure shows `map attribute-to-service table` directly after the event line, without a class line. The chapter gives CLI for the class map method only. No question on the CLI of the parameter map method.
- `radius-profiling` with FlexConnect local authentication: note 215661 says that the data can't be used; the guide says "not supported" for native profiling only.
- `show wireless profile policy detailed`: layout of the guide, with the two caching lines changed to ENABLED to agree with the configuration.

**62**
- **DNS and DHCP in the redirect ACL**: implicit according to the 17.18 guide, written in note 213920. The chapter writes the DNS lines. No question on a missing DNS line.
- **Traffic that is not in the redirect ACL, before login**: Cisco says that the ACL isn't a security ACL and that `deny` doesn't "necessarily" drop. No question on what a guest can reach over HTTPS before login.
- **Init-state timer**: the guide gives 3 × timeout + 5 seconds for CWA (10 → 35), without the place of the setting. The chapter computes 120 → 365. A question must give the formula or the example, never the default.
- **Inversion on the AP**: the 17.18 guide and note 213920 agree (inverted by the controller, not with an object group). The branch guide shows its ACL only as pictures.
- URL in the Access-Accept: shortened and simplified, not a layout to test.

**63**
- **Pre-authentication ACL**: the 17.18 guide uses `permit` to open the portal servers (`ip access-group web`); note 217457 says that in a custom ACL `permit` is redirected and `deny` passes. The chapter gives no meaning for `permit` there and prefers the URL filter. **No question on permit or deny in a pre-authentication ACL for LWA.**
- **Restart**: note 213917 restarts `ip http secure-server` for the administration page and `ip http server` for web authentication; note 221047 writes `no ip http secure services`. The chapter restarts HTTPS and mentions HTTP. No question on the exact command.
- **DNS record of the virtual host**: that it must give the virtual IP address comes from search extracts and from the redirect logic; no Cisco page read has the sentence. A question must state the record in the stem.
- `ip http server` mandatory for LWA (web authentication guide) or `webauth-http-enable` instead (17.18 guide, notes 213920 and 217457): the second is the current text.
- **Chain sent to the browser**: device and CA certificates only, or the full chain since 17.8. No question.
- LWA in FlexConnect local switching: note 224922 gives the site tag and the local switching policy profile only; the branch guide allows it. No question on more.
- `9800-CL`: the guide says that a self-signed certificate must be generated (Day 0 or script).

**64**
- **Ports of the assistant**: SISE chapter 51 gives 8905 for provisioning; the extract read today ties 8905 and 8909 to posture. The chapter exempts the whole ISE address and gives no port. No question on the port. This is looser than chapter 62, which exempts port 8443 only: a question must give the requirement.
- **Google Play names**: no Cisco page read lists them. `play.google.com` is only an example. No question on the list.
- **Captive bypass**: note 217457 says "global map only"; the 26.1 procedure puts it in a named map. No question on where. The pages also don't mention BYOD by name.
- **BYOD and FlexConnect**: put together from the CWA, URL filter and branch guides. Note 222841 doesn't cover FlexConnect.
- Note 222841 says "permit" for DNS and ISE in its ACL: follow 213920.
- Rule 2 (company laptops with PEAP) comes from the ISE CA reference used by SISE.

The warehouse, hospital, clinic, hotel and Android cases are invented.

## Access

- Every www.cisco.com fetch was alone in its message, except one: the second reading of `CG/m_native_profile_ewlc.html` went out with a local shell command. No `curl` on that site.
- No page refused access, and none addressed an instruction to an AI in the extracts read. No page saved, no git, no sub-agent.

## Chapter to complete / correct

- None known in WLSI.
- SISE chapter 51, "TCP port **8905** (and UDP 8905) must be open from the clients to ISE for the supplicant provisioning wizard and agents": the extract of the ISE 3.5 BYOD guide read today mentions 8905 only for posture. To be checked on the page: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_byod.html
