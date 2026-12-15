# QZ-dccor-33-nfs-iscsi — report

Quiz `content/dccor/quizzes/33-nfs-iscsi.yaml`: 10 questions (`dccor-qz-33-01` to `-10`), objective 3.2.1, English only, all `status: draft`. Types: single 7, ordering 1, dragdrop 1, multi 1 (positions 6–10: ordering, dragdrop, single, single, multi). Difficulty 1,1,2,2,2,3,3,3,3,3. `npx tsx factory/check-quiz.ts dccor 33-nfs-iscsi`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources fetched (2026-12-15)

- RFC 7143 (iSCSI), RFC 7530 (NFSv4), RFC 1813 and RFC 8881 (read for context, not cited): rfc-editor.org. Their HTML pages have no `<title>` element; the reference titles reuse the form already in the bank ("RFC 7143: …").
- Cisco UCS Manager Server Management Using the CLI, Release 6.0, Server Boot Configuration (iSCSI boot process, guidelines, IPv4/IPv6 limits, initiator IQN rules).
- Cisco MDS 9000 Interfaces Configuration Guide 9.x, Configuring Interface Buffers (BB_credits, R_RDY, delivery without frame drops).
- Cisco MDS 9000 Fabric Configuration Guide 9.x, Managing FLOGI, Name Server, FDMI, and RSCN Databases (name server database per VSAN).

## Doubts and unverified points

- Q2 explanations describe PFC (pauses one Ethernet traffic class) and ECN (marks IP packets) from the chapter 45 material and general standards knowledge; no page was fetched for them in this task. The correct answer (BB_credits) rests on the fetched MDS page.
- Q4: no Cisco page states in so many words that an iSCSI array masks LUNs "per IQN". The answer rests on the chapter, on RFC 7143 (the iSCSI name identifies and is used to manage iSCSI resources) and on the UCS guide (array-side LUN masking is an iSCSI boot prerequisite).
- Q10 uses "port WWN per HBA port" from chapter 31; not refetched here.
- The UCS 6.0 guide says IPv6 iSCSI boot is supported "on Cisco UCS M6 servers" only; whether M7/M8 servers are covered is unclear. Q9 uses only M5 and M6 servers, so its answer does not depend on it.
- The UCS 6.0 CLI guide's iSCSI vNIC example names the vNIC `iSCSI1` in the commands but `scsivnic1` in the text (not used).

## Overlap with the mock exam (checked against the 56 questions of 3.2.1)

- Q8 (CHAP secrets under 96 random bits → IPsec) is near `dccor-3b-chap-same-secret` and `dccor-3b-iscsi-encryption`, but it tests a different rule: the secrets already differ per direction, and the trigger is the 96-bit rule, not a compliance requirement or a shared secret.
- Q9 (mixed M5 Legacy / M6 UEFI fleet, IPv6 iSCSI boot) shares facts with `dccor-3b-ucs-ipv6-auto-target` and `dccor-3b-multi-ucs-iscsi-boot-reqs` (iSNS and DHCP vendor options unsupported), used here only as distractors; the decision is which servers can boot over IPv6.
- Q5 (NFSv4 forbids UDP) appears only as a wrong option (f) of `dccor-3b-multi-nfsv4-changes`.
- Q3 (SendTargets with only a portal address) is the counterpart of `dccor-3b-isns-discovery-domains` (iSNS for a large environment), with a different answer.
- Quiz 25 (Q7) already tests the IQN pool and IP pool of UCS iSCSI boot; this quiz does not repeat them.

## Chapter and bank

No error found in chapter 33 for the facts used. Nothing found wrong in the 3.2.1 bank questions read (stems and answers only).
