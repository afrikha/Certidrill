# QZ-sise-52-byod-onboarding — end-of-chapter quiz, SISE chapter 52-byod-onboarding

Date: 2026-12-15. File: `content/sise/quizzes/52-byod-onboarding.yaml`, 10 questions (5.2.1), English only, all draft.

- Types: single 6 (Q1-Q5, Q9), multi 2 (Q6 choose three, Q10 choose two), ordering 1 (Q7), dragdrop 1 (Q8). Difficulty 1,1,2,2,2,3,3,3,3,3.
- Check: `npx tsx factory/check-quiz.ts sise 52-byod-onboarding` → 0 problem(s), 0 warning(s), before and after the candidate reread (reread fixed option giveaways in Q6 and Q10 and two explanation wordings).

## Different from the 25 mock-exam questions on 5.2.1

None of these decisions is tested in `sise-5a-cfg-*`: Web Redirection type for the onboarding profile (Q1), deny = not redirected on the 9800 (Q2), open + MAC filtering provisioning WLAN for dual SSID (Q3), `aaa-override` to apply the returned VLAN (Q4), native supplicant Allowed Protocol PEAP causing a loop (Q5), switch prerequisites CoA + `ip http server` + SISF device tracking (Q6), event order of a single SSID Windows onboarding (Q7), symptom-to-cause matching including Android 10 random MAC (Q8), catch-all onboarding rule above the EAP-TLS rule (Q9), missing `nac` plus redirect ACL name mismatch on a 9800 (Q10).

## Sources (fetched 2026-12-15)

ISE 3.5 Administrator Guide chapters Segmentation, Basic Setup, BYOD, Compliance (HTML pages fetched for the titles; content read from the chapter PDFs with `pdftotext`, because WebFetch cuts the HTML short); Catalyst 9800 17.15 guide, Central Web Authentication; Catalyst 9300 IOS XE 17.15 Security guide, Web-Based Authentication and Configuring RADIUS; tech notes 213920 (CWA on 9800) and 222841 (BYOD single and dual SSID, ISE 3.3).

## Doubts and decisions

1. **HTTPS interception (pipeline note).** No answer depends on it: `ip http secure-server` is not offered in Q6. The 9300 17.15 guide says the HTTP server can be enabled "for either HTTP or HTTPS"; Q6 offers only `ip http server` as the HTTP server option, so it stays the single valid choice.
2. **9800 and `ip http server`.** Tech note 213920 (checklist) says the 9800 needs `ip http server` (or `webauth-http-enable` in the parameter map) for HTTP redirection. Mock question `sise-5a-cfg-wlc-single-ssid-wlan` uses "Add ip http server so that WLC1 can intercept the employees' web traffic" as a wrong option; it is wrong there for its own scenario (the WLAN is MAB instead of 802.1X), but its explanation should not say that the 9800 needs no HTTP server. Chapter 52 does not mention the 9800 HTTP server at all. For FIX-sise-bank-byod and FIX-sise-course. Q10 avoids the point: the stem says central web authentication already works on another WLAN of WLC1.
3. **Android 10 random MAC.** The ISE 3.5 BYOD chapter says MAC randomization is not enabled for the BYOD flow and that, because Android 10 generates a random MAC address for each new connection profile, BYOD_is_Registered and MAC_in_SAN must be removed from the default rule for Android clients. Q8 (cause) and Q9 (wrong option b) use it. Chapter 52's troubleshooting table names only `MAC_in_SAN`; the guide names both conditions. Mock `sise-5a-cfg-mac-in-san-copied` recommends MAC_in_SAN for security; not contradictory, but a reviewer may want the Android caveat in its explanation.
4. **Web Redirection label.** The ISE 3.5 Segmentation chapter writes "Web Redirection (CWA, DRW, MDM, NSP, CPP)"; chapter 52 and tech note 222841 write "(CWA, MDM, NSP, CPP)". Q1 uses only the type names (Centralized Web Auth, Client Provisioning (Posture), Hot Spot, Native Supplicant Provisioning), which the guide lists. For FIX-sise-course: chapter 52 could follow the 3.5 label.
5. **Access key on the BYOD installation page.** The ISE 3.5 BYOD chapter describes an access key that the user enters in the Network Setup Assistant. Not checked against the release notes (could be patch-only); Q7 leaves it out, and its order does not depend on it.
6. **Q7 SCEP.** "The Network Setup Assistant obtains a certificate from the ISE internal CA" rests on the 3.5 guide (wizard provides the certificate) and on tech note 222841 (the application starts a SCEP flow; ISE 3.3).
7. **Q4 VLAN override.** The 17.15 guide says AAA override applies "policies coming from the AAA or ISE servers"; the VLAN is taken as one of those policies (also the full-access profile of tech note 222841: permit access with the corporate VLAN). Tech note 213920 advises against VLAN changes at the end of CWA; in BYOD the device reconnects with a new EAP-TLS session after the CoA, so Q4 keeps the VLAN.
8. **GUI exhibits** (Q5 native supplicant profile, Q9 rule table, Q10 authorization profile) are simplified renderings with field names from the ISE 3.5 guide, like the mock exhibits; no command-output exhibit was written. The Q10 WLC1 configuration uses only commands seen in tech note 213920 and the 9800 17.15 guide.
