Topic 3.2 asks you to construct Python solutions that manage and monitor configurations through a controller. The code changes less than you might expect from one platform to another: authenticate, find identifiers, send the change, follow an asynchronous job, verify. The exam tests the differences: which header carries the token, what the write call really returns, how a list is paginated, and which SDK option prevents a mistake. This chapter introduces the authentication of the three APIs, then builds one configuration task and one monitoring task on each. Generic retry and pagination code is assumed from AUTOCOR.

<!-- section: authentication | objectives: 3.2.1 -->
## Authentication compared

| | Catalyst Center | SD-WAN Manager, JWT (20.18.1 and later) | SD-WAN Manager, session | Meraki dashboard |
| --- | --- | --- | --- | --- |
| Request | `POST /dna/system/api/v1/auth/token`, Basic authentication | `POST /jwt/login`, JSON body | `POST /j_security_check`, **form** body | None: API key |
| Credential in later calls | `X-Auth-Token` | `Authorization: Bearer` | Cookie `JSESSIONID` | `Authorization: Bearer` |
| Extra header for writes | No | `X-XSRF-TOKEN` (`csrf` from the login reply) | `X-XSRF-TOKEN` from `GET /dataservice/client/token` | No |
| Lifetime | 60 minutes | 30 minutes by default, `duration` up to 7 days | 30 minutes idle, 24 hours in total | Until the key is revoked |
| When it ends | 401: request a new token | `POST /jwt/refresh`, or log in again | Log in again; `POST /logout` when finished | Generate a new key |

```python
import requests


class SdwanManager:
    """Session login, valid on every release."""

    def __init__(self, host, username, password, ca_bundle):
        self.base = f"https://{host}"
        self.http = requests.Session()
        self.http.verify = ca_bundle
        login = self.http.post(
            f"{self.base}/j_security_check",
            data={"j_username": username, "j_password": password}, timeout=30)
        login.raise_for_status()
        if "<html" in login.text.lower():
            raise PermissionError("SD-WAN Manager refused the credentials")
        token = self.http.get(f"{self.base}/dataservice/client/token", timeout=30)
        token.raise_for_status()
        self.http.headers["X-XSRF-TOKEN"] = token.text

    def call(self, method, path, **kwargs):
        response = self.http.request(
            method, f"{self.base}/dataservice{path}", timeout=60, **kwargs)
        response.raise_for_status()
        return response.json() if response.content else None

    def close(self):
        self.http.post(f"{self.base}/logout", timeout=30)
```

With JWT, the login is a JSON request and both headers come from its reply:

```python
def jwt_session(host, username, password, ca_bundle):
    http = requests.Session()
    http.verify = ca_bundle
    reply = http.post(f"https://{host}/jwt/login", timeout=30, json={
        "username": username, "password": password, "duration": 3600})
    reply.raise_for_status()
    tokens = reply.json()
    http.headers["Authorization"] = f"Bearer {tokens['token']}"
    http.headers["X-XSRF-TOKEN"] = tokens["csrf"]
    return http
```

> **Exam trap.** A wrong password on `/j_security_check` does not raise an HTTP error: the reply contains an **HTML login page**. Test the body, not only the status. The JWT login, in contrast, answers 401.

> **Exam trap.** GET requests work and every POST is **refused**: with SD-WAN Manager, the `X-XSRF-TOKEN` header is missing. The cookie alone authorizes only reads.

Close SD-WAN Manager sessions: their number is limited. At the maximum, a new login ends the **least recently used** session, so a script that logs in on every loop can disconnect other clients. The XSRF token belongs to one session: request a new one after each login. Read credentials from environment variables or a vault, never from the code.

<!-- section: catalyst-center-config | objectives: 3.2.1 -->
## Catalyst Center: deploy a template and follow the task

The SDK, `catalystcentersdk`, reads `CATALYST_CENTER_BASE_URL`, `CATALYST_CENTER_USERNAME` and `CATALYST_CENTER_PASSWORD`, requests the token, renews it after a 401, and waits when the server answers 429. (`dnacentersdk` is the older package, from the time of the name DNA Center.)

```python
import time

from catalystcentersdk import CatalystCenterAPI

api = CatalystCenterAPI(verify="/etc/ssl/certs/lab-ca.pem")


def wait_for_task(task_id, timeout=600):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        status = api.task.get_tasks_by_id(task_id).response.status
        if status == "SUCCESS":
            return api.task.get_task_details_by_id(task_id).response
        if status == "FAILURE":
            detail = api.task.get_task_details_by_id(task_id).response
            raise RuntimeError(f"{detail.errorCode}: {detail.failureReason}")
        time.sleep(5)
    raise TimeoutError(f"task {task_id} still running after {timeout} s")


def device_id(hostname):
    found = api.devices.get_device_list(hostname=hostname).response
    if len(found) != 1:
        raise LookupError(f"{hostname}: {len(found)} devices found")
    return found[0].id


def deploy(template_id, version_id, hostname, params):
    reply = api.configuration_templates.deploy_template_v2(
        templateId=template_id,
        forcePushTemplate=False,
        targetInfo=[{
            "id": device_id(hostname),
            "type": "MANAGED_DEVICE_UUID",
            "versionedTemplateId": version_id,
            "params": params,
        }],
    )
    return wait_for_task(reply.response.taskId)
```

