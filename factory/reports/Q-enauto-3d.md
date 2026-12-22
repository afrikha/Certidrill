# Q-enauto-3d — question report (2026-12-22)

34 standalone questions on objective 3.4.1 in `content/enauto/questions/controller/enauto-3d-*.yaml`, English only, draft.
Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 9 easy, 18 medium, 7 hard. 17 questions have an exhibit.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-3d-` and `content:validate`: 0 problem(s).

## Checks

- **Module options**: read in full text on the docs.ansible.com pages of `cisco.dnac` 6.31.3, `cisco.meraki` and `cisco.ise`. No `cisco.dnac` or `cisco.ise` module was run, and nothing was sent to a real controller.
- **Run with ansible-core against a local HTTP server**: `uri` with a 202, `uri` and Meraki modules with `--check`, `check_mode: false`, `run_once` / `serial` / `throttle` / `delegate_to`, `file` and `template` lookups with undefined variables, `!unsafe`.
- **Run with `cisco.meraki` 2.26.1 against the same server** (archive already in the scratch folder of C-enauto-4; the repository isn't one of those excluded): comparison of the given parameters only, POST at each run for `networks_bind`, `meraki_simulate`, group names of the dynamic inventory.
- DevNet: rate limit, action batches, SD-WAN authentication and "Get task by Id" read with WebFetch, which summarizes.

## Doubts

- **`meraki-drift-not-seen`** and **`bind-only-unbound`**: the behavior was observed in the code and in the local test; the reference pages list the options and API paths but don't state it.
- **`task-poll-condition`**: the meaning of `endTime` comes from the DevNet guide on asynchronous APIs, read in a copy left by C-enauto-3. The page itself didn't answer today, so the question cites "Get task by Id", which only lists the fields.
- **`ise-cell-needs-ids`**: the Ansible page only names the parameters `sourceSgtId` and `destinationSgtId`. That they take the `id` of the object follows chapters 34 and 35; the error returned by ISE isn't quoted.
- **`backup-site-plus-filter`**: relies on the note of the module page (devices of the site plus devices that match the other criteria), not tested.
- **`dd-catc-modules`** and **`sync-running-startup`** use the same option (`sync_device_config`), with different decisions. `enauto-3b-cc-save-unsaved-configs` covers the same need with Python.
- `cisco.dnac` is deprecated in favor of `cisco.catalystcenter`: said once, in `workflow-over-resource`. No answer depends on the installed collection.

## Points to correct in chapter 34

- "Check mode is not supported by the modules of these three collections" is too broad: the `cisco.dnac` pages of `network_device_info` and `task_info` say "Supports check_mode", and `cisco.meraki.networks_info` ran with `--check`. The resource modules and the workflow managers don't support it.
- The SDK must be in the environment of `ansible_python_interpreter` for the workflow managers. The Meraki modules, and others whose page says "This module has a corresponding action plugin", import the SDK in the Python that runs `ansible-playbook` (observed with Meraki). `sdk-interpreter` therefore uses a workflow manager.
- `networks_bind` reports `ok`, not `changed`, although it sends the POST: `changed` can't be used to detect a new bind.
