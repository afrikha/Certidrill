# FIX-clhct-course-5: correction pass, CLHCT chapters 51 to 53 and 61 to 64 with their quizzes (2026-12-23)

8 files changed: the seven chapters and one quiz. The 70 quiz questions of these chapters were read again; no answer key is wrong. Section markers, ids, objectives, types, difficulty and `status: draft` are unchanged. No bank question had to change.

Checks: `check-cert.ts clhct` 0 problem; `check-quiz.ts clhct` 31 files, 0 problem, 0 warning; `content:validate --cert clhct` 0 problem, 0 warning.

`WX/` = `https://help.webex.com/en-us/article/`; `PA` = `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` (August 2025); `PAPER` = `https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf` (December 2022).

## Changed files

Corrections:

- `53-interworking-dial-plans.en.md`: the caller ID sent by a location without a routing prefix is no longer stated (PA contradicts itself); the chapter says that the prefix must be set. A route list counts only if it uses the trunk of the call. The table of the classes has a new column, "Number of a dial plan" (refused for an External caller). PA, sections on trunk calls and caller ID, tables 5 and 6
- `64-hybrid-data-security.en.md`: ports 443 and 22 toward the nodes, inside the data center, are for administrative purposes (the chapter gave 443 only, for "the clients"); the ISO stays mounted in the standard configuration only. The line on the explicit proxy is split into HTTP and HTTPS. WX/n5hs5mg
- `61-administration-endpoint-security.yaml` (quiz), question 3: the company name was one of Microsoft's placeholder names, forbidden by BRIEF-CISCO rule 4. Replaced by an invented name; the question is otherwise the same.

Additions on which a bank or quiz question relies:

- `51-cloud-connected-uc.en.md`: deletion of a cluster group (WX/nzt6c0b); three mappings, definition of mismatched users, nested groups, later change of the agreement (WX/14611x); peak utilization of a trunk, unused phones (WX/ntm7wvk)
- `52-control-hub-hybrid-migration.en.md`: group as filter of the synchronization, group synchronized before the assignment, no assignment at organization level (WX/q0pgpb); port location by location (WX/nqojzwt); licence of the route lists, and the disagreement between the two Cisco documents (WX/x3f0tm, PA)
- `53-interworking-dial-plans.en.md`: hidden number and `P-Asserted-Identity`, domain patterns, features that use the dial plans, selective services, called numbers of the PSTN in +E.164, two on-premises systems (PA); older translation pattern, two number formats (WX/nqijxlv, WX/nqojzwt); effect of a longer maximum for unknown extensions (WX/n0xb944)
- `61-administration-endpoint-security.en.md`: origin `web.webex.com` (WX/2j42yk); refresh token and automatic extension (WX/d2xpgm); lock *Optional* by default, shared device (WX/7y056e); priority device, location, organization, and roles *Audit* and *RoomControl* (WX/pyfxdf); CA of the server, activation and restart, network after a factory reset (WX/n959q76)
- `62-meeting-security-compliance.en.md`: account required by phone (WX/ov50hy); a default meeting type doesn't bind the host (WX/nsj2xpfb); primary lines for encrypted calls (WX/5h5d8ab); spaces under a legal hold (WX/nvxjt52); final state, organization webhook, files only (https://developer.webex.com/compliance/docs/webex-real-time-file-dlp-basics); files scanned for malware (WX/yr6g4bb)
- `63-security-realms.en.md`: the email address also gives the KMS, column "Can run at the customer's site", the component that gets the key decrypts (PAPER); states of a customer main key, reactivation before a rotation (WX/yih9oo); requests of cloud agents (WX/n5hs5mg)
- `64-hybrid-data-security.en.md`: RSA certificate and no SHA-1, no migration between database types, address of the Setup Tool, database host name, syslog with TLS, lowercase node name, unmounted ISO, labels of the requesters, order of the main key rotation, cloud agents, other hypervisor, return of the first data center, alert on the standby nodes. WX/n5hs5mg

## How the sources were read

The 20 help.webex.com pages cited above were fetched again (`curl`, 200) and compared by script with the copies of the batches: no difference in the text of the articles. PA: one WebFetch, alone in its message; the tool gave no text but saved the PDF, read with `pdftotext`, identical to the earlier copy. The PAPER and the DLP page were not fetched again: the copies saved the same day were used.

## Not confirmed / left as is

- **Caller ID without a routing prefix (53)**: +E.164 number in the text of PA, extension alone in the note of table 6. Nothing depends on it.
- **Change of the groups in Directory Service (51)**: WX/14611x says that a change isn't propagated and that the cluster must be provisioned again, but also that nothing can be modified "except for the group settings". The chapter follows the first passage, which describes this exact case, like the bank question.
- **Route lists (52)**: PA reserves them for Dedicated Instance, WX/x3f0tm opens them to any on-premises system. The chapter says it in one sentence.
- **Local decryption by a program (63)**: only the principle is stated (the component that gets the key decrypts). No SDK is named, as FIX-clhct-bank-security asks.
- **Existing content after the rotation of a customer main key**: the page contradicts itself. The new table only defines the states.
- Quiz questions that rest on a combination of facts (51-07, 52-06, 52-10, 61-07, 63-09, 64-10): the stem or the exhibit already gives the deciding rule. Not changed.
- Figures of the quizzes recomputed (51-10, 52-09, 61-10, 62-10): correct.
- `factory/profiles/clhct.md`: no outdated trap found for these chapters.
- `course.yaml`: `references` is empty for the seven chapters. The URLs are in C-clhct-6 and C-clhct-7. Not edited (outside this task).
- Length: the additions bring the chapters to between about 2,230 and 2,480 words, above the guideline of 2,200. Each addition serves a question.

## Priority for the human review

1. Chapter 53, section `class-of-call`: most rules rest on PA alone (new column, hidden number).
2. Chapter 64, section `maintenance`: rotation of the main key, cloud agents and change of hypervisor come from recent additions of the guide (2026).
3. Chapter 63, section `compliance`: the new column rests on the PAPER of December 2022.
4. Chapter 51, section `directory-direction`: change of the groups.

## Access and rules

No git command, no sub-agent, no page saved in the repository. No refusal by a site. No instruction addressed to an AI noticed. The HDS guide prints a registry login and a default password: they appear nowhere here.
