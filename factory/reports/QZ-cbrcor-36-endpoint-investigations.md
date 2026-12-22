# QZ-cbrcor-36-endpoint-investigations: quiz of chapter 36 (objective 3.5.1)

10 questions: 5 single (1-4, 10), 2 multi (5, 7), 2 dragdrop (6, 9), 1 ordering (8). Difficulty 1, 1, 2, 2, 2, then 3. All on 3.5.1, the only objective of the chapter. The correct answer is the longest option in 0 of 5 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 36-endpoint-investigations`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 28 questions `cbrcor-3d-ep-*` were read first. Nearest pairs, with the difference:

- 03 and `ep-laptop-away`: here the period (event time or arrival time) decides with the source.
- 05 and `ep-phone-leaver`: here the owner refuses, and the question is what the company may do.
- 06 and `ep-encrypting-now`, `ep-volatile-order`, `ep-before-retire`: here five states are compared, and the way to stop the computer (power or normal shutdown) is new.
- 07 and `ep-notification-access`: here the exposure is calculated for each password.
- 08 and `ep-recorder-again`: here the order of the repair, not the choice of the plan.
- 09 and `ep-camera-scope`: here the devices are classified from the records, not the sources chosen.
- 10 and `ep-pid-connection`: here the process IDs are reused, and the origin of the file is asked.

## Sources read

- NIST SP 800-86 (5.2.1.3, 5.2.2), SP 800-83 Rev. 1 (4.2.2, 4.3), SP 800-61 Rev. 3 (RS.AN-08): landing pages with WebFetch, facts in the text of the PDF. IR 8228 and SP 800-124 Rev. 2: landing pages, PDF text searched by keyword only.
- Microsoft event 4688; ATT&CK T1453 and T1417.001; Cisco "Troubleshoot MAC Address Flap Notification Error"; Splunk "Event indexing delay". All opened with WebFetch.

## Doubts

- 04: the Cisco page describes the method (MAC address table on each switch, then CDP) but has no sample output. The outputs of the exhibit are extracts written from the usual IOS XE layout, not run on a device; columns were removed from `show cdp neighbors`.
- 05: the policy is in the stem, because the answer depends on it. It isn't legal advice.
- 06, 08, 09: deductions from the exhibits, supported by the general advice of the NIST publications. The four statuses of 09 are defined in the stem and come from no standard. The constraints of the controller in 08 (firmware, reset) are invented.
- 07: the stem states what the accessibility service can read. Android can limit it for some password fields: not verified, not tested.
- 10: the Microsoft page of event 4689 (end of a process) answers 404 at the two addresses tried. The exhibit shows "end" without the event number. The reuse of process IDs follows from the page of event 4688, which calls the ID unique for an **active** process.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.

## Chapter to complete / correct

No contradiction between the chapter `36-endpoint-investigations` and the quiz. Proposed additions:

- Section `desktop`, sentence "`0x1a2c` is 6700 in decimal, so if the process hasn't been restarted, it is the one connected to 198.51.100.61.": add "A process ID is unique only while the process is active: compare the start and end times before you link two events, also for the creator process ID." Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688 (tested in question 10)
- Section `desktop`, table row "Graceful shutdown": complete with the choice that SP 800-86 gives: generally the best method when open files could be corrupted, unless swap or temporary files matter or malware could react to the shutdown. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (5.2.2; tested in question 6)
- Section `scope-close`, table row "Alert on a device missing from the inventory | Locate it by switch port or access point, then identify the owner": add the path (ARP table of the gateway, MAC address table, CDP or LLDP neighbor, then the next switch). Source: https://www.cisco.com/c/en/us/support/docs/ip/syslog/221140-troubleshoot-mac-address-flap-notificati.html (tested in question 4)
- The additions proposed for this chapter in `factory/reports/Q-cbrcor-3d.md` remain valid.