Read the design of this code as an exam checklist:

- **The POST changes nothing yet.** It returns a `taskId`. The result is in the task: `status` is `PENDING`, `SUCCESS` or `FAILURE`, and `/tasks/{id}/detail` gives `failureReason`.
- **Only committed versions are deployed.** `templateId` names the template, `versionedTemplateId` the committed version.
- **Three identifiers** come from earlier GET calls: device, template, version. Names are not accepted in their place, except with another target `type`, such as `MANAGED_DEVICE_HOSTNAME`.
- **The loop has an end.** `while status == "PENDING"` without a deadline is a classic fault.

The first version of the deploy call (`/dna/intent/api/v1/template-programmer/template/deploy`) returns a `deploymentId` instead, to be read with `/template/deploy/status/{deploymentId}`.

> **Exam trap.** A task in `SUCCESS` can mean that nothing was sent, because the template did not apply to that device. Verify the result on the device: read the configuration again.

<!-- section: catalyst-center-monitor | objectives: 3.2.1 -->
## Catalyst Center: read and monitor configurations

| Need | SDK method or endpoint | Result |
| --- | --- | --- |
| Inventory | `api.devices.get_device_list(offset=1, limit=500)` | `response` list; `offset` starts at **1**, `limit` at most 500 |
| Last collected running configuration | `api.devices.get_device_config_by_id(...)` | Text in `response` |
| Startup against running, image, other checks | `GET /dna/intent/api/v1/compliance/detail` | One `status` per `complianceType` |
| Live `show` output | Command Runner | Task, then file |

**Command Runner** is the example of a call with two levels of asynchrony. The task's `progress` is a string that contains JSON, with a `fileId`; the output is in that file:

```python
import json


def show(device_uuid, command):
    reply = api.command_runner.run_read_only_commands_on_devices(
        commands=[command], deviceUuids=[device_uuid])
    detail = wait_for_task(reply.response.taskId)
    file_id = json.loads(detail.progress)["fileId"]
    content = api.file.download_a_file_by_file_id(file_id)
    results = json.loads(content.data)[0]["commandResponses"]
    if command not in results["SUCCESS"]:
        raise RuntimeError(f"{command}: {results}")
    return results["SUCCESS"][command]
```

`commandResponses` has three parts: `SUCCESS`, `FAILURE` and `BLACKLISTED`. Command Runner accepts **read-only** commands: configuration goes through templates.

<!-- section: sdwan-config | objectives: 3.2.1 -->
## SD-WAN Manager: change and monitor

Change devices through what SD-WAN Manager manages, a configuration group or a device template. Both end with an identifier to follow at `GET /dataservice/device/action/status/{id}`.

| Step | Configuration group (UX 2.0) | Device template |
| --- | --- | --- |
| Read the current values | `GET /v1/config-group/{id}/device/variables` | `POST /template/device/config/input` |
| Change values | `PUT /v1/config-group/{id}/device/variables` | Modify the returned rows |
| Preview | `POST /v1/config-group/{id}/device/{deviceId}/preview` | `POST /template/device/config/config` |
| Apply | `POST /v1/config-group/{id}/device/deploy` | `POST /template/device/config/attachfeature` (or `attachcli` for a CLI template) |
| Job identifier | `parentTaskId` | `id` |

The device-template sequence with the class above:

```python
def push_values(manager, template_id, uuid, changes):
    rows = manager.call("POST", "/template/device/config/input", json={
        "templateId": template_id, "deviceIds": [uuid],
        "isEdited": False, "isMasterEdited": False})["data"]
    row = rows[0]
    unknown = set(changes) - set(row)
    if unknown:
        raise KeyError(f"not variables of this template: {unknown}")
    row.update(changes)
    row["csv-status"] = "complete"
    row["csv-templateId"] = template_id
    job = manager.call("POST", "/template/device/config/attachfeature", json={
        "deviceTemplateList": [{
            "templateId": template_id, "device": [row],
            "isEdited": False, "isMasterEdited": False}]})
    return job["id"]


def unreachable(manager):
    devices = manager.call("GET", "/device")["data"]
    return [d["host-name"] for d in devices
            if d["reachability"] != "reachable"]
```

