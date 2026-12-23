# FIX-cbrcor-bank-fundamentals — correction pass, domain `fundamentals` (2026-12-22)

221 files read, 24 changed. `content:validate`: 0 problem(s), 0 warning(s) for the bank (the three AWS PDF warnings are gone).
Correct answer strictly the longest option: 27 of 160 single-answer questions (17 %). Dates, durations, risk matrices, ALE and insurance figures were recalculated by hand: no error found. No retired product is a correct answer.

## Changed files

The three questions that cited the AWS PDF:
- `cbrcor-1e-ops-iaas-preserve`: reference replaced, answer unchanged. https://csrc.nist.gov/pubs/sp/800/86/final
- `cbrcor-1e-ops-scaling-detach`: reference replaced, answer unchanged. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-detach-attach-instances.html
- `cbrcor-1e-ops-instance-sequence`: same steps and same order, but the order now follows from four rules of the team's playbook in the stem, not from the AWS guide. The explanation adds that termination protection doesn't stop Auto Scaling. Page above, and https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html

Near-duplicates (same decision), rewritten here with the same id, objective, type and difficulty. Some ids no longer describe the content:
- `cbrcor-1a-tl-nat-report` (was `2f-na-nat-attribution`): now the detail that an abuse report must contain, the source port. https://www.rfc-editor.org/rfc/rfc6302.html
- `cbrcor-1b-dos-reflectors` (was `2f-pc-reflected-dns`): now the filter to request from the provider. https://www.cisa.gov/sites/default/files/2024-03/understanding-and-responding-to-distributed-denial-of-service-attacks_508c.pdf, https://attack.mitre.org/techniques/T1498/002/
- `cbrcor-1b-dos-match-response` (repeated `1b-dos-half-open`, `1b-dos-costly-page` and `1a-tl-ddos-gap`): now the side effect of each DDoS measure. https://www.rfc-editor.org/rfc/rfc5635.html, https://www.rfc-editor.org/rfc/rfc6269.html
- `cbrcor-1b-pe-image-before-rebuild` (same decision as `1b-def-restore-now`): now the sudo rule that is the cause of an elevation. https://attack.mitre.org/techniques/T1548/003/, https://man7.org/linux/man-pages/man5/sudoers.5.html
- `cbrcor-1c-medium-score-treated-first` (was `2b-pat-exposed-kev-first`): now one flaw that needs physical access, on four systems. https://www.first.org/cvss/v4.0/specification-document, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf
- `cbrcor-1d-wf-clean-or-rebuild` (was `3d-ep-rebuild-criteria`): now rebuilt workstations that are infected again because the image lacks an update. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf (4.4)
- `cbrcor-1d-wf-backup-choice` (was `3d-ia-clean-backup`): now a server whose backups are all later than the intrusion. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RC, RC.RP-03), and SP 800-83 Rev. 1 (4.4)

Facts and wording:
- `cbrcor-1d-met-resolution-end-status`: "finding" replaced by "incident". The writer thought that newer releases say "finding", but the 8.6 page still says "notable". Reference moved from 8.3 to 8.6. https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.6/analytics/soc-operations-dashboard
- `cbrcor-1c-insurer-mfa-question`: the unsourced sentence on a dispute at the time of a claim is gone. https://www.cisco.com/site/us/en/learn/topics/security/what-is-cyber-insurance.html
- `cbrcor-1e-ops-paas-signin-log`: correct option shortened (68 characters against about 51). References unchanged.

Reference titles:
- `cbrcor-1a-pb-approval-deputy`, `-pb-authority-policy`, `-pb-documents`, `-pb-exercise-findings`, `-pb-missing-two`, `-pb-notification-missing`, `-pb-problem-component`, `-pb-shared-procedure`, `-pb-trigger-broad`, `cbrcor-1a-tl-inventory-gaps`: "SP 800-61 Rev. 3, " added at the start of the title. https://csrc.nist.gov/pubs/sp/800/61/r3/final
- `cbrcor-1b-def-extra-file`: title now "Eliminate Web Shells (CM0106)". https://www.cisa.gov/eviction-strategies-tool/info-countermeasures/CM0106

## Not confirmed / left as is

