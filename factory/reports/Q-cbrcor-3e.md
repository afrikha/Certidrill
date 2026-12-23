# Q-cbrcor-3e — questions for 3.7.1 and 3.8.1 (2026-12-22)

56 questions in `content/cbrcor/questions/processes/`: `ioc-*` 3.7.1 (28), `dl-*` 3.8.1 (28).

- Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: easy 14, medium 28, hard 14. Exhibits: 24 (43 %, above the third suggested by the task).
- Correct positions of the single questions: a 9, b 9, c 13, d 10. The correct answer is the longest option (ties included) in 7 of 41.
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3e-`: 0 problem(s). `content:validate` with the same prefix: 0 problem, 0 warning.

## Checked by execution

- STIX patterns of the exhibits: accepted by the OASIS validator (`stix2-patterns`).
- `ioc-name-pattern`: the four regular expressions tested on the six file names. `ioc-yara-file`: the condition tested on four generated harmless files (only file 4 matches).
- The Sigma fragments were not converted by a tool.

## Sources

- Every reference URL was opened with WebFetch, most of them through its summary and not word for word, except the STIX 2.1 specification: read in the text of the same page already downloaded for another task. For NIST SP 800-83, 800-111, 800-150 and 1800-29, the page opened is the csrc.nist.gov landing page, and the facts were read in the PDF texts already downloaded for other tasks. For SP 800-86, only the landing page and a keyword search of the text.
- No page of www.cisco.com is cited: one guessed address of a Secure Network Analytics guide answered 404. The batch is product-neutral for Cisco.
- `owasp.org/API-Security/` now redirects to `api-security.owasp.org`, not an accepted host: the OWASP cheat sheet on insecure direct object references is cited instead.

## Doubts

- "Complex indicator" isn't defined by Cisco: no question asks for the term.
- Synthesis, not quoted from a standard: the order of the steps in `ioc-order-build` and `dl-order-finished` (the stem gives the dependencies), the four levels in `dl-dd-levels` (defined in the stem), the first actions in `dl-honest-mistake`, `dl-planned-transfer` and `dl-in-progress`.
- Invented or condensed exhibits: sandbox extracts, timelines, flow tables, mailbox audit log, CloudTrail summaries. `dl-s3-full-read` keeps the documented field order, with fields removed as its title says.
- `dl-snapshot-shared`: AWS documents the event `SharedSnapshotCopyInitiated`. That withdrawing the permission doesn't recover a finished copy is a deduction.
- `dl-encrypted-tape` cites SP 800-111, written for end user devices: the reasoning on the key applies to a tape by analogy.
- Close subjects in other batches, with another decision: `cbrcor-1e-ops-data-events` (setting to change) and `dl-public-no-log` (conclusion to write); `cbrcor-3a-ic-acct-persistence` (what to check) and `dl-forwarding-period` (period of the loss).

## Chapter to complete / correct

Chapter `38-data-loss-investigations`:

- Section `cloud-storage`, after "ATT&CK describes this as Transfer Data to Cloud Account.", to add: CloudTrail records `SharedSnapshotCopyInitiated` and `SharedSnapshotVolumeCreated` when another account copies or uses a shared snapshot. Source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html
- Section `cloud-storage`, after "If the requester had been a known identity, the question would be different: is the credential stolen?", to add: a presigned URL shows the identity that signed it, not the person who used it (`AuthenticationMethod` = `QueryString`, with `X-Amz-Expires`). Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- Section `sources-per-vector`, row "Email and SaaS", to add: a forwarding rule continues after a password reset, so the period of the loss runs until the rule is deleted. Source: https://attack.mitre.org/techniques/T1114/003/
- Section `database-server`, tip "An attacker can also split the transfer into small parts", to add: a server without internet access can still send data through the DNS resolver. Source: https://attack.mitre.org/techniques/T1048/003/

Chapter `37-sandbox-iocs`:

- Section `complex-indicators`, row "Count", to add: in STIX, `REPEATS n TIMES` applies only to the expression just before it. Source: https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html (9.5.1)
- Section `correlation-rule`, to add: in Sigma, a list of values is an OR, and the modifier `all` turns it into an AND. Source: https://sigmahq.io/docs/basics/modifiers.html
