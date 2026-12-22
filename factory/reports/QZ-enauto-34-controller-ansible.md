# QZ-enauto-34-controller-ansible — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/34-controller-ansible.yaml`, all on 3.4.1 (the only objective of the chapter): 6 single (02–06, 08), 3 multi (01, 09, 10), 1 dragdrop (07). `check-quiz.ts enauto 34-controller-ansible`: 0 problem(s), 0 warning(s).

## Checked by running

ansible-core 2.22.1 and `cisco.meraki` 2.26.1 (SDK 4.7.0) against a local HTTP server, no real controller:

- 04: `uri` sends one request without credentials after a 401 reply that has no `WWW-Authenticate`; with `force_basic_auth: true`, the first request has them.
- 06: the four expressions evaluated on data with the structure of the exhibit.
- 07: the five tasks of the exhibit, and the write requests received.
- 08: rendering of the template text with the extra variables (`debug`, not the Catalyst Center module).
- 09: `--check` without the correction, with each correction alone, and with both, on a shortened copy of the tasks.
- 10: both runs, with the tasks of the exhibit and a `debug` handler.

01, 02, 03 and 05 were checked in the documentation.

## Unverified facts

- No `cisco.dnac` or `cisco.ise` module was run. In 06, the content of `sgts` is written from the documented return value `ise_response`; it isn't a capture.
- 03: that ERS uses port 9060 comes from the chapter; the module page only says that the port depends on the service.
- 04: the reply without `WWW-Authenticate` is a premise of the stem. No statement is made about a particular product.
- 07: the module pages list the write paths but don't describe the comparison. The behavior comes from the chapter, the code of the collection and the test. A real Dashboard could refuse to bind a network that is already bound; the question is only about the request sent.
- 08: that `state: merged` updates an existing template comes from the chapter and the examples of the module page.
- 05: the duration of the job and the validity of the token are premises. No status field is named (doubt 6 of C-enauto-4).
- `developer.cisco.com` often didn't answer. The SD-WAN "Device Template" page was read; the Catalyst Center pages on projects and deployment weren't, so 10 uses variables instead of paths.

## Chapter 34: points to correct (not edited; no answer depends on them)

- **`shared-options` and key points**, "Check mode is not supported by the modules of these three collections": too broad, as Q-enauto-3d already says. `network_device_info` and `task_info` support it.
- **`shared-options`, table, `dnac_version`**: the default isn't the same in all the modules. It is 2.2.3.3 in `template_workflow_manager` and 2.3.7.6 in `network_device_info` (collection 6.31.3). Question 02 names the module.
- **`meraki`, playbook**: the VLAN task gives `id` but not `vlanId`, the path parameter. In the test it worked, because the module falls back on the list of VLANs, but it printed an SDK error (`missing 1 required positional argument: 'vlanId'`). Add `vlanId: "120"`, as the mock-exam questions do.
- **`meraki`, `networks_bind`**: add that the task reports `ok`, not `changed`, although it sends the POST.
- **`execution-model`, SDK trap**: the Meraki modules import the SDK in the Python that runs `ansible-playbook`, not in `ansible_python_interpreter` (Q-enauto-3d). Question 01 says only "the environment that Ansible uses".
- **`ise`**: the Ansible 11 page says that `cisco.ise` is considered unmaintained and will be removed from Ansible 12. It is still installed with `ansible-galaxy collection install cisco.ise`. One sentence is enough.
- **`sdwan-uri`**: the token of the example lasts 900 seconds. A poll of a long job needs a longer `duration` or a new login.

## Mock-exam questions

The 34 questions of 3.4.1 were read; no error noticed. `enauto-3d-ise-cell-needs-ids` uses `sourceSgtId`, as the examples of the module page do; the parameter table of the same page writes `sourceSGtId`.

Closest pairs, with different decisions: 05 and `workflow-task-timeout` (one more decision here: follow the current job, don't send it again), 06 and `ise-cell-needs-ids` (extract the ID from the result of a loop), 07 and `meraki-drift-not-seen` / `bind-only-unbound` (predict the requests), 08 and `unsafe-controller-template` (no error, wrong content stored), 09 and `check-mode-requests` (repair a playbook), 10 and `uri-status-202` / `uri-make-idempotent` (consequences of a second run).
