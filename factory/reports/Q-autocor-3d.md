# Q-autocor-3d — report (questions, 350-901 AUTOCOR v2.0, objective 3.4.1)

Date: 2026-12-22. English only, every question `status: draft`.

## Output

- 37 questions in `content/autocor/questions/operations/autocor-3d-*.yaml`, all on 3.4.1.
- Types: single 27, multi 6 (5 "Choose two.", 1 "Choose three."), dragdrop 3, ordering 1. No scoring NOTE.
- Difficulty: 9 easy, 19 medium, 9 hard.
- 13 questions with exhibits (testbed files, `pyats` command output, diff files, AEtest and job file code, `.gitlab-ci.yml`).
- Correct single options: a 6, b 8, c 7, d 6.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3d-` → 37 files, 0 problem(s); `npm run -s content:validate -- --cert autocor --prefix autocor-3d-` → 0 problem(s), 0 warning(s).

## Sources and checks

- Fetched: pyATS docs on pubhub.devnetcloud.com (`pyats`, `pyats validate`, `pyats secret`, `pyats run`, `pyats shell`, Using Easypy, Behavior & Flow, Jobfile & Tasks, Section Results, Topology Schema, YAML File Markups, Secret Strings); Genie docs (Genie Learn, Genie Parse, Genie Diff, Useful Libraries); GitLab docs (CI/CD YAML syntax reference, Job artifacts, CI/CD artifacts reports types, CI/CD variables).
- Tested in a scratch venv with pyATS 26.11 (no git, nothing run in the repository), using Unicon's `mock_device_cli` IOS XE mock device where a device was needed:
  - `pyats learn ospf` file names (connection log, `_ops.txt`, `_console.txt`), and the exact summary of `pyats learn "show ip ospf neighbor"` (exception file, "Feature not yet developed for this os"), used as the exhibit.
  - `pyats diff`: summary lines `Identical` / `Only in pre` / diff file path, `-` before `+` for a modified value, `--exclude`, `--list-order` on a `show vlan` parsed list. pyats diff pairs only files named like snapshots: arbitrary names are ignored (no question relies on that).
  - `pyats validate testbed`: "Missing keys: connections" error (with and without `--no-lint`), the YAML error for an unquoted `%ENV{}` (also with `--no-lint`), missing `platform` is only a warning.
  - Credential fallback: a device without credentials gets the testbed-level `default`.
  - `Diff(mode="modified"|"add"|"remove")` and `verbose=True` outputs.
  - `pyats run job`: Passed + Skipped → exit 0, a Failed section → exit 1, a plugin error → exit 3; `--xunit DIR` wrote `xunit.xml` in DIR (the junit question uses the pattern `reports/*.xml`, so it does not depend on the file name); a job file without `main()` is rejected ("did not define main()").
  - IOS XE parser schema and output of `show ip ospf neighbor` (`FULL/DR`, `INIT/DROTHER`) and `show ip interface brief`.

## Doubts and deviations

- **Chapter 33 is wrong about `pyats parse --raw`.** The chapter says "`parse` fails on a command that has no parser for that OS, while `--raw` still saves its text". With pyATS 26.11, `pyats parse "show banana" --raw --output dir` still stops with "Could not find parser" and saves only the connection log; `--raw` saves the console output only for commands that have a parser. No question uses this claim. The FIX pass should correct the chapter's exam trap (table "Useful options" and the trap after "How to choose").
- Following the C-autocor-5 notes: no question depends on the exit code of `pyats diff` or on which OSPF keys are excluded by default. The `dead_time` question states in its stem that the key shows up in the diffs.
- I dropped a planned question on "Feature not yet developed for this os" for a real feature: the docs' example (`acl` on NX-OS) is old and I could not confirm a current feature/OS pair without that model. The message appears only in the exhibit of `autocor-3d-learn-show-command`, with the real output.
- `pyats validate testbed` exits 0 even when it reports errors (seen on 26.11, not documented): no question uses its exit code.
- The topology schema marks `type` as required, but `pyats validate testbed` 26.11 does not report a missing `type` as an error. No question relies on `type` being enforced.
- `autocor-3d-ai-diff-gate` judges an AI assistant's recommendation; it stays vendor-neutral and names no model.
