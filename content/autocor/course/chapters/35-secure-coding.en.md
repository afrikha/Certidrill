AUTOCOR topic 3.6 asks you to **implement secure coding practices** in a network automation solution for three requirements: **input validation**, **authentication** and **secret management**. Automation code holds powerful credentials and pushes configuration to every device at once, so a missing check or a leaked password has a larger blast radius than a manual mistake. Exam items show a Python function, a playbook, a pipeline file or a testbed and ask which line is unsafe, which change meets a requirement, or what to do after a leak. Practices below come from the OWASP cheat sheets and the Python, Requests, ncclient, Ansible, Terraform, GitLab and Cisco documentation.

<!-- section: untrusted-input | objectives: 3.6.1 -->
## Where untrusted input enters an automation solution

Any value the code did not create itself crosses a trust boundary and must be validated before it reaches a device: a ChatOps or web form request, a CSV file, a row of the source of truth, a webhook body, an API response, the output of an LLM. The OWASP Input Validation Cheat Sheet adds that data from internal APIs, queues and stored records needs validation too when it crosses a trust boundary.

| Weakness | How it appears in network automation | Defense |
| --- | --- | --- |
| Configuration injection | A free-text field (interface description, username) is pasted into a CLI template; a newline in it starts a new configuration line | Allowlist the characters (no control characters), limit the length; prefer structured APIs (RESTCONF, NETCONF) over CLI strings |
| OS command injection | Code builds a shell command with user data and runs it with `shell=True` | Use a library call instead of a command; else `subprocess.run([...])` with a list of arguments (the default `shell=False`). The list does not stop **argument injection** (a value that starts with `-` is read as an option), so validate each argument too |
| Unsafe deserialization | `yaml.load()` on an uploaded file | `yaml.safe_load()`, which recognizes only standard YAML tags and cannot build arbitrary Python objects |
| Code evaluation | `eval()` or `exec()` on received text | Parse data with `json.loads()` or a parser; never execute it |
| Out-of-scope target | A request names a device or prefix outside the operator's scope | Semantic check against the source of truth and the user's permissions |

The Python documentation states that `subprocess` never calls a shell implicitly, so shell metacharacters are passed as plain characters; with `shell=True` the application must quote every argument itself. OWASP's first defense goes further: avoid calling OS commands when a library function does the job.

> **Exam trap.** Escaping or stripping "dangerous characters" is a denylist and fails on the case you did not think of. OWASP recommends defining what is accepted (allowlist) and rejecting everything else, and notes that validation does not replace injection-specific controls such as parameterized calls. In a NETCONF payload built from text, for example, escape each value with `xml.sax.saxutils.escape()`, or build the document with an XML library, even after validation.

<!-- section: input-validation | objectives: 3.6.1 -->
## Implementing input validation

