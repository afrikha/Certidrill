Topic 3.5 asks for complete solutions, not isolated calls: segment users and devices by role, enforce the policy, isolate a compromised endpoint, and prove every day that the network still matches the intent. Three controllers share this work. ISE defines and distributes TrustSec policy, Catalyst Center administers it for a campus and checks device compliance, and Meraki has its own equivalent, adaptive policy. TrustSec theory is assumed; this chapter is about the API calls, their order and the steps that scripts forget.

<!-- section: choose-api | objectives: 3.5.1 -->
## Which API does which job

| Need | Platform and API |
| --- | --- |
| Create security groups (SGT), security group ACLs (SGACL), matrix cells | ISE, **ERS** API: `/ers/config/sgt`, `/sgacl`, `/egressmatrixcell` |
| Assign a group when an endpoint connects | ISE, **OpenAPI**: authorization rules under `/api/v1/policy/network-access/policy-set/{policyId}/authorization` |
| Isolate one endpoint now | ISE Adaptive Network Control (ANC): `/ers/config/ancendpoint/apply` |
| Group on a wired SD-Access port | Catalyst Center: `securityGroupName` in `/dna/intent/api/v1/sda/portAssignments` |
| Check configuration, image and advisories | Catalyst Center: `/dna/intent/api/v1/compliance` |
| Segmentation in a Meraki organization | `/organizations/{organizationId}/adaptivePolicy/groups`, `/acls`, `/policies` |
| Who changed what in Meraki | `/organizations/{organizationId}/configurationChanges` |

**ISE prerequisites.** The **ERS** service is **disabled by default** (Administration > System > Settings > API Settings). OpenAPI is enabled by default from ISE 3.4, and disabled by default before. ERS writes go to the **primary Policy Administration node**; the other nodes offer ERS for reading only. The account belongs to **ERS Admin** (read and write) or **ERS Operator** (GET only).

<!-- section: ise-matrix | objectives: 3.5.1 -->
## Building the TrustSec matrix with ISE

A matrix cell refers to the **IDs** of two groups and of its ACLs, so the order is fixed: groups, ACL, cell. An ERS creation answers **201 with an empty body**; the new ID is at the end of the `Location` header.

```python
import os
import requests

class Ise:
    def __init__(self, host):
        self.base = f"https://{host}/ers/config"
        self.http = requests.Session()
        self.http.auth = (os.environ["ISE_USER"], os.environ["ISE_PASSWORD"])
        self.http.verify = os.environ["ISE_CA_BUNDLE"]
        self.http.headers.update({"Accept": "application/json",
                                  "Content-Type": "application/json"})

    def find(self, kind, name):
        reply = self.http.get(f"{self.base}/{kind}", timeout=30,
                              params={"filter": f"name.EQ.{name}"})
        reply.raise_for_status()
        found = reply.json()["SearchResult"]["resources"]
        return found[0]["id"] if found else None

    def ensure(self, kind, root, body):
        existing = self.find(kind, body["name"])
        if existing:
            return existing
        reply = self.http.post(f"{self.base}/{kind}", json={root: body}, timeout=30)
        reply.raise_for_status()
        return reply.headers["Location"].rsplit("/", 1)[-1]

ise = Ise("ise-pan.example.com")
cameras = ise.ensure("sgt", "Sgt", {"name": "Cameras", "value": 120})
servers = ise.ensure("sgt", "Sgt", {"name": "Video_Servers", "value": 130})
acl = ise.ensure("sgacl", "Sgacl", {
    "name": "Permit_RTSP", "ipVersion": "IPV4",
    "aclcontent": "permit tcp dst eq 554\ndeny ip"})
cell = {"sourceSgtId": cameras, "destinationSgtId": servers,
        "sgacls": [acl], "matrixCellStatus": "MONITOR", "defaultRule": "NONE"}
reply = ise.http.post(f"{ise.base}/egressmatrixcell",
                      json={"EgressMatrixCell": cell}, timeout=30)
reply.raise_for_status()
```

| Field | Values and trap |
| --- | --- |
| `value` of a group | 2 to 65519, or `-1` to let ISE choose |
| `matrixCellStatus` | `ENABLED`, `MONITOR` or `DISABLED`. Always state it: a disabled cell filters nothing |
| `defaultRule` | `NONE`, `DENY_IP` or `PERMIT_IP`: what follows the ACLs of the cell |

`ensure` avoids duplicates, but does not correct an existing object whose value differs: a complete solution also reads, compares and sends a PUT. For hundreds of objects, use `PUT /ers/config/{type}/bulk`: it answers 202 and the `Location` header leads to the status of the batch, in which each resource succeeds or fails on its own.

