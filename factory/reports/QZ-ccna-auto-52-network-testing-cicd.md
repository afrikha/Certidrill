# QZ-ccna-auto-52-network-testing-cicd: report

File written: `content/ccna-auto/quizzes/52-network-testing-cicd.yaml`. It has 10 questions (`ccnaauto-qz-52-01` to `-10`), English only, `status: draft`. `npx tsx factory/check-quiz.ts ccna-auto 52-network-testing-cicd` reported 0 problems and 0 warnings both before and after the candidate reread. `content:validate` reports no problem for this file; the 7 problems it lists are quizzes of other chapters that do not exist yet.

## Layout

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 5.3.1 | single | 1 | Unicon is the pyATS connection library (sessions, CLI modes), not AEtest, Easypy or the parsers |
| 2 | 5.4.1 | single | 1 | Benefit of small, frequent changes: easier to test, quick to trace and roll back |
| 3 | 5.3.1 | single | 2 | `parse` for one command as a dict, compared with `execute` (text), `learn` (several commands) and `configure` |
| 4 | 5.3.1 | single | 2 | CML lab as a versioned YAML topology file imported by the pipeline (not the testbed, wipe or startup configs alone) |
| 5 | 5.4.1 | single | 2 | Post-deployment verification: `failed=0` does not prove the operational state |
| 6 | 5.3.1 | single + Python exhibit | 3 | Multi-OS whole-feature snapshot: `learn("ospf")` (OS-independent Ops structure), not per-command `parse` |
| 7 | 5.3.1 | multi (2 of 5) | 3 | Lab fidelity: Catalyst 8000V (IOS XE) nodes and production-like startup configurations (digital twin) |
| 8 | 5.4.1 | dragdrop | 3 | Problem to pipeline component: lint, lab with tests, approval gate, artifacts (distractors: post-deployment checks, runners) |
| 9 | 5.4.1 | ordering + GitLab exhibit | 3 | Run with a failed pyATS test: syntax, build lab, lab playbook, failed tests, `after_script` deletion; no deploy and no manual job |
| 10 | 5.4.1 | multi (3 of 6) | 3 | Reject an AI assistant's bad recommendations: pyATS on Windows runners, dropping lint, lab tests only after merge |

None of these repeats a decision of the 32 mock-exam questions for 5.3.1 and 5.4.1 (`ccnaauto-5a-sim-*`, `ccnaauto-5b-cicd-*`). Those already cover tool matching, `learn` read-out, testbed purpose and hostname, the external connector, the client version, the CML lifecycle order, `pyats[library]`, agentless, diff exclusion and reading, the job testbed plugin, CI definition, delivery vs deployment from exhibits, components, benefits (lab errors, traceability), secrets, saved plan, exit code 2, preview commands, syntax check, rollback by revert and stage matching.

## Sources fetched (2026-12-08)

- pubhub.devnetcloud.com:
  - pyATS "Getting Started": Linux and macOS only, `pyats[library]`, `execute`/`configure`, AEtest structure, job archive.
  - Unicon index "Unicon: The Connection Library": the standard CLI connection implementation for pyATS; CLI modes; rejected commands.
  - Genie cookbook: `parse`, `learn`, hostname.
  - Genie "Introduction": Ops "common object structure", "compatible with all operating systems".
  - "Genie Learn" and "Genie Diff".
  - virl2_client models API: `download()` returns YAML, `import_lab(topology)`, `wipe`, `remove()` needs a stopped and wiped lab.
  - virl2_client Examples: `node.config` startup configuration.
- www.cisco.com: "Cisco Modeling Labs" (real VM images, digital twin, API) and "What is CI/CD?" (small changes, automated tests).
- dora.dev "Working in small batches": smaller changes are easier to review, merge and roll back.
- developer.hashicorp.com "Running Terraform in automation": human review before apply, plan kept as a build artifact.
- docs.ansible.com "ansible-playbook": `--syntax-check`, `--check`, `--diff`.
- docs.gitlab.com CI/CD YAML reference, checked only and not cited because the host is not in `lib/vendors.ts`. It confirms three points: `after_script` runs when the job fails with `script_failure`; jobs of one stage run in parallel; if a job fails, jobs in later stages do not start.

## Doubts and unverified points

1. **GitLab semantics in Q9** (stage order, `after_script` after a failed script, later stages skipped) were checked on docs.gitlab.com. That host cannot be cited, so Q9 cites pyATS and `ansible-playbook` pages that do not describe GitLab. It would help to add docs.gitlab.com to the accepted hosts, as the Q-ccna-auto-5b report also suggested. Q9 states in the stem that `pyats run job` exits with a non-zero code: the exit-code behaviour of Easypy on failed tests was not verified.
2. **pyATS on Windows (Q10a)**: the Getting Started page lists only Linux (CentOS, RHEL, Ubuntu, Alpine) and macOS; it does not say "Windows not supported" in words. The chapter says "runs on Linux and macOS". The Python versions on that page (3.7 to 3.10) look out of date, so they were not used.
3. **Q3/Q6**: the statement that `execute` returns the output as text comes from the docs' examples (`output = device.execute(...)`, printed), not from an explicit return-value sentence. In Q6, the claim that per-command parser structures are not shared across platforms is worded carefully ("the structure of its own command on its own platform"). No page compares the IOS XE and NX-OS `show ip ospf neighbor` schemas.
4. **Q7**: that one command "behaves differently" on IOSv and IOS XE is a stated premise, not a claim about a specific command. Catalyst 8000V as the IOS XE reference platform comes from the chapter; the fetched CML page says only "real VM images".
5. **`get_pyats_testbed()`**: the current virl2_client API page documents `Lab.get_pyats_testbed()` without a deprecation mark, while the Q-ccna-auto-5a report says the source marks it as deprecated. It is not used here; the chapter does not mention it either.
6. **Chapter**: I found nothing wrong or out of date in chapter 52 for what the quiz uses. The Unicon row ("logs in over SSH or Telnet, handles prompts, runs commands") matches the Unicon docs.