OWASP asks for two levels of validation: **syntactic** (the expected type and format) and **semantic** (the value makes sense for this operation). Regular expressions must match the **whole** value (Python's `fullmatch`), and input length must be bounded to avoid regular-expression denial of service.

```python
import ipaddress
import re

INTERFACE = re.compile(r"(GigabitEthernet|TenGigabitEthernet)[0-9]{1,2}(/[0-9]{1,2}){0,2}")
DESCRIPTION = re.compile(r"[A-Za-z0-9 _.:/-]{1,64}")
ALLOWED_VLANS = range(100, 200)          # the site's user VLAN block
SITE_PREFIX = ipaddress.ip_network("10.20.0.0/16")


def validate_access_port(req: dict) -> dict:
    """Return a clean request or raise ValueError; never repair input."""
    try:
        vlan_id = int(req["vlan_id"])
    except (KeyError, TypeError, ValueError):
        raise ValueError("vlan_id must be an integer") from None
    if vlan_id not in ALLOWED_VLANS:
        raise ValueError(f"VLAN {vlan_id} is outside the allowed block")
    interface = str(req.get("interface", ""))
    if not INTERFACE.fullmatch(interface):
        raise ValueError("interface name not allowed")
    description = str(req.get("description", ""))
    if not DESCRIPTION.fullmatch(description):
        raise ValueError("description has forbidden characters or length")
    gateway = ipaddress.ip_interface(str(req.get("gateway", "")))
    if gateway.version != 4 or not gateway.network.subnet_of(SITE_PREFIX):
        raise ValueError("gateway is not inside the site prefix")
    net = gateway.network
    if net.prefixlen != 24 or gateway.ip in (net.network_address, net.broadcast_address):
        raise ValueError("gateway must be a host address with a /24 prefix length")
    return {"vlan_id": vlan_id, "interface": interface,
            "description": description, "gateway": str(gateway)}
```

| Line | Practice |
| --- | --- |
| `int(req["vlan_id"])` and `range(100, 200)` | Type conversion (syntax), then the site's allowed block (semantics), not just the 1–4094 VLAN range |
| `fullmatch` | A `match` or `search` would accept `GigabitEthernet1/0/5` followed by anything |
| `[A-Za-z0-9 _.:/-]{1,64}` | Allowlist without newline or control characters, bounded length |
| `ipaddress.ip_interface()` | The standard library parses the address and raises `ValueError` on `10.0.0.300/24`; no home-made IP regex |
| `subnet_of(SITE_PREFIX)` | Semantic check: the gateway belongs to this site |
| `prefixlen != 24`, network and broadcast addresses | `ip_interface()` also accepts `10.20.5.1` (read as a /32) and `10.20.5.0/24` (the network address): these checks keep only a usable gateway |
| `raise ValueError` | Reject, log the reason, and do not try to "fix" the value |

The same principle applies in the other tools of the solution:

| Tool | Built-in validation |
| --- | --- |
| Terraform | A `validation` block in a `variable`, with a `condition` that must be true and an `error_message` |
| Ansible | `ansible.builtin.assert` with a `that` list of expressions and a `fail_msg`, run before the configuration tasks |
| RESTCONF and NETCONF | The device validates the payload against the YANG types (ranges, patterns) and rejects invalid data with the error-tag `invalid-value` (RFC 7950), which a CLI screen-scraping script cannot rely on |

```yaml
- name: Validate the request before touching the switches
  ansible.builtin.assert:
    that:
      - vlan_id | int >= 100
      - vlan_id | int <= 199
      - vlan_name is regex('[A-Za-z0-9_-]{1,32}', match_type='fullmatch')
    fail_msg: "Rejected: VLAN ID or name outside the allowed values"
```

A value passed with `-e key=value` arrives as a string, so `| int` converts it before the comparison. `match_type='fullmatch'` tests the whole name, whereas `match('^...$')` would accept a name that ends with a newline.

> **Exam tip.** When a question asks where to validate, the answer is "at the trust boundary, on the server side, before the change is built", not in a client form alone and not after the configuration has been pushed.

<!-- section: authentication | objectives: 3.6.1 -->
## Authentication in automation code

Three directions matter: how the automation authenticates **to** devices and platforms, how it makes sure it talks to the **right** device, and how it authenticates the callers of the endpoints **it exposes**.

| Requirement | Practice |
| --- | --- |
| Identity | A dedicated service account per tool or pipeline, never a person's account, so it can be audited, restricted and revoked on its own |
| Least privilege | Only the rights the job needs; a read-only role for collection jobs. IOS XE authenticates RESTCONF and NETCONF sessions through AAA and authorizes them with NACM: by default, only users with privilege level 15 have access. A NACM rule-list can give read access to a group with a lower privilege level, so a collection job does not need level 15 |
| Token-based APIs | Exchange credentials for a short-lived token, keep it in memory only, re-authenticate on 401 |
| Server authentication | TLS verification with the organization's CA bundle (`verify=`), SSH host key verification (ncclient `hostkey_verify=True`, the default) |
| Transport | HTTPS and SSH only; no credentials over HTTP or Telnet |
| Endpoints you expose (webhook receiver, internal API) | Authenticate and authorize **every** request on the server; keys and tokens travel in headers, never in the URL, which server logs record |

Catalyst Center illustrates the token workflow: `POST /dna/system/api/v1/auth/token` with Basic authentication returns a `Token`, which later calls send in the `X-Auth-Token` header; it remains valid for one hour.

```python
import os
import requests

BASE = "https://catalyst-center.example.com"


def get_token(session: requests.Session) -> str:
    r = session.post(f"{BASE}/dna/system/api/v1/auth/token",
                     auth=(os.environ["CC_USERNAME"], os.environ["CC_PASSWORD"]),
                     timeout=10)
    r.raise_for_status()
    return r.json()["Token"]


with requests.Session() as s:
    s.verify = "/etc/ssl/certs/example-root-ca.pem"
    s.headers["X-Auth-Token"] = get_token(s)
    r = s.get(f"{BASE}/dna/intent/api/v1/network-device",
              params={"limit": 500}, timeout=30)
    if r.status_code == 401:                 # token expired: get a new one once
        s.headers["X-Auth-Token"] = get_token(s)
        r = s.get(f"{BASE}/dna/intent/api/v1/network-device",
                  params={"limit": 500}, timeout=30)
    r.raise_for_status()
```

The token lives only in the session object; the username and password come from the environment; certificate verification uses the private CA instead of being disabled.

> **Exam trap.** `verify=False` (Requests) and `hostkey_verify=False` (ncclient) both remove server authentication: the script would send its credentials to whoever answers. ncclient's default unknown-host callback rejects an unknown host key and `connect()` raises an exception; the fix is to add the device key to `known_hosts`, not to turn verification off.

<!-- section: secret-management | objectives: 3.6.1 -->
## Secret management

A secret (password, API key, token, private key, SNMP community, vault password) must never be written in code, in a committed variable file in clear text, or in a log. GitLab's documentation warns that variables written in `.gitlab-ci.yml` are visible to everyone with access to the repository.

| Where the code runs | Store | Notes |
| --- | --- | --- |
| GitLab CE pipeline | Project or group **CI/CD variables**, **masked** (single line, no spaces, 8 characters or longer) and **protected** (only pipelines on protected branches and tags), optionally hidden; file-type variables for key files | The `secrets:` keyword for external providers (HashiCorp Vault and others) is a Premium and Ultimate feature; GitLab calls masking a best-effort safety net, not a security boundary |
| Ansible | **Ansible Vault**: `ansible-vault encrypt` for files, `ansible-vault encrypt_string ... --name` for single values; run with `--ask-vault-password` or `--vault-id` | Add `no_log: true` to tasks that handle secrets; it does not hide debugging output |
| Terraform | `sensitive = true` hides the value in CLI output but the value **is still stored in state**; `ephemeral = true` keeps a variable out of state and plan files; values from `TF_VAR_<name>` | Protect the state backend as a secret store |
| pyATS | `%ENV{}`, `%ASK{}` or `%ENC{}` markups in the testbed | `%ENC{}` is decodable with the key in the pyATS configuration |
| Interactive script | `getpass.getpass()` | Prompts without echoing the value |
| Organization-wide | A secrets manager with central policy, audit logs, rotation and short-lived dynamic secrets | OWASP: centralize, least privilege, audit access, rotate |

```yaml
- name: Ensure the local break-glass account
  cisco.ios.ios_user:
    name: breakglass
    configured_password: "{{ vault_breakglass_password }}"
    privilege: 15
    update_password: on_create
    state: present
  no_log: true
```

`vault_breakglass_password` lives in a vault-encrypted variable file; `no_log: true` keeps the value out of the task output; `update_password: on_create` sets it only when the user is created (the default, `always`, would rewrite it on every run).

OWASP advises against environment variables where feasible (process listings, child-process inheritance, crash dumps and diagnostic logs can expose them) and accepts them when no better method is possible, as in a CI job that receives masked variables. Whatever the source, read the secret at run time, fail fast with the variable **name** (never the value) when it is missing, and keep it out of exception messages and logs.

For a planned rotation, use an overlap where the service accepts two credentials: create the new one, move every consumer to it, check that they all work, then revoke the old one.

When a secret leaks into a repository:

1. **Revoke or rotate it immediately**: it must be treated as compromised.
2. Remove it from the code and move it to a proper store.
3. Do not count on history rewriting: GitLab notes that purging the secret from history does not fully address the leak, and OWASP that rewriting history breaks links to the rewritten commits. Rotation is the remedy.
4. Prevent the next one: GitLab **pipeline secret detection** (`include: - template: Jobs/Secret-Detection.gitlab-ci.yml`, available from the Free tier; the pipeline needs a `test` stage) and a pre-commit secret scanner on developer machines.

> **Exam trap.** Deleting the commit, making the repository private or masking the variable afterwards does not make a leaked password safe. The first action is always to revoke or rotate the credential.

<!-- section: key-points -->
## Key points

- Validate every value that crosses a trust boundary (forms, files, source of truth, API and LLM output): allowlist, syntax and semantics, `fullmatch`, bounded length, `ipaddress` for addresses; reject, do not repair; escape values at the point of use.
- Avoid shell commands; if needed, `subprocess.run([...])` without `shell=True` and with validated arguments. `yaml.safe_load`, never `eval`. Prefer structured APIs, whose YANG types the device enforces, to CLI strings.
- Authentication: dedicated least-privilege service accounts (NACM on IOS XE), short-lived tokens kept in memory and refreshed on 401 (Catalyst Center `X-Auth-Token`, one hour), TLS and SSH host key verification always on.
- Secrets: GitLab masked and protected variables, Ansible Vault with `no_log`, Terraform `sensitive` (still in state) or `ephemeral`, pyATS `%ENV{}`; never in code, `.gitlab-ci.yml` or logs.
- Leak response: revoke or rotate first; history rewriting is not a fix; add secret detection to the pipeline.
