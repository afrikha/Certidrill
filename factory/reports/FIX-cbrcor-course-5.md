# FIX-cbrcor-course, part 5: chapters 41, 42, 43, 44 and 45 (2026-12-22)

Five chapters changed, and four reference addresses in the quiz of chapter 43. Section markers, objectives, front matter and minutes are unchanged. No bank question changed, and none found that becomes wrong.
Real corrections: approvers of an asset (41), `confidence` outside the `try`, IPv4-only allow list and IPv6 in the last trap of the log script (42), Ansible summaries (45). The rest is short additions used by a quiz or a bank question.
Checks: `check-cert.ts cbrcor`: 0 problem. `check-quiz.ts cbrcor` with the five quizzes: 0 problem, 0 warning. `content:validate -- --cert cbrcor`: 0 problem, 0 warning.
Words, without code blocks and table bars: 41 2,075 → about 2,290; 42 1,742 → 2,014; 43 1,750 → 1,940; 44 2,030 → about 2,375; 45 2,042 → about 2,310. Chapters 41, 44 and 45 are now above the 2,200 words of the guide, because each addition is tested by a question.

PY = https://docs.python.org/3, MAN = https://man7.org/linux/man-pages, RFC = https://www.rfc-editor.org/rfc, SOAR = https://help.splunk.com/en/splunk-soar, XDR = https://docs.xdr.security.cisco.com/Content, GL = https://docs.gitlab.com/ci, ANS = https://docs.ansible.com/projects/ansible/latest, TF = https://developer.hashicorp.com/terraform

## Changes

### 41-soar-automation-opportunities
- Corrected: "approval by the asset owner" becomes "approval by the approvers assigned to the asset". SOAR/soar-cloud/use-soar-cloud/get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud
- Reusable part: works like a function, with inputs and outputs; a renamed output is corrected in every caller. XDR/Automate/atomic-actions.htm and the Splunk SOAR page "Create a new playbook" (input playbooks)
- A task that contains a workflow runs only with Execute. XDR/Incidents/incident-response.htm
- Workflows of one incident rule run in parallel. XDR/Automate/rules-incident.htm
- Synchronous call. SOAR/soar-cloud/develop-apps/build-playbooks/use-the-playbook-editor-to-create-and-view-playbooks-to-automate-analyst-workflows/run-other-playbooks-inside-your-playbook-in-splunk-soar-cloud
- Broker for internal systems. SOAR/splunk-automation-broker/about-splunk-soar-automation-broker
- Maintenance deducted from the time saved. https://www.cisco.com/c/en/us/products/collateral/security/designing-security-automation-playbooks-wp.html (return on investment, maintenance as a continuous process; the subtraction is a deduction)
- Automatic replies that start the playbook again. RFC/rfc3834
- Empty case without a lookup, stolen secret used outside the platform, share of errors applied to all the closed alerts: logic and arithmetic, no source.

