# Q-terraform-004-4a — questions, objectives 4.1.1, 4.1.2, 4.1.3 (2026-12-28)

45 questions, English only: 15 per objective; 35 `single` (6 true/false, 3 true and 3 false), 10 `multi`; difficulty 13 / 23 / 9. Validator: 0 problem.

## Run with Terraform 1.12.2 (own directory `tf/Q-terraform-004-4a`, AWS variables of the environment unset)
- `plan` and `apply` with `random`, `local`, `time`, `terraform_data`: postponed read of a data source and its effect on a resource; removal of the needless `depends_on`; data source and managed file deleted by hand; changed result of a data source; `terraform_remote_state` (local backend) with and without a root output; quoted reference; expressions on `for_each` instances; list in `for_each`; unknown keys; index shift (`1 to add, 0 to change, 2 to destroy`); `one()`, `element()` and `[0]` with zero instance; chained `for_each`; set instances; module instance addresses; `count` added to an existing resource; `count.index` pairing; `prevent_destroy` with a replacement; `ignore_changes` with a replacement; `ignore_changes = all`; `replace_triggered_by` on a resource and on an attribute; addition of `create_before_destroy` alone; its propagation to a dependency and the order of the four operations.
- `validate`: duplicate resource in two files; `resource` and `data` with the same labels; the `lifecycle` arguments refused in a `data` block; `count` with `for_each`; missing prefixes; `depends_on` forms; cycle between two security groups and its correction (aws 6.75.0); `prevent_destroy` with a variable; `replace_triggered_by` with a variable, a local value or a quoted address.
- Every HCL block that stands alone passes `fmt -check` and `validate` (stubs for the variables; `???` replaced by the answer).

## Not run
- No plan or apply with aws. `new-image`, `needless-depends-on`, `optional-output`, `chained-for-each` and `paired-instances` were observed on equivalents with account-free providers. `shared-vpc`, `adopt-bucket`, `autoscaler`, `replacement-downtime`, `hidden-dependency` and `policy-document` rest on the documentation.
- `cbd-facts`: that a platform refuses a second object with the same unique name comes from the `lifecycle` page.

## Documentation and tool differ
- `depends_on`: the documentation accepts only resources and child modules. 1.12.2 `validate` also accepts `[var.x]`, `[local.x]`, `[module.net.id]` and `[path.module]`, and accepts a quoted address with a deprecation warning. No question uses these forms as a wrong answer to "what does Terraform accept". Chapter 41 says "Other expressions are refused": to be made more precise. `trigger-on-variable` has `depends_on = [var.release]` as a wrong option: it is wrong because it causes no replacement, not because of an error.
- The v1.12.x data sources page says that `count` starts at 1; the tool and the `count` page say 0 (already reported in C-terraform-004-2).

## Duplicates
- Replaced because an earlier batch tests the same decision: destroy order (3b, on the coordinator's request), missing instance key (3a), `prevent_destroy` with a deleted block (3b), partial failure of an apply (3b), order of the blocks (1a), deleted `data` block (2b).
- For batch 5a (later task id): `5a-url-of-an-optional-module` and `5a-list-from-every-instance` are close to `4a-optional-output` and `4a-for-each-all-ids` (same expression, on a module instead of a resource).

## Sources
- WebFetch only (summaries, not raw text). No site refused access. No practice assessment or sample question opened. Reference titles are the browser titles without the site suffix.