> **Exam trap.** `reply.json()` after a successful ERS creation raises a decoding error: the body is empty. The object exists, and a second run without a lookup is then rejected as a duplicate. Read `Location`.

<!-- section: enforcement | objectives: 3.5.1 -->
## From the matrix to the switch

A correct matrix filters nothing until four conditions are met:

| Condition | How to check |
| --- | --- |
| The endpoint has a group: authorization rule with `securityGroup`, static mapping, or port assignment | `show authentication sessions interface Gi1/0/5 details` |
| The switch enforces: `cts role-based enforcement`, plus the `vlan-list` form for switched VLANs | Running configuration |
| The switch has the **current** policy: push from ISE, or `cts refresh policy` | `show cts role-based permissions` |
| Traffic matches | `show cts role-based counters` |

SGACLs are enforced on **egress**, by the switch that connects the **destination**. When a new permit has no effect, refresh and check that switch, not the one of the source.

A cell applies in **one direction** and SGACLs are stateless: Cameras to Video_Servers says nothing about the return traffic, which needs its own cell if the default is deny.

Deploy safely in this order: create cells in `MONITOR`, read the counters, add the missing permits, change to `ENABLED`, and only then change the default from permit to deny. A script that starts with default deny cuts off DHCP, DNS and the controllers' own management traffic.

> **Exam trap.** The API answered 201, the cell is visible in ISE, and the switch still permits the traffic. Do not create the cell again: check that it is enabled, that the change was pushed and that enforcement is on for that VLAN.

<!-- section: quarantine | objectives: 3.5.1 -->
## Containment with ANC

A monitoring system detects a compromised camera; the script asks ISE to isolate it:

```python
def quarantine(mac, action="apply"):
    data = [{"name": "macAddress", "value": mac}]
    if action == "apply":
        data.append({"name": "policyName", "value": "Quarantine"})
    reply = ise.http.put(
        f"{ise.base}/ancendpoint/{action}", timeout=30,
        json={"OperationAdditionalData": {"additionalData": data}})
    reply.raise_for_status()
```

`action="clear"` removes the assignment. The policy `Quarantine` must exist (`/ers/config/ancpolicy`) with one of the actions `QUARANTINE`, `PORTBOUNCE`, `SHUTDOWN` or `RE_AUTHENTICATE`. `QUARANTINE` relies on an **authorization exception rule** that matches the ANC policy and returns restricted access, for example a quarantine group. Without this rule, the endpoint is marked but keeps its access. The quarantine group also needs its own cells, **enabled**, in **both directions**. The cells of the previous group no longer apply, so with a default policy of permit, the move can open paths that were closed.

Containment scripts need guards: a list of addresses never to isolate (gateways, servers, uplinks), a maximum number of actions per hour, a ticket for each action and a tested way back.

<!-- section: catalyst-center-policy | objectives: 3.5.1 -->
## Policy administration with Catalyst Center

When Catalyst Center is integrated with ISE and the policy data is synchronized, **group-based access control** is administered in Catalyst Center by default. The TrustSec pages of ISE for groups, SGACLs and the matrix become **read-only**, and ISE continues to deliver the policy to the devices.

| Point | Catalyst Center | ISE alone |
| --- | --- | --- |
| Rule object | Access contract, **one per policy** | SGACL, several per cell if the option is on |
| Activation | **Deploy** after saving | Push |
| Modes | Enabled, Monitor, Disabled | Same three |

Consequence for automation: choose **one** owner of the matrix. Before you write to ISE, ask which product administers the policy. If it is Catalyst Center, objects written behind its back create synchronization conflicts.

> **Exam tip.** Macro-segmentation is the **virtual network** (separate routing tables, traffic between them passes through a fusion device or firewall). Micro-segmentation is the **security group** inside a virtual network. "Cameras must never reach the guest network" suggests the first; "cameras may only reach their servers in the same network" the second.

<!-- section: meraki-adaptive | objectives: 3.5.1 -->
## Segmentation with Meraki adaptive policy

The same model exists in the Dashboard API: groups, ACLs, then a policy for a source and destination pair.

```json
{
  "sourceGroup": {"name": "Cameras", "sgt": 120},
  "destinationGroup": {"name": "Video Servers", "sgt": 130},
  "acls": [{"name": "Permit RTSP"}],
  "lastEntryRule": "deny"
}
```

This is the body of `POST /organizations/{organizationId}/adaptivePolicy/policies`. Points to check:

- `lastEntryRule` is `allow`, `deny` or `default`. The default between groups **permits** traffic, so an ACL with only allow rules and no `deny` at the end blocks nothing.
- Adaptive policy is enabled **per network**: `PUT .../adaptivePolicy/settings` with `enabledNetworks`.
- Traffic is classified on the port with `adaptivePolicyGroupId` (`PUT /devices/{serial}/switch/ports/{portId}`); links between capable switches need `peerSgtCapable`. This setting is for **trunk** ports only. If the neighbor doesn't support inline tags, the setting can cut it off.
- The policy has one direction and is enforced near the destination; hardware and license must support it.

To restrict a single client, a **group policy** is enough: `POST /networks/{networkId}/clients/provision` with `devicePolicy` set to `Blocked`, or to `Group policy` with a `groupPolicyId`.

<!-- section: compliance | objectives: 3.5.1 -->
## Compliance monitoring

Catalyst Center compares each device with several references:

| `complianceType` | Compares | Typical correction |
| --- | --- | --- |
| `RUNNING_CONFIG` | Startup with running configuration | `POST /dna/intent/api/v1/network-device-config/write-memory` |
| `IMAGE` | Running image with the golden image | Software update |
| `PSIRT` | Version with security advisories | Update; needs an advisory scan first |
| `EOX` | Hardware and software with end-of-life dates | Replacement plan |
| `NETWORK_SETTINGS`, `NETWORK_PROFILE` | Device with the design and its templates | Remediation API or provisioning |

```python
def compliance_report(api, device_ids):
    """api: authenticated client that raises on errors and returns JSON."""
    run = api.post("/dna/intent/api/v1/compliance/",
                   json={"deviceUuids": device_ids, "triggerFull": True})
    api.wait_task(run["response"]["taskId"])
    failed = []
    for device in device_ids:
        path = f"/dna/intent/api/v1/compliance/{device}/detail"
        for item in api.get(path)["response"]:
            if item["status"] not in ("COMPLIANT", "NOT_APPLICABLE"):
                failed.append((device, item["complianceType"], item["status"]))
    return failed
```

- The POST returns a **task**. Reading the detail at once returns the previous result: wait, and check `lastSyncTime`.
- `?diffList=true` adds the differences, with `intendedValue` and `configuredValue`.
- `ERROR`, `NOT_AVAILABLE` and `IN_PROGRESS` are **not** compliant results. An unreachable device must appear in the report as unknown. `WARNING` means compliant, but close to the last date of support.
- `POST /compliance/networkDevices/{id}/issues/remediation/provision` corrects configuration differences. It does not cover images, advisories or routing and can briefly interrupt a link: run it in a change window.

> **Exam trap.** `RUNNING_CONFIG` compliant means only that the running configuration is **saved**. A wrong ACL typed by hand and saved is compliant for this check. Intent is verified by the network settings and profile checks, or by your own rules: custom policies under `/dna/intent/api/v1/compliancePolicys`, or a script that reads the configuration.

For Meraki, the equivalent of drift detection is the change log: `GET /organizations/{organizationId}/configurationChanges` with `timespan`, then keep the entries whose administrator is not the automation account.

<!-- section: solution-design | objectives: 3.5.1 -->
## Putting the solution together

| Stage | Content | Failure it prevents |
| --- | --- | --- |
| Source of truth | Groups, ACLs and matrix as YAML in Git, reviewed | Undocumented exceptions |
| Validation | Unique tags, known groups, no `permit ip` toward sensitive groups | Bad policy reaching the controller |
| Deployment | Create or update by name, monitor mode first, then push or deploy | Duplicates, outage |
| Verification | Counters and a real connection test, allowed **and** refused | "201 means protected" |
| Monitoring | Scheduled compliance run and comparison of the matrix with Git | Silent drift |
| Response | Alert, or automatic correction only for low-risk differences | A loop fighting an emergency change |

<!-- section: key-points -->
## Key points

- ISE: ERS for groups, SGACLs, cells and ANC; OpenAPI for authorization rules; ERS off by default, writes on the primary node.
- ERS creation returns 201, no body, ID in `Location`; cells use IDs; state `matrixCellStatus` explicitly.
- Effective segmentation needs classification, enforcement on the switch, a pushed policy and the right direction.
- With Catalyst Center as policy administrator, the ISE matrix is read-only.
- Meraki: groups, ACLs, policies, enabled network, `lastEntryRule: deny`.
- Compliance runs are tasks; saved is not the same as intended; unknown is not compliant.
