# Report Q-sdsi-4a

52 questions in `content/sdsi/questions/automation/sdsi-4a-*.yaml`: 4.1.1 = 18, 4.2.1 = 18, 4.2.2 = 16. Types: single 38, multi 8, dragdrop 4, ordering 2 (the task's approximate mix adds up to 53). Difficulty: 13 easy, 26 medium, 13 hard. 24 questions have an exhibit.
`CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-4a-`: 52 files, 0 problem(s). The correct answer is the longest option, ties included, in 9 of 38 `single`; positions a9 b9 c10 d10. `shuffle: false` on the two questions whose options are labels of an exhibit (`ai-cleanup-suggestion`, `ai-select-tool`).

Compared with the stems of `sdsi-4b-` present at the end (50 questions): three drafts tested the same decision (digest instead of tag, corrected base image, record of running digests) and were replaced. `iac-repair-at-night` (choice of a drift response) and `sdsi-4b-emergency-change-reversed` (next step after an automatic return) are close, with different answers.

## Sources
- Read with `curl`, in part (the points used), 2026-12-22 and 23: NIST SP 800-190, 800-204D, 800-94, 800-41r1, 800-40r4, AI 100-1, AI 100-2 E2025, AI 600-1; OWASP LLM06, LLM09, API4, API9, API10, REST and IaC cheat sheets; RFC 9110, RFC 6585; GitLab (IaC, API, container, continuous scanning, SAST); Terraform (policy, health, import, plan, sensitive data, remote state, locking, module block); Trivy (vulnerability, image, secret, databases); Docker (build secrets, multi-stage, storage drivers).
- The CSRC page of SP 800-53 was opened, but not the text of its controls.
- `www.cisco.com`, by WebFetch, each alone in its message, extracts only: Encrypted Visibility Engine (10.x), Secure Network Analytics data sheet, AI Endpoint Analytics 2.3.7 (cut at 100,000 characters). The full title of the first page comes from questions already in the repository.
- No refusal. Trivy and other documentation sites offer their own assistant; no text addressed to an AI was followed.

## Doubts
- `ai-client-behind-encryption`, `ai-exception-for-own-program`: generic engine, behavior and exception types from the EVE page and given in the stem. The scores in the exhibit are invented.
- `ai-printer-behaves-like-computer`: the page describes spoofing detection with pretrained behavioral models and a trust score; the connections are invented.
- `ai-profile-after-migration`: SP 800-94 describes static and dynamic profiles and their weaknesses; the choice of a new fixed profile follows from the two requirements of the stem.
- `ai-verdicts-for-training`: AI 100-2 describes the poisoning of training data and its sanitization, not a button in a mailbox. Verification by analysts is the design answer of the stem.
- `ai-cleanup-suggestion`, `ai-select-tool`, `ai-order-containment`, `iac-adopt-firewall`: design practice; the rules or requirements in the stem decide.
- `api-old-version-answers`: OWASP asks for a retirement plan for each version; "no customer uses v1" is the deciding fact of the stem.
- `cs-library-compiled-by-hand`, `cs-backported-fix`: documented for Trivy; the stem gives the behavior of the scanner.
- `cs-old-library-not-reported`: the default of GitLab container scanning (operating system packages only); the exhibit gives the setting.
- `cs-images-from-a-supplier`: a separate intake registry is a design deduced from SP 800-190 (scan before promotion).
- All figures, logs and companies are invented; the sums were recomputed.

Priority for the review: `ai-isolation-threshold`, `ai-agent-limits`, `cs-backported-fix`, `iac-password-in-state`.

## Chapter to complete / correct
- **Chapter 41**, row "**Frozen baseline** | The network changes and the alerts multiply | Relearn after a merger or migration": add that rare legitimate jobs (monthly) must fall inside the learning period. Source: https://csrc.nist.gov/pubs/sp/800/94/final (2.3.2).
- **Chapter 41**, "Limit what an AI that acts can do, as you would for a person: a dedicated account, only the necessary rights, protected assets excluded": add that the exclusion must be enforced by the controlled system, not by an instruction to the model. Source: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/.
- **Chapter 41**, row "**Assist**": "Guarantee a correct answer": add that a generated explanation or citation can be invented too, so link each statement to recorded events. Source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (2.2).
- **Chapter 42**, API tooling: add the validation of data received from another company's API. Source: https://api-security.owasp.org/editions/2023/en/0xaa-unsafe-consumption-of-apis/.
- **Chapter 42**, "The [state file](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) can hold secret values.": add remote storage, locking, and that masking a value on the screen doesn't remove it from the state. Sources: same page and https://developer.hashicorp.com/terraform/language/state/remote.
- **Chapter 42**, Infrastructure as Code: nothing on reviewing the plan instead of the code alone (a small change can destroy and recreate a resource), on module versions applied in groups, or on the import of existing resources. Sources: https://developer.hashicorp.com/terraform/cli/commands/plan, https://developer.hashicorp.com/terraform/language/block/module, https://developer.hashicorp.com/terraform/cli/import.
- **Chapter 42**, container scanning: add keys that remain in an earlier layer, builds in several stages, the age of the vulnerability database, components that no package manager recorded, corrections backported by a distribution, and write access to the registry. Sources: https://docs.docker.com/engine/storage/drivers/, https://docs.docker.com/build/building/multi-stage/, https://trivy.dev/docs/latest/scanner/vulnerability/, https://csrc.nist.gov/pubs/sp/800/190/final.
