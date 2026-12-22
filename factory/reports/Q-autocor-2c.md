# Q-autocor-2c — report

- 47 questions (all `status: draft`, English only) in `content/autocor/questions/iac/`, prefix `autocor-2c-`, all on objective 2.3.1.
- Types: single 34, multi 8 (seven "Choose two.", one "Choose three."), dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 12 hard. 16 questions have exhibits (`.gitlab-ci.yml` fragments, jobs). Correct single answers: a 6, b 9, c 8, d 11.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2c-` → 47 files, 0 problem(s); `npm run content:validate -- --cert autocor --prefix autocor-2c-` → 0 problem(s), 0 warning(s). I parsed every exhibit and every inline YAML option with a YAML parser in the scratch folder.
- The questions match chapter 22: four stages, `needs`/`dependencies`, artifacts vs cache, `when: manual` inside `rules` vs at job level, `resource_group`, protected and masked variables, saved Terraform plan, `-detailed-exitcode` in post-validation. Every question tests the construction of a pipeline (keyword, stage, order). Failure diagnosis is left to 2b.

## Sources fetched (2026-12-22)
docs.gitlab.com: CI/CD YAML syntax reference (whole page, in three parts), Job artifacts, Caching, CI/CD variables, Predefined CI/CD variables, Control how jobs run, Specify when jobs run with rules, Resource group, Environments, CI/CD artifacts reports types. developer.hashicorp.com: terraform plan, apply, fmt. docs.ansible.com: ansible-playbook. pubhub.devnetcloud.com: pyats run, pyats validate, pyats shell, Using Easypy, Behavior & Flow (return codes), Genie Learn, Genie Diff.

## Doubts and choices
- **Default artifact lifetime.** The Job artifacts page does not say "30 days": without `expire_in`, the instance setting applies. Chapter 22 says 30 days. No question depends on that value.
- **`pyats learn` / `pyats diff`.** The Genie pages show only the forms `genie learn` and `genie diff`. The questions use `pyats learn` and `pyats diff`, as chapter 33 does (pyATS 26.x), with the same arguments (several features, `--output`, two directories). The `pyats_learn.html` and `pyats_diff.html` pages return 404.
- **`ansible-lint --profile production`** (question `autocor-2c-allow-failure-lint`): a real ansible-lint option, but its documentation is not on a host accepted by `lib/vendors.ts`. No answer depends on it; only the GitLab keyword matters.
- **Behavior of a job-level `when: manual`** (`manual-job-level`, `multi-blocking-manual`): based on the documented `allow_failure` defaults (`true` at job level, `false` inside `rules`) and on the blocking behavior described in "Control how jobs run".
- **`process_mode` of a resource group**: the documentation says to change it through the API. The question does not name an API endpoint.
- No model identifier and no commercial AI vendor name in the files.
