A script, a playbook or a workflow talks to Cisco Intersight, and nothing happens on the server. The failure is in one of four places: the signature of the request, the request itself, the workflow engine, or the deployment of the server profile. The claim and the device connector are in chapter 52, Ansible and Terraform in general in chapter 43.

<!-- section: request-evidence | objectives: 4.2.7 -->
## How far did the request get?

**Normal state.** The client sends an HTTPS request to Intersight, TCP port 443. Each request is signed with a private key that never leaves the client. Intersight finds the public key by its key ID, checks the signature, then applies the role of the key. The client needs no connection to the servers themselves.

| Answer | What it proves | Next check |
| --- | --- | --- |
| No HTTP answer: timeout, DNS or TLS error | The request never reached the API | DNS, firewall, proxy of the **client** |
| `401` | Intersight answered; the credentials are missing or refused | Key ID, private key, signed headers |
| `403` | The request is authenticated, the action is refused | Role that the key inherited; a `DELETE` on a whole collection, never supported |
| `404`, code `NotFound` | The object with this identifier doesn't exist | Moid, account |
| `429` | Too many requests | Slow down, group the calls |
| `200` to a change, but the server is unchanged | The object in Intersight changed | Deployment of the profile |

The meanings of 401 and 403 are those of the HTTP standard. An error comes with a JSON body. This one is the example of the [error guide](https://intersight.com/apidocs/introduction/error/), for `GET /api/v1/compute/RackUnits/123`:

```json
{
  "code": "NotFound",
  "message": "Object '123' does not exist",
  "messageId": "barcelona_request_object_does_not_exist",
  "messageParams": { "1": "123" },
  "traceId": "NBafa51f751fba4bb57d3696a8f610d681"
}
```

The URL ends with a value that isn't the **Moid** of a rack server. Don't put a name or a serial number there: search with `$filter`, read the `Moid` in the answer, then use it. Type names and values with exactly the same letters as in Intersight. A list that stops at 100 objects isn't an error: 100 is the default of `$top`. For a support case, give Cisco TAC the response header `x-starship-traceid`.

> **Exam trap.** A failed *server* gives no 401. The API key authenticates the client to Intersight, not to the server.

<!-- section: api-key-faults | objectives: 4.2.7 -->
## API keys: 401 and 403

The signature covers `(request-target)`, `date`, `digest` and `host`. The `digest` is a hash of the body, and the `Date` header must use the RFC 1123 format ([authentication guide](https://intersight.com/apidocs/introduction/security/)). If one of these values changes after the signature, the check fails.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| 401 for every call, from one script only | Same key works in another script | The script builds a header or the signature wrongly | Compare the headers |
| Every call is refused, from everywhere | The key is shown as expired or disabled | Lifetime set by the account administrator, or disabled by hand | New key, or enable it |
| 401 on `POST` and `PATCH`, not on `GET` | The body is modified after the signature | `Digest` doesn't match the body | Sign the final body |
| 401 after the key was "recovered" | The key ID is right, the private key belongs to another pair | Intersight shows the private key **once** and doesn't store it | Create a new pair |
| Reads work, `PATCH` gives 403 | The key was created with a Read-Only role | A key inherits the role of its creator | Key created with the right role |
| The user has a new role, the key keeps the old rights | The key is older than the change | Cisco's procedure wasn't followed | Disable and delete the key **before** the role change, then create a new one |
| The script works for ten minutes, then fails | OAuth 2.0: `expires_in` is 600 seconds | The access token expired | Ask for a new token |
| Calls of an EMEA account fail | The client uses `intersight.com` | Regional endpoint | `eu-central-1.intersight.com` |

**Worked case.** An inventory script that uses the Python SDK works. A new in-house script on the same server signs its requests itself, and the authentication is refused for every call. The facts:

| Item | SDK script | In-house script |
| --- | --- | --- |
| Key ID and private key file | Same | Same |
| Answer | 200 | Authentication refused, with a JSON body |
| `Date` header sent | `Wed, 23 Dec 2026 10:47:12 GMT` | `2026-12-23T10:49:04Z` |

1. The in-house script receives an answer: DNS, firewall and proxy work.
2. The key works in the other script: it is neither expired nor disabled, and its role is the same.
3. The date is the right one, but in the ISO 8601 format. Intersight requires the RFC 1123 format.

Correct the format in the script. A new API key would fail in the same way.

> **Exam trap.** 401 and 403 point to different people. 401: whoever manages the key and the client. 403: whoever manages the roles in Intersight.

<!-- section: tools-faults | objectives: 4.2.7 -->
## Ansible and Terraform with Intersight

The Ansible collection `cisco.intersight` and the Terraform provider `CiscoDevNet/intersight` use the same API and the same keys. The variables are `api_key_id` and `api_private_key` in Ansible, `apikey` and `secretkey` in the provider block.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The playbook reports `changed`, the server is unchanged | Task without `action`; profile **Not Deployed** | Without `action`, the module only configures the profile | `action: Deploy` |
| `action: Deploy` fails | The profile is **Not Assigned** | A deployment needs an assigned server | Assign the server first |
| The profile can't be used on a blade | The profile was created for standalone servers | `target_platform` is `Standalone` by default | `FIAttached` |
| The policy exists, the profile can't use it | They are in different organizations | `organization` is `default` when it is absent | Set the same organization in each task |
| The playbook stops after 20 minutes, the deployment continues | `action_timeout` is 1200 seconds by default | The module stops waiting | Longer timeout, or `wait_for_action: false` and a later check |
| `intersight_rest_api` returns one object of 40 | `return_list` isn't set | Only the first result is returned | `return_list: true` |
| Terraform apply is refused by the API | `TF_LOG=DEBUG` shows the request and the response | Read the `code` and the `message` of the response | Correct the attribute |

The API also protects some properties. A **Read-Only** property can't be set. A **Create-Only** property is accepted at creation and rejected later. And a `PATCH` in `application/json` replaces an **array** entirely: send all its elements, or the missing ones are lost.

<!-- section: workflow-faults | objectives: 4.2.7 -->
## Workflows: status, retry and rollback

**Normal state.** A workflow is a chain of tasks. Its request goes from Running to **Completed**. The request view shows each task and its logs.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No **Execute** button | The user lacks the privilege of one domain that the workflow uses (storage, for example) | The privileges are checked for **all** the tasks | Add the role, or ask an account administrator |
| The request doesn't move | Status **Blocked** | A task waits for an approval | The approver answers |
| **Failed**, and no retry is offered | **Enable Retry** wasn't set in the workflow | It is a property of the workflow | Set it, run again |
| The retry option has gone | The last update is more than two weeks old | Limit of the retry | New execution |
| After a failure, half of the objects remain | **Enable Auto Rollback** isn't set | Nothing was undone | Roll back the request, or delete them |
| A scheduled workflow no longer starts | Schedule **Suspended** after consecutive failures (1 by default) | The system stopped it | Repair the cause, then **Resume** |
| The rollback leaves one object | Rollback status **Not Supported** for its task | Rollback works task by task | Delete this object by hand |
| One item of a parallel loop fails, the loop is failed | One task of the loop shows the error | One failure is enough | Correct this item, retry from the failure |

**Worked case.** An operating system installation workflow fails on an IMM server. The profile of the server is OK. Extract of the downloaded log:

```text
"Label": "Validate Operating System Image Virtual Media Mount Status"
"Status": "FAILED"
"Message": "Error : Virtual media mount failed for the image URL
  http://198.51.100.20/repo/ORACLE/Oracle_8.8.iso. File server is
  inaccessible. Please provide accessible IP address/server name
  and retry."
"DisplayMessages": ["Task executor returned terminal error status,
  task retries are not attempted."]
```

1. The workflow started, so the user has the privileges and no approval is missing.
2. The failed task checks the **mount of the image**, not the disks or the answers of the installation.
3. The message names the cause: the file server can't be reached.

Test the path to 198.51.100.20 and the address in the software repository. Repair, then retry **from the failure point**. The words "task retries are not attempted" only say that the engine doesn't try again alone.

<!-- section: profile-deployment | objectives: 4.2.7 -->
## The API accepted the change, the server didn't

**Normal state.** A policy is saved in Intersight. The profile that uses it must then be **deployed**, and some changes must be **activated** by a reboot. Afterwards the status of the profile is **OK**.

| Status or reason | Meaning | Action |
| --- | --- | --- |
| Not Assigned | No server | Assign |
| Not Deployed | Assigned, never applied | Deploy |
| **Inconsistent**, reason Not Deployed | A policy changed after the last deployment | Deploy |
| Inconsistent, reason Not Activated | Deployed, but waiting for a reboot | Activate, or reboot |
| Inconsistent, reason Out of Sync | The configuration of the **endpoint** changed outside Intersight | Compare, then deploy with the option for **all** the associated policies |
| **Failed** | An error during the deployment | Read the failed task of the request |

**View Changes** compares the saved, the last deployed and the endpoint settings. By default, a deployment sends only the policies modified in Intersight, so it doesn't repair a drift. Intersight looks for drift every 30 minutes. In IMM, drift isn't detected for storage, boot order, BIOS, virtual media and syslog policies, nor for pools: "OK" says nothing about a manual change there.

**Worked case.** A playbook adds VLAN 210 to an Ethernet network group policy. It ends without an error. Ten profiles use the policy and are deployed by a second playbook. All ten fail, in the validation. The status is Failed, and the error is about the pinning of vNIC `eth0`. The uplinks of fabric A are port channel 101 (VLANs 1-200) and port channel 102 (VLANs 201-300).

- Key, role and organization are right: the policy was changed, and the ten deployments started.
- The vNIC now needs VLANs 110 and 210. In end-host mode, a vNIC is pinned to **one** uplink, and no uplink carries both. Intersight checks this whatever the state of the ports.

Remove VLAN 210 from the vNIC, or allow both VLANs on one uplink in the port policy and deploy the **domain** profile first. Then deploy the server profiles again.

Two other validation errors exist. Several Ethernet network group policies on one vNIC must have the same native VLAN. With QinQ, only one such policy is allowed. And "The policy is attached to profile … which is in Validating state" only means that two jobs overlap: wait for the first one.

> **Exam tip.** Order of proof: HTTP status, then the request in Intersight, then the profile status, then the server.

<!-- section: key-points -->
## Key points

- 401: signature or key; the `Date` header has a fixed format. 403: role inherited by the key. 404: wrong Moid. 429: too many calls.
- The private key is shown once; a key keeps the rights it was created with.
- `cisco.intersight` configures a profile without deploying it, unless `action` is set; the default platform is `Standalone`.
- A Blocked workflow waits for an approval. Retry and automatic rollback exist only if they are enabled.
- Inconsistent: Not Deployed, Not Activated and Out of Sync have three different fixes. A drift needs a deployment of all the policies.
- All VLANs of a vNIC must fit on one uplink, or the deployment fails.
