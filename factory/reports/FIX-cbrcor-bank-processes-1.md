# FIX-cbrcor-bank-processes, first half: batches 3a, 3b and 3c

156 files reviewed, 100 changed: 12 questions with a new or changed decision, 6 with a small correction, 82 with reference titles only. Ids, objectives, types, difficulty and status are unchanged. All questions stay in draft.

Check: `npm run -s content:validate -- --cert cbrcor`: questions 0 problem(s), 0 warning(s). Correct answer strictly longest in singles: 6 of 41 (3a), 4 of 37 (3b), 8 of 35 (3c).

## Content changes

- `cbrcor-3a-ic-acct-app-consent`: rewritten, same decision as `2e-na-app-still-reads-mail`. New decision: a phishing message sent from a compromised mailbox to colleagues is not in the log of an internet-facing gateway; use the internal mail records. https://attack.mitre.org/techniques/T1534/
- `cbrcor-3a-ic-acct-mfa-stopped`: rewritten, same decision as `2e-na-mfa-denied`. New decision: a sign-in protocol without MFA support must be blocked. https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication
- `cbrcor-3a-ic-acct-second-priority`: rewritten, same decision as `2e-na-spray-interrupted` (and "password spraying" was used for six attempts on one account). New decision: which other resources the account could open during the intrusion. https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-password-spray
- `cbrcor-3a-ic-common-first-evidence`: three references reduced to two. https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-phishing
- `cbrcor-3a-ic-insider-context`: rewritten, same decision as `2e-ue-peer-comparison`. New decision: compare each record opened with the tickets assigned at that moment (two exhibits). https://attack.mitre.org/techniques/T1213/
- `cbrcor-3a-ic-web-lateral-logon`: reference to event 4624 (page now answers 404) replaced by the logon types page. https://learn.microsoft.com/en-us/windows-server/identity/securing-privileged-access/reference-tools-logon-types
- `cbrcor-3a-ic-web-stuffing-success`: credential stuffing rule of the bank applied: the stem now says that the pairs come from another breach; the question is now the action still missing for the 210 accounts. https://attack.mitre.org/techniques/T1110/004/
- `cbrcor-3a-tm-tree-remaining-paths`: explanation c: path 1 is a sign-in with the clerk's account, not a stolen session; reference titles. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3b-dyn-compare-clean-run`: rewritten, same decision as `3e-ioc-clean-run-noise`. New decision: what an image needs to run a document with macros. https://attack.mitre.org/techniques/T1059/005/
- `cbrcor-3b-ext-lost-segments`: rewritten, same decision as `2f-pc-acked-unseen-next`. New decision: `Content-Encoding: gzip` explains why the exported file is larger than `Content-Length` (tested: 5,636 bytes sent, 14,848 exported, identical to the original file). https://www.rfc-editor.org/rfc/rfc9110.html
- `cbrcor-3b-ext-short-snapshot`: rewritten, same decision as `2f-pc-snaplen-limit`. New decision: a 304 answer carries no content, the copy is in the browser cache (export tested with `tshark` 4.2.2). https://www.rfc-editor.org/rfc/rfc9110.html
- `cbrcor-3b-re-commands-seen`: option a and explanation: "at least twice", because the capture covers only 09:00 to 12:00; reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-re-decompiler-limits`: second reference: Code Analysis replaced by the Decompilers page, whose sample output shows tool-made names (`param_1`, `uVar1`). https://book.rada.re/arch/decompile.html
- `cbrcor-3c-sh-board-sentence`: rewritten, same decision as `2e-db-board-message`. New decision: a standard structured format for indicators that partners import. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sq-camera-group`: rewritten, same decision as `2e-ue-slow-growth`; this also removes the Secure Cloud Analytics data sheet. New decision: a detection that needs 9 days of history says nothing on day 7. https://www.cisco.com/c/dam/en/us/td/docs/security/Analytics/7_5_0_Analytics_Detections_Alerts_Observations_DV_1_0.pdf
- `cbrcor-3c-sq-clock-offset`: rewritten, same decision as `1e-env-multicloud-time` and `3a-ic-common-clock-offset`. New decision: recognize an internal relay in flow records. https://attack.mitre.org/techniques/T1090/001/
- `cbrcor-3c-st-hash-mismatch`: second reference: PE Format replaced by ATT&CK T1036.001, which covers copied signatures. https://attack.mitre.org/techniques/T1036/001/
- `cbrcor-3c-st-import-claim`: rewritten, same decision as `3c-sh-claim-wording`. New decision: default `strings` misses UTF-16 text, `-e l` finds it (output produced on a test program). https://man7.org/linux/man-pages/man1/strings.1.html

## Reference titles only

Titles set to the live page title, without the site suffix of Microsoft Learn and CSRC; for the NIST PDFs, the number and the full title.

