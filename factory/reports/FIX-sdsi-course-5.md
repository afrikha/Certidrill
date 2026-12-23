# FIX-sdsi-course-5: SDSI course, chapters 41, 42, 43 and 44, and their quizzes (2026-12-23)

6 files changed: 4 chapters, 2 quizzes. `check-cert`: 0 problem. `check-quiz`: 0 problem, 0 warning. `content:validate -- --cert sdsi`: 0 problem; its one warning is on `sdsi-3b-admin-reads-mail` (another scope). No id, objective, type, difficulty or answer key changed; `status: draft` kept. No bank question changed: no correction makes one wrong. The reports name one imprecise sentence (blocking policy) and gaps, no error.

## Changed files

- **Chapter 41** (`41-ai-network-security.en.md`)
  - Invented logic or citations in a generated answer. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (2.2)
  - Learning period that covers the usual cycles; monthly job (new row, "Before", key point). https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf (2.3.2)
  - Proposed rules miss the traffic that didn't occur during the observation. https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html
  - Limits of an AI that acts are enforced by the system that receives the order. https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
  - Removal of the false data after a poisoning. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf
  - Encrypted Visibility Engine: reread, sentence confirmed, not changed. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-eve.html
- **Chapter 42** (`42-api-iac-container-scanning.en.md`)
  - Only a blocking enforcement level stops the run (text and key point). https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement
  - Client certificate or private connection beside the API key. https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
  - Validation of the data received from another company's API. https://api-security.owasp.org/editions/2023/en/0xaa-unsafe-consumption-of-apis/
  - Review of the plan; import of existing resources; module versions. https://developer.hashicorp.com/terraform/cli/commands/plan, https://developer.hashicorp.com/terraform/cli/import and https://developer.hashicorp.com/terraform/language/block/module
  - State file: masked values, remote storage, locking. https://developer.hashicorp.com/terraform/language/manage-sensitive-data, https://developer.hashicorp.com/terraform/language/state/remote and https://developer.hashicorp.com/terraform/language/state/locking
  - One account per environment, with rights limited to it. https://cheatsheetseries.owasp.org/cheatsheets/Infrastructure_as_Code_Security_Cheat_Sheet.html (least privilege; the split by environment applies it)
  - Secrets in earlier layers; multi-stage builds. https://docs.docker.com/engine/storage/drivers/ and https://docs.docker.com/build/building/multi-stage/
  - Unrecorded components and backported corrections. https://trivy.dev/docs/latest/scanner/vulnerability/
  - Age of the database, write access to the registry, removal of old images. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf (3.1.1, 4.2.2, 4.2.3)
  - New builds when the base image changes. https://docs.gitlab.com/ci/pipelines/downstream_pipelines/ (one project can trigger another; the page doesn't name base images)
  - To make room: four short sentences removed or shortened.
- **Chapter 43** (`43-telemetry-alerting-soar.en.md`)
  - The four elements: the chapter now says that Cisco doesn't define these words in the topic, that the separation is that of the course, and that NIST also names SOAR among correlation tools. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
  - Six steps and two frequency criteria of SP 800-137. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
  - Dampening period. https://www.rfc-editor.org/rfc/rfc8641.html ; IOS XE 17.18 accepts only 0, dial-in and dial-out reread. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
  - Late events. https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/create-alerts/alert-scheduling-tips
  - Silence per computer or account. https://help.splunk.com/en/splunk-enterprise/alert-and-respond/alerting-manual/10.0/manage-alert-trigger-conditions-and-throttling/throttle-alerts
  - Test of each detection: SP 800-61r3 (DE.CM, R4: monitor the protection mechanisms for signs of failure).
  - Session identifiers replaced with a hash. https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
  - Certificates on both sides of syslog over TLS. https://www.rfc-editor.org/rfc/rfc5425.html
  - Period of the sum of signals. https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.0/mission-control/analyze-risk-with-risk-based-alerting-in-splunk-enterprise-security
  - Alert that meets no condition, SOAR platform watched by another system, approver who signs in: used by quiz questions 43-09 and 43-06 and by `sdsi-4b-soar-platform-down`; design advice beside SP 800-61r3 (manual handling).
  - To make room: a few short sentences removed or shortened.
- **Chapter 44** (`44-devsecops-pipelines.en.md`)
  - No direct push; approvals removed by a new commit. https://docs.gitlab.com/user/project/merge_requests/approvals/settings/ and https://docs.gitlab.com/user/project/repository/branches/protected/
  - Cloud role that checks the project and the branch. https://docs.gitlab.com/ci/cloud_services/
  - Exact package versions with hashes, internal registry. https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html
  - Image named by its digest. https://kubernetes.io/docs/concepts/containers/images/
  - Record of the deployed digests. https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html (map the SBOMs of the releases to the deployed systems)
  - Return to a version that can read the data; faulty function turned off. https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_plan_for_unsucessful_changes.html
  - Admission control: the reason is now stated (it examines requests; the publication of a flaw isn't one). https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/
  - Several instances of a control that fails closed (quiz question 44-07), sudden fall in refused requests (`sdsi-4b-fewer-refused-requests`): design advice.
- **Quiz 43** (`43-telemetry-alerting-soar.yaml`): question 07, reference added for the separate network, which the two others didn't cover. https://csrc.nist.gov/pubs/sp/800/92/final (searched in the PDF: separate logging network)
- **Quiz 44** (`44-devsecops-pipelines.yaml`): question 05, the stem now says that no test uses the publishing key (it was a deduction).

Quizzes 41 and 42, and the other questions of 43 and 44: read, not changed. The other points listed as doubts in the QZ reports are given in the stems or exhibits, or in the chapters.

## Not confirmed / left as is

- Release in two steps (read both formats, then write the new one): no page read describes it. The AWS page supports only the plan for a change that can't be reverted. The stem of 44-06 gives the formats.
- Return to the last sound model after a poisoning: NIST describes the removal of the poisoned data, not this return.
- Daily test of each detection: design judgment; the chapter gives no frequency.
- XDR against SOAR, the three levels of autonomy, flow timers of 60 and 1,800 seconds: teaching choices or example values, not changed.
- AI Endpoint Analytics: guide of release 2.3.7, not reread; the AI Assistant page and the Secure Network Analytics data sheet weren't reread either.
- Lengths (`wc -w`, table bars and addresses included): 2,215, 2,374, 2,459 and 2,326. All four are above the guideline of 2,200.

## Priority for the human review

1. Chapter 43: paragraph after the table of the four elements, and the dampening period (tied to IOS XE 17.18).
2. Chapter 42: "What a scan can miss", and "What IaC makes worse".
3. Chapter 44: release in two steps.
4. Quiz question 44-05: new fact in the stem.

## Method

Three `www.cisco.com` pages with WebFetch, each call alone in its message; WebFetch returns extracts, and only the first 100,000 characters of the IOS XE and Secure Workload guides. The other pages were downloaded to the scratch folder and searched for the points used, not read in full. All the links of the four chapters outside `www.cisco.com` answered 200. No access refused. No instruction addressed to an AI was seen in the parts read. No git command, no sub-agent.
