Many exam items show a script and ask what it automates. For Python, the script calls a Cisco API (ACI, Meraki, Catalyst Center or RESTCONF on a device) with the `requests` library or an SDK; you identify the platform from the URL and the authentication, then the workflow from the endpoints, methods and loops. For Bash, the script manages files, installs an application, manages users or moves between directories; you read it line by line. This chapter gives a reading method and one annotated script per platform and workflow.

<!-- section: reading-method | objectives: 5.7.1 -->
## A method for reading an API script

1. **Platform**: look at the base URL and the authentication. They identify the API before you read anything else.
2. **Authentication step**: is there a login call whose result (token or cookie) is reused?
3. **Calls**: for each request, the method (GET reads, POST creates or triggers, PUT replaces or creates, PATCH merges, DELETE removes) and the resource path.
4. **Data flow**: which value from one response feeds the next request (an organization ID, a network ID, a device ID)?
5. **Control flow**: loops over a list, conditions that filter items, error checks (`raise_for_status()`, status code tests).
6. **Output**: what is printed, written to a file or sent back.

| Clue in the script | Platform | Authentication |
| --- | --- | --- |
| `/api/aaaLogin.json`, `/api/class/...`, `/api/mo/uni/...`, `imdata` | Cisco ACI (APIC REST API) | POST `aaaLogin` with `aaaUser` name and password; the token comes back in `aaaLogin` attributes and as cookie `APIC-cookie` |
| `https://api.meraki.com/api/v1`, `organizations`, `networks`, serial numbers | Meraki Dashboard API | API key in `Authorization: Bearer` header |
| `/dna/system/api/v1/auth/token`, `/dna/intent/api/v1/...`, `X-Auth-Token` | Cisco Catalyst Center | POST with HTTP basic authentication returns `Token`, then header `X-Auth-Token` |
| `/restconf/data/...`, `application/yang-data+json`, model names such as `ietf-interfaces:` | RESTCONF on a device (IOS XE) | HTTP basic authentication on each request |

> **Exam tip.** Basic authentication is only Base64-encoded, not encrypted: these calls must use HTTPS. `verify=False` disables certificate checking and is acceptable only in a lab with self-signed certificates.

<!-- section: aci-script | objectives: 5.7.1 -->
## Cisco ACI: log in, then query or create objects

The APIC REST API addresses objects by **distinguished name** (`/api/mo/uni/tn-FINANCE.json`, one managed object) or by **class** (`/api/class/fvTenant.json`, every object of the class). The `.json` or `.xml` suffix chooses the encoding. Responses wrap objects in an `imdata` list.

```python
import requests

APIC = "https://apic.example.com"
session = requests.Session()
session.verify = False

login = {"aaaUser": {"attributes": {"name": "netops", "pwd": "example-password"}}}
session.post(f"{APIC}/api/aaaLogin.json", json=login).raise_for_status()

tenants = session.get(f"{APIC}/api/class/fvTenant.json").json()
names = [t["fvTenant"]["attributes"]["name"] for t in tenants["imdata"]]

if "FINANCE" not in names:
    tenant = {"fvTenant": {"attributes": {"name": "FINANCE", "descr": "Created by script"}}}
    session.post(f"{APIC}/api/mo/uni.json", json=tenant).raise_for_status()
    print("Tenant FINANCE created")
```

Workflow: log in to the APIC (the session keeps the `APIC-cookie` returned by `aaaLogin`), list all tenants with a class query, and create tenant FINANCE under the policy universe (`uni`) only if it does not exist. The session expires after a timeout (600 seconds by default on current APIC releases) unless it is refreshed with `aaaRefresh`.

> **Exam trap.** A class query returns every object of the class, wherever it is in the tree; an `mo` query returns the one object named by its DN. And the tenant is created with POST to the parent (`uni`), not to `/api/class/`.

<!-- section: meraki-script | objectives: 5.7.1 -->
## Meraki: walk the organization, network and device hierarchy

The Dashboard API is organized as a hierarchy: organizations contain networks, networks contain devices, devices are identified by serial number. A script nearly always starts with `GET /organizations` and uses each returned ID in the next path. Calls are rate-limited (ten per second per organization); over the limit the API answers `429` with a `Retry-After` header.

```python
import requests

BASE = "https://api.meraki.com/api/v1"
HEADERS = {"Authorization": "Bearer 0123456789abcdef", "Accept": "application/json"}

orgs = requests.get(f"{BASE}/organizations", headers=HEADERS).json()
org_id = next(o["id"] for o in orgs if o["name"] == "Example Corp")

networks = requests.get(f"{BASE}/organizations/{org_id}/networks", headers=HEADERS).json()
for net in networks:
    devices = requests.get(f"{BASE}/networks/{net['id']}/devices", headers=HEADERS).json()
    for dev in devices:
        if dev["model"].startswith("MS"):
            print(net["name"], dev["serial"], dev.get("lanIp"))
```

Workflow: an inventory report of the switches (models starting with `MS`) in every network of the organization named Example Corp, with their serial number and LAN IP address. The same workflow with the Meraki Python SDK:

```python
import meraki

dashboard = meraki.DashboardAPI("0123456789abcdef")
orgs = dashboard.organizations.getOrganizations()
networks = dashboard.organizations.getOrganizationNetworks(orgs[0]["id"])
devices = dashboard.networks.getNetworkDevices(networks[0]["id"])
```

A write call changes a setting, for example `PUT /devices/{serial}/switch/ports/{portId}` with a body such as `{"vlan": 20, "enabled": true}` moves a switch port to VLAN 20.

> **Exam trap.** The Meraki API key is not sent in an `X-Auth-Token` header (that is Catalyst Center) and there is no login call: the key itself is the credential, sent as a bearer token on every request.

<!-- section: catalyst-center-script | objectives: 5.7.1 -->
## Catalyst Center: get a token, then call the Intent API

```python
import requests
from requests.auth import HTTPBasicAuth

CC = "https://catalyst-center.example.com"

auth = requests.post(f"{CC}/dna/system/api/v1/auth/token",
                     auth=HTTPBasicAuth("netops", "example-password"), verify=False)
token = auth.json()["Token"]
headers = {"X-Auth-Token": token, "Accept": "application/json"}

resp = requests.get(f"{CC}/dna/intent/api/v1/network-device", headers=headers,
                    params={"family": "Switches and Hubs"}, verify=False)
for device in resp.json()["response"]:
    print(device["hostname"], device["managementIpAddress"],
          device["softwareVersion"], device["reachabilityStatus"])
```

Workflow: authenticate, list the managed switches, and print for each one its host name, management address, software version and reachability status as Catalyst Center reports it. Intent API responses put the data under a `response` key. The token is valid for about an hour; an expired token gives `401 Unauthorized` and the script must request a new one.

Requests that change something are **asynchronous**: Catalyst Center gives all `PUT`, `POST` and `DELETE` requests a task-based response (`202 Accepted` with a task ID and a URL), and the script polls the task (since 2.3.7.6, `GET /dna/intent/api/v1/tasks/{id}`) until it has completed or failed. A loop with `time.sleep()` that reads a task ID is this polling pattern.

> **Exam trap.** The token request is a POST with basic authentication and an empty body, and the response field is `Token`; later calls send it in `X-Auth-Token`, not in `Authorization: Bearer`.

<!-- section: restconf-script | objectives: 5.7.1 -->
## RESTCONF: read and change a device's YANG data

RESTCONF URLs follow the YANG tree: `/restconf/data/` then `module:container`, and `list=key` for one entry of a list. The media type is `application/yang-data+json` (or `+xml`).

```python
import requests
from urllib.parse import quote

DEVICE = "https://198.51.100.10/restconf/data"
HEADERS = {"Accept": "application/yang-data+json",
           "Content-Type": "application/yang-data+json"}
AUTH = ("netops", "example-password")

resp = requests.get(f"{DEVICE}/ietf-interfaces:interfaces", headers=HEADERS, auth=AUTH, verify=False)
for intf in resp.json()["ietf-interfaces:interfaces"]["interface"]:
    if not intf["enabled"] and "description" not in intf:
        body = {"ietf-interfaces:interface": [{"name": intf["name"],
                                                "description": "UNUSED - shut by policy"}]}
        url = f"{DEVICE}/ietf-interfaces:interfaces/interface={quote(intf['name'], safe='')}"
        r = requests.patch(url, json=body, headers=HEADERS, auth=AUTH, verify=False)
        print(intf["name"], r.status_code)
```

Workflow: read every interface of the device with the IETF model and add a description to each administratively disabled interface that has none. PATCH merges the description into the existing interface; a success returns `204 No Content`. `quote()` percent-encodes the key, because a name such as `GigabitEthernet1/0/1` contains slashes that would otherwise split the path (`GigabitEthernet1%2F0%2F1`).

| Method on a RESTCONF resource | Effect | Typical success code |
| --- | --- | --- |
| GET | Read data | 200 |
| POST | Create a child resource; error if it exists | 201 |
| PUT | Create or replace the target resource | 201 (created) or 204 (replaced) |
| PATCH | Merge into the existing resource | 204 |
| DELETE | Remove the resource | 204 |

> **Exam trap.** PUT replaces the whole target: leaves you leave out of the body are removed. To change one leaf and keep the rest, the script uses PATCH.

<!-- section: bash-reading | objectives: 5.9.1 -->
## Reading Bash scripts

| Element | Meaning |
| --- | --- |
| `#!/bin/bash` | Shebang: run the file with Bash |
| `set -euo pipefail` | Stop on the first failing command, treat unset variables as errors, fail a pipeline if any part fails |
| `NAME=value`, `$NAME`, `"${NAME}"` | Variable assignment (no spaces around `=`) and use |
| `$1`, `$2`, `$#`, `$@` | Positional arguments, their count, all of them |
| `$(command)` | Command substitution: the output of the command |
| `$?` | Exit status of the last command: 0 = success |
| `[ -f FILE ]`, `[ -d DIR ]`, `[ -z "$VAR" ]` | Tests: file exists, directory exists, string is empty |
| `-eq`, `-ne`, `-gt` | Integer comparisons inside `[ ]` |
| `cmd1 && cmd2`, `cmd1 \|\| cmd2` | Run `cmd2` only if `cmd1` succeeds, or only if it fails |
| `>`, `>>`, `2>&1` | Redirect output (overwrite), append, send errors where output goes |
| `for x in ...; do ... done`, `while read -r line; do ... done` | Loops |

Common commands by workflow:

| Workflow | Commands |
| --- | --- |
| File management | `cp -r`, `mv`, `rm -rf`, `mkdir -p`, `touch`, `chmod 640`, `chown user:group`, `ln -s`, `tar -czf`, `find ... -mtime +7 -delete` |
| Application install | `apt-get update`, `apt-get install -y`, `dnf install -y`, `systemctl enable --now`, `systemctl status` |
| User management | `useradd -m -s /bin/bash -G group user`, `usermod -aG group user`, `usermod -L user`, `userdel -r user`, `passwd`, `id user` |
| Directory navigation | `cd`, `cd -`, `cd ..`, `pwd`, `ls -la`, `pushd`, `popd` |

> **Exam trap.** `usermod -G group user` without `-a` replaces the user's supplementary groups; `-aG` appends. `useradd` without `-m` may create no home directory, depending on the distribution's defaults.

<!-- section: bash-workflows | objectives: 5.9.1 -->
## Interpreting Bash workflows

Application install and service start:

```bash
#!/bin/bash
set -euo pipefail
if [ "$EUID" -ne 0 ]; then
  echo "Run as root" >&2
  exit 1
fi
apt-get update
apt-get install -y nginx
systemctl enable --now nginx
systemctl is-active nginx
```

The script refuses to run unless it is root, refreshes the package index, installs nginx without prompting, enables it at boot and starts it now, then prints its state.

User management from a list:

```bash
#!/bin/bash
while read -r user; do
  if id "$user" > /dev/null 2>&1; then
    echo "$user already exists"
  else
    useradd -m -s /bin/bash -G netops "$user"
    echo "$user created"
  fi
done < users.txt
```

For each line of `users.txt`, the script checks whether the account exists (`id` succeeds) and otherwise creates it with a home directory, Bash as login shell and supplementary group `netops`.

File management and directory navigation:

```bash
#!/bin/bash
BACKUP_DIR=/srv/backups
mkdir -p "$BACKUP_DIR"
cd /var/log/portal || exit 1
tar -czf "$BACKUP_DIR/portal-logs-$(date +%F).tar.gz" ./*.log
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +30 -delete
cd -
```

The script creates the backup directory if needed (`-p` does not fail if it exists), moves to the log directory or stops if it cannot, archives and compresses the log files into a file named with today's date (for example `portal-logs-2026-12-08.tar.gz`), deletes archives older than 30 days, and returns to the previous directory.

> **Exam tip.** For a "what does this script do" item, name the workflow in one phrase (install and start a service, create missing users, rotate log archives), then check the detail the options decide: `-y` (no prompt), `--now` (start immediately), `-m` (home directory), `-p` (parents, no error), `>>` versus `>`.

<!-- section: key-points -->
## Key points

- Read an API script in this order: platform (URL, authentication), login step, each method and path, IDs passed between calls, loops and conditions, output.
- ACI: POST `/api/aaaLogin.json` with `aaaUser`, cookie `APIC-cookie`, `/api/class/...` for all objects of a class, `/api/mo/<dn>` for one object, data in `imdata`.
- Meraki: `https://api.meraki.com/api/v1`, `Authorization: Bearer <key>`, organizations then networks then devices (serials); 429 with `Retry-After` when over the rate limit.
- Catalyst Center: POST `/dna/system/api/v1/auth/token` with basic auth, `Token`, then `X-Auth-Token` on `/dna/intent/api/v1/...`; data under `response`; task ID polling for asynchronous changes.
- RESTCONF: `/restconf/data/module:container/list=key`, `application/yang-data+json`; GET reads, PATCH merges (204), PUT replaces or creates, POST creates (201), DELETE removes.
- Bash: `set -euo pipefail`, variables, tests, `&&` and `||`, redirections, loops; `apt-get install -y`, `systemctl enable --now`, `useradd -m -s -G`, `usermod -aG`, `mkdir -p`, `tar -czf`, `find -mtime -delete`, `cd -`.
