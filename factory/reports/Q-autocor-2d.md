# Report Q-autocor-2d (QUESTIONS, AUTOCOR, domain iac, objective 2.4.1)

## Result

- 47 questions in `content/autocor/questions/iac/autocor-2d-*.yaml`, all `status: draft`, English only.
- Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 12 hard. 15 questions with exhibits (topology YAML, Python, HCL, `.gitlab-ci.yml`, job logs, node tables), each 15 lines or fewer.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2d-` gives 47 files, 0 problems; `npm run content:validate -- --cert autocor --prefix autocor-2d-` gives 0 problems, 0 warnings.
- The answers agree with chapter 24 (`24-cml-simulation.en.md`). No commercial model name and no retired product name.

## Sources fetched

developer.cisco.com CML 2.11 pages: release notes, Starting, Stopping, and Wiping Nodes, Deleting Labs, External Connectors, PATty Tool Mapping Configuration, Cisco Modeling Labs - Free, Importing Labs, Extracting Configurations, Reference Platforms and Images. Also pubhub virl2_client docs (models API, examples), github.com/CiscoDevNet (terraform-provider-cml2 docs index/lifecycle/node/link, virlutils README, cml-community sample topology), and docs.gitlab.com (CI/CD YAML reference, CI/CD variables).

Some details come from the installed packages, read in my scratch folder (virl2_client 2.11.0 and cmlutils 2.7.0, both from PyPI):
- the `run_cli_command()` signature and its docstring (`config_command`, and no `configure terminal`/`end` in config mode);
- the default convergence wait (500 tries, 5 s) and the `RuntimeError` text;
- the version check (last 3 minor versions) and its `InitializationError` text;
- the environment variable names;
- `cml up --provision` ("Blocks execution until all nodes are reachable (default: do not wait)").

## Doubts

1. **pubhub virl2_client "latest" docs.** The docs appear to cover 2.10 and do not list `run_cli_command()`. That method is confirmed by the CML 2.11 release notes (node CLI API) and the 2.11.0 package source. A FIX pass should replace the reference once a 2.11 client page is published on an accepted host.
2. **`--provision`.** The virlutils README does not describe this option. It was verified only in the package source; the README stays as the reference for `cml up` and `cml generate`.
3. **Inferred GitHub titles.** WebFetch returned the title of `lifecycle.md`; the titles of `index.md` and `node.md` follow the same GitHub pattern but were not confirmed one by one. curl to github.com is blocked in this session.
4. **PATty default state.** No fetched page says whether PATty is enabled by default; the questions state that it is enabled. PATty requires a NAT external connector (documented). Chapter 24's table, which offers PATty for cases where "bridging is not possible", is consistent with that.
5. **Duplicates with Q-autocor-2c avoided.** Q-autocor-2c already covers `after_script` teardown, `resource_group` and masked variables. This batch therefore tests other decisions on the same keywords:
   - `after_script` does not run by default when a job times out;
   - its exit code does not change the job status;
   - it runs in a separate shell.
6. **504 known issue (`autocor-2d-cli-api-504`).** It applies to CML 2.11.0, and the release notes plan the fix for 2.11.1. Once 2.11.1 ships, the question must keep "2.11.0" in its stem (it already does) or be retired.
7. **Topology schema version.** No answer depends on its number (FIX note C-autocor-3).
