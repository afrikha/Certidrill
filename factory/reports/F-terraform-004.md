# F-terraform-004 — report (2026-12-28)

610 questions before and after, everything draft. `check-cert.ts`: 0 problem. `content:validate`: 0 problem, 0 warning. `dups.py` 0.5: 80 close pairs (81 before); the pairs printed (the first 60) share an exhibit or words, not a decision.

## 1. Same decision, same answer
The stems and right answers of the 610 questions were read, section by section. 15 later questions replaced (file deleted, new slug, same prefix, objective, type and difficulty; ids without `terraform004-`):

| Kept | Replaced | New question |
| --- | --- | --- |
| 1a-address-then-dns-record | 1a-reference-sets-order | 1a-timestamp-in-an-argument |
| 1a-objects-inside-kubernetes | 1a-repositories-and-monitors | 1a-where-terraform-is-installed |
| 1a-servers-created-by-hand | 2b-clone-without-state | 2b-code-lost-state-intact |
| 2b-second-region-alias | 2b-when-an-alias-is-needed | 2b-provider-of-a-resource-type |
| 3a-fresh-clone | 3a-missing-provider | 3a-module-tested-alone |
| 3a-plan-then-stop | 3b-plan-changes-no-object | 3b-saved-plan-keeps-values |
| 3a-undo-last-change | 3b-return-to-previous-version | 3b-var-not-remembered |
| 1a-script-rerun-after-failure | 3b-resume-after-quota | 3b-tainted-but-healthy |
| 1a-destroy-across-platforms | 3b-destroy-order | 3b-remove-a-cli-workspace |
| 3a-validation-rule-not-evaluated | 4c-default-value-breaks-the-rule | 4c-self-in-a-precondition |
| 4a-remote-state-output | 4b-output-of-a-child-missing | 4b-list-in-an-environment-variable |
| 4a-for-each-all-ids | 5a-list-from-every-instance | 5a-new-label-same-module |
| 4b-value-for-a-shell-script | 7a-raw-for-script | 7a-outputs-of-yesterday |
| 5b-read-an-attribute-for-diagnosis | 7a-one-object-attributes | 7a-whole-state-readable |
| 4b-output-added-but-not-applied | 7a-output-just-added | 7a-quotes-around-a-key |

Close, kept because of the limit of 15 (for the owner or a later pass):
- 3a-module-version-plain-init / 5b-move-to-the-next-major (new constraint, then plain `init`);
- 6a-default-location / 6a-files-of-the-local-backend;
- 2b-second-region-alias / 2b-duplicate-default-configuration (add an `alias`);
- 3b-disposable-environment / 3b-unattended-apply (`-auto-approve`);
- 8a-shell-credentials-not-found / 8a-import-without-credentials (same idea, opposite sides).

The behavior behind the 15 new questions was observed with 1.12.2 (`random`, `local`, `terraform_data`), except 1a-where-terraform-is-installed (documentation). 2b-code-lost-state-intact was run with the local backend, 7a-quotes-around-a-key and 3b-tainted-but-healthy with `terraform_data` instead of a bucket and a server.

## 2. Chapters
Chapter 00 unchanged; 17 to 114 words added to each of the others (`wc -w`). Points added:
- 11: `timestamp()` and idempotence. 21: aliased `provider` block deleted too early, installation without internet. 31: module checked alone, module that nobody calls, `validation` rules.
- 32: `untaint`, destroy-time provisioner, destruction stopped by an error. 41: `ignore_changes` during a replacement.
- 42: order of `.auto.tfvars` files, `-var` valid for one run, list in `TF_VAR_`, `one()`, provider functions. 43: no `self` in a precondition, second run after a failed postcondition, `depends_on` in a `check`, end of the Vault child token.
- 51: SSH address, `?archive=zip`, `path.module`, addresses and label of a call, branch and `-upgrade`, `get -update`. 61: `path` and workspaces, commands that work during a lock, rights on `.tflock`, last `-backend-config`, `errored.tfstate`, `workspace delete`, module of a `moved` block.
- 71: `import` in the root module only, quotes in the shell. 81: `TF_WORKSPACE`, organization token, two sets of the same scope, variables of dynamic credentials.
- **Error corrected** (71): `TF_LOG_PATH` also works with `TF_LOG_CORE` or `TF_LOG_PROVIDER`, not only with `TF_LOG`. Observed; the debugging page still says that `TF_LOG` must be set.
- Already correct: `depends_on` in 41 (Q-4a asked for more precision; an attribute is refused, observed).

Not observed in this pass:
- documentation only: s3 permissions, `?archive=zip`, `TF_WORKSPACE` with a `cloud` block, tokens, variable sets, AWS dynamic credentials;
- `errored.tfstate`: the file name comes from the test of batch 6b; the page only says that the state is written locally and must be pushed;
- `init -upgrade` on a branch (5b), relative path in a module (5a), `depends_on` in a `check` (4c): tests of these batches, not repeated;
- `max_lease_ttl_seconds`: description read in the schema of the vault provider 5.14.0, and Vault's token page; no Vault server was run.

Left out: `TF_DATA_DIR`, state location with `-chdir`, `terraform.workspace` in a child module (not needed at this level).

Length: 21 (2,349 words), 31 (2,245) and 81 (2,330) are above the 2,200 words of the brief; 21, 31 and 81 already were before this pass.

## 3. `course.yaml`
3 to 6 references per chapter, developer.hashicorp.com only, each page opened. Titles are those of the browser tab without the site suffix, except two taken from the heading of the page: `state/purpose` (its tab title is only "State") and the certification page. Nothing else changed.

## Notes
- Pages were downloaded one by one with `curl` and read as text (about 100). No refusal, no 404. No sample question opened; registry.terraform.io pages not opened.
- One provider cache (77 MB), deleted at the end with the other temporary files. No git command.
