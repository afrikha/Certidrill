# QZ-ccna-auto-53-automation-tools-ansible — report

File: `content/ccna-auto/quizzes/53-automation-tools-ansible.yaml`. 10 questions, ids `ccnaauto-qz-53-01` to `-10`, English only. `npx tsx factory/check-quiz.ts ccna-auto 53-automation-tools-ansible` gives 0 problems and 0 warnings, both before and after the candidate reread.

## Coverage

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.6.1 | 1 | single | Where Ansible's managed nodes and groups are defined (inventory) |
| 2 | 5.8.1 | 1 | single | Effect of `become: true` (sudo, default user root, on the managed host) |
| 3 | 5.6.1 | 2 | single | `terraform validate` for a CI check with no APIC access |
| 4 | 5.8.1 | 2 | single | A `.j2` file deployed with `copy` is not rendered |
| 5 | 5.6.1 | 2 | single | Undoing an NSO commit with a rollback file, then `commit dry-run` and commit |
| 6 | 5.6.1 | 3 | single | `--check --diff --limit` together |
| 7 | 5.6.1 | 3 | multi (2 of 5) | Removing an object from the code: Terraform destroys it, Ansible leaves it |
| 8 | 5.8.1 | 3 | single | `user` `password` expects a hash on Linux (written to /etc/shadow as given) |
| 9 | 5.8.1 | 3 | ordering (5 of 7) | Dependency order: group, user, directory, file, service |
| 10 | 5.8.1 | 3 | dragdrop | Task results on a rerun after a variable change and a manual service start |

## Mock-exam overlap

I read all 32 mock questions for 5.6.1 (`ccnaauto-5b-tool-*`) and 5.8.1 (`ccnaauto-5c-ans-*`) and avoided their decisions. Three quiz questions sit close to a mock question, but each tests a different decision:

- Q7 is related to `ccnaauto-5b-tool-choose-terraform`. That question uses "deleting a definition deletes the object" as a requirement for choosing a tool. Q7 asks for the outcome in both tools, and the trap is on the Ansible side.
- Q10 builds on the same facts as `ccnaauto-5c-ans-handler-unchanged` and `ccnaauto-5c-ans-restarted-task`: handlers run only on change, and `restarted` always reports changed. It combines them with a changed variable, a manually started service and per-task statuses, which no mock question does.
- Q5 reuses `sync-from`, `sync-to` and `check-sync` as distractors. They are distractors in `ccnaauto-5b-tool-nso-sync-from` too, but the decision here is rollback, which no mock question covers.

## Verification (pages fetched on 2026-12-08)

- **docs.ansible.com:** inventory intro, become, `copy`, `user`, `service`, handlers, and the `ansible-playbook` CLI. Quotes relied on:
  - `copy`: "If you need variable interpolation in copied files, use the ansible.builtin.template module", and "the parent directory of dest is not created and the task fails if it does not already exist".
  - `user`: `password` takes an "encrypted hash (Linux)", and the module "writes the value directly to /etc/shadow without any validation".
- **developer.hashicorp.com:** `terraform validate` ("does not validate remote services, such as remote state or provider APIs", needs an initialized directory, `init -backend=false`). Resource behavior page: "Destroys resources that exist in the state but no longer exist in the configuration".
- **nso-docs.cisco.com:** "Introduction to NSO CLI" covers `rollback-files apply-rollback-file`, then `commit`, and describes `commit dry-run` as "Show the diff but do not perform commit".
- **man7.org:** useradd(8), "The group name must exist" for `-g`.

## Doubts and unverified points

- **Q7, Terraform reference:** I fetched `https://developer.hashicorp.com/terraform/language/resources/behavior` and the page came back titled "Create and manage resources overview". The URL may now redirect to a new path. I could not confirm this with curl, which got a Vercel security checkpoint.
- **Q8, distractor b:** the page shows `update_password` values `always` and `on_create`. I did not quote which one is the default, and the explanation does not depend on it.
- **Q8, distractor d:** "su does not need sudo group membership" is general Linux knowledge. I did not check it on a fetched page.
- **Q9:** the "user before directory" order rests on `owner` being "as would be fed to chown", which needs an existing user. That failure is inferred; no page states it.
- **Q9, `template`:** the "does not create the parent directory" quote is from the `copy` page, so Q9 deploys the file with `copy`. I did not check the same behaviour for `template`.
- **Q10:** the stated statuses follow the `service` documentation ("started/stopped are idempotent", "restarted will always bounce the service"). I did not verify the exact console labels on a fetched page; `ok` and `changed` also appear in the chapter.

## Chapter or mock-exam errors found

None. One small gap in the chapter: the Rollback row of its comparison table describes NSO rollback but does not name the command. The NSO docs name it `rollback-files apply-rollback-file`. The chapter's text is not wrong.
