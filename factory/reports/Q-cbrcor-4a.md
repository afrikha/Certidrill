# Q-cbrcor-4a — questions 4.1.1 and 4.2.1 (2026-12-22)

38 questions in `content/cbrcor/questions/automation/`: 4.1.1 = 17 (`so-`), 4.2.1 = 21 (`py-`). Single 28, multi 6, dragdrop 3, ordering 1. Difficulty 9 / 20 / 9. 26 questions have an exhibit (most of 4.2.1 needs the code).
Check: 38 files, 0 problem(s). Correct positions of `single`: 7 a, 7 b, 7 c, 7 d. The correct answer is strictly the longest option in 8 of 28 `single` (2 more are ties of equal length).

## Checked by execution

- The Python exhibits were run (Python 3.13, requests 2.34.2) on the data shown or on small test data; the outputs shown are real. The API cases (401 with a JSON body, `clean` on error, `Bearer None`, hash then verdict) were run against a local test server, with equivalent code. The query string comes from `requests` itself.
- Not run: `py-lines-with-effects` (it deletes rules on an invented API).

## Decisions tested (for the quiz authors of ch. 41 and 42)

- 4.1.1: orchestration against one task; new vendor, same action; webhook or polling; forged webhook events; read-only mode and called playbook; parallel duration; call that does not wait; approval on the instance; approval chain; one case; broker for internal systems; wrong label; shared sub-playbook; two workflows on one rule; limits of XDR automation; mechanism names; who does what in a response.
- 4.2.1: missing key; set difference; mutable default; file read twice; `.seconds`; `except` that returns `clean`; 401 read as zero alerts; `params`; pattern without match; purpose of a script (spraying); `all([])`; sort by tuple; substring allow list; mode `w` in a loop; `and` / `or` priority; missing variable in a scheduled run; dots in a regular expression; lines with effects; `ipaddress` networks; expression values; order of a hash script.

## Doubts

- Orchestration against automation: no accepted page read gives two separate definitions. `so-which-orchestration` uses a clear case and cites Splunk and the Cisco white paper, which describe the linked actions.
- The behaviors tested in 4.1.1 (approval chain, read-only mode, call without waiting, workflows of a rule in parallel) are documented for Splunk SOAR or Cisco XDR only. The stem or exhibit states each one, without a product name, except the scope of the approval in `so-approval-on-instance` (approvers belong to the asset) and the role of the broker in `so-internal-systems`: these are the points tested.
- `so-xdr-automation-limits`: the limits of the module are invented and stated in the stem.
- `py-traceback-line`: Python 3.13 also prints a marker line under the code; it is left out of the exhibit.
- Access: `docs.xdr.security.cisco.com/Content/Automate/remotes.htm` and `/Content/Incidents/incident-detail-response.htm` answer 404; not used. www.cisco.com was read with WebFetch, never two pages in one message, but the calls were in the same message as calls to other sites.
- `docs.python.org/3/library/functions.html` and `stdtypes.html` now redirect to `/3/builtins/...`: the new addresses are cited.

## Chapter to complete / correct

- `41-soar-automation-opportunities`, section `mechanisms`, table row "Human decision": "Prompt block, reviewer of an action, approval by the asset owner". The current approval page speaks of **approvers** assigned to the asset (primary, then secondary, then executive), not of its owner; the "About" page still says owner. Proposed: "approval by the approvers assigned to the asset". Source: https://help.splunk.com/en/splunk-soar/soar-cloud/use-soar-cloud/get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud
- Same chapter, to add in `mechanisms` (tested, absent): a called playbook is awaited only if the call is synchronous (https://help.splunk.com/en/splunk-soar/soar-cloud/develop-apps/build-playbooks/use-the-playbook-editor-to-create-and-view-playbooks-to-automate-analyst-workflows/run-other-playbooks-inside-your-playbook-in-splunk-soar-cloud); several workflows attached to one XDR incident rule run in parallel (https://docs.xdr.security.cisco.com/Content/Automate/rules-incident.htm); a broker runs actions on internal systems (https://help.splunk.com/en/splunk-soar/splunk-automation-broker/about-splunk-soar-automation-broker).
- `42-python-scripts`, section `reading-method`, table of constructs: no error found. To add (tested, absent): a file object is read once (https://docs.python.org/3/tutorial/inputoutput.html); `timedelta.seconds` leaves out the days (https://docs.python.org/3/library/datetime.html); `all()` of an empty list is `True` (https://docs.python.org/3/builtins/functions.html); a mutable default value is kept between calls (https://docs.python.org/3/tutorial/controlflow.html); `and` binds before `or` (https://docs.python.org/3/tutorial/datastructures.html); an unescaped dot matches any character (https://docs.python.org/3/library/re.html).
