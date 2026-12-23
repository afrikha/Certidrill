# Q-cbrcor-4b: questions, CBRCOR domain `automation` (2026-12-22)

52 questions, prefix `cbrcor-4b-`: 4.3.1 = 21 (`py-`), 4.4.1 = 14 (`fmt-`), 4.5.1 = 17 (`opp-`). Types: single 37, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 26 medium, 13 hard. Exhibits in 32, more than a third, because modifying a script or recognizing a format needs the text. Correct letters of the single questions: a 8, b 11, c 10, d 8. The correct answer is the longest option in 10 of 37 single questions, and tied for the longest in 13 more (8 of them have four options of identical length, such as line numbers). Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-4b-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.

## Sources read

- Python 3.15.3 documentation: csv, ipaddress, json, argparse, os, datetime, sys, collections, re, unittest, built-in types, built-in functions (`open`), XML modules; tutorial chapters 4, 7 and 8. Requests: Quickstart and Advanced Usage.
- RFC 8259, RFC 4180, XML 1.0 (Fifth Edition); OWASP cheat sheets on XXE and secrets, OWASP page on CSV injection (now on community.owasp.org).
- Cisco: white paper "Designing Security Automation Playbooks", XDR page "About Automation". Splunk SOAR: blocks, approvals. Splunk AI Toolkit: algorithms, scoring metrics. AWS Machine Learning Lens: MLPERF06-BP03 and BP04.
- NIST SP 800-61 Rev. 3: WebFetch could not read the PDF; the text was extracted from the file that it saved. RS.MI and DE.AE searched for automation.
- Most of these pages were read through the summary returned by WebFetch, not word for word (Requests and AWS pages: full text).

## Checked by execution

- 4.3.1: the main expressions, conditions and regular expressions of the options were run with Python 3.13 on the data shown (risk values, missing and null user, time zones, networks, domain list, password spray, argparse defaults). The faulty versions of `py-three-test-cases` were simulated: each good test case reveals one mistake, the three others none.
- 4.4.1: JSON, CSV and XML exhibits read with Python, `jq` and `xmllint`. In `fmt-wellformed-invalid`, the message is real, wrapped on two lines, with an adapted line number.
- Not run: the calls that need a server (`py-internal-ca`, `py-block-loop-order`, `py-silent-failure`), which follow the Requests and sys pages.

## Choices and doubts

- 4.5.1: tables, thresholds, durations and run records are invented. The stem gives the rule that decides.
- Judgment, not a quoted standard: agree on a procedure first (`opp-three-ways`), correct the rule before a playbook (`opp-noisy-rule`), train only on human verdicts (`opp-model-learns-from-itself`), clean labels first (`opp-labels-not-ready`), quarantine rather than deletion (`opp-reversible-action`), guardrails (`opp-blocked-payroll`).
- `opp-playbook-phases`: the white paper gives the phases ingestion, triage, enrichment, containment, reporting; the dependencies are in the stem.
- `opp-noisy-rule`: the white paper also shows a playbook that closes known false positives. The stem says that the cause is one known, documented server, so the exclusion is better.
- `fmt-nested-and-typed`: XML carries types only with a schema, so the stem excludes a schema.
- Close to other questions, with a different decision: `cbrcor-4a-py-missing-field` and `cbrcor-4a-py-report-overwritten` (read the result; here, choose the change), `cbrcor-2e-wf-first-automation` (`opp-net-gain` is a calculation with maintenance), `cbrcor-2c-ati-threshold-capacity` (`opp-closing-threshold` separates critical assets). A question on an HTML page received instead of JSON was removed, because `cbrcor-4c-rp-html-instead-of-json` tests it.

## Chapter to complete / correct

No error found that changes an answer. Points tested but missing:

1. `42-python-scripts`, section `reading-method`, row "Same, with a default value": add "The default is used only if the key is absent: a key with a `null` value still gives `None`. Use `a.get("user") or "unknown"` for both cases." Source: https://docs.python.org/3/library/stdtypes.html
2. `42-python-scripts`, section `small-modifications`, table: add "Make a failure visible to the scheduler: `sys.exit(1)` in the `except` block" (https://docs.python.org/3/library/sys.html) and "Compare with a list read from a file: `strip()` and `lower()` on both sides" (https://docs.python.org/3/library/stdtypes.html).
3. `42-python-scripts`, same section: add "Times with and without a time zone can't be subtracted: use `datetime.now(timezone.utc)`." Source: https://docs.python.org/3/library/datetime.html
4. `42-python-scripts`, section `api-script-errors`, row "`requests.exceptions.SSLError`", "fix the trust, don't disable the check": add "with `verify=` and the path of the company's CA file". Source: https://requests.readthedocs.io/en/latest/user/advanced/
5. `43-data-formats-bash`, section `format-rules`, row "JSON (RFC 8259)": add "Names should be unique in an object: with a repeated name, programs behave differently." Add also "A log export often has one JSON object per line: read it line by line." Sources: https://www.rfc-editor.org/rfc/rfc8259 and https://docs.python.org/3/library/json.html
6. `43-data-formats-bash`, section `choose-convert`, after "escape them before showing them in an HTML dashboard.": add "In a CSV export, a value that starts with `=`, `+`, `-` or `@` can be run as a formula by a spreadsheet." Source: https://community.owasp.org/attacks/CSV_Injection
7. `43-data-formats-bash`, same section, "disable external entities": add "or refuse any document with a `DOCTYPE`". Source: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
8. `41-soar-automation-opportunities`, section `find-opportunities`, after the inventory: add "Deduct the maintenance of the workflow from the time saved." Source: https://www.cisco.com/c/en/us/products/collateral/security/designing-security-automation-playbooks-wp.html
