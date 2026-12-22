# QZ-cbrfir-17-virtual-cloud-evidence: quiz of chapter 17 (objective 1.7.1)

10 questions: 7 single, 1 multi (6), 1 ordering (7), 1 dragdrop (9). Difficulty 1, 1, 2, 2, 2, then 3. The correct answer is the longest option in 0 of 7 single questions.
Check: `npx tsx factory/check-quiz.ts cbrfir 17-virtual-cloud-evidence`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 15 questions `cbrfir-1c-*` on 1.7.1 and the cloud questions `cbrfir-2b-log-*` were read first. Nearest pairs, with the difference:

- 07 and `cloud-snapshot-default-key` / `cloud-snapshot-lock-mode`: here the key is already a customer managed key and the lock mode is given; the question is the order (share, copy, lock, use).
- 09 and `cloud-object-reads-not-logged` / `log-object-reads`: the missing S3 data events are one of five elements.

## Doubts

- vSphere files (06): `techdocs.broadcom.com` is not an accepted host. The exhibit gives the role of each file; the reference is NIST SP 800-125 (a snapshot records differences and does not include later changes). The role of `.vmsd` rests on the chapter.
- 08: the `validate-logs` output is composed from the messages and layout of the AWS page; paths and object names are invented and shortened, and each result is on two lines.
- 10: the event table is condensed by hand. The AWS page describes `SharedSnapshotCopyInitiated`, but not the identity fields of the event. That the copy survives the deletion of the original is deduced from "Copy an Amazon EBS snapshot" (a copy has its own ID, and AWS advises a copy as protection if the owner revokes access). That it does not cross the interface of the instance is deduced from ATT&CK T1537 and from the definition of flow logs.
- 07: no AWS page read says whether a snapshot shared by another account can be locked by the recipient. The question does not depend on it: the stem requires a copy owned by the forensic account.
- When to revoke credentials is not tested, as the pipeline notes ask.

## Chapter to complete / correct

No contradiction between the chapter and the quiz. All points are in `17-virtual-cloud-evidence`.

- Section `cloud-snapshots`, sentence "in **compliance** mode, after the optional cooling-off period, nobody can unlock it or shorten it before it expires." Add that the lock does not protect the encryption key: the KMS key of a locked snapshot can still be deleted, which makes the evidence unreadable (https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-considerations.html).
- Section `cloud-snapshots`, sentence "Protect the copy: move or share it to a **separate account or subscription** reserved for the security team, and make it immutable." Add that the forensic account should copy the shared snapshot with its own key, because the owner can withdraw access to the original key (https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html).
- Section `cloud-logs`, sentence "Flow logs summarize network traffic, one record per flow and interval:". Add the theft of data by snapshot sharing, which flow logs do not show: `ModifySnapshotAttribute`, then `SharedSnapshotCopyInitiated` or `SharedSnapshotVolumeCreated` in CloudTrail (https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html and https://attack.mitre.org/techniques/T1537/). Question 10 explains the event in its stem.
- Section `cloud-logs`, sentence "It lets you show that a log file was not changed or deleted after delivery, which supports the chain of custody." Add how to read the results: a hash mismatch means a change after delivery, and an invalid digest signature means that nothing can be asserted about the log files it references (https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-cli.html).
- Section `cloud-snapshots`, sentence "To share it with a forensic account, the key must be a customer managed key and must be shared too." Confirmed as incomplete, as Q-cbrfir-1c reported: a customer managed key can now be associated with an existing snapshot (https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html).