- `cbrcor-1b-pe-change-mismatch` and `cbrcor-1b-pe-logon-source` cite the Microsoft pages of events 4732 and 4624, which answer 404 with curl and with WebFetch. Not replaced, as the pipeline note asks. The meaning of 4624, 4672 and 4732 is confirmed on https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration. The Logon ID link that `pe-logon-source` tests was seen only in search results for the 4624 page. https://learn.microsoft.com/en-us/windows/win32/secauthn/lsa-logon-sessions says that the logon ID identifies the logon session.
- `cbrcor-1b-dos-match-response`: RFC 5635 and RFC 6269 support the discard route and the shared address. The CAPTCHA side effect is deduced from CISA ("requiring human interaction"), and the port 53 side effect from the way DNS works.
- `cbrcor-1c-cheapest-sufficient-offer`, `cbrcor-1c-register-line-after-policy`: no accepted source defines deductible and limit; the rule is in the question.
- The PCI DSS reference title is the heading of the page; the title of the browser tab is generic.
- Title suffixes ("| CSRC", "- Cisco", "- Enterprise | MITRE ATT&CK") are left out everywhere, consistently.
- Close pairs kept, because the decision is different: `1a-tl-data-names` / `2c-hst-uncovered-paths`; `1a-tl-revoke-sessions` / `3f-mit-sessions-survive-patch`; `1a-pb-approval-deputy` / `1d-wf-authority-matrix`, `2e-wf-approval-expired`; `1e-ops-data-events` / `3e-dl-public-no-log`; `1c-three-linked-findings` / `3f-tri-break-the-chain`; `1c-highest-net-benefit` / `1c-service-costs-more-than-risk`; `1b-pe-sudo-refused` / `1b-pe-sudo-triage`; `1e-ops-tracked-session` / `1e-ops-subnet-containment`; `1e-ops-instance-sequence` / `1e-ops-scaling-detach`; `1a-tl-out-of-band` / `1b-pe-out-of-band`. `1e-ops-paas-migration` and `1e-ops-who-does-what` overlap in part.

## Chapter to complete / correct

New points, tested by the rewritten questions:
- `11-playbooks`, section on tools: add "An abuse report must give the source port and an accurate time, because many devices can share one public address." https://www.rfc-editor.org/rfc/rfc6302.html (`1a-tl-nat-report`)
- `11-playbooks`, DDoS section: add "A discard route protects the network but takes the attacked address offline; a limit per source address also hits the users who share this address." https://www.rfc-editor.org/rfc/rfc5635.html, https://www.rfc-editor.org/rfc/rfc6269.html (`1b-dos-match-response`)
- `11-playbooks`, elevation of privilege, "Eradicate": add "Correct a sudo rule that permits every command without a password (`NOPASSWD: ALL`)." https://attack.mitre.org/techniques/T1548/003/ (`1b-pe-image-before-rebuild`)
- `13-risk-analysis`, asset, threat and vulnerability: add "A flaw that needs physical access is a high risk only where the attacker can touch the system." https://www.first.org/cvss/v4.0/specification-document (`1c-medium-score-treated-first`)
- `14-incident-response-metrics`, section `apply-workflow`: add "Install the missing update before a rebuilt host is reconnected. If every backup is later than the intrusion, reinstall from a trusted source and import checked data." https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf (4.4), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (`1d-wf-clean-or-rebuild`, `1d-wf-backup-choice`)
- `15-cloud-operations`, steps for a compromised instance, step 2: add "Termination protection doesn't stop Auto Scaling from terminating an instance." https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html (`1e-ops-instance-sequence`)

Points of the reports `Q-cbrcor-1a` to `Q-cbrcor-1e`, section "Chapter to complete / correct": not applied here (course out of scope). The one correction of an existing sentence is in `11-playbooks`, section `playbook-logic`: "`on_success`, `on_failure`, `on_completion` | The next step when this one succeeds, fails, or finishes whatever the result". CACAO v2.0 defines `on_completion` as the step after the commands are completed, not to be combined with the other two. https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
In `1c`, the row "Transfer legal responsibility for the protected data" of `12-compliance-cyber-insurance` also needs its new wording. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf
