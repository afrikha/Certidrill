# FIX-autocor-bank-ai-1 — batches 4a and 4e (89 questions, objectives 4.1.1 and 4.5.1)

Date: 2026-12-22. All 89 questions read against chapters 41 and 45. Everything stays `status: draft`; ids, objectives, types and difficulty unchanged. `content:validate --prefix autocor-4a-` and `--prefix autocor-4e-`: 0 problem(s), 0 warning(s).

## Points to settle first

- **rerun-test-set / 4d-regression-set**: `autocor-4e-rerun-test-set` rewritten. It now asks which conclusions two scored runs support (equal totals hide a regression in one category). `autocor-4d-regression-set` not touched.
- **secret_detection and the missing `test` stage**: GitLab documents the error `chosen stage test does not exist` when running a pipeline, with the fix "add a test stage". The stem ("the job never runs") is unchanged and holds. https://docs.gitlab.com/user/application_security/detect/security_configuration/
- **pyATS names**: `pyats learn` / `pyats diff` in the three 4e questions that used `genie …`; the Genie form stays as an equivalent in the explanations. The 4a question already used the pyATS form.
- **RAG triad**: OWASP does use the term, on LLM01:2025 Prompt Injection (not on LLM09): "Evaluate responses using the RAG Triad: Assess context relevance, groundedness, and question/answer relevance to identify potentially malicious outputs". No question uses it; see the chapter section below. https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- **Catalyst Center response fields**: confirmed, `response` array with `hostname` and `managementIpAddress` (API 3.1.6). Question unchanged. https://developer.cisco.com/docs/dna-center/get-device-list/

## Changed files: content

- autocor-4a-benefit-restconf-translation: the drafted request was a PUT that would have replaced the whole interface; now PATCH, with the list entry encoded as an array. https://www.rfc-editor.org/rfc/rfc8040.html, https://www.rfc-editor.org/rfc/rfc7951.html
- autocor-4a-code-ansible-vlan-name: "No version of the module documents vlan_name" (not provable) replaced by what the page lists. https://docs.ansible.com/ansible/latest/collections/cisco/ios/ios_vlans_module.html
- autocor-4a-code-secret-detection-stage: explanation quotes the documented error and fix; second reference added (URL above).
- autocor-4a-code-weakened-assert: `is not None` also accepts an empty dictionary (explanation said "non-empty"); context line added so that the hunk matches its `-6,4 +6,4` header. https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html
- autocor-4a-ip-ownership-terms: NIST says the relation between generative AI and copyright is debated in legal fora, not ownership of the output; attribution corrected. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- autocor-4e-acl-wildcard-check: distractor b contradicted itself ("too narrow", then a narrower mask); now 0.0.63.255. Arithmetic recomputed.
- autocor-4e-ansible-overridden-vlan, autocor-4e-check-diff-one-host, autocor-4e-dd-pre-production-test: they promised a before-and-after diff from every module. Ansible gives it only for modules that support diff mode; the `ios_vlans` page documents a returned `commands` list, and the 12.0.0 collection code has no diff output for that module. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
- autocor-4e-cml-safe-test: "the same IOS XE images" replaced by virtual IOS XE images. https://www.cisco.com/site/us/en/learn/training-certifications/training/modeling-labs/index.html
- autocor-4e-genie-baseline, autocor-4e-ord-playbook-rollout, autocor-4e-post-change-validation: pyATS command names; in the last one, option d now checks each difference against the intended change. https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_diff.html
- autocor-4e-invalid-input-lab: interface name valid on a virtual router, caret placed under the first character of `ospf` (it was one column off).
- autocor-4e-longest-prefix-claim: routes listed in prefix order, as the device prints them.
- autocor-4e-ord-verification-steps: the stem now decides the order "live state, then documentation".
- autocor-4e-rerun-test-set: rewritten (above); NIST action MP-2.3-001 (compare output with known ground truth data). https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- autocor-4e-restconf-409-error-tag: the exhibit matches the RFC 8040 section 7.1 example (`data-exists`, error type `protocol`); the explanation now says that section 4.4.1 names `resource-denied`. No answer depends on the difference. https://www.rfc-editor.org/rfc/rfc8040.html
- autocor-4e-sdk-hallucinated-method: distractor version 2.3.7.9 is not in the SDK's supported list; now 2.3.7.6. https://dnacentersdk.readthedocs.io/en/latest/api/intro.html
- autocor-4e-stale-product-names: distractor c denied a package that exists (`catalystcentersdk` is published next to `dnacentersdk`); rewritten. Same page as above, and https://catalystcentersdk.readthedocs.io/en/latest/

## Changed files: reference titles and wording only

- LLM02 page title is now "OWASP LLM02: 2025 Sensitive Information Disclosure": autocor-4a-privacy-approved-tool, -context-sent, -leaked-secret, -minimize-sample, -prompt-draft, -redact-filter, -redacted-config, -retention-training, -self-hosted. https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/
- Full Ansible, Python and Cisco page titles: autocor-4e-ansible-doc-parameter, -ansible-overridden-vlan, -ansible-replaced-claim, -check-diff-one-host, -check-mode-unsupported, -cml-safe-test, -dd-pre-production-test, -ios-config-parents, -ord-playbook-rollout, -ord-verification-steps, -ospf-area-mismatch, -version-string-compare, -wrong-collection.
- "(Choose two.)" written "Choose two.", as in the brief and in 4a: autocor-4e-accuracy-program, -independent-evidence, -json-payload-fixes, -post-change-validation, -release-documentation, -stale-product-names. Batches 1a, 1b, 1f, 2b, 2c, 3a to 3f, 4b and 4c still had the parentheses when checked.

## Not confirmed / left as is

- autocor-4a-code-validate-scope and autocor-4e-tf-validate-scope test the same fact (what `terraform validate` covers) under two objectives; both kept, since the rule covers the same objective only.
- The Terraform plan exhibit (autocor-4e-tf-plan-replacement) and the Catalyst Center agent traces are authored examples in the documented format, not captured output. The plan was not rerun in this pass.
- The two scores in autocor-4e-rerun-test-set are invented figures; sums checked (52/60 twice).
- www.cisco.com answers 403 to curl; the Cisco pages were read with WebFetch. Read again in this pass: VLAN commands, `show ip interface brief`, ACL sequence numbering, OSPF neighbors, CML, SD-WAN Manager. The other Cisco references rely on the Q-autocor-4e reading.

## For FIX-autocor-course

- Chapter 45, `measuring-accuracy`: "OWASP's "RAG triad" assesses context relevance, groundedness, and question/answer relevance." The attribution is right, but the source is LLM01:2025 Prompt Injection, where the triad serves to spot malicious outputs. Suggested: "OWASP (LLM01, Prompt Injection) recommends evaluating responses with the RAG triad: context relevance, groundedness, and question/answer relevance." https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- Chapter 45, `syntax-impact`: "Running the playbook first with `ansible-playbook --check --diff` against a lab or one device shows the planned removals before anything changes." `ios_vlans` returns the planned `commands` rather than a diff. Suggested: "Running the playbook first in check mode with `-v` against a lab or one device lists the commands it would send, including the `no vlan` lines." https://docs.ansible.com/ansible/latest/collections/cisco/ios/ios_vlans_module.html
- Chapter 45, `failure-modes`: "the `dnacentersdk` and `cisco.dnac` packages keep the old name, the product does not". Still true; add that a separate `catalystcentersdk` package also exists. https://catalystcentersdk.readthedocs.io/en/latest/
