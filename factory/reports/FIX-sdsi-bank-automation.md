# Report FIX-sdsi-bank-automation (batches 4a and 4b)

All 102 questions `sdsi-4a-` (52) and `sdsi-4b-` (50) were reread. 29 files changed: 3 questions rewritten, 8 corrected in the text, 18 where only a reference title changed. No answer letter changed in the corrected files; the letters of the 3 rewritten questions are the same.
Checks: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-4a-` and `sdsi-4b-`: 0 problem(s). `content:validate -- --cert sdsi` reports nothing on these files (its remaining problems are quizzes not written yet). The correct answer is the longest option, ties included, in 11 of 38 (4a) and 8 of 37 (4b) `single`.
Each www.cisco.com page (four) was fetched alone in its message; the tool returns extracts, and the end of two long pages was not read. No instruction addressed to an AI was seen.

## Changed files

- `sdsi-4b-base-image-corrected`: rewritten. Same decision as a pair of `sdsi-4a-cs-match-correction` and close to `sdsi-4a-cs-forty-base-images`. It now asks what must start the pipelines of services whose code doesn't change. https://docs.gitlab.com/ci/pipelines/downstream_pipelines/ and https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf (3.1.1)
- `sdsi-4a-ai-verdicts-for-training`: rewritten. Same decision, facts and distractors as `sdsi-2d-poison-customer-feedback`. It now asks how to recover a model that has already learned from false verdicts. https://csrc.nist.gov/pubs/ai/100/2/e2025/final (training data sanitization)
- `sdsi-4a-api-which-control-can-act`: rewritten. Same decision as `sdsi-3a-quarantine-by-nac` (badge readers without agent). It now compares the APIs of four products. https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- `sdsi-4b-flapping-interface`: IOS XE 17.18 accepts only the value 0 for the dampening period, so the explanation says so, with a second reference. The stem names no platform and says that the routers support all the options of RFC 8641. Dampening is now 20 seconds, below the limit of 30. https://www.rfc-editor.org/rfc/rfc8641.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- `sdsi-4b-wrong-before-logging`: compared with `sdsi-3c-second-public-container` (opposite result on a daily search). The stem now says that some spaces must stay public, so a general block isn't possible. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (DE.CM, R3)
- `sdsi-4a-ai-exception-for-own-program`: the Cisco page doesn't say how the criteria of an exception are combined; the stem now gives the rule. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html
- `sdsi-4a-ai-isolation-threshold`: the stem now says that the next weeks are expected to be similar to the trial week. Figures recomputed (95 %, 20 %, 2 %, 108 of 390, 4,550). No new source.
- `sdsi-4a-ai-agent-limits`: the check now refuses any entry that covers a partner's address, so a larger network is refused too. https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ (complete mediation)
- `sdsi-4a-cs-backported-fix`: explanation, exact package versions. The selection of the distribution's advisories is documented. https://trivy.dev/docs/latest/scanner/vulnerability/
- `sdsi-4a-iac-company-rule`: a failed policy stops the run only with a blocking enforcement level; option and explanation say "blocking". https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement
- `sdsi-4a-ai-printer-behaves-like-computer`: the explanation of option c stated a fact that the stem doesn't give. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/endpoint-analytics-1-0.html
- Full reference title only, read on each page (prefix `sdsi-4b-`): `after-the-last-gate`, `alerts-hidden-by-one-laptop`, `change-after-approval`, `emergency-change-reversed`, `empty-scan-report`, `fewer-refused-requests`, `first-blocking-rule`, `late-events-missed`, `match-check-to-moment`, `match-next-step`, `nobody-alone`, `old-version-is-worse`, `role-for-any-project`, `scan-service-down`, `short-lived-containers`, `tag-written-again`, `token-in-job-log`, `visible-only-when-running`. Pages: https://docs.gitlab.com/ci/cloud_services/, https://docs.gitlab.com/ci/environments/deployment_safety/, https://docs.gitlab.com/user/application_security/dast/, https://docs.gitlab.com/user/application_security/policies/merge_request_approval_policies/, https://docs.gitlab.com/user/application_security/secret_detection/, https://docs.gitlab.com/user/application_security/secret_detection/secret_push_protection/, https://docs.gitlab.com/user/project/canary_deployments/, https://docs.gitlab.com/user/project/merge_requests/approvals/settings/, https://docs.gitlab.com/user/project/repository/branches/protected/, https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/create-alerts/alert-scheduling-tips, https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/throttle-alerts, https://kubernetes.io/docs/concepts/cluster-administration/logging/, https://kubernetes.io/docs/concepts/containers/images/, https://opengitops.dev/, https://tetragon.io/docs/overview/

## Doubts settled without a change

- `4a-iac-password-in-state`: HashiCorp says that the `sensitive` argument only hides a value on the screen, that the state must stay out of Git, and that remote state can be encrypted.
- `4a-ai-monthly-transfer`, `4a-ai-profile-after-migration`: SP 800-94 gives both cases (monthly transfer, static profile, slow increase, threats in the first profile).
- `4a-cs-old-library-not-reported`, `4a-cs-library-compiled-by-hand`: confirmed (GitLab default, Trivy).
- `4a-ai-client-behind-encryption`: fingerprints from the TLS handshake, without decryption: confirmed.
- `4b-late-events-missed`: Splunk advises a delay and periods without a gap; recomputed: events at most 25 minutes late, period closed after 30, alert after 40 minutes at most.
- `4b-rule-that-never-fires`: SP 800-61r3 recommends monitoring the protection mechanisms for signs of failure.
- `4b-role-for-any-project`: GitLab confirms that the job sets the audience and that the subject holds project and branch.
- `4b-silent-source-delay`, `4b-soar-platform-down`: SP 800-92 (failures to transfer log data) and SP 800-61r3 (manual containment in addition to automation).
- `4b-routers-after-power-cut`: Cisco confirms that dynamic subscriptions don't persist after a restart and that configured ones do.

## Close pairs kept

- `4b-silent-source-delay` and `3c-sensor-without-traffic`: choice of a delay for each source, against the need for an alert.
- `4b-sbom-without-place`: no equivalent in 4a. `4b-old-scan-new-region` and `4a-cs-old-vulnerability-database`: opposite results on a new scan; the date of the database is the reason, and it is in the exhibit.
- `4a-iac-repair-at-night`, `4b-emergency-change-reversed` and `1b-manual-change-at-night`: the requirements of each stem decide between notification and restoration.
- `4a-ai-select-tool` and `2a-imaging-network-alerts`: comparison of four tools in a table, against a choice of technology.
- `4b-match-need-to-element` and `3a-question-to-source`; `4b-nobody-acknowledged` and `3a-two-analysts-same-alert`: other needs.

## Not confirmed / left as is

- `4b-nobody-acknowledged`, `4b-fewer-refused-requests`, `4b-scan-service-down`, `4a-cs-images-from-a-supplier`, `4a-ai-cleanup-suggestion`, `4a-ai-order-containment`: design practice; the stem or the exhibit gives the deciding rule.
- `4b-rule-that-never-fires`: the daily test of each rule is a design judgment, not a NIST text.

## Priority for the human review

- `sdsi-4a-ai-verdicts-for-training`, `sdsi-4a-api-which-control-can-act`, `sdsi-4b-base-image-corrected`: new text, never reviewed.
- `sdsi-4b-rule-that-never-fires`: the best answer rests on a design judgment.
- `sdsi-4b-flapping-interface`: right for RFC 8641, not possible on IOS XE 17.18; the stem must stay neutral on the platform.

## Chapter to complete / correct

- Chapter 43, after "On-change | States that change rarely: an interface, a neighbor": if the dampening period is added, say that IOS XE 17.18 accepts only 0. Source: the IOS XE guide above.
- Chapter 42, table of the four IaC controls, row "**Policy as code** | Refuse a plan that breaks **your** rules": only a blocking enforcement level stops the run. Source: https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement
- Chapter 42: start a new build when the base image changes, not only when the code changes. Source: https://docs.gitlab.com/ci/pipelines/downstream_pipelines/
