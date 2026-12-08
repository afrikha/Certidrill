# QZ-ccna-cyber-51-management-concepts — end-of-chapter quiz, CCNA Cybersecurity, chapter 51-management-concepts

File: `content/ccna-cyber/quizzes/51-management-concepts.yaml`, 10 questions `ccnacyber-qz-51-01` to `-10`, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 51-management-concepts` → 1 quiz file, 0 problem(s), 0 warning(s). I ran it after writing the file and again after the candidate reread.

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.1.1 | 1 | single | CSF 2.0: Asset Management sits in Identify (not Govern, Protect or Detect) |
| 2 | 5.1.2 | 1 | single | SP 800-128 term for OS, firmware, certificate store and design document tracked separately: configuration item |
| 3 | 5.1.3 | 2 | single | Detect malicious apps, phishing and rogue Wi-Fi on the device, with EMM quarantine: MTD (not MAM, VPN or enterprise store) |
| 4 | 5.1.4 | 2 | single | Only installing the patch/update removes the flaw and keeps the feature (vs disabling the feature, isolating, uninstalling) |
| 5 | 5.1.5 | 2 | single | Local library invisible to scans without credentials: authenticated scan (vs pentest, external scan, passive monitoring) |
| 6 | 5.1.1 | 3 | dragdrop (4 targets, 6 items, no reuse) | Missing ID.AM outcome per incident: supplier SaaS → 04, restoration order → 05, card number locations → 07, returned laptops not wiped → 08; distractors 01 and 02 |
| 7 | 5.1.3 | 3 | dragdrop (reuse) | COPE devices: tablet left in a hotel → remote lock; reissue → full wipe (not enterprise wipe); stolen phone kept offline → wipe after failed attempts (native remote wipe needs network); sideloading → restrict app stores |
| 8 | 5.1.2 | 3 | ordering (5 of 7) | SP 800-128 change control after recording: analyze security impact → test → CCB approves → implement → verify |
| 9 | 5.1.4 | 3 | multi (2 of 5) | Emergency mitigation replaced by emergency patching + verification on supported gateways; end-of-life gateways under the unpatchable-assets scenario |
| 10 | 5.1.5 | 3 | multi (2 of 5, fixed order) | Register audit: patching counts as Mitigate and is closed after a verified rescan; acceptance needs an owner and a review date; installed but not rescanned, accepted without a review date, and "decommissioned" but still detected are not valid closures |

I read the 15 mock-exam questions of 5.1.1–5.1.5 (`ccnacyber-5a-am-*`, `-cm-*`, `-mdm-*`, `-patch-*`, `-vm-*`) first. None of their decisions is repeated with the same answer. They test the data-flow map (ID.AM-03), the limits of discovery methods, the software/library inventory, the definition of a baseline, drift as an IOC, the order of the SecCM phases, MAM with an enterprise wipe for contractors, blocking rooted devices and auto-lock, a pending native wipe, emergency mitigation before a fix exists, a pending restart, validating a patch, monitoring the risk response, KEV-based prioritization, and the four risk responses matched to examples. The quiz uses other outcomes (ID.AM-04/05/07/08), other EMM capabilities (remote lock, reissue wipe, failed-attempt wipe, sideloading, MTD), the steps inside change control, scenario transitions (mitigation → patch, end-of-life), authenticated scanning and closure evidence.

Formats in positions 6–10: dragdrop ×2, ordering, multi ×2. No scoring NOTE. Exhibits are generic, fictional records (incident review, policy requirements, advisory timeline, vulnerability register): no real product, command or tool output.

Settled points applied: no CVSS, SP 800-61, password-length, PSI or ATT&CK content. No answer depends on a version difference.

## Sources fetched (2026-12-08, each PDF once, text extracted locally)

- NIST CSWP 29, CSF 2.0: the six Functions and their descriptions, Table 1 categories (ID.AM under Identify, GV.SC under Govern), ID.AM-01 to ID.AM-08 wording.
- NIST SP 800-128: definitions of CM, CI and baseline configuration (2.3.7), the nine steps of configuration change control in 3.3.2 (request, record, determine whether control applies, analyze security impact, test, approve by CCB, implement with documentation update, verify, close out), and security impact analysis in 3.3.3.
- NIST SP 800-124 Rev. 2: EMM/UEM; general policy enforcement; authentication (remote lock when lost or left unlocked, wipe after failed attempts); data protection (wipe before reissuing); MAM without enrollment; MTD (on-device, works without network, EMM quarantine); full vs enterprise wipe; native wipe needs the device on and connected.
- NIST SP 800-40 Rev. 4: the four risk responses, and installing a patch/update/upgrade as the only response that eliminates vulnerabilities without removing functionality; life cycle (prepare includes acquiring a replacement for a legacy asset; verify = installed and taken effect; for avoidance, verify the assets were decommissioned); the four scenarios; replacing emergency mitigations with permanent fixes (3.5.3); unpatchable assets (3.5.4); authenticated scanning needed for software inventories; unauthenticated scans underreport.

## Doubts and points for review

1. **The chapter's Avoid row is incomplete (chapter not edited).** SP 800-40 Rev. 4 lists three examples of Avoid: uninstalling the software, decommissioning the asset, and "disabling computing capabilities in assets that can function without them". It also lists "disabling a vulnerable feature" under Mitigate. The chapter's table gives only the first two Avoid examples. No quiz item depends on telling "disable" apart between the two responses; I dropped a planned distractor that did.
2. **Q10, the owner and review date of an accepted risk.** The chapter says accepted risks are documented with an owner and a review date. SP 800-40 Rev. 4 does not state that rule. The stem therefore states it as the university's own procedure, so the answer does not rest on NIST.
3. **Q7 R3.** Wiping after a set number of failed attempts is enforced on the device, which is why it works offline. SP 800-124 Rev. 2 lists the capability, and says that native remote wipe needs power and a network connection. It does not say in so many words that the failed-attempt wipe works offline. The stem states that the EMM uses the native wipe.
4. **Q7 R2.** "Wipe the device before reissuing it" is SP 800-124 Rev. 2 wording that the chapter does not quote. The answer follows from the chapter's definitions: a full wipe for corporate-owned devices, and an enterprise wipe that removes only enterprise data. The stem says the devices are COPE, so the previous user may have personal data on them.
5. **Q8.** The chapter gives the order of change control in one sentence (identified, proposed, reviewed, analyzed for security impact, tested and approved before implementation) but does not list the "verify" step after implementation. Verification comes from SP 800-128 3.3.2 step viii. The item also relies on testing happening before CCB approval, which the chapter's wording supports.
6. **Q9.** Calling the re-patching "emergency patching on an accelerated schedule" follows SP 800-40 Rev. 4 3.3 and 3.5.2: the flaw is exploited in the wild. The guide also mentions deploying first to a few canary assets even in an emergency. The chapter does not cover canary assets, and no option depends on them.
