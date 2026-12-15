# QZ-sise-53-byod-certificates-lifecycle — end-of-chapter quiz (SISE, English only)

Date: 2026-12-15. Written for Cisco ISE 3.5.

## Result

- File: `content/sise/quizzes/53-byod-certificates-lifecycle.yaml`, ids `sise-qz-53-01` to `sise-qz-53-10`, all `status: draft`.
- Objectives: 5.3.1 x6 (Q1, Q3, Q4, Q6, Q7, Q8), 5.4.1 x4 (Q2, Q5, Q9, Q10).
- Types: single 4 (Q1, Q2, Q3, Q5), multi 3 (Q6, Q7, Q9), dragdrop 2 (Q4, Q10), ordering 1 (Q8). Positions 6-10: multi, multi, ordering, multi, dragdrop.
- Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- `npx tsx factory/check-quiz.ts sise 53-byod-certificates-lifecycle` → 0 problem(s), 0 warning(s) (run twice, before and after the candidate reread).

## Mock-exam overlap avoided

All 50 mock questions of 5.3.1 and 5.4.1 (`content/sise/questions/byod/sise-5b-*`) were read first. The quiz tests other decisions: default Valid Period (mock tests a longer validity via an external CA); a single, non-duplicable Blocked List portal; the certificate authentication profile attribute when the SAN holds the GUID (mock tests the template SAN); template fields matched to requirements; the global device limit (default 5, any portal); EST failure causes; the hierarchy and ECC after ISE becomes a subordinate CA (mock tests the procedure order and the external-CA ECC limit); re-export and re-import of the CA keys after a root chain regeneration; Lost + Blocked List group rule rather than BYODRegistration No (deleted devices also get No); first-match evaluation with the Blocked List rule placed below the onboarding rule.

## Sources and how they were read

- ISE 3.5 Administrator Guide chapters BYOD, Basic Setup, Segmentation, Asset Visibility (and Secure Access for a check), downloaded in full from www.cisco.com with curl and converted to text; WebFetch returned the BYOD page and tech note 217161 but truncates Basic Setup before the CA service sections (calls with offset 160000 and 200000 still stopped in the Trusted Certificates section). Every fact used from Basic Setup was read on the full downloaded page.
- Tech note 217161 (Understand ISE Internal Certificate Authority Services), fetched with WebFetch.
- No command-output exhibit was written. The two exhibits (Q9, Q10) are authorization policy renderings (rule, conditions, profile), with condition names seen in the guide (`Wireless_802.1X`, `EAP-TLS`, `EAP-MSCHAPv2`, `BYOD_is_Registered`).

## Doubts and unverified points

1. **Q3 distractor names.** The guide confirms `Subject - Common Name` (Basic Setup, MAC randomization and CAP steps) and `Subject Alternative Name - Other Name` (CAC section) as certificate authentication profile attributes. `Subject Alternative Name` and `Subject Alternative Name - DNS` are taken from the certificate attribute list of the Segmentation chapter; no page shows the full CAP drop-down for 3.5. They are wrong answers either way (the SAN holds MAC and GUID), but a reviewer may want to confirm the exact drop-down labels.
2. **Q9 and reinstatement.** The guide says a found device can be reinstated in My Devices and regain access without registering again, and that a reinstated stolen device returns to Not Registered. It does not say which endpoint identity group or BYODRegistration value a reinstated lost device gets; Q9's policy grants access on EAP-TLS without `BYOD_is_Registered`, so the answer does not depend on it. The stem says the phone is not connected, because the guide does not say whether marking a device Lost sends a CoA.
3. **Q8.** Regeneration of the root CA is required after a domain or host name change; the guide lists "Replace the entire Cisco ISE CA root chain" among the cases that require backing up and restoring the CA certificates and keys, which Q8 uses for the re-export. The guide's root CA regeneration buttons (Regenerate Root CA For All Nodes / For Secondary Node(s)) are not named, because the pipeline log records a contradiction with tech note 217161.
4. **Q10 deletion.** No question relies on whether deleting a device in My Devices revokes its certificate (the chapter says unchanged; the guide is silent, and its status paragraph has an ambiguous sentence about "deleting or revoking a certificate"). Q10's deleted phone uses PEAP, not its certificate.
5. **Blocked List profile name.** Not used (the guide gives `Blackhole_Wireless_Access` and `Block_Wireless_Access`); Q10 uses a custom profile `Blocked_Redirect` defined in the stem.

## Chapter points for FIX-sise-course (chapter 53, not edited)

- "Administrators can issue MDM actions from Context Visibility > Endpoints": the 3.5 Basic Setup chapter (new endpoint listing) says "The MDM Actions option is no longer supported in the enhanced endpoint listing table", while the Secure Access chapter still documents MDM Actions (Full Wipe, Corporate Wipe, PIN Lock) under Work Centers > Network Access > Identities > Endpoints. The chapter sentence should be reworded; no quiz question uses it.
- The same new endpoint listing offers "Revoke certificate" under More actions; the chapter only gives the Issued Certificates path (fine, but could mention it).
- The BYOD chapter's portal section says the secondary MnT becomes primary automatically (already logged as a contradiction); not used.
