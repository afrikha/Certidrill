# Report Q-sdsi-3c

50 questions in `content/sdsi/questions/risk/`, prefix `sdsi-3c-`: 3.3.1 (34), 3.4.1 (16). Types: 37 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 13 easy, 25 medium, 12 hard. 24 questions have an exhibit. The correct answer is the longest option (ties included) in 7 of the 37 `single` questions.
Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3c-` → `0 problem(s)`.

## Sources read on 2026-12-22 and 23

Downloaded with `curl` and searched for the points used, not read in full:

- NIST SP 800-61 Rev. 3, 800-184, 800-209, 800-63B-4, 800-53 Rev. 5, 800-81 Rev. 3, 800-82 Rev. 3, 800-92, 800-190 (PDF); the CSRC pages are cited. For SP 800-115, only the CSRC page was opened.
- CAPEC: About, Glossary, Use Cases, ATT&CK Comparison, New to CAPEC, and the entries cited (version 3.9). ATT&CK: the mitigations of the techniques cited. CWE: New to CWE (title and address checked).
- OWASP cheat sheets (File Upload, Third Party Javascript Management, Denial of Service, Transaction Authorization, Mobile Application Security); RFC 5358 and 8252.
- AWS (instance metadata, S3 Block Public Access, organization trail) and Microsoft Learn (SMB signing, group managed service accounts).

No page of `www.cisco.com` was needed or fetched. No site refused access.

## Doubts

1. **`acquired-company-trust`**: ATT&CK only says to keep trusts to a minimum. Replacing the trust by federation is a design judgment. The stem says that both applications accept federated logins, and the explanation names the remaining risk.
2. **`one-door-to-three-zones`, `gateway-attacked-before-login`, `hosts-opened-by-directory`, `update-with-valid-signature`**: design judgments, based on least privilege and segmentation. The deciding facts are in the stem or the exhibit.
3. **`login-passed-to-file-server`**: Microsoft Learn says that SMB signing prevents relay attacks. The question concerns the file servers only, not other services that accept the same login.
4. **`metadata-credentials-stolen`**: the stem speaks of a simple request passed on by the application. The session-oriented version doesn't stop an attacker who controls the method and the headers of the request.
5. **`audit-trail-stopped-first`**: rests on the organization trail of AWS, cited; the stem names no provider.
6. **`mitigation-that-fits`, `condition-to-remove`, `one-of-several-weaknesses`**: the exhibits paraphrase or shorten the CAPEC entries. The first says that the internal services use HTTPS, which rules out M4.
7. **`first-pattern-to-treat`**: the typical severities are those of the entries in version 3.9; the losses are invented.
8. **`from-facts-to-tested-change`**: the order follows from the conditions of the stem. No standard gives these five steps.

Priority for the review: `acquired-company-trust`, `metadata-credentials-stolen`, `from-facts-to-tested-change`.

## Overlaps checked

Compared with the stems of `sdsi-1a-` to `sdsi-2d-`, `sdsi-3a-`, `sdsi-3b-`, `sdsi-3d-`, `sdsi-3e-` and `sdsi-4*` present at the end of the task. Two questions were replaced because `sdsi-3b-flood-hits-staff-too` and `sdsi-3b-lockout-as-weapon` treat the same subject. Near neighbors, with another decision:

- `update-with-valid-signature` (rights and outbound flow) and `sdsi-3b-signed-but-harmful-update` (installation in stages);
- `second-attack-without-volume` (cost of a request, 12,000 addresses) and `sdsi-2a-expensive-search-page` (rule of a web application firewall);
- `all-copies-infected` (schedule of the copies) and `sdsi-3a-which-backup` (choice of a copy);
- `attacker-registers-first` (registration of a factor) and the MFA questions of `sdsi-1a-id-`.

## Chapter to complete / correct

No error found. Points tested and absent from the chapters, which could be added:

- Chapter 33, section `incident-to-change`, after "Beware of the \"bigger product\" answer.": registration of a second factor with the password alone (https://attack.mitre.org/techniques/T1098/005/); approval by two people for a deployment tool (https://attack.mitre.org/techniques/T1072/); service account guessed from a ticket (https://attack.mitre.org/techniques/T1558/003/); open resolver used against others (https://www.rfc-editor.org/rfc/rfc5358.html); script of a third party on a sensitive page (https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html).
- Chapter 33, section `restore-trust`, after "so the most recent copy isn't always the cleanest.": keep some copies longer than an intrusion can stay hidden (https://csrc.nist.gov/pubs/sp/800/209/final), and back up system-level information, not only data (SP 800-53, CP-9, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final).
- Chapter 33, section `verify-the-change`: alert when a source of records becomes silent (https://csrc.nist.gov/pubs/sp/800/92/final, 5.5).
- Chapter 34, section `capec-in-lifecycle`, after "Turn lessons into preventive guidance": search for the same weakness in the other applications (https://capec.mitre.org/about/use_cases.html, UC-3).
