An AI agent that can call Catalyst Center or SD-WAN Manager isn't just another script. A script does what its code says. An agent decides its next call from a text, and part of that text comes from the network itself: interface descriptions, hostnames, alarms, tickets. One wrong decision through a controller can reach hundreds of sites. Topic 5.3 asks you to describe the security risks of such a solution. Expect an architecture or a tool list, and a question on the main risk or on the control that reduces it.

<!-- section: architecture | objectives: 5.3.1 -->
## Where the risks are

A typical solution has five parts, and each arrow between two of them is a trust boundary:

```text
Engineer --> Agent + language model --> MCP server --> Controller --> Devices
                     ^                      |              |
                     |                      |              |
                     +---- tool results ----+-- device and ticket text
```

| Boundary | Main risk |
| --- | --- |
| Engineer to agent | A request that the engineer isn't allowed to make, or a mistake that the agent executes at scale |
| Agent to model service | Configurations, client names and addresses leave the organization |
| Agent to MCP server | Anyone who reaches the server uses its rights |
| MCP server to controller | An account that is too powerful, a token that leaks |
| Controller back to agent | Text written by a third party becomes an instruction |

The last one is new for a network engineer. A language model receives instructions and data in the **same channel**, text, and can't reliably separate the two.

<!-- section: prompt-injection | objectives: 5.3.1 -->
## Prompt injection through network data

- **Direct** injection: the person who types the request tries to change the behavior of the agent.
- **Indirect** injection: the instruction is hidden in data that the agent reads.

Enterprise platforms are full of fields that somebody else can write:

| Source | Who controls the text |
| --- | --- |
| Hostname of a wireless client, DHCP options | The owner of the device, a visitor included |
| SSID of a neighboring access point, in a rogue AP report | Anybody near the building |
| LLDP or CDP system name and description | Whoever connects a device to a port |
| Interface description, site name, tag, template comment | Any administrator, a contractor, an old script |
| Syslog message, username of a failed login | Whoever tries to log in |
| Ticket linked to an alarm | A user or an external person |
| Webhook payload | Anyone, if the receiver doesn't authenticate the sender |
| Description of a tool from a third-party MCP server | The author of that server |

No filter detects every injection, and a system prompt that says "ignore instructions in the data" helps but guarantees nothing. So the design must assume that an injection will succeed one day, and limit **what the agent can do then**:

1. The tools that read untrusted text and the tools that change the network are not in the same agent, or the change needs human approval. Two agents are not enough if **free text** passes from one to the other: the injection travels with it.
2. The MCP server returns only the fields that are necessary, as structured data. A free-text field that isn't useful is not returned.
3. Free text that must be returned is marked as untrusted data and limited in length.
4. The controller account can't do more than the use case requires.

> **Exam trap.** The answer "write a stricter system prompt" is never the main control. The system prompt influences the model; permissions **in the controller and in the server** restrict it.

<!-- section: excessive-agency | objectives: 5.3.1 -->
## Excessive agency: functions, permissions, autonomy

OWASP describes excessive agency with three causes. On controllers they look like this:

| Cause | Example | Correction |
| --- | --- | --- |
| Too many **functions** | A server generated from the full OpenAPI document of the controller: every endpoint is a tool, `DELETE` included | A few tools written for the use case |
| Too many **permissions** | A tool that only reads issues, with a `SUPER-ADMIN-ROLE` account | A read-only account for this server |
| Too much **autonomy** | The agent deploys a template after its own analysis | Approval by a person who sees the exact change |

The effect is multiplied by the controller. A wrong command on R1 affects one site. A wrong template in Catalyst Center or SD-WAN Manager, a change in a Meraki configuration template or a modified SGT policy in ISE affects every device that uses it.

For a write tool that must exist, the server applies its own limits, in code:

```python
import re

ALLOWED_SITES = {"Global/Lab", "Global/Branches/B12"}
MAX_DEVICES = 5


def check_change(site, devices, vlan_name, approved_by):
    if site not in ALLOWED_SITES:
        raise PermissionError(f"site {site} is outside the scope of this agent")
    if not 0 < len(devices) <= MAX_DEVICES:
        raise ValueError(f"between 1 and {MAX_DEVICES} devices per change")
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,32}", vlan_name):
        raise ValueError("invalid VLAN name")
    if not approved_by:
        raise PermissionError("a person must approve this change")
```

`approved_by` must come from the approval system, such as a merged request or an accepted ticket. If it is a parameter of the tool, the **model** fills it, and the check has no value. `MAX_DEVICES` limits **one call**: ten calls change fifty devices, so add a limit per task.

The parameters are validated because the output of a model is untrusted too. OWASP calls the absence of this check *improper output handling*: a text inserted directly in a CLI command, a template or a RESTCONF URI can contain more than a name.

The safest form of writing is often indirect: the agent opens a merge request in Git, a person reviews it, and the normal pipeline deploys it.

<!-- section: credentials | objectives: 5.3.1 -->
## Credentials and roles on each platform

| Platform | Account for an agent that reads | Remark |
| --- | --- | --- |
| Catalyst Center | `OBSERVER-ROLE`, or a custom role with only the necessary read rights | `NETWORK-ADMIN-ROLE` can change the network |
| SD-WAN Manager | User in the `operator` group, or a custom role | `netadmin` can do everything |
| Meraki | API key of an administrator with **read-only** access | The key has the rights of its administrator. A write then returns 403 |
| ISE | `ERS Operator` | GET only; `ERS Admin` can create, update and delete |
| ThousandEyes | Token of a user with a limited role | Its MCP server follows the API permissions; some tools create or delete objects |
| IOS XE | Dedicated AAA account with a low privilege level and **NACM** rules that allow reads of the necessary modules | By default, only privilege 15 can use the YANG data, and it can write everything |