- `cbrcor-3a-ic-common-case-branches`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-ic-common-close-ticket`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-ic-insider-order`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-ic-insider-siem-admin`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-ic-insider-who-first`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-ic-web-address-blocked`: reference title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-3a-tm-abuse-valid-workflow`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3a-tm-accept-incomplete`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html ; https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-boundary-same-subnet`: reference title. https://community.owasp.org/Threat_Modeling_Process ; https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3a-tm-change-new-entry`: reference title. https://community.owasp.org/Threat_Modeling ; https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-cloud-wrong-owner`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3a-tm-detection-fields`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3a-tm-false-assumption`: reference title. https://community.owasp.org/Threat_Modeling
- `cbrcor-3a-tm-mitigation-status`: reference title. https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-payment-provider`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3a-tm-repudiation-controls`: reference title. https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-stride-match`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html ; https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-token-elevation`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html ; https://community.owasp.org/Threat_Modeling_Process
- `cbrcor-3a-tm-workshop-first-step`: reference title. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- `cbrcor-3b-dyn-controlled-exit`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-dropped-file`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-dyn-host-side-capture`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-dyn-image-not-reset`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-dyn-lab-with-internet`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-no-contact-with-actor`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-process-to-hunt`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-protected-archive`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-simulated-answer`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-dyn-waits-for-click`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-ext-attachment-in-message`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-ext-capture-after-decryption`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-ext-identify-order`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-ext-match-source`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-ext-no-new-download`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-ext-safe-transfer`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-need-contain-first`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-custom-protocol`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-need-early-exit`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-enough-already`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-match-next-step`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-memory-copy`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-need-missing-library`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-no-decision`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-need-unseen-abilities`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-need-which-sample-first`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf
- `cbrcor-3b-re-contact-interval`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-re-question-for-code`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3b-re-verifiable-note`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3c-sh-claim-wording`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3c-sh-flow-anonymize`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-indicator-list`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-lure-document`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-match-audience`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-mixed-marking`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-repeatable`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3c-sh-share-early`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-tear-line`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-under-investigation`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sh-withdraw-indicator`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-3c-sq-below-forecast`: reference title. https://help.splunk.com/en/splunk-enterprise/spl-search-reference/10.4/search-commands/predict
- `cbrcor-3c-sq-collection-block`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://attack.mitre.org/techniques/T1041/
- `cbrcor-3c-sq-ddos-devices`: reference title. https://attack.mitre.org/techniques/T1498/ ; https://attack.mitre.org/techniques/T1071/
- `cbrcor-3c-sq-facts-inferred`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `cbrcor-3c-sq-first-visible`: reference title. https://attack.mitre.org/techniques/T1071/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `cbrcor-3c-sq-flow-content`: reference title. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `cbrcor-3c-sq-lateral-priorities`: reference title. https://attack.mitre.org/techniques/T1021/001/ ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `cbrcor-3c-sq-link-events`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `cbrcor-3c-sq-match-stage`: reference title. https://attack.mitre.org/techniques/T1046/ ; https://attack.mitre.org/techniques/T1071/
- `cbrcor-3c-sq-migration-story`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf ; https://attack.mitre.org/techniques/T1046/
- `cbrcor-3c-sq-order-detections`: reference title. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `cbrcor-3c-sq-scanner-session`: reference title. https://attack.mitre.org/techniques/T1595/
- `cbrcor-3c-sq-service-account`: reference title. https://attack.mitre.org/techniques/T1110/
- `cbrcor-3c-sq-single-point`: reference title. https://help.splunk.com/en/splunk-enterprise/spl-search-reference/10.4/search-commands/predict
- `cbrcor-3c-sq-smaller-upload`: reference title. https://attack.mitre.org/techniques/T1560/
- `cbrcor-3c-sq-worm-first`: reference title. https://attack.mitre.org/techniques/T1046/
- `cbrcor-3c-st-dll-exports`: reference title. https://yara.readthedocs.io/en/stable/modules/pe.html
- `cbrcor-3c-st-embedded-resource`: reference title. https://attack.mitre.org/techniques/T1027/009/
- `cbrcor-3c-st-match-imports`: reference title. https://attack.mitre.org/techniques/T1055/002/ ; https://attack.mitre.org/techniques/T1056/001/
- `cbrcor-3c-st-packed-hash-sweep`: reference title. https://attack.mitre.org/techniques/T1027/002/
- `cbrcor-3c-st-rule-strings`: reference title. https://yara.readthedocs.io/en/stable/writingrules.html
- `cbrcor-3c-st-triage-order`: reference title. https://attack.mitre.org/techniques/T1027/002/
- `cbrcor-3c-st-unknown-hash`: reference title. https://attack.mitre.org/techniques/T1027/002/

## Doubts of the reports, settled

- `3b-re-decompiler-limits`: the Decompilers page shows names created by the tool; the Variables page shows that names and types can be changed.
- `3b-re-recoverable-key`: the CISA guide confirms that researchers may have found flaws in some variants. The page refused curl and was read with WebFetch.
- `3b-re-single-instance`: the CreateMutexA page and T1480.002 support the code shown.
- `3c-st-hash-mismatch`: T1036.001 confirms that a signature copied from another file fails the validation.
- `3c-st-match-imports`: T1106 lists `URLDownloadToFileA` as a way to download remote resources (https://attack.mitre.org/techniques/T1106/). The `Run` key is on https://attack.mitre.org/techniques/T1547/001/. Not cited in the file, which already has two references.
- `3c-sq-camera-group`: the doubtful data sheet is gone.
- `3b-ext-identify-order`, `3b-re-reading-order`, `3a-ic-insider-order`, `3b-need-which-sample-first`: no standard fixes the order; the stems state the rules. Correct as they are.

## Not confirmed / left as is

- `3c-sq-match-stage`: the mapping of patterns to tactics is a judgment consistent with ATT&CK; the stem excludes legitimate explanations.
- `3c-sq-late-detection`: the processing time of an engine is general knowledge; no value is tested.
- Title of the white paper c11-740605: WebFetch gives "Cisco Security Analytics White Paper - Cisco", the bank uses "Cisco Secure Network Analytics - Cisco Security Analytics White Paper". Not changed, because the HTML title itself could not be seen.
- Titles of the SMA planning page and of the Flexible NetFlow page: same text as the live page, without the bracketed product name and "- Cisco".
- Close pairs kept, because the decision or the source to use is different: `3a-ic-acct-persistence` / `2e-na-before-reenable`; `3a-ic-insider-who-first` / `2e-na-resigned-employee`; `3a-ic-web-address-blocked` / `3e-dl-api-root-cause`; `3a-ic-mal-dns-dhcp-hosts` / `1a-tl-dhcp-host`; `3a-ic-common-close-ticket` / `1d-wf-scope-before-close`; `3b-ext-identify-order` / `2f-pc-order-extract`; `3b-need-contain-first` / `3d-ep-encrypting-now`; `3b-need-no-decision` / `3b-need-enough-already`; `3c-st-unknown-hash` / `2c-ati-no-record`; `3c-st-rule-strings` / `3d-ia-stable-value`; `3c-sq-below-forecast` / `2e-db-lost-log-source`; `3c-sq-flow-content` / `3e-dl-dd-closest-source`; `3c-sq-smaller-upload` / `3e-dl-archive-flow`.
- Outside this task: the 404 page of event 4624 is still cited in `ccna-cyber` and `cbrfir` (questions and quizzes).

## Chapter to complete / correct

Points tested by the new questions and absent from the chapters:

- `32-investigating-common-cases`, section on the compromised account, table row "4. List the actions": add "Include the shared mailboxes and sites that the account could open at that time." (https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-password-spray)
- Same section: add "A sign-in protocol that doesn't support MFA opens the mailbox with the password alone: block it." (https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- Same section: add "A message sent from a compromised mailbox to colleagues may not pass through the internet mail gateway: use the internal mail records." (https://attack.mitre.org/techniques/T1534/)
- Same section: add the difference between password spraying and credential stuffing, whose pairs come from another breach. (https://attack.mitre.org/techniques/T1110/004/)
- `32-investigating-common-cases`, insider misuse, table row "4. Compare | With the person's role, history and colleagues": add "and with the tickets assigned at that moment". (https://attack.mitre.org/techniques/T1213/)
- `33-malware-samples-dynamic-analysis`, table row "Packet capture": "missing packets give a damaged file" should read "missing packets give a damaged file, or no object at all" (tested with `tshark` 4.2.2; https://www.wireshark.org/docs/wsug_html_chunked/ChIOExportSection.html).
- Same chapter, extraction from a capture: add "A 304 answer has no content. With `Content-Encoding: gzip`, `Content-Length` is the compressed size, and the exported file is larger." (https://www.rfc-editor.org/rfc/rfc9110.html)
- Same chapter, sandbox environment: add "A document with macros needs its application and settings that allow the macros." (https://attack.mitre.org/techniques/T1059/005/)
- `34-malware-static-reverse-engineering`, table row "Strings | ... | Can be encoded, or planted to mislead": add "`strings` reads one byte per character by default; `-e l` finds UTF-16 text." (https://man7.org/linux/man-pages/man1/strings.1.html)
- `35-attack-sequences-iocs-ioas`, item "History. A model needs a learning period.": add "Until then, the absence of an alert doesn't show the absence of the event." (the Secure Network Analytics 7.5.0 document above; the conclusion is a deduction)
- Same chapter, sequence rules: add the internal relay, where several computers contact one workstation just before it contacts the outside host. (https://attack.mitre.org/techniques/T1090/001/)

The chapter points of `Q-cbrcor-3a.md`, `Q-cbrcor-3b.md` and `Q-cbrcor-3c.md` were not all checked again. A search in chapters 31 to 35 finds none of these: authorized locations, app consent kept after a reset, `Content-Range`, reproducible builds, `ldd`, "currently under investigation", `revoked`. The conversion to UTC and the clock offset are in chapter 35 (sequence rules, rule 1), but not in chapter 32.
