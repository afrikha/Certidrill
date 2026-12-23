# Q-wlsi-6a — report (2026-12-23)

43 questions, domain `clientsec`, prefix `wlsi-6a-`, English only, all draft: 6.1.1 = 22, 6.2.1 = 21.

- Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 22 medium, 11 hard. 17 questions with an exhibit.
- Positions of the right answer (`single`): a 8, b 8, c 7, d 9. The right answer is the longest option in 9 of the 32 `single` questions.
- Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-6a-` → `43 files, 0 problem(s)`.

## Sources read (2026-12-23)

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `ISE/` = `https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/`.

- `CG/m_native_profile_ewlc.html` (twice), `CG/m_device_classifier_dynamic_xml_support.html`, `CG/m_vewlc_central_web_authentication.html`
- `SD/215661-...`, `SD/213920-...`, `SD/220852-...`, `SD/216500-...`, and note 221050 (WiFi analytics, security/identity-services-engine)
- `ISE/b_ISE_admin_guest.html` (complete, in four readings)
- `ISE/b_ISE_admin_asset_visibility`: the HTML extract doesn't contain the profiler part, so the PDF of the same chapter was read (text extracted in the private scratch folder). The references give the HTML address of the chapter.

WebFetch returns extracts and paraphrases of the HTML pages: check a quote on the page before copying it. The page titles follow the form already used in the bank.

## Doubts

1. **CoA per profiling policy** (`dd-profiler-coa-result`): the result for a wireless client with global Port Bounce and a policy set to Reauth combines two statements of the ISE guide (the policy overrides the global type; Reauth is the same for wired and wireless). No single line gives this case.
2. **ISE load balancing** (`second-ise-node-breaks-guests`): the source is one sentence of note 213920, with a bug number. The page gives no list of corrected releases.
3. **Endpoint Attribute Filter** (`analytics-arrive-but-not-stored`): note 221050 asks to leave it off for the analytics; the ISE guide recommends it in production. The question states the symptom and asks what to check. No page describes this symptom word by word.
4. **CoA through the service port** (`coa-lost-on-service-port`): the two notes require the VRF on the client line. The symptom without it ("the controller doesn't act on the CoA") is not described on the pages.
5. **Rejoin and cache** (`order-replace-device-rules`): the guide gives the rejoin as enough for a new type, and the cache command to force it. The stem says that the controller keeps the old result.
6. **Anchor** (`dd-anchored-guest-roles`, `policy-profile-of-the-anchor`): note 216500 was tested on 17.2.1. The course doesn't cover the subject yet (see below).
7. Not tested, as the notes ask: TLV caching mandatory or not, CLI of the parameter map, missing DNS line, HTTPS access before login, default of the init-state timer (the formula is in the stem).

## Chapter to complete / correct

- **`61-client-profiling.en.md`**, section "Turning classification on": "For a device that Cisco doesn't know, you can load your own rules in a file that must be named `dc_user_profiles.XML`." To add: each new file erases all the older user profiles, so it must contain the complete set of rules. Source: `CG/m_device_classifier_dynamic_xml_support.html`.
- **`61-client-profiling.en.md`**, section "RADIUS profiling": "ISE stores it in the dictionary **WiFi_Device_Analytics**." To add: the Endpoint Attribute Filter of the profiler must be off. Source: https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/221050-understand-wifi-analytics-for-endpoint-c.html
- **`62-cwa-self-registration.en.md`**, section "The controller side": "Two details are often forgotten:". To add:
  - without a VLAN in the policy profile or from ISE, the client goes to the management VLAN (`CG/m_vewlc_central_web_authentication.html`);
  - no RADIUS load balancing on the controller with CWA, and `vrf Mgmt-intf` on the CoA client line when the service port is used (`SD/213920-central-web-authentication-cwa-on-cata.html`).
- **`62-cwa-self-registration.en.md`**, section "What ISE needs": "**No VLAN change at the end.**" To add: **VLAN DHCP Release** works for Windows devices only (`ISE/b_ISE_admin_guest.html`).
- **`62-cwa-self-registration.en.md`**, section "The self-registration portal", line "No portal tomorrow": to add, the maximum number of devices is in the guest type, and automatic registration removes the oldest device at the limit; the success page can offer a direct login (`ISE/b_ISE_admin_guest.html`).
- **`62-cwa-self-registration.en.md`**: no text on CWA with a mobility anchor. To add in a short paragraph: the foreign controller does MAB and accounting, the anchor applies the redirect ACL; the ACL has the same name on both; the anchor has **Export Anchor** and no accounting list (`SD/216500-catalyst-9800-central-web-authenticati.html`).

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site, no refusal, and no instruction addressed to an AI in the extracts.
- No git, no sub-agent. Only the 43 question files and this report were written in the repository.
