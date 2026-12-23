# FIX-cbrcor-bank-processes, second half: batches 3d, 3e and 3f

175 files reviewed, 72 changed: 4 questions with a new decision, 1 with a corrected exhibit, 67 with reference titles only. Ids, objectives, types, difficulty and status are unchanged. All questions stay in draft.

Check: `npm run -s content:validate -- --cert cbrcor`: 0 problem(s), 0 warning(s). Correct answer strictly longest in singles: 7 of 42 (3d), 2 of 41 (3e), 11 of 45 (3f), by 7 characters at most.

## Content changes

- `cbrcor-3d-ia-stable-value`: rewritten, same decision as `3e-ioc-three-runs` (choose the value common to all the samples). New decision: an indicator copied in defanged form (`[.]`, `hxxps`) finds nothing in the logs; search for the real value. https://docs.xdr.security.cisco.com/Content/pivot-menu.htm (defanged form), https://www.rfc-editor.org/rfc/rfc9424.html (search in logged DNS queries)
- `cbrcor-3e-dl-api-root-cause`: rewritten, same decision as `2d-app-invoice-owner` (check the owner of each object). New decision: the server returns more fields than the screen shows. https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/
- `cbrcor-3e-dl-dns-channel`: rewritten, same decision as `2f-pc-dns-long-names` (data inside DNS names). New decision: how much data the names carried (8,400 names x 32 hexadecimal characters = 134,400 bytes), so which archive could have left completely. https://attack.mitre.org/techniques/T1048/003/
- `cbrcor-3e-dl-staged-isolated`: rewritten, same decision as `3e-dl-blocked-upload` (check the exits that aren't covered). New decision: establish the content of an encrypted archive from the files that the archive tool read. https://attack.mitre.org/techniques/T1560/001/
- `cbrcor-3f-tri-break-the-chain`: flaw C printed 8.6 with "reads old backups". A flaw that needs full rights and only affects confidentiality can't reach 8.6 (6.9 for `AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N`, 8.2 with `SC:H`). The result is now "controls the backups", and 8.6 matches `AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N`. Answer unchanged. https://www.first.org/cvss/v4.0/specification-document

## Ids that no longer describe their question

- `cbrcor-3d-ia-stable-value`: now about a defanged indicator.
- `cbrcor-3e-dl-api-root-cause`, `cbrcor-3e-dl-dns-channel` and `cbrcor-3e-dl-staged-isolated` still describe their subject.

## What was checked

- **CVSS**: recalculated with two libraries, the Python package `cvss` 3.6 and the npm package `@pandatix/js-cvss` 0.4.4. They agree with each other and with every score printed next to a vector: `mit-file-type-block` 8.4; `tri-automatable-same-score` 8.7 and 8.7; `tri-availability-first` 8.7, 8.7, 6.9, 6.9; `tri-condition-at-present` 9.2; `tri-isolation-disproved` 8.7, and 9.3 without `MAV:A`; `tri-subsequent-systems` 7.9; `tri-test-data-requirements` 9.3, and 8.9 with `CR:L/IR:L/AR:L`. `tri-read-remote-vector` shows partial vectors without a score. The batches contain no CVSS v3.1 vector. The import paths of the npm package had to be patched in the scratch copy to load it in Node; its calculation code wasn't touched. The scores printed without a vector were only compared with what their description allows. The vectors tried for `tri-break-the-chain` were run with the Python package only.
- **Other calculations**, redone by hand: dates of `tri-first-due-date`, sums of `tri-expected-exploitations`, average of `tri-finding-without-cve`, hexadecimal process IDs, retention and backup dates, forwarding period.
- **Duplicates**: the 175 questions were compared with the whole bank and the quizzes with a word similarity tool, then by reading the closest pairs.
- **Password spraying and credential stuffing**: neither term appears in the three batches.
- **References**: all the web pages cited were requested. They answered, except the seven Microsoft pages of the Windows security audit (404) and www.cisa.gov, which refuses curl (403). SSVC, BOD 26-04, the ransomware guide and the KEV catalog were therefore read with WebFetch. The SSVC guide (PDF) was downloaded and its decision table read. The Secure Endpoint User Guide (PDF) wasn't downloaded again.
- **Claims read in the source**: SSVC decisions and the four rows of the CISA table (rows 23, 24, 29 and 35); EPSS precedence of known exploitation, product with CVSS and expected number; `E:A` in CVSS v4.0; Sigma correlations; STIX `valid_until`; the EBS events; Intune Retire; Defender isolation behind a full VPN tunnel; OWASP virtual patching and TLS; the statements attributed to SP 800-40, 800-61, 800-83, 800-86, 800-101, 800-124, 1800-29 and IR 8228. No error found.
- **www.cisco.com**: the IOC page and "Configure IP Access Lists", one WebFetch per message. Both support their questions.

## Reference titles only

Titles set to the live page title, without the site suffix of CSRC and Microsoft Learn, as in the first half.

- `cbrcor-3d-ep-agent-silent`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `cbrcor-3d-ep-asleep-laptop`: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3d-ep-badge-reader-source`: https://csrc.nist.gov/pubs/ir/8228/final
- `cbrcor-3d-ep-camera-filter`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `cbrcor-3d-ep-camera-scope`: https://csrc.nist.gov/pubs/sp/800/61/r3/final ; https://csrc.nist.gov/pubs/ir/8228/final
- `cbrcor-3d-ep-containment-match`: https://csrc.nist.gov/pubs/sp/800/83/r1/final ; https://csrc.nist.gov/pubs/sp/800/124/r2/final
- `cbrcor-3d-ep-deleted-program`: https://man7.org/linux/man-pages/man5/proc_pid_exe.5.html ; https://man7.org/linux/man-pages/man8/ss.8.html
- `cbrcor-3d-ep-encrypting-now`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `cbrcor-3d-ep-laptop-away`: https://csrc.nist.gov/pubs/sp/800/61/r3/final ; https://csrc.nist.gov/pubs/sp/800/86/final
- `cbrcor-3d-ep-mac-returns`: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3d-ep-notification-access`: https://csrc.nist.gov/pubs/sp/800/124/r2/final
- `cbrcor-3d-ep-phone-leaver`: https://csrc.nist.gov/pubs/sp/800/124/r2/final
- `cbrcor-3d-ep-phone-unlocked`: https://csrc.nist.gov/pubs/sp/800/101/r1/final
- `cbrcor-3d-ep-pump-in-use`: https://csrc.nist.gov/pubs/sp/800/83/r1/final ; https://csrc.nist.gov/pubs/ir/8228/final
- `cbrcor-3d-ep-radio-methods`: https://csrc.nist.gov/pubs/sp/800/101/r1/final
- `cbrcor-3d-ep-rebuild-criteria`: https://csrc.nist.gov/pubs/sp/800/83/r1/final
- `cbrcor-3d-ep-recorder-again`: https://csrc.nist.gov/pubs/sp/800/61/r3/final ; https://csrc.nist.gov/pubs/ir/8228/final
- `cbrcor-3d-ep-rooted-phone`: https://csrc.nist.gov/pubs/sp/800/124/r2/final
- `cbrcor-3d-ep-volatile-order`: https://csrc.nist.gov/pubs/sp/800/86/final
- `cbrcor-3d-ep-wipe-pending`: https://csrc.nist.gov/pubs/sp/800/124/r2/final
- `cbrcor-3d-ia-before-block`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-behavior-to-ioc`: https://csrc.nist.gov/pubs/sp/800/61/r3/final ; https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-blocked-scan`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-clean-backup`: https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3d-ia-decoy-account`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-3d-ia-direction`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-dual-use-tool`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-list-only-limits`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-need-method`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-police-server`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-related-hosts`: https://csrc.nist.gov/pubs/sp/800/61/r3/final ; https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-renamed-copy`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-shared-address`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-short-retention`: https://csrc.nist.gov/pubs/sp/800/150/final ; https://csrc.nist.gov/pubs/sp/800/86/final
- `cbrcor-3d-ia-tasks-with-values`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3d-ia-values-to-extract`: https://csrc.nist.gov/pubs/sp/800/150/final
- `cbrcor-3e-ioc-dd-where`: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `cbrcor-3e-ioc-domain-only`: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `cbrcor-3e-ioc-full-path`: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `cbrcor-3e-ioc-missing-event`: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `cbrcor-3f-mit-admin-subnet-only`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-camera-factory-password`: https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration
- `cbrcor-3f-mit-compare-measures`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-corrected-image-not-deployed`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-exception-record`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-file-type-block`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-incompatible-major-version`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-ipv6-path-open`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-local-flaw-terminal-server`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-match-correction`: https://csrc.nist.gov/pubs/sp/800/40/r4/final ; https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration
- `cbrcor-3f-mit-match-interim`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-nobody-to-patch`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-permitted-host-remains`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-prevent-exploitation-three`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-second-copy`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-service-account-rights`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-update-in-audit-mode`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-mit-waf-not-on-path`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-device-not-in-inventory`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-finding-is-incident`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-finding-without-cve`: https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration
- `cbrcor-3f-tri-ips-protection-claim`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-method-order`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-no-score-yet`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-one-upgrade`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-product-absent`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-3f-tri-server-soon-public`: https://csrc.nist.gov/pubs/sp/800/40/r4/final

## In doubt / not confirmed

- Microsoft pages of the Windows security audit (events 1102, 4624, 4663, 4688, 4698, Audit File System, Audit Removable Storage): still 404 on 2026-12-22. The references and their titles are left as they are, and the claims that rest on them were not checked again. If the pages don't return, 11 questions need another source.
- `cbrcor-3d-ep-notification-access`: the behavior is limited to Android 13 by the exhibit. The reason given in `Q-cbrcor-3d.md` (recent versions hide some codes) wasn't verified.
- `cbrcor-3d-ep-hotel-laptop`: the Secure Endpoint User Guide was only searched in a copy already on disk, whose text extraction is poor. The Microsoft page supports the point.
- `cbrcor-3e-dl-snapshot-shared`: that withdrawing the permission doesn't recover a copy is a deduction, not an AWS statement.
- `cbrcor-3e-dl-dns-channel`: the exhibit and the encoding are invented; the source supports encoded data in DNS names, and the volume is arithmetic.
- `cbrcor-3e-dl-staged-isolated`: that file events name the files read is general practice; the source covers the archive with a password, not this method.
- `www.first.org`: the official online calculator wasn't run.
- Close pairs kept, because the decision or the direction is different: `3d-ep-session-origin` / `1b-pe-logon-source`; `3d-ep-empty-command-line` / `2f-dr-empty-command-line` (the closest pair); `3d-ep-hotel-laptop` / `2b-seg-laptops-everywhere`; `3d-ia-behavior-to-ioc` / `1d-wf-order-scope-loop`; `3d-ia-clean-backup` / `1d-wf-backup-choice`; `3d-ia-tasks-with-values` / `2c-tip-look-back`; `3d-ia-push-fatigue` / `2f-tt-push-requests`; `3d-ia-generated-names` / `2a-ai-dga-features`; `3d-ia-stable-value` / `2d-si-zero-results`; `3e-ioc-contains-all` / `2f-dr-list-or-all`; `3e-ioc-valid-until` / `2c-tip-no-end-date`; `3e-dl-api-root-cause` / `2d-app-empty-search`; `3e-dl-dns-channel` / `3e-dl-archive-flow`; `3e-dl-shortest-retention` / `2d-dm-keep-for-case`; `3e-dl-lost-laptop` / `2e-wf-lost-laptop`; `3e-dl-public-no-log` / `1e-ops-data-events`; `3e-dl-db-first-query` / `2e-ue-service-account`; `3e-dl-in-progress` / `3d-ep-encrypting-now`; `3f-mit-rule-log-only` / `3f-mit-virtual-patch-order`; `3f-mit-corrected-image-not-deployed` / `2b-pat-installed-not-running`; `3f-mit-exception-record` / `2c-dso-exception-scope`; `3f-mit-admin-subnet-only` / `2b-pat-plant-until-april`; `3f-tri-product-absent` / `2b-pat-scan-without-login`; `3f-tri-threshold-for-capacity` / `2c-ati-threshold-capacity`; `3f-tri-two-can-wait` and `3f-tri-kev-against-epss` / `2b-pat-exposed-kev-first`; `3f-tri-finding-is-incident` / `2b-pat-already-exploited`; `3f-tri-break-the-chain` / `1c-three-linked-findings`.
- Outside this task: `ccnacyber-3d-url-defanged` cites RFC 3986, which doesn't describe defanging. The Cisco XDR page above does.

## Chapter to complete / correct

Points tested by the new questions and absent from the chapters:

- `35-attack-sequences-iocs-ioas`, section `classify`, after "Check the context, the date and the process.": add "Reports often write indicators in a defanged form: `[.]` for a dot, `hxxp` for `http`. Restore the real value before you search, or the logs return nothing." (https://docs.xdr.security.cisco.com/Content/pivot-menu.htm)
- `38-data-loss-investigations`, section `application`, after "the lasting correction is the authorization check in the application.": add "Compare the screen with the answer of the server too: fields that the screen hides, but the server sends, are exposed." (https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/)
- Same chapter, section `database-server`, after "A server without internet access can still send data inside DNS names, through the company's resolver.": add "Count the names and the characters of data in each: in hexadecimal, two characters carry one byte." (https://attack.mitre.org/techniques/T1048/003/; the count is arithmetic)
- Same chapter, section `conclude`, table row "Archive created, no outbound transfer, host isolated in time", column "Next step": add "If the archive is encrypted, list the files that the archive tool read". (https://attack.mitre.org/techniques/T1560/001/ for the encrypted archive; the method is a deduction)

No contradiction found between the 175 questions and chapters 35 to 39.
