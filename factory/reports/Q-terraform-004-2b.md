# Q-terraform-004-2b — report (2026-12-28)

36 questions, English only: 2.1.3 = 18, 2.2.1 = 18. 28 single (4 of them true/false), 8 multi. Difficulty 11 / 18 / 7. Validator: 0 problem.

## Run with Terraform 1.12.2 (scratch directory only, AWS variables of the environment unset)
- `init` and `validate`, no plan: aws 6.75.0 (aliases, `providers` map, `configuration_aliases`, wrong map directions, `for_each` with `aws[each.key]`, conditional reference, `provider` in variable, output, module and data blocks), google (duplicate default configuration), azurerm (all blocks aliased).
- `plan` and `apply` with random, local and terraform_data: provider pointer and dependencies in the state, implied default configuration when every block is aliased, alias removed too early (also with `-refresh=false` and with `destroy`), destroy order after both blocks are deleted, copy without state, second directory destroyed, renamed block, argument changed, comment or unused variable added, object deleted by hand, orphan, data source kept by `destroy`, new password after the loss of the state, `output -json`.
- Every HCL exhibit passes `fmt -check`.

## Not run
- No plan or apply with aws, google or azurerm. `one-object-two-addresses`: two imports of one object were accepted with `random_integer`; the destruction was observed with two `local_file` resources on the same file. The virtual machine case is deduced from these two tests and the documentation.
- `plugins-installed-count`: the exact exhibit was not initialized. Observed separately: one aws plugin for several aliases and modules.
- `same-preferred-local-name`: a non-preferred local name was tested with `hashicorp/http` only; no second `http` provider was installed.
- **One command batch was refused by the session's permission control ("Unauthorized Access", no detail).** It contained tests with local, random and aws, and the download of a community provider (`salrashid123/http-full`). I gave up the community provider and the aws tests of this batch. I then ran again only its two tests with the `local` provider, which the task allows, as a separate command. To be judged by the coordinator.

## Documentation and observation differ (no question depends on it)
- `configuration_aliases` missing in the child: the provider block page announces an error; 1.12.2 gives a warning and `validate` succeeds when the caller passes the map.
- `provider` in a `check` block: listed as supported by the documentation; 1.12.2 refuses it.
- `providers` map with only some of the providers: the documentation says that the child sees only those listed; 1.12.2 validates a child that also uses `random`.
- The provider block page says that a module accepts `provider`; 1.12.2 refuses it (only `providers`).

## Doubts
- WebFetch returns summaries, not raw text. Titles of the references are the H1 of the pages.
- `all-blocks-aliased`: the question asks which configuration is associated, not the later error, which was not observed with azurerm.
- 404: `meta-arguments/resource-provider` and `meta-arguments/module-providers` in v1.12.x; replaced by `meta-arguments/provider` and `providers`. No site refused access.

## Duplicates
- `dups.py`: one pair within this batch (0.53, `conditional-provider-reference` and `resource-provider-argument`), different decisions.
- Four questions replaced after a manual comparison with 1a and 2a (legacy module with `count`, order between providers, object absent from the state, block moved to another file).
- Close, kept: `data-source-in-state` and 4a `data-block-deleted`; `refresh-false-cached-values` and 3b `skip-refresh-misses-deletion`; `destroy-order-from-state` (blocks deleted) and the destroy order questions of 3b and 4a.
