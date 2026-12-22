# QZ-cbrfir-33-post-incident-actions — quiz, CBRFIR chapter 33 (2026-12-22)

10 questions, all on 3.4.1: single 5 (01, 02, 03, 04, 06), multi 3 (05, 08, 10), dragdrop 1 (07), ordering 1 (09). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. The correct answer is the longest option in 1 of the 5 single questions (06, by three characters).

## Sources read

- NIST SP 800-61 Rev. 2 (3.2 to 3.4), SP 800-61 Rev. 3 (ID.IM, RS.AN, RS.MI, RC.RP), SP 800-92 (clocks, web proxies), SP 800-37 Rev. 2 (task A-5, acceptance of risk). WebFetch could not summarize these PDFs: the text comes from the files it saved.
- Microsoft Learn, "Command line process auditing" and event 4624.
- CISA, #StopRansomware Guide (WebFetch summary, not checked in the raw page).

## Differences from the mock-exam questions of 3.4.1

- 05: event 4688 exists with an empty command line, and access to the log must be limited. `pia-4688-no-events` is the opposite case (setting enabled, auditing missing).
- 06: detection and declaration worked, but containment covered the host and not the account. `pia-detection-gap` points to detection, `pia-approval-delay` to a late approval.
- 08: content missing from flow records, unknown clock offset, rule missing. `pia-log-gaps` tests retention and forwarding, which are not correct answers here. The third gap (event received, no rule) is close to one target of `pia-gap-match`.
- 03: approval step for critical assets only. `pia-approval-delay` recommends the reverse, a delegation agreed in advance.

## Choices and doubts

- 02 and 10: that the test closes an action is the rule of the chapter. SP 800-37 Rev. 2 supports it (task A-5: reassess remediated controls), as it supports the acceptance of risk by a person with the authority. It is written for US federal systems.
- 07: the four criteria (traceable, right level, proportionate, verifiable) are those of the chapter, not a NIST list. The defects are described in full in the items.
- 09: the reference covers MFA, limits on Remote Desktop and local administrator passwords. The points of action of the outbound filter and of the volume alert are deduced from the timeline.
- 05: the exhibit shows a condensed record with documented field names, not a screen copy. All timelines, registers and findings are invented.
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md`.

## Mock-exam questions

No error found in the 19 questions of objective 3.4.1.

## Chapter to complete / correct

No error found in `33-post-incident-actions`; the intervals of its timeline were recalculated and are right. Additions proposed:

- `33-post-incident-actions`, section `lifecycle`, table cell "Lessons shared as soon as they are identified, not kept until recovery ends": add that Rev. 3 keeps the lessons learned meeting, when recovery is concluding, especially after a major incident (ID.IM-03, note N3). Without this, a reader may think that the meeting has disappeared. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `33-post-incident-actions`, section `visibility-gaps`, sentence "a group policy setting, "Include command line in process creation events", must be enabled": add that it applies only when Audit Process Creation is enabled (also reported by Q-cbrfir-3b). Source: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/component-updates/command-line-process-auditing
- `33-post-incident-actions`, section `visibility-gaps`, row "Server and firewall times differ by several minutes", "NTP on all sources; log in UTC": add that UTC alone doesn't correct a wrong clock (helps question 08). Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf
- `33-post-incident-actions`, section `prioritize-verify`, sentence "Rev. 2 lists three factors: possible **prosecution**, the organization's **data retention** policy and the **cost** of storage.": add that Rev. 3 keeps these factors (RS.AN-07, recommendation R1). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `33-post-incident-actions`, section `choose-action`, to add as a row: "The host was isolated, but the attacker continued with the same account from another computer" → "Add the account to the containment step: disable it when the host is isolated" (helps question 06). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MI-01 for containment; RS.MI-02 names the disabling of breached accounts)