### 42-python-scripts
- Corrected: the conversion of `confidence` is in the `try`. An empty, missing or non-numeric value is reported and the loop goes on. PY/tutorial/errors.html
- Corrected: `NEVER_BLOCK` contains 2001:db8:20::/48; the table says IPv4 and IPv6. PY/library/ipaddress.html (the page doesn't give the result of `in` between the two versions: `False` when run)
- The sample output has two more lines (protected IPv6 address, empty confidence).
- Corrected: IPv6 removed from what the log script ignores; `(\S+)` reads it (run). PY/library/re.html
- Position of the `--apply` test. Checked by running it.
- Constructs: `return`, default list, `and` before `or` (PY/tutorial/controlflow.html, PY/tutorial/datastructures.html), `all([])` (PY/builtins/functions.html), `null` with `get` (PY/builtins/stdtypes.html), file read once (PY/tutorial/inputoutput.html), `timedelta.seconds` (PY/library/datetime.html), unescaped dot and optional group that gives `None` (PY/library/re.html).
- Modifications: `sys.exit(1)` (PY/library/sys.html), `strip()` and `lower()` (PY/builtins/stdtypes.html), time zones and one file per day (PY/library/datetime.html).
- `verify=` with the path of the CA file. https://requests.readthedocs.io/en/latest/user/advanced/

### 43-data-formats-bash
- `[ -s new.txt ]` and `pipefail`, with `set -e` that doesn't see the failure. MAN/man1/bash.1.html
- `$2` and `$NF` in `awk`. MAN/man1/awk.1p.html
- `sort -u` on the pairs to count different hosts. MAN/man1/uniq.1.html, MAN/man1/sort.1.html
- Unique names in JSON (RFC/rfc8259.html); one JSON object per line (checked by running it).
- Excel keeps 15 significant digits. https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7
- Formula in a CSV export. https://community.owasp.org/attacks/CSV_Injection
- Refuse a `DOCTYPE`. https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
- `*` and hidden names (bash(1)), `mv` to a missing directory (mv(1) and run), `x` on a directory (MAN/man7/path_resolution.7.html), `find -newermt` (MAN/man1/find.1.html), `/proc/<PID>/environ` (MAN/man5/proc_pid_environ.5.html).
- Quiz: the addresses of RFC 4180, RFC 8259 and "Built-in Types" are the current ones, as in the bank. Questions and answers unchanged.

### 44-rest-apis
- 301 and 302 may change `POST` into `GET`; 407; 412 with `ETag` and `If-Match`; unknown code treated as x00. RFC/rfc9110.html
- `Age` and `Cache-Control` (RFC/rfc9111.html), `Content-Length` and incomplete response (RFC/rfc9112.html), `application/problem+json` (RFC/rfc9457.html).
- Read timeout = time without data. https://requests.readthedocs.io/en/latest/user/advanced/ (run too: a response sent slowly for 3 seconds passes with a read timeout of 1 second)
- `r.json()` on an empty body and `raise_for_status()` on a 202. https://requests.readthedocs.io/en/latest/user/quickstart/ (run too)
- HTML error from a proxy, with the `Server` header. RFC/rfc9110.html (the header; the reading is a deduction)
- `Authorization` removed on a redirect. https://developer.cisco.com/meraki/api-v1/authorization/
- Fewer scopes when the user has lost rights. https://developer.cisco.com/docs/cisco-xdr/authentication/
- A new key can leave the old one valid; rotation with two valid keys. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- Field ignored by an API, limit on simultaneous requests, offset on a filtered list that shrinks: worded as "some APIs" or as a deduction, no source.

### 45-cicd-devops-iac
- Corrected: `gather_facts: false` added to the playbook, so `ok=1` is right; one sentence says that facts would count as one more `ok`. ANS/reference_appendices/playbooks_keywords.html, ANS/playbook_guide/playbooks_vars_facts.html
- Handler, run only on a reported change. ANS/playbook_guide/playbooks_handlers.html
- `shell` normally skipped in check mode. ANS/playbook_guide/playbooks_checkmode.html and local run
- Jobs of the same stage continue; `needs`; `on_success` without `when`. GL/yaml/
- Hidden exit code (GL/yaml/script/; the effect of `|| echo` is standard shell behavior), cache (GL/caching/), outdated deployments (GL/environments/deployment_safety/).
- Feature toggle (https://dora.dev/capabilities/working-in-small-batches/), expand and contract (https://dora.dev/capabilities/database-change-management/), use of the metrics (https://dora.dev/guides/dora-metrics/).
- Exact version of a module (TF/language/files/dependency-lock), resources outside the state (TF/language/state), `-refresh-only` (TF/tutorials/state/resource-drift), saved plan (TF/tutorials/automation/automate-terraform).

## Scripts run (code extracted from the chapters)

- 42: triage script, modified version and blocking script give exactly the printed outputs. With `--apply`, against a local test server, the script sends only the two addresses of the dry run; a second run gives 409, `present`. A row without its second field is reported too.
- 43: pipelines of `flows.csv`, `pipefail` and `[ -s ]` (each keeps the old list; without them the list is emptied), `mv`, `*`, `-newermt`, `/proc`.
- 45: playbook with ansible-core 2.22.1 on a local copy of the file, without `become`: `ok=1 changed=1`, then `ok=1 changed=0`; `ok=2` with the facts; handler not run after an earlier change.
- Not run: the code blocks that did not change in 44 and 45 (retry function, GitLab file, Terraform plan).

## Not confirmed / left as is

- The Splunk page on calling playbooks says, in the extract returned, that a called playbook gives no value to later blocks, while the page "Create a new playbook" says that input playbooks have outputs for the parent. The chapter speaks only of input playbooks, as the second page does.
- The shorter `PATH` of cron, jitter, idempotency keys and `X-RateLimit-...` names: common practice, unchanged.
- WebFetch returned extracts for the Splunk, Cisco XDR, Meraki and www.cisco.com pages. The other pages were downloaded and searched for the exact passages. No site refused access.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.
