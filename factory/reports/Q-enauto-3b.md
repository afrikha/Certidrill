# Q-enauto-3b — question report (2026-12-22)

34 standalone questions (objective 3.2.1, controller-based automation with Python) in `content/enauto/questions/controller/enauto-3b-*.yaml`: single 25, multi 6, dragdrop 2, ordering 1; difficulty 8 / 18 / 8; 15 with exhibits. Validator: 0 problem(s). All draft. Platforms: Catalyst Center, SD-WAN Manager, Meraki, and a few comparisons.

## Checked

- All reference pages were fetched. `developer.cisco.com` often redirects to its home page: several pages needed many attempts.
- Fields and paths: Catalyst Center OpenAPI 3.1.6 and SD-WAN Manager OpenAPI 26.2 (copies saved by task C-enauto-3).
- `catalystcentersdk` 3.2.3.0.5 and `meraki` 4.7.0 from PyPI: method names and parameters checked. Run locally: the default base URL (the SDK really sends the login to the public sandbox; the request was intercepted), the `None` returned with `simulate=True`, and the expressions on the Command Runner result.
- `python` exhibits compile, `json` exhibits load. Nothing was sent to a real controller.

## Points of the course reports that no answer depends on

Response fields of the SD-WAN job status, the maximum number of SD-WAN sessions, PnP and network profiles, `cisco.dnac` or `cisco.catalystcenter`.

## Doubts

- `enauto-3b-cc-command-runner-report` shows the structure of the result file (`deviceUuid`, `commandResponses`, `SUCCESS`, `FAILURE`, `BLACKLISTED`). The API page used as reference documents the request and the task, not this file. The structure comes from chapter 32 and the ENCOR bank; the Command Runner guide page could not be fetched today.
- `enauto-3b-cc-v1-deployment-status` relies on the documented reply of version 1 (`deploymentId` holds a UUID), not observed on a controller.
- `enauto-3b-cc-target-hostname`: a DevNet guide sends `hostName` with the type `MANAGED_DEVICE_IP`, against the field descriptions of the API. This combination is deliberately not among the options.
- `enauto-3b-mk-simulate-traceback`: the README documents the simulation mode; the `None` value comes from running the SDK. The traceback in the exhibit was written by hand from that error.
- Titles of the SDK pages contain a version number that will change.

## Incident

While stopping my own download script, I ran `pkill -f "f1.py"`, a pattern that would also match a script of the same name started by another agent. If a parallel task lost a process at about that time, this is the cause.
