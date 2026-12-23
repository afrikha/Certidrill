# FIX-ssca-bank-policies-1: batches 3a and 3b (101 questions), 2026-12-22

`ssca-3a-*` (46) and `ssca-3b-*` (55) were all read; 22 files changed. Batches 3c and 3d belong to another agent. `CERT=ssca npx tsx factory/validate.ts --prefix ssca-3a-` and `ssca-3b-`: 0 problem(s). `content:validate --cert ssca`: 0 problem(s), 0 warning(s). Right answer strictly the longest option in 8 of the 40 `single` questions of 3b; 3a: 8 of 33, ties included.

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

## Points of the notes, settled

- **`ssca-3a-spa-dlp-transfers`, unchanged, confirmed.** The page says "DLP for private resources does not support scanning of CSV and TXT file types", that DLP scans private resources over HTTP(S) and other protocols such as SMB and FTP, and that forms data isn't scanned. `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- **`ssca-3a-spa-global-decryption-off`, rewritten.** The help page says that disabling decryption doesn't disable the features, that they lose effectiveness for encrypted traffic, and that unencrypted traffic isn't affected. Tech note 222492 describes the same setting as one that enables or disables the IPS engine for all policies. The stem now gives the rule (IPS isn't disabled), and the tech note is no longer a reference of this question.
- **Decryption and rule order.** `ssca-3b-url-path-decryption` is right and unchanged: the Cisco page gives this case (URL rule on top, broader rule with decryption below it, rules run again from the top). `ssca-4a-exempt-domain-download`, `ssca-4a-url-entry-scope` and question 10 of quiz 42 agree with it. `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html
- **`enabled_rules` against the policy.** The two pages still disagree. No question depends on it: `ssca-3a-aid-api-no-event` has a connection without a policy.

## Changed files

- `ssca-3a-spa-global-decryption-off`: see above. `CSA`access-policies-intro/manage_global_settings_for_access_rules.html
- `ssca-3a-spa-file-analysis-order`: the stem says that the file is accepted and submitted (not every file is, compare `ssca-4a-files-sent-to-sandbox`); the explanation no longer says that nothing removes the first copy. `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html
- `ssca-3a-spa-renamed-executable`: "the user sees a block page" removed, documented for internet traffic only. Same source, and `CSA`file-type-controls-intro/manage-file-type-control.html
- `ssca-3a-spa-ips-enforce-after-test`: explanation c follows the page (all the emphasis on security, connectivity compromised). `CSA`ips-profiles-intro/manage_ips_profiles.html
- `ssca-3a-aid-gateway-no-code`: the stem relied on the network path. Cisco asks to replace the model URL with the gateway URL in the application, so the stem now says that this parameter can be changed; title corrected. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/AI_defense_on_Cisco_AI_PODs_reference_architecture.html
- `ssca-3a-aid-hybrid-data`, `ssca-3a-aid-offensive-answer`, `ssca-3a-aid-policy-reading`: reference title corrected to "AI Defense on Cisco AI PODs Reference Architecture". Same source.
- `ssca-3a-aid-scope-of-product`: option e speaks of uploaded source code files, not of pasted code (see `ssca-3b-source-code-rule`). `CSA`built-in-data-identifiers-intro/built-in_data_identifiers.html
- `ssca-3a-aid-component-match`: second reference for AI Access. https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html
- `ssca-3a-kms-disable-first`: second reference for the identifiers of a key (doubt of Q-ssca-3a on option d). https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html
- `ssca-3b-source-code-rule`: contradicted `ssca-4b-dlp-ml-form-data`. The only Source Code identifier of the current list is "Source Code (ML)", and the ML identifiers don't work on form data. The question now concerns files; the 2024 tech note 222303 is no longer cited. `CSA`built-in-data-identifiers-intro/built-in_data_identifiers.html and `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- `ssca-3b-email-notification-branch`: same decision as `ssca-4b-dlp-email-notification-identity` (tunnel identity). New decision: the address comes from the UPN, which isn't a mailbox here. `CSA`data-loss-prevention-intro/add_an_ai_guardrails_rule_to_the_data_loss_prevention_policy.html
- `ssca-3b-https-inspection-two-ways`: the default rule was a right answer although rule 2 handled the traffic. The guardrails rule now covers two groups, one handled by rule 2 and one by the default rule, so both changes are right by the prerequisite and by the first match. Same source, and `CSA`access-policies-intro/manage-access-policy.html
- `ssca-3b-branch-posture`: same decision as `ssca-2b-branch-traffic-posture`. New decision: a rule that names users or groups needs SAML authentication for access from a branch. `CSA`private-access-rules-intro/get_started_with_private_access_rules.html
- `ssca-3b-geolocation-identity-provider`: same decision as `ssca-3b-exception-zero-hits` (exception above the general rule). New decision: a name with addresses in two countries is blocked only sometimes. `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html
- `ssca-3b-mcp-inspected-flow`: the stem says that MCP inspection is enabled for the connections (prerequisite of the page); scope dated December 2026. `CSA`ai-related-reports-intro/get-started-with-mcp-semantic-agent.html
- `ssca-3b-copilot-direction`: statement dated December 2026. Same source as `email-notification-branch`.
- `ssca-3b-flood-response-order`: option id `off` renamed `det`, because some YAML readers take it for a Boolean. No change of content.
- `ssca-3b-cache-busting-log`, `ssca-3b-two-tier-rate`, `ssca-3b-waf-stoppable-incident`: full page titles of the AWS WAF guide. https://docs.aws.amazon.com/waf/latest/developerguide/types-of-ddos-attacks.html, waf-captcha-and-challenge-best-practices.html, waf-rule-statement-type-rate-based-high-level-settings.html and ddos-overview.html (same folder)

## Close pairs compared, left as they are

- 4a: `intune-sync` and `ssca-3b-m365-compatibility`, `geolocation-draft-rule` and the new geolocation question, `files-sent-to-sandbox` and `ssca-3a-spa-file-analysis-order`: other decisions, no contradiction.
- 4b: `casb-m365-compatibility` and `ssca-3b-m365-compatibility`, `casb-label-restart-review` and `ssca-3b-discovery-label`: other decisions.
- 4e: `cb-mode-multi-app` and `ssca-3b-most-specific-resource` have opposite results on purpose; each stem names its mode, and the page confirms both. `bb-decrypt-validation` agrees with option c of `ssca-3a-spa-incomplete-chain`.
- Quizzes 31 to 34 (pairs named in the four QZ reports), 42 and 53: results agree. Quiz 34 question 3 and quiz 32 question 6 are consistent with the corrected questions.

## Not confirmed / left as is

- All the `www.cisco.com` pages were read as WebFetch extracts, not as raw pages. The page titles were checked in these extracts.
- `ssca-3a-spa-files-blocked-anyway` and `ssca-3a-spa-large-installers`: the page says that only the first 50 MB of a file are scanned and, in the same sentence, that no content of files above 50 MB is scanned. The answers are right with both readings.
- `ssca-3a-aid-policy-reading`: the table is ours; the page shows guardrails, directions and blocking, not this layout.
- Microsoft Learn titles follow the main heading of the page, without the site name, as in the other batches.
- The AI Defense user guide wasn't tried again: no question of these batches needs it.
- **Rule not respected three times:** the `www.cisco.com` fetches of the Real Time DLP rule page (first read), tech note 222303 and the file type controls page were each sent in the same message as a local shell command. The others were alone, and none used `curl`. No access was refused, and no instruction to follow was seen in the pages.

## Priority for the human review

- `ssca-3a-spa-global-decryption-off`: the help page and tech note 222492 describe the effect on the IPS differently; the stem gives the rule of the help page.
- `ssca-3b-source-code-rule`: tech note 222303 (August 2024) applies the Source Code identifier to a chatbot conversation, the current help excludes form data for the ML identifiers. The question is limited to files.
- `ssca-3b-branch-posture`: one sentence of one page supports the answer (SAML for users and groups behind a branch).
- `ssca-3b-copilot-direction` and `ssca-3b-mcp-inspected-flow`: limits that Cisco presents as those of the current version. Check them again before publication.

## Chapter to complete / correct

- **33**, table row "Example | Staff paste source code into a public chatbot", and row "Control source code sent to an AI application | Real-time DLP rule (chapter 43)": the built-in Source Code identifier is a machine learning identifier, which works on supported files and not on form data. Say "source code files", or name another identifier for pasted code. Source: `CSA`built-in-data-identifiers-intro/built-in_data_identifiers.html
- **33**, table row "Position | Proxy between the application and its users or model": add that the gateway URL replaces the model URL in the configuration of the application. Source: the AI PODs reference architecture.
- **34**, "Match, then control": add that a private rule with users or groups as source needs SAML authentication for access from a branch, and that rule-level IPS and security profiles aren't compatible with ZTA-enrolled devices as a source (doubt of C-ssca-4, now read on the page). Source: `CSA`private-access-rules-intro/get_started_with_private_access_rules.html
- **34**, geolocation rules: add that a domain with addresses in several countries may still be allowed, and that no geolocation rule should block the identity provider. Sources: `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html and `CSA`private-access-rules-intro/troubleshoot_private_access_rules.html
- **32**, exam trap "Turning decryption off globally to repair one application also ends intrusion prevention, file inspection and file type blocking everywhere.": confirmed as too strong, already in Q-ssca-3a.