- The keys of a row are paths, such as `//system/host-name`. Start from the row that the API returns instead of building it by hand.
- Set `isEdited` to true when you push again after editing a feature template, and `isMasterEdited` after editing the device template.
- Lists are under `data`, not `response`.
- `GET /template/device` lists the device templates with the number of attached devices, a quick check of what is under central management.

> **Exam trap.** The `id` returned by `attachfeature` is not a confirmation. The push can still fail on the device, for example on a rejected value. Read the job until it is finished, then check the result for **each device**.

<!-- section: meraki-config | objectives: 3.2.1 -->
## Meraki: SDK, pagination, limits and action batches

The `meraki` package reads the key from `MERAKI_DASHBOARD_API_KEY`. Most Meraki writes are **synchronous**: the reply to a PUT is the new configuration, and there is no task to follow.

```python
import meraki

dashboard = meraki.DashboardAPI(suppress_logging=True, maximum_retries=5)


def move_voice_vlan(org_id, network_id, vlan):
    devices = dashboard.networks.getNetworkDevices(network_id)
    actions = []
    for device in devices:
        if not device["model"].startswith("MS"):
            continue
        for port in dashboard.switch.getDeviceSwitchPorts(device["serial"]):
            if port["type"] == "access" and port.get("voiceVlan") != vlan:
                actions.append(dashboard.batch.switch.updateDeviceSwitchPort(
                    device["serial"], port["portId"], voiceVlan=vlan))
    for start in range(0, len(actions), 100):
        batch = dashboard.organizations.createOrganizationActionBatch(
            org_id, actions[start:start + 100],
            confirmed=True, synchronous=False)
        print(batch["id"], batch["status"])
```

With more than five batches, this loop relies on the SDK, which waits and retries when the dashboard refuses a batch. Code without the SDK must wait for a batch to finish before it sends the next one.

| Topic | Rule |
| --- | --- |
| Rate limit | 10 requests per second per **organization**, shared by all applications; 429 with `Retry-After`. The SDK waits and retries |
| Pagination | The SDK returns **one page** by default. Use `total_pages="all"`. Without the SDK, follow the `Link` header |
| Action batch | Up to **20** actions synchronous, **100** asynchronous; at most 5 batches running at once |
| Batch result | **All or nothing**: one failing action cancels the batch. Read `status.completed`, `status.failed`, `status.errors` |
| `confirmed=False` | The batch is stored, not executed, until you confirm it |
| `simulate=True` | The SDK sends no POST, PUT or DELETE: a dry run of the script |

For monitoring:

- `organizations.getOrganizationDevicesAvailabilities(org_id, total_pages="all")` returns the state of each device.
- `organizations.getOrganizationConfigurationChanges(org_id, timespan=86400, total_pages="all")` is the **change log**: who changed what, with the old and the new value. It is the direct answer to "detect changes made outside the automation".

> **Exam trap.** A script reports fewer devices than the dashboard shows, without any error: `total_pages="all"` is missing. This is a pagination fault, not a permission fault.

> **Exam trap.** Creating an asynchronous batch returns HTTP 201 immediately. Read it again with `getOrganizationActionBatch` before you announce success.

<!-- section: safe-pattern | objectives: 3.2.1 -->
## A safe change on any controller

1. **Read** the current state, and stop if it is already the intended one.
2. **Preview**: template preview, SD-WAN preview, `simulate=True` or an unconfirmed batch.
3. **Apply** to one device, then to small groups.
4. **Follow** the task, job or batch to its end, with a deadline.
5. **Verify** with a new read, and report each device separately.

| SDK exception | Useful fields |
| --- | --- |
| `catalystcentersdk.ApiError` | `status_code`, `message` |
| `meraki.APIError` | `status`, `reason`, `message` |
| `requests.HTTPError` | `response.status_code`, `response.text` |

> **Exam tip.** Identify the platform from the code: `X-Auth-Token` and `response` are Catalyst Center; `JSESSIONID`, `X-XSRF-TOKEN` and `data` are SD-WAN Manager; an `organizationId` and a plain list are Meraki.

<!-- section: key-points -->
## Key points

- Catalyst Center: Basic to `/auth/token`, then `X-Auth-Token`, 60 minutes. Writes return a `taskId`.
- SD-WAN Manager: JWT, or session cookie with `X-XSRF-TOKEN` for writes. An HTML reply means a failed login; a POST refused while GET works means a missing token.
- Meraki: API key as Bearer; synchronous writes; 10 requests per second per organization.
- Deploy committed template versions only; follow `status`, then read `failureReason`.
- Command Runner: task, `fileId` in `progress`, file. Read-only commands.
- SD-WAN: `config/input`, edit the row, `attachfeature`, follow the `id`; or variables and deploy on a configuration group.
- Meraki batches: 20 synchronous, 100 asynchronous, all or nothing. Lists need `total_pages="all"`.
