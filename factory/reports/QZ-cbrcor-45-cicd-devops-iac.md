# QZ-cbrcor-45-cicd-devops-iac — quiz, CBRCOR chapter 45 (2026-12-22)

10 questions: single 6 (01 to 06), multi 1 (07, choose two), ordering 1 (08), dragdrop 2 (09, 10). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 4.11.1 in 01, 04, 09; 4.12.1 in 03, 05, 07; 4.13.1 in 02, 06, 08, 10. The correct answer is longer than every other option in 2 of the 6 single questions (01 by one character, 02 by two).

## Sources read

- GitLab: CI/CD pipelines, YAML syntax reference (parts on `stages`, `when`, `rules`), Control how jobs run, CI/CD variables, Immutable container tags, Deployment safety.
- DORA: metrics guide, version control, test automation, deployment automation, streamlining change approval, small batches, monitoring and observability.
- NIST SP 800-204D (text of the PDF, section 5.2.1), OpenGitOps principles.
- Ansible: handlers. HashiCorp: `plan`, state, resource drift, `lifecycle`.
- WebFetch returned extracts of most web pages, not the full text.
- Question 06: the same task and a handler were run with ansible-core on a local file (a harmless command replaced the reload): `ok=2 changed=2` on the first run, `ok=1 changed=0` on the second, handler not run. The reload of a real SSH service was not run.

## Differences from the mock-exam questions and the other quizzes

- 01: jobs of one stage after a failure. `cd-exit-code-hidden` and `cd-needs-skips-scan` treat a gate that doesn't work.
- 02: a revert gives an empty database. `iac-rebuild-after-incident` lists the actions around a rebuild.
- 03: two metrics read together. `do-compute-metrics` calculates, `do-batch-size` treats large releases.
- 04: the edit that turns delivery into deployment. `cd-choose-delivery` names the practice.
- 05: a console change removed by the next deployment. In `cd-older-pipeline-last`, an older pipeline finishes last.
- 06: handler added after the change. No mock-exam question uses a handler.
- 07: choice of improvements from the time per step. `do-lead-time` calculates one lead time.
- 08: containment by hand while a tool corrects drift. No mock-exam question has this case.
- 09: four incidents, four components. `cd-match-component` matches definitions; in `cd-digest-differs`, the image is built twice, here a version is overwritten.
- 10: four differences in one plan, four decisions. `iac-refresh-only` and `iac-plan-replace` have one difference each.

## Choices and doubts

- 02: no accepted page says in one sentence that a revert doesn't bring the data back. The key follows from what the plan and state pages say about the tools. The Amazon RDS page on deletion confirms the loss of data, but its path is not accepted by `lib/vendors.ts`.
- 08: the order rests on the conditions of the stem. SP 800-204D gives the two reactions to drift, not this procedure.
- 10: `admin_ssh` is closed and examined in one decision, so no order between the two is tested. The plan is condensed, and its title says so.
- All figures, names, timelines and addresses are invented; addresses come from the documentation or private ranges.

## Chapter to complete / correct

- Chapter `45-cicd-devops-iac`, section `iac-principles`, the block that starts with "# first run": `admin1    : ok=1    changed=1` and `admin1    : ok=1    changed=0`. The playbook printed above it doesn't contain `gather_facts: false`, so the default task "Gathering Facts" is counted too: the summaries should show `ok=2`. Checked by running the playbook with ansible-core. Add `gather_facts: false` to the playbook, or write `ok=2` in both lines. Source for the keyword: https://docs.ansible.com/projects/ansible/latest/reference_appendices/playbooks_keywords.html (it describes the automatic `setup` task; the extract read doesn't state the default, which the local run showed).
- Same section, "the service must reload its configuration, a step missing from this playbook": add that a handler does this, that it runs only when a task that notifies it reports a change, and that a handler added later doesn't catch up on an earlier change (question 06 tests this). Source: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_handlers.html
- Section `read-pipeline`, "If a job fails, later stages don't start.": add that the running jobs of the same stage continue (question 01). Source: https://docs.gitlab.com/ci/yaml/
- Same section, "Production waits for a person and exists only for the main branch": add that `when: manual` gives this wait, and that a rule without `when` uses `on_success` (question 04). Source: https://docs.gitlab.com/ci/yaml/

## Mock-exam questions to adjust (keys unaffected)

- `cbrcor-4e-iac-read-recap`: six tasks and `ok=6`; with the default gathering of facts, the summary would show `ok=7`, and `fw-d` would show `ok=4` for a failure at the fourth task. State in the stem that the play doesn't gather facts, since the explanation counts the tasks.
- `cbrcor-4e-iac-append-task` (`ok=1`) and `cbrcor-4e-iac-check-mode-skip` (`ok=2`): same remark, less visible, because their keys don't depend on this count.
