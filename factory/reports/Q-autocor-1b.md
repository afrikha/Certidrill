# Q-autocor-1b — report (questions, 350-901 AUTOCOR v2.0, objective 1.2.1 Terraform)

Date: 2026-12-22. 55 questions written in `content/autocor/questions/automation/autocor-1b-*.yaml`, all `status: draft`, English only.

## Counts and checks

- Types: single 40, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 14 hard.
- Exhibits: 15 of 55 (27 %), a little under a third: plan outputs, provider/resource HCL, a lock error, a validate error, a CI job.
- `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1b-` → 55 files, 0 problem(s). `npm run -s content:validate -- --cert autocor --prefix autocor-1b-` → 0 problem(s), 0 warning(s).
- Single answers: a 9, b 11, c 11, d 9.

## How facts were checked

- Provider `CiscoDevNet/iosxe` 1.3.0: schema dumped with `terraform providers schema -json` (Terraform 1.17.3, provider copied from the C-autocor-1 scratch cache into my scratch folder); docs of the provider read from the repository at tag v1.3.0 and compared with `main` (identical for every page cited). References point to the `main` blob pages on github.com/CiscoDevNet (accepted path).
- Every HCL fragment used in a stem, exhibit or correct option was run through `terraform validate` and `terraform fmt -check` in the scratch folder (vlans bulk map, switchport trunk/access, standard ACL, interface OSPF, SVI, snmp_server with for_each and delete_mode, import with `"1,sw2"`, moved/removed blocks, prevent_destroy, data source interpolation, count, commit, save_config, `secret_wo` with an ephemeral variable). The wrong `items` list form and `secret` fed by an ephemeral variable were confirmed to fail validation.
- Exhibit outputs reproduced locally, not invented: the `auto_commit = false` / `reuse_connection = false` provider error (plan with dummy credentials, no device), the `Invalid provider configuration reference` validate error, the state lock error (two local runs; "Error message" and "Path" lines trimmed, "Who" changed to a runner name).
- HashiCorp pages fetched: plan, apply, validate, fmt, variables (precedence, sensitive, ephemeral), state locking, sensitive data, import overview, import block, removed block, moved block, write-only arguments, lifecycle, data sources, dependency lock file, version constraints, state rm, for_each, resource drift tutorial, generating configuration, provider configuration, plan tutorial.

## Doubts and decisions

1. **Plan output extracts.** The destroy and drift plan extracts omit the `id` line, whose exact value for IOS XE paths I could not reproduce without a device; the destroy extract keeps the "(because … is not in configuration)" line that Terraform prints. No answer depends on hidden attribute counts.
2. **Saved plan with `-var`.** Terraform 1.17.3 rejects `-var` with a saved plan, but with the message "Value for undeclared variable" rather than a clear "cannot set options" error; no question uses that message. The saved-plan question relies only on the documented behaviour (`-auto-approve` ignored, no planning option with a saved plan).
3. **`removed` block `destroy` default.** The documentation says that by default Terraform destroys the resource and does not state whether `destroy` is required; questions always write `destroy = false` explicitly.
4. **Refresh-only with lost state** (autocor-1b-lost-state): the answer rests on refresh updating only objects already in state (general Terraform behaviour, consistent with the drift tutorial); the docs do not state it in those words.
5. **Count index shift** (autocor-1b-count-index-shift): the stem says the plan "proposes changes" to the shifted instances without saying in place or replacement, because whether a `vlan_id` change forces replacement could not be checked without a device.
6. **Ephemeral variable refused in `secret`** confirmed by `terraform validate`; the HashiCorp page only says ephemeral variables "add restrictions".
7. **Overlap avoided** with `autocor-1e-terraform-plan` (drift reverted by apply): no 1b question tests that decision; `autocor-4e-tf-validate-scope` (AI domain) is close to `autocor-1b-offline-commands`, which tests fmt + validate together on an offline runner.
8. No commercial model name, no RESTCONF `url`/`protocol` presented as valid (C-autocor-1 decision followed), nothing on the exit code of `pyats diff`.
