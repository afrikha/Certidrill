# FIX-cbrcor-bank-automation: correction pass, CBRCOR domain `automation`, batches 4a to 4e (2026-12-22)

221 questions read in full (4a 38, 4b 52, 4c 50, 4d 34, 4e 47), 24 files changed: 2 rewritten as near-duplicates, 5 content fixes, 17 changes of reference only. No wrong answer key found. No retired product appears. Ids, objectives, types, difficulty and `status: draft` are unchanged. Answer letters are unchanged too.

Checks: `npm run -s content:validate -- --cert cbrcor`: 1104 question files, 0 problem(s), 0 warning(s). Correct answer strictly the longest option: 29 of 161 single questions (18 %), by 10 characters at most. None gives the answer away, so no option was shortened.

## Rewritten (same decision as another question)

- `cbrcor-4a-so-shared-steps` (same decision as `1a-pb-shared-procedure`: one shared block instead of copies): now a renamed output of a sub-playbook, and the callers that must be corrected with it. https://docs.xdr.security.cisco.com/Content/Automate/atomic-actions.htm, https://help.splunk.com/en/splunk-soar/soar-cloud/develop-apps/build-playbooks/use-the-playbook-editor-to-create-and-view-playbooks-to-automate-analyst-workflows/create-a-new-playbook-in-splunk-soar-cloud
- `cbrcor-4b-py-keep-previous-runs` (its answer, the mode `a`, is in the explanation of `4a-py-report-overwritten`): now one output file per day, with the date in the name. The names that the first three options produce were checked by running the expressions. https://docs.python.org/3/tutorial/inputoutput.html, https://docs.python.org/3/library/datetime.html

## Content fixes

- `cbrcor-4a-py-regex-dots`: 110.1.1.5, a real public address, replaced by 10.121.5.9; explanation adapted. The seven addresses were run against the pattern. https://docs.python.org/3/library/re.html
- `cbrcor-4e-iac-read-recap`: the stem now says `gather_facts: false`. With the default, the summary would count one more task (note of the quiz of chapter 45). https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_vars_facts.html
- `cbrcor-4e-iac-append-task`: same correction, same source.
- `cbrcor-4e-iac-check-mode-skip`: same correction, same source.
- `cbrcor-4d-au-custom-keyword`: the code 401 is removed from the stem, because the page read doesn't say which code a wrong keyword gives. The answer rests on the documented header. https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.0/get-data-with-http-event-collector/format-events-for-http-event-collector

## References only

- `cbrcor-4a-so-xdr-automation-limits`: the page "What Is a Security Platform?" doesn't describe XDR; replaced by "What Is XDR? - Extended Detection and Response". https://www.cisco.com/c/en/us/products/security/what-is-xdr.html
- `cbrcor-4b-fmt-json-two-errors`, `-fmt-json-types`, `-fmt-nested-and-typed`, `-fmt-one-object-per-line`, `-fmt-repeated-name`: the address without `.html` redirects to the information page of the RFC. https://www.rfc-editor.org/rfc/rfc8259.html
- `cbrcor-4b-fmt-rows-are-not-incidents`, `-fmt-shifted-record`, `-fmt-write-quoted-field`: same. https://www.rfc-editor.org/rfc/rfc4180.html
- `cbrcor-4b-fmt-recognize`: same, for the RFCs that it cites.
- `cbrcor-4b-py-domain-list-match`, `-py-many-accounts`, `-py-seen-reset`, `-py-user-missing-or-null`: the old address redirects. https://docs.python.org/3/builtins/stdtypes.html
- `cbrcor-4e-cd-order-stages`, `-cd-outside-contributions`, `-cd-schedule-trigger`: "SP 800-204D, " added at the start of the title, as in the rest of the bank. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf

All the web pages cited outside cisco.com were opened: they answer 200, and their titles match. The four cisco.com pages of developer.cisco.com and the three of www.cisco.com were opened with WebFetch. The titles of the two NIST PDFs were not checked again.

## Doubts of the batch reports, settled without a change

