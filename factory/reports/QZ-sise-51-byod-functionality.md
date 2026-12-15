# QZ-sise-51-byod-functionality — end-of-chapter quiz, SISE chapter 51

Date: 2026-12-15. Written for Cisco ISE 3.5. File: `content/sise/quizzes/51-byod-functionality.yaml` (10 questions, English only, all draft).

Check: `npx tsx factory/check-quiz.ts sise 51-byod-functionality` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Contents

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.1.2 | 1 | single | Meaning of DeviceRegistrationStatus Pending |
| 2 | 5.1.1 | 1 | single | Amazon Kindle excluded from native supplicant provisioning (iPod supported) |
| 3 | 5.1.3 | 2 | single | Purpose of the access key (browser/NSA session binding) vs MAC_in_SAN and certificates |
| 4 | 5.1.1 | 2 | single | Single SSID chosen from requirements (one 802.1X WLAN, iOS reconnects automatically) |
| 5 | 5.1.3 | 2 | single | Wizard configures only interfaces active at provisioning time (wired profile already present) |
| 6 | 5.1.2 | 3 | dragdrop | Who does what: NAD redirect, PSN signs certificate and sends CoA, NSA generates config (PAN and MnT as traps) |
| 7 | 5.1.1 | 3 | multi | Device limit counts devices regardless of portal: delete one or raise the global limit |
| 8 | 5.1.3 | 3 | ordering | Dual SSID Android flow (MAB, credentialed Guest portal, Google Play NSA + access key, CoA, EAP-TLS) |
| 9 | 5.1.1 | 3 | single | Hiding the SSID: Android 11 required and iOS "Enable if target network is hidden" checked |
| 10 | 5.1.2 | 3 | multi | Policy exhibit: Pending still has BYODRegistration Yes; Lost sets No; Android 10 new profile breaks MAC_in_SAN |

Formats in positions 6–10: dragdrop, multi (x2), ordering. Mock-exam questions of 5.1.1–5.1.3 (27 `sise-5a-uc/comp/flow-*`) and the 5.2–5.4 byod bank were read first; no scenario, decision-with-answer or wording reused (Q7, Q9 and Q10 combine facts that mock questions test one at a time, with a different answer).

## Sources (fetched 2026-12-15)

WebFetch truncates the ISE 3.5 admin guide chapters (Compliance, Basic Setup, Segmentation beyond 100,000 characters); the full HTML of the same URLs was downloaded from www.cisco.com and read in text form. Pages: ISE 3.5 Administrator Guide BYOD, Segmentation, Compliance, Basic Setup (CA service); ISE 3.5 Installation Guide, Policy Service node ports; tech note 222841 (single and dual SSID BYOD, ISE 3.3 with Catalyst 9800).

## Doubts and unverified points

1. **Q9, Android 11.** The guide says "upgrade to Android 11 or enable the Broadcast SSID option"; the question states the phones are upgraded to Android 11 and does not assume anything about later releases.
2. **Q9, iOS hidden check box.** The guide's field description says to check it if the target network is hidden, and the BYOD flow text says to check it only when the network really is hidden. The answer follows both; no page says what happens to iOS devices on a hidden network when it is left unchecked, so the explanation of option b stays at "must be checked".
3. **Q10, Pending vs BYODRegistration.** The guide defines both Pending and BYODRegistration Yes as "has been through BYOD flow and is registered"; the answer infers that a Pending device already has BYODRegistration Yes (consistent with chapter 51, which says BYODRegistration is Yes at the EAP-TLS reconnection). Check on review.
4. **Q6, CoA sender.** That the PSN handling the session sends the CoA rests on the PSN ports page ("RADIUS Change of Authorization (CoA) send: UDP port 1700") and the chapter; no BYOD page names the sending node explicitly. Endpoint certificate signing by the PSN Endpoint Sub CA: Basic Setup (PSNs are subordinate CAs) and the SCEP log of tech note 222841.
5. **Q8, dual SSID portal.** Tech note 222841 says the open SSID redirects "to the BYOD Portal page", while the ISE guide starts the flow with a credential check; the stem therefore states that the open WLAN redirects to a credentialed Guest portal with the BYOD setting checked, so the order does not depend on that difference.
6. **Chapter 51 / bank remarks (not edited).** Chapter 51 lists Windows 7, 8, Vista and 10 as the guide does (no Windows 11 in the 3.5 list); the quiz avoids Windows versions. The BYOD page states that the secondary MnT becomes primary automatically, one more instance of the MnT contradiction already logged; not used.
