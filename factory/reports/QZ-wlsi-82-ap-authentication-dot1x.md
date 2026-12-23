# QZ-wlsi-82-ap-authentication-dot1x — report (2026-12-23)

`content/wlsi/quizzes/82-ap-authentication-dot1x.yaml`: 10 questions on 8.2.1 (single 5, multi 3, dragdrop 1, ordering 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 1 of the 5 `single` questions. Check: 0 problem, 0 warning.

## Sources read (WebFetch: extracts and paraphrases, not whole pages)

- 17.18 guide, chapters Security (`m_data_dtls.html`) and Locally Significant Certificates (first 100,000 characters)
- Notes 217848 (AP supplicant) and 213916 (AP authorization list)

## Doubts

- **Question 4**: the guide says that PEAP requires "only a server-side certificate" in general, and that the access point also needs credentials and the LSC provisioning. The stem speaks of the access points of a Catalyst 9800.
- **Question 5**: the exhibit shows only the first two lines of `show dot1x all`. That a port with the right commands stays without authentication when 802.1X is disabled globally follows from the role of `dot1x system-auth-control` in the guide; the symptom is in the stem.
- **Question 6**: the ISE table is simplified and invented. Note 213916 doesn't say word by word that the controller sends the request; its configuration (RADIUS group on the controller, controller declared in ISE) shows it.
- **Question 7**: t3 and t4 rest on the LSC chapter. The stem says "physical" because the virtual controller also needs the option `trustpoint`.
- **Question 8**: no page gives this list of events. The order follows from two documented facts: before the authentication the port passes only 802.1X traffic, and the access point does anonymous PAC provisioning after a restart. The guide adds that some access points authenticate again after the PAC provisioning: not tested.
- **Question 9**: a scenario on the documented limit (no recovery from the controller for wrong credentials).
- **Question 10**: every profile contains the account, because note 221127 (not reread) enters one with EAP-TLS too. The host mode of `AP5` isn't given: EtherChannel excludes it alone.
- Not tested: the value of `lsc-ap-auth-state` for PEAP, `capwap ap dot1x` as a recovery.

## Chapter to complete / correct

- `82-ap-authentication-dot1x.en.md`, section `eap-methods`, "After a restart, the access point asks for a new PAC in **anonymous in-band provisioning**.": to add, the guide asks to configure the switch port to authenticate again after the PAC provisioning (`authentication timer restart` or `authentication timer reauthenticate`) for Wave 2 access points with EAP-FAST. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html
- Same chapter, section `lsc`, "`ap lsc-provision renew` | Renews the certificates before they expire": to add, the due time is 30 days by default. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html
- Same chapter, section `lsc`, "A policy, `ap auth-list ap-cert-policy allow-mic-ap`, permits them again.": to add, the virtual controller also needs the option `trustpoint` (same page).
- No sentence was found wrong.

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git.