- `4a-so-approval-on-instance`, `4a-so-approval-chain`: "Action approval is controlled at the asset level"; one denial by a primary approver stops the action; then secondary and executive approvers. https://help.splunk.com/en/splunk-soar/soar-cloud/use-soar-cloud/get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud
- `4a-so-internal-systems`: the broker receives the action request, runs it on the on-premises tool and returns the result. https://help.splunk.com/en/splunk-soar/splunk-automation-broker/about-splunk-soar-automation-broker
- `4a-so-read-only-child`: Safe Mode doesn't extend to child playbooks. https://help.splunk.com/en/splunk-soar/soar-cloud/build-playbooks/manage-playbooks-and-playbook-settings/manage-settings-for-a-playbook-in-splunk-soar-cloud
- `4a-so-child-not-awaited`: with the Synchronous switch off, the parent doesn't wait. https://help.splunk.com/en/splunk-soar/soar-cloud/develop-apps/build-playbooks/use-the-playbook-editor-to-create-and-view-playbooks-to-automate-analyst-workflows/run-other-playbooks-inside-your-playbook-in-splunk-soar-cloud
- `4b-opp-playbook-phases`: ingestion, triage, enrichment, containment, reporting. https://www.cisco.com/c/en/us/products/collateral/security/designing-security-automation-playbooks-wp.html
- `4d-au-redirect-drops-header`: clients strip the `Authorization` header when they follow a redirect. https://developer.cisco.com/meraki/api-v1/authorization/
- `4d-au-creator-lost-rights`: a token may lack scopes if the user has lost privileges. https://developer.cisco.com/docs/cisco-xdr/authentication/
- `4d-sh-cron-environment`, `4d-sh-guard-unset`: the script with `set -u` and the form `${CASE_DIR:?not set}` were run with an empty environment (`echo` in place of `rm`); messages and line numbers as in the exhibit.
- `4e-iac-batch-threshold`, `4e-iac-check-mode-skip`, `4e-iac-module-version`, `4e-do-compute-metrics`, `4e-do-lead-time`, `4e-cd-older-pipeline-last`: confirmed on the pages that they cite.
- Dates, durations, networks, quotas, batch sizes and percentages of the exhibits were recalculated by hand: no error.

## Not confirmed / left as is

- `4a-so-which-orchestration`: no accepted page separates orchestration from automation in two definitions. The question uses a clear case.
- `4e-do-flaky-test`: DORA says not to tolerate flaky tests. Taking the test out of the gate until it is repaired stays a common practice, not a quote.
- `4a-so-xdr-automation-limits`: no page read says that a workstation can be isolated from the page of an incident (the Cisco XDR page on incident response answered 404 to batch 4a). It is a wrong option, and the key rests on the two limits given in the stem.
- `4a-so-response-chain`: the two pages cited describe SIEM, SOAR and EDR, but not a threat intelligence platform by name.
- `4b-opp-net-gain`: the Cisco white paper says that automation must be maintained; the calculation rests on the stem.
- `4c-rp-quarantine-progress`: `Retry-After` in a 200 response is a choice of the invented API; RFC 9110 defines the header in general as the time to wait before a follow-up request.
- `4e-cd-older-pipeline-last`: GitLab compares the age of the jobs, not of the commits. The answer describes the control in general, and the question names no product.
- The Meraki pagination page returned the DevNet home page twice, then its content at a third try: address kept.
- Close pairs kept, because the decision is different: `4a-so-response-chain` / `1a-tl-question-tool`; `4a-so-parallel-steps` / `1a-pb-parallel-wait`; `4a-py-missing-field` / `4b-py-user-missing-or-null`; `4a-py-purpose-accounts` / `4b-py-many-accounts` / `2d-si-slow-spray`; `4b-py-token-code-and-log` / `4d-au-review-token-leak`; `4b-opp-blocked-payroll` / `4b-py-wrong-input-list` / `2e-wf-protected-addresses` / `2e-wf-isolation-cap`; `4b-opp-net-gain` / `2e-wf-first-automation`; `4b-opp-closing-threshold` / `2c-ati-threshold-capacity`; `4b-opp-three-ways` / `2e-wf-procedure-first`; `4b-opp-outage-closed-cases` / `2e-wf-enrichment-down`; `4b-py-silent-failure` / `4e-cd-exit-code-hidden` / `2a-im-check-exit-zero`; `4d-au-custom-keyword` / `4d-au-match-headers`; `4e-cd-digest-differs` / `4e-cd-order-stages` / `4e-cd-job-image-tag`; `4e-cd-shared-runner` / `2c-dso-test-job-prod-key`; `4e-cd-schedule-trigger` / `2c-dso-scan-age`; `4e-iac-refresh-only` / `2c-dso-console-fix-lost`; `4e-do-order-detection-delivery` / `2e-wf-rollout-order`.

## Chapter to complete / correct

New points, tested by the rewritten questions:
- `41-soar-automation-opportunities`, section `mechanisms`, row "Reusable part": add "It works like a function, with inputs and outputs. A renamed output must be corrected in every sequence that reads it." https://docs.xdr.security.cisco.com/Content/Automate/atomic-actions.htm (`4a-so-shared-steps`)
- `42-python-scripts`, section `small-modifications`: add "One output file per day: `open(f"blocked-{date.today()}.csv", "w")`." https://docs.python.org/3/library/datetime.html (`4b-py-keep-previous-runs`)

The items of the section "Chapter to complete / correct" of `Q-cbrcor-4a.md` to `Q-cbrcor-4e.md` are still valid and were not applied here (course out of scope). The one correction of an existing sentence is in `41-soar-automation-opportunities`, section `mechanisms`, row "Human decision": "approval by the asset owner" becomes "approval by the approvers assigned to the asset" (approval page above).
