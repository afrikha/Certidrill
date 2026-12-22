# Q-sncf-2b — 49 questions, domain `configuration` (300-710 SNCF v1.2)

| Objective | Count | Types |
| --- | --- | --- |
| 2.2.3 identity | 12 | 9 single, 1 multi, 1 dragdrop, 1 ordering |
| 2.2.4 network analysis policy | 10 | 8 single, 2 multi |
| 2.3.1 network discovery | 9 | 6 single, 2 multi, 1 dragdrop |
| 2.3.2 application detectors | 9 | 7 single, 1 multi, 1 ordering |
| 2.3.3 correlation | 9 | 6 single, 2 multi, 1 dragdrop |

Difficulty 12 / 25 / 12. 16 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems.

## Sources

- www.cisco.com read with WebFetch. No refusal; one 404 (a guessed address of the binder inspector page, right one found in the table of contents). WebFetch returns a summary by a small model, not the page text.
- Read in full text, from copies downloaded by earlier tasks: 10.x chapters on remediations, ISE/ISE-PIC and application detection.
- Titles of the Snort 3 guide pages: read for "Advanced settings for network analysis policies"; the four others follow the same pattern (topic, chapter, book) and were not read one by one.

## Doubts for the reviewer

1. `nap-rule-needs-disabled-inspector`: the behaviour (the inspector is used but still shown as disabled) comes from the overview page of the Snort 3 guide, through WebFetch. Not tested on a device.
2. `id-everyone-unknown-checks`, `id-portal-redirect-wrong-address`: the symptoms are documented, the scenarios are mine.
3. `id-user-control-steps`: the order is the one of the Cisco procedure "Configure ISE/ISE-PIC for user control using a realm". The interface may accept some steps in another order; the stem says that no realm exists yet.
4. `corr-allow-list-first-evaluation`: "initial evaluation creates no event" is documented; the counts in the exhibit are invented.
5. `corr-connection-tracker-base-events`: the page names the events that do *not* accept a tracker (malware, traffic profile change, VPN troubleshooting); the two correct answers are deduced from this list.
6. `disc-netflow-missing-data`: Cisco says that NetFlow hosts have limited information and that the operating system must come from host input. "No vulnerability mapping" is the wording of chapter 26.
7. Exhibits are summaries in our own layout (rules, events, host profile, overrides), not screens. The only command output is `nslookup` on a Windows client.

Avoided on purpose: discovery and Fastpath/Trust, order of decryption/identity/network analysis, authoritative status of the passive identity agent, EVE, menu paths, host profile qualification with traffic profile changes (see below).

## Chapter to complete

- **24**: only users who belong to at least one group are downloaded; an Active Directory Global Catalog can't be a realm directory (not used in the questions).
- **25**: a new instance of a multiton inspector needs a matching binder rule, or the upload fails; `Replace` deletes all existing overrides, `Merge` keeps them and gives priority to the file (used in `nap-second-http-instance` and `nap-upload-replace-result`; the chapter only names the two options); VLAN conditions of network analysis rules apply only to inline sets.
- **26**: the SSL Host pattern is compared with the server name of the Client Hello (used in `app-tls-without-decryption`); creating a user-defined application also restarts Snort immediately; checksums of a capture must be fixed before a detector test.
- **27, to check**: the chapter says that a host profile qualification is unavailable for malware events only. The summary of the 10.x page also lists traffic profile changes and the detection of a new IP host.