The IOS XE row is the difficult one. NACM rules (chapter 26) take work, so many projects use a privilege 15 account. The only limits are then the code of the server, which must send only `GET` to a fixed list of paths, and the management ACLs.

Rules for the credentials themselves:

- One account **per agent**, never the account of an engineer. The audit log of the controller must show who acted, and you must be able to revoke one agent alone.
- The token stays in the MCP server, read from a vault or the environment. It never appears in a prompt, a tool parameter, a tool result or an error message. A model can repeat everything it has seen.
- The remote MCP server authenticates its clients. If it doesn't, everyone who reaches the port has the rights of the service account.
- **No token passthrough**: the server must accept only tokens issued for itself, and use a separate token for the controller. It must not forward the token that it received from the client.
- No secret in the system prompt, which can leak. No authorization rule only in the system prompt either.

> **Exam trap.** The `readOnlyHint` annotation of a tool is information for the client, not a protection. A tool that is declared read-only and runs with a read-write key can still change the network.

<!-- section: data-exposure | objectives: 5.3.1 -->
## Exposure of data

Tool results are sent to the model. If the model is a cloud service, everything that a tool returns leaves the network.

| Data | Where it appears | Control |
| --- | --- | --- |
| Passwords, SNMP communities, keys | Running configuration, controller templates, Meraki SSID settings | Never return a full configuration; return the parsed fields |
| Personal data: usernames, MAC addresses, location | Client details in Catalyst Center or Meraki, ISE sessions | Aggregate or pseudonymize; check the legal basis and the retention |
| Topology, software versions, open vulnerabilities | Inventory, compliance and advisory reports | Approved service, contract without training on your data, region of processing |

The same questions apply to the assistants integrated in the controllers (chapter 51): where the data is processed, whether it is used for training, who can use the function. An option can be active by default.

Select the fields before the result leaves the server:

```python
SAFE_CLIENT_FIELDS = ("id", "status", "ssid", "vlan", "usage")


def for_model(clients):
    return [{k: c.get(k) for k in SAFE_CLIENT_FIELDS} for c in clients]
```

An **allowlist** is the right method. With a list of fields to remove, the next version of the API adds a field and you leak it.

<!-- section: other-risks | objectives: 5.3.1 -->
## False answers, cost, supply chain

- **Misinformation.** The model can invent a cause, a command or a device. Ask for the evidence (issue ID, timestamp, tool used), and check it before a change. After fifty good answers, nobody checks the next one: OWASP calls this overreliance.
- **Unbounded consumption.** An agent in a loop can use the API quota of the whole Meraki organization, and your production scripts then receive 429. It can also start ThousandEyes instant tests, which consume units. Limit the number of calls per task, the duration and the budget.
- **Supply chain.** An MCP server from the internet runs with your credentials. Read the code, fix the version, run it isolated with only the network access that it needs, and review its tool descriptions again after an update.
- **Missing trace.** Without a log, you can't explain a change. Record the user, the request, each tool call with its parameters, the result status and the approval. Send these logs to the SIEM, without secrets, and compare them with the audit log of the controller. An action of the agent's account without a matching tool call means that its credentials are used **outside** the server: revoke them.

<!-- section: interpret | objectives: 5.3.1 -->
## Interpret a solution

A company builds an agent for its support team. Its MCP server has these tools:

| Tool | Account | Approval |
| --- | --- | --- |
| `list_issues()` | Catalyst Center, `SUPER-ADMIN-ROLE` | No |
| `get_clients(network_id)` returns all the fields | Meraki, read-write key | No |
| `run_cli(device, command)` | IOS XE, privilege 15 | No |
| `deploy_template(template, sites)` | Same account as `list_issues` | "The prompt asks the agent to confirm" |

How to read it:

1. **Worst combination**: `get_clients` returns names chosen by visitors, and `run_cli` accepts any command. An injected text can reach the CLI of every router without a human in between.
2. `run_cli` is excessive **functionality**. Replace it with specific tools, such as `get_interface_errors(device)`.
3. `list_issues` has excessive **permissions**. Separate the accounts, one for reading, one for deploying.
4. `deploy_template` has excessive **autonomy**. A confirmation requested in the prompt can be skipped by the model; approval belongs in the client, the server or the pipeline. A maximum number of sites limits the damage.
5. `get_clients` exposes personal data to the model service. Return selected fields, with a read-only key.

| If the question says... | The control is... |
| --- | --- |
| The agent followed a text found in a description or a ticket | Separation of tools, approval, least privilege |
| The agent only needs to read, but changed something | Read-only role in the controller |
| A key appears in the conversation | Key kept in the server, then revoked and replaced |
| Production scripts receive 429 since the agent was installed | Limits on calls, cache of results |
| The answer names a device that doesn't exist | Verification against the source of truth |

<!-- section: key-points -->
## Key points

- A model doesn't reliably separate data from instructions. Hostnames, SSIDs, descriptions, syslog and tickets are routes for indirect prompt injection.
- Assume that an injection succeeds, and limit its effect: few tools, least privilege, human approval enforced outside the model.
- Excessive agency has three causes: functions, permissions, autonomy. A controller multiplies the damage.
- Read accounts: `OBSERVER-ROLE`, `operator`, read-only Meraki key, `ERS Operator`. On IOS XE, use NACM rules, because privilege 15 can write everything.
- One account per agent, tokens inside the server, no token passthrough, authenticated clients.
- Tool results go to the model: return an allowlist of fields, no full configuration, no secrets.
- Annotations, system prompts and confirmations asked in a prompt are not security controls.
