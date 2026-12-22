# Q-cbrcor-3d — questions for 3.5.1 and 3.6.1 (2026-12-22)

58 questions in `content/cbrcor/questions/processes/`: `ep-*` 3.5.1 (28), `ia-*` 3.6.1 (30).

- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: easy 14, medium 30, hard 14. Exhibits: 26 (45 %, above the "about a third" of the task: both objectives ask to read evidence).
- Correct positions of the single questions: a 9, b 11, c 11, d 11. The correct answer is the longest option in 13 of 42, ties included (3 of them are ties of all the options).
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3d-`: 0 problem(s).

## Sources

- Every reference URL was opened with WebFetch. For the NIST publications, the page opened is the csrc.nist.gov landing page; the facts were read in the PDF text (SP 800-53, 800-61 Rev. 3, 800-83, 800-86, 800-101, 800-124, 800-150, IR 8228). The Secure Endpoint User Guide and the STIX 2.1 standard were read as text, because WebFetch could not show the useful part.
- Titles of the ATT&CK, Microsoft, NIST, Sigma and man7 pages were compared with the `<title>` of each page.
- `www.cisco.com/c/en/us/products/security/what-is-endpoint-detection-response-edr.html` answers 404: not used.

## Doubts

- **IOC / IOA**: the Cisco page also lists "behavioral" IOCs (repeated failed logins, privilege escalation). The questions therefore avoid failed logons as an IOA, and either give the definitions in the stem or oppose a known value to an action in progress. The only borderline case is `ia-push-fatigue`, where the question is the action, not the class.
- Judgment, not quoted from a source: `ep-pump-in-use`, `ep-camera-filter`, `ep-agent-silent`, `ep-containment-match`, `ia-police-server`, `ia-related-hosts`, `ia-stable-value`, `ia-behavior-to-ioc`. The stems give the facts that decide.
- `ep-isolated-silent` rests on one product (Microsoft Defender for Endpoint: full tunnel and isolation). The stem states the behavior, without the product name.
- `ep-notification-access`: the exhibit says Android 13, because more recent versions may hide one-time codes from some apps (not verified).
- Exhibits are condensed layouts with invented values. The commands were not run. The deletion of shadow copies appears only as log lines, from the ATT&CK page and the Windows syntax.
- Written at the same time as the other batches: `ia-hidden-in-dns` uses an exhibit close to `3e-dl-dns-channel`, and `ia-extend-rule` a Sigma rule like `3e-ioc-sigma-event`, with other decisions.

## Chapter to complete / correct

Chapter `36-endpoint-investigations`:

- Section `laptop`, sentence "It works on any network, for Windows, macOS and Linux connectors, and it is reversible." To complete: behind a full VPN tunnel, an isolated device can lose the contact with the cloud service of its agent; a split tunnel for this traffic is prepared in advance. Source: https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts
- Section `laptop`, to add: logon type 11 (CachedInteractive) contacts no domain controller, so the central logs show nothing. Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624
- Section `laptop`, sentence "with Microsoft Intune, export the BitLocker key before you retire or delete the device": add the local administrator credentials. Source: https://learn.microsoft.com/en-us/intune/device-management/actions/retire
- Section `desktop`, to add (tested by the batch): the Logon ID links event 4688 to the session of event 4624, whose type and source address show how it was opened (types 2, 3, 7, 10); on Linux, `/proc/PID/exe` still gives access to a program deleted from the disk while it runs (https://man7.org/linux/man-pages/man5/proc_pid_exe.5.html); on macOS, a launch agent with `RunAtLoad` and `KeepAlive` starts the program again (https://attack.mitre.org/techniques/T1543/001/).
- Section `scope-close`, to add: all the persistence entries must be removed, including a script that creates the file again. Source: https://csrc.nist.gov/pubs/sp/800/61/r3/final (RS.MI-02)

Chapter `35-attack-sequences-iocs-ioas`, section `classify`, to add:

- Check a backup for indicators of compromise before its use, and choose one that is older than the earliest evidence. Source: https://csrc.nist.gov/pubs/sp/800/61/r3/final (RC.RP-03)
- Retention: a search without result covers only the period that the logs still contain (inference).
- A legitimate tool used by the attacker gives a rule on the context (host, account), not a block on its hash (inference); a repeated MFA request that ends with an approval: https://attack.mitre.org/techniques/T1621/
- A Cisco nuance to mention: its page also classes some behaviors as "behavioral" IOCs. Source: https://www.cisco.com/site/us/en/learn/topics/security/what-are-indicators-of-compromise-ioc.html
