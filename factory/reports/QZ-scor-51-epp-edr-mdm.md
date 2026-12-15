# QZ-scor-51-epp-edr-mdm — quiz report (2026-12-15)

File: `content/scor/quizzes/51-epp-edr-mdm.yaml`, 10 questions (5.1.1 ×5: 01, 03, 07, 08, 09; 5.2.1 ×5: 02, 04, 05, 06, 10). Types: 6 single, 2 multi (06, 08), 1 dragdrop (07), 1 ordering (09). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Check: `npx tsx factory/check-quiz.ts scor 51-epp-edr-mdm` → 0 problem(s), 0 warning(s), before and after the reread. `content:validate --cert scor` shows no problem for this file (the only problems are missing quizzes of chapters 54 and 61-64, written by other agents).

## Sources fetched (2026-12-15)

- Cisco Secure Endpoint User Guide (PDF, docs.amp.cisco.com, © 2026), downloaded and read as text: SPERO, ETHOS (not supported by Windows connector 8.6.0 and later), TETRA, Orbital (Advantage or higher), Host Firewall (Advantage and Premier), endpoint isolation, Simple Custom Detections (future and retrospective quarantine), Blocked and Allowed Applications lists, Device and File Trajectory, Low Prevalence Executables, File Analysis (30 to 60 minutes), scheduled scans (optional, Retrospective review for 7 days).
- Cisco pages "EDR explained: Detect & contain endpoint threats [vs. EPP]", "Endpoint security: EPP + EDR to stop device threats [Overview]", "Cisco Secure Endpoint (Formerly AMP for Endpoints)" (packages: one-click isolation under Essentials, Talos Threat Hunting under Premier).
- Cisco ISE 3.3 admin guide, Secure Access chapter (MDM/UEM definition, use cases, attribute table, process flow, five-minute availability check, MDM actions, authorization rules).
- Meraki: Systems Manager Quick-Start, Security Policies in Systems Manager, Selective Wipe and Device Quarantine, MDM Commands, Enrolling Devices, Configuring Sentry Policies.
- NIST CSWP 29 (CSF 2.0): ID.AM-01, ID.AM-02, ID.RA-01.

## Mock-exam overlap

The 48 mock questions on 5.1.1 and 5.2.1 were read first. Decisions they already test were avoided (EPP/EDR definitions, antivirus alone, XDR, managed EDR, IOC, ATT&CK, file trajectory scope, isolation behavior, retrospection, ISE MDM flow order, polling default, jailbreak rule fix, corporate wipe, ADE, Android modes, selective wipe, auto-quarantine, Sentry enrollment, inventory correlation by device, CSF category). Points to check:

- Q10 uses the fact behind `scor-5a-policy-not-enforced` (scope to the Compliant tag) and the attribute behind `scor-5a-ise-jailbreak-rule`. The decision is different: it combines app scoping and ISE on a non-Meraki wireless network, and its traps are the Violating tag, Sentry without Meraki equipment, and auto-quarantine.
- Q06 is on the same chapter idea as `scor-5a-unmanaged-asset` (inventory blind spots), but it asks about vulnerability-scan coverage, not which device to investigate. A first draft that reused the same exhibit layout and traps was dropped.

## Doubts and unverified facts

- **Essentials and isolation (Q08).** Only the Cisco product page says that Essentials includes one-click isolation of an infected host. The user guide gives no package restriction for isolation. The chapter does not say which package includes isolation, so a learner has to infer it from the chapter, which names only Orbital and Host Firewall as package-dependent. FIX-course ch51 could add one sentence: "Endpoint isolation is part of Essentials."
- **Orbital wording (Q07).** The guide says only that Orbital "allows you to query endpoints for detailed information". The task and the explanation keep to that wording and do not describe what Orbital queries return.
- **MDM polling.** Q-scor-6a logged a contradiction about units, so no answer depends on the polling interval. Q10 says only that ISE polls and issues a CoA.
- **Passcode as a Systems Manager security-policy trait.** No fetched Meraki page confirms it (the Quick-Start names location, root/jailbreak, cellular data limits and app lists), so Q10 uses jailbreak status. FIX-course ch51: the "Compliance policies" row ("passcode, encryption, OS version") should be sourced.
- **ISE default MDM attribute values** (for example JailBrokenStatus defaults to Unbroken and DeviceRegisterStatus to UnRegistered when the MDM server sends no value) are not in the chapter and are not tested.

## Chapter points (for FIX-scor-course part 3)

- The manual enrollment URL is wrong: the chapter says m.meraki.com, but the current "Enrolling Devices" page uses enroll.meraki.com with the network ID (Q-scor-5a already noted this). The "fully automated / partially automated / manual" labels were not found on any fetched Meraki page.
- Full Wipe from ISE: the 3.3 guide says that, "depending on the MDM vendor", it either removes the corporate apps or resets the device to factory settings. The chapter lists Full Wipe without this caveat.
- Useful additions, not tested here: Simple Custom Detections and Blocked Applications take effect only after the cache TTL of the file expires (clean 7 days, unknown and malicious 1 hour); TETRA must not be enabled next to another antivirus product; Orbital cannot be enabled while an endpoint is isolated; File Analysis takes about 30 to 60 minutes (the chapter says only "minutes").
- The chapter cites the CIS Controls, but `lib/vendors.ts` does not accept www.cisecurity.org `/controls/` pages (already logged), so no quiz question uses them.
