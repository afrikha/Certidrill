# Report Q-sdsi-4b (2026-12-23)

50 questions in `content/sdsi/questions/automation/sdsi-4b-*.yaml`: 4.2.3 = 23, 4.3.1 = 27. Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 25 medium, 12 hard. 18 questions have an exhibit.
`CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-4b-`: 50 files, 0 problem(s). The correct answer is the longest option (ties included) in 8 of 37 `single`; positions a7 b10 c9 d11. `shuffle: false` on the questions whose options are labels of an exhibit.

## Sources
- Read with `curl`, searched for the points used, not read in full: NIST SP 800-61 Rev. 3, 800-92, 800-137, 800-190, 800-204D, 800-218; RFC 4303, 5425, 5426, 5470, 8641; GitLab (approval settings and policies, protected branches, cloud services, secret detection, push protection, DAST, deployment safety, canary); SLSA 1.2 (track basics, verifying artifacts, threats); Kubernetes (logging, images); Tetragon overview; OpenGitOps; OWASP cheat sheets (CI/CD, dependencies, SBOM, logging, secrets); Splunk (throttling, scheduling tips, risk-based alerting, prompt block); Cisco XDR (task activities).
- `www.cisco.com`: one WebFetch, alone in its message (IOS XE 17.18, model-driven telemetry, first 100,000 characters). It returns an extract: the bracketed end of the title comes from questions already in the repository.
- No site refused access. No instruction addressed to an AI was seen in the parts read.

## Doubts
- `late-events-missed`: the Splunk page supports the principle (delay, no gap between periods). The delays of the exhibit are invented and decide the answer.
- `rule-that-never-fires`: NIST asks to monitor protection mechanisms for failure; the daily test of each rule is a design judgment. The stem says that events and rule text are unchanged.
- `flapping-interface`: the stem says that the routers support the options of RFC 8641. The dampening period wasn't checked for IOS XE.
- `silent-source-delay`, `nobody-acknowledged`, `soar-platform-down`: design practice; the requirement in the stem decides.
- `empty-scan-report`: the log is invented; the GitLab policy page only supports that a rule that can't be evaluated needs an approval by default.
- `fewer-refused-requests`: the stop rule is in the exhibit. GitLab describes the canary, not this rule.
- `scan-service-down`: the behavior of the gate for each zone is in the exhibit.

## Overlap with other batches
- Two drafts were replaced: a chain of delays (`sdsi-3a-project-for-45-minutes`) and unanswered approvals (`sdsi-3a-approval-expires-in-time`).
- To compare in the correction pass: `wrong-before-logging` with `sdsi-3c-second-public-container`, `silent-source-delay` with `sdsi-3c-sensor-without-traffic`.
- Close, kept: `match-need-to-element` and `sdsi-3a-question-to-source`; `nobody-acknowledged` and `sdsi-3a-two-analysts-same-alert`.
- No `sdsi-4a-` file existed at the last comparison. Compare `sbom-without-place`, `old-scan-new-region`, `base-image-corrected` and `wrong-before-logging` with that batch.

## Priority for the review
`sdsi-4b-late-events-missed`, `sdsi-4b-rule-that-never-fires`, `sdsi-4b-flapping-interface`, `sdsi-4b-role-for-any-project`.

## Chapter to complete / correct
No error found in chapters 43 and 44. Points tested that the chapters could add:
- Chapter 43, after "On-change | States that change rarely: an interface, a neighbor": the dampening period, and what it hides. Source: https://www.rfc-editor.org/rfc/rfc8641.html
- Chapter 43, section `alerting`, after "Complete the design with a severity that depends on the asset, an owner for each alert, an escalation if nobody answers, and a review of rules that never lead to an action.": silence per computer or account, not per rule. Source: https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/throttle-alerts
- Chapter 43, section `reliable-telemetry`, after "**Delay is part of the design too.**": a rule that examines recent events misses those that arrive late. Source: https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/create-alerts/alert-scheduling-tips
- Chapter 43, section `reliable-telemetry`: a rule can stop working while its events still arrive (test of the detection); session identifiers replaced with a hash in logs. Sources: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf and https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Chapter 43, after the definition of continuous monitoring: the steps of SP 800-137 and its criteria for frequencies. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- Chapter 44, table of `protect-pipeline`, row "One person changes the code and releases it": approvals removed by a new commit, and no direct push. Source: https://docs.gitlab.com/user/project/merge_requests/approvals/settings/
- Chapter 44, same table, row "Permanent cloud key stored in the pipeline": the cloud role must check the project and the branch. Source: https://docs.gitlab.com/ci/cloud_services/
- Chapter 44, section `protect-pipeline`: exact versions with hashes and an internal registry for packages; deployment by digest instead of tag. Sources: https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html and https://kubernetes.io/docs/concepts/containers/images/
- Chapter 44, table of `after-deployment`, row "Continuous comparison of the SBOM with new advisories": a record of the deployed digests links an SBOM to a place. Source: https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html
