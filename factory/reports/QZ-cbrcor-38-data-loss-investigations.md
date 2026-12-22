# QZ-cbrcor-38-data-loss-investigations — quiz, CBRCOR chapter 38 (2026-12-22)

10 questions: single 6 (01 to 05, 07), multi 2 (06, 09), ordering 1 (08), dragdrop 1 (10). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objective: 3.8.1 in all. The correct answer is the longest option in none of the 6 single questions.

## Sources read

- WebFetch, full text: Amazon S3 "Logging requests with server access logging", "Amazon S3 CloudTrail events", "HeadObject"; "CopyObject" in part (not cited).
- WebFetch, summary or extracts only: ATT&CK T1052.001, T1213.006, T1537, T1567.002; OWASP cheat sheets (IDOR, Logging); Cisco "Configuring Flexible NetFlow" (Catalyst 9300, 17.15.x); landing pages of NIST SP 800-86, 800-111 and 1800-29.
- The PDF of SP 1800-29 was not readable with WebFetch. Its scenarios (lost laptop, privilege misuse) and passages of SP 800-86 and SP 800-111 were read in text extracted by earlier tasks.

## Differences from the mock-exam questions of 3.8.1

- 01: person behind a service account. `dl-db-first-query` chooses the query.
- 02: what one flow record establishes. `dl-archive-flow` chooses a flow.
- 03: number of downloads and best-effort log. `dl-s3-full-read` reads the fields, `dl-public-no-log` has no log.
- 04: tenant of an approved synchronization client. `cbrcor-2d-cl-personal-tenant` (2.14.4) asks for a preventive control.
- 05: search for other users of the flaw. `dl-api-root-cause` asks for the correction, `dl-api-scope` for the figure of one account.
- 06: hash against file name. `dl-usb-direction` tests read or write.
- 07: laptop lost with an open session. `dl-lost-laptop` lists the facts to collect.
- 08: forward trace by search keys. `dl-order-finished` orders the steps of a finished case.
- 09: download, metadata, copy to another account, copy inside the account. `dl-snapshot-shared` uses a shared snapshot.
- 10: findings crossed with the state of the logs. `dl-dd-levels` has one direct finding per level.

## Doubts

- 07: SP 800-111 says that full disk encryption protects a computer that is not booted, and no longer protects it once it is booted. This passage was read in text extracted from the PDF by an earlier task; WebFetch opened only the landing page.
- 08: no standard fixes this order. The search keys of the exhibit decide.
- 10: the four conclusions are defined in the stem; they are a synthesis of the chapter, not a standard.
- 09: the exhibit summarizes data events. The real layout of a CloudTrail record is different.
- All hosts, users, hashes, sizes and events are invented.

## Mock-exam questions

- **Microsoft event pages.** On 2026-12-22, WebFetch answered 404 for `https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4663` and for `.../auditing/audit-removable-storage`. The older address `https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4663` also answered 404. A search still lists the first address, so the failure may be temporary. This quiz cites neither page. Mock-exam questions of 3.8.1 that cite one or both: `cbrcor-3e-dl-usb-direction`, `-usb-and-paper`, `-no-sacl`, `-timeline-supports`, `-dd-closest-source`. Recheck before publication.
- No error noticed in the content of the 28 questions of 3.8.1.

## Chapter to complete / correct

Chapter `38-data-loss-investigations`. No sentence was found to be wrong. Additions that help the quiz:

- Section `cloud-storage`, after "a request can be missing.", to add: the number of downloads in this log is a minimum ("at least"). Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerLogs.html
- Section `cloud-storage`, after "ATT&CK describes this as Transfer Data to Cloud Account.", to add: a `HeadObject` request returns only the metadata of an object, while a copy to a bucket of another account is a loss without any download. Sources: https://docs.aws.amazon.com/AmazonS3/latest/API/API_HeadObject.html and https://attack.mitre.org/techniques/T1537/
- Section `endpoint`, after "compare with the original file (size, hash if the EDR kept it)", to add: search the hash of the confidential file among all the files written, because a copy can have another name. A different hash doesn't exclude an extract. Source: https://csrc.nist.gov/pubs/sp/800/86/final
- Section `investigation-steps`, row "Lost or stolen device", "was the disk encrypted", to add: and was the computer on, with an open session? Disk encryption doesn't protect a session that is open, and the session also reaches the cloud files. Source: https://csrc.nist.gov/pubs/sp/800/111/final (section on full disk encryption of the PDF)
- Section `application`, after "because another account could do the same", to add: search all the accounts since the flaw appeared. Source: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
