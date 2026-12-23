An assistant that only talks can explain what a vPC is. Connected to the network, it can say that vPC 10 of Leaf101 is down since 10:15 and that a configuration change came just before. This connection is the subject of topic 5.3: how switches, controllers and management platforms become tools of an AI agent. The exam asks you to describe the integration: who calls what, with which protocol, whose rights apply, and what Nexus Dashboard, ACI and NX-OS offer. The general risks are in the previous chapter; here they become choices of architecture.

<!-- section: loop | objectives: 5.3.1 -->
## What an agent adds to a model

A **language model** produces text. An **agent** is a program that gives the model a goal and a list of tools, executes the calls that the model asks for, and returns the results until the goal is reached:

```text
Operator --1--> Agent (AI client) --2--> Language model
                  |   ^                       |
                  |   +------3: "call tool X with these arguments"
                  4
                  v
             MCP server --5--> Nexus Dashboard / APIC / NX-OS API
```

1. The operator asks: "Why is the application on Leaf101 slow?"
2. The agent sends the question and the description of the tools to the model.
3. The model chooses a tool and its arguments. It executes nothing.
4. The agent, after approval if the policy requires it, sends the call to the server.
5. The server calls the real API with **its** credentials, and the result goes back to the model, which answers or asks for another call.

> **Exam trap.** The model never opens a session to a switch. The program that executes the tool does, with an account that you created. This account, not the prompt, defines what is possible.

<!-- section: mcp | objectives: 5.3.1 -->
## Why MCP

Without a common protocol, each AI application needs its own connector for each platform. The **Model Context Protocol (MCP)** is an open standard between the two sides: a server written once for Nexus Dashboard serves every compatible client.

| Element | Role |
| --- | --- |
| Client | Inside the AI application. Discovers and calls the tools |
| Server | Presents tools and translates each call into a request to the platform |
| `tools/list` | Returns the name, description and input schema of each tool |
| `tools/call` | Executes one tool with arguments |

Messages are JSON-RPC 2.0. Two transports are standard:

| | stdio | Streamable HTTP |
| --- | --- | --- |
| Where the server runs | Local process, started by the client | A service, reached by URL |
| Whose rights on the machine | Those of the user who started the client | Those of the service |
| To secure | The origin of the program, secrets in its environment | TLS, authentication of clients, network access |
| Typical case | Test by one engineer | Server shared by a team, or included in a controller |

MCP doesn't replace the API of the platform. Under the server, there is still NX-API, the APIC REST API or the Nexus Dashboard API, with its accounts, its limits and its errors.

An annotation such as `readOnlyHint` tells the client that a tool only reads. It's a declaration of the author of the server, not a control: the specification asks clients to consider annotations untrusted, unless they come from a trusted server.

<!-- section: nexus-dashboard | objectives: 5.3.1 -->
## Nexus Dashboard: a server in the platform

Since release **4.3.1**, Nexus Dashboard contains an MCP server. There is nothing to install:

| Property | Value |
| --- | --- |
| Endpoint | `https://<ND address>/api/v1/mcp` |
| Authentication | API key, in the headers `X-Nd-Username` and `X-Nd-Apikey` |
| Rights | RBAC of the user who owns the key |
| Operations | **Read only** in release 4.3.1: the tools use only GET |
| Scope | LAN deployments; no federation |
| Certificate | Signed by a CA, with the name and the addresses of the cluster in the SAN; the CA is imported in the client |

Declaration in the client (the exact format depends on the client):

```json
{
  "nd-mcp-server": {
    "url": "https://nd.example.com/api/v1/mcp",
    "type": "https",
    "headers": {
      "X-Nd-Username": "ai-reader",
      "X-Nd-Apikey": "<API key, from the secret store of the client>"
    }
  }
}
```

Cisco's sample also contains `"rejectUnauthorized": false`, which disables the check of the certificate. In production, import the CA and remove this line.

| Question of the operator | Tool |
| --- | --- |
| How are my fabrics? | `get_nd_fabric_summary` |
| What is wrong since this morning? | `time_now`, then `get_nd_anomalies_advisories_summary` (last two hours by default) |
| What is the cause of this anomaly? | `get_nd_anomaly_details` |
| How are the switches connected? | `get_nd_unified_topology` |
| Which EPGs have a contract? | `get_nd_security_segmentation` |

`time_now` looks trivial, but a model doesn't know the time: without it, "since this morning" gives a wrong window. The recommended order is `time_now`, then a summary, then the details of what the summary shows. Some tools return pages: in release 4.3.1, they give 100 records if the call has no `max` parameter, so a longer list looks complete when it isn't.

The server stores no customer data, but the answers go **to the AI client and its model**. If the model is hosted by a provider, topology and anomalies leave the organization. Cisco also asks you to verify the answers of the AI against the data of Nexus Dashboard.

<!-- section: aci-nxos | objectives: 5.3.1 -->
## ACI and NX-OS: a server beside the platform

Nexus Dashboard includes its server; the server that CiscoDevNet publishes for ACI is a community project (December 2026). For direct access to an APIC or to an NX-OS switch, use a community server or write your own.

The community servers published by CiscoDevNet state that they are not officially supported. Compare them with the server of the platform before you connect one (situation in December 2026):

| | Nexus Dashboard, included | Nexus Dashboard, community | ACI, community |
| --- | --- | --- | --- |
| Support | Cisco | None | None |
| Operations | Read | Read, create, delete, deploy; one tool sends any request to any endpoint | Read and create or delete policies |
| Number of tools | About ten | More than one hundred | About fifty operations |
| What limits the agent | GET only **and** RBAC | RBAC of the account only | RBAC of the account only |

Tool names are unique only inside one server. If a client uses several servers, two tools can have the same name, and the client must separate them, for example with a prefix.

Many tools aren't an advantage. Each description uses context and makes the choice of the model less reliable, and each write tool enlarges the possible damage. A tool "send any request" makes the choice of the other tools useless as a protection.

Your own server can be very small. This one gives three health checks on two switches, through NX-API:

```python
import os

import requests
from fastmcp import FastMCP
from fastmcp.exceptions import ToolError

DEVICES = {"Leaf101": "192.0.2.101", "Leaf102": "192.0.2.102"}
COMMANDS = {"resources": "show system resources", "vpc": "show vpc",
            "temperature": "show environment temperature"}

mcp = FastMCP("nxos-health")


@mcp.tool(annotations={"readOnlyHint": True})
def get_switch_health(switch: str, check: str) -> dict:
    """Read one health check (resources, vpc or temperature) from a leaf."""
    if switch not in DEVICES or check not in COMMANDS:
        raise ToolError(f"Allowed: {sorted(DEVICES)}, {sorted(COMMANDS)}")
    body = {"ins_api": {"version": "1.0", "type": "cli_show", "chunk": "0",
                        "sid": "1", "input": COMMANDS[check],
                        "output_format": "json"}}
    reply = requests.post(f"https://{DEVICES[switch]}/ins", json=body,
                          auth=(os.environ["NXOS_USER"],
                                os.environ["NXOS_PASSWORD"]),
                          verify=os.environ["NXOS_CA_FILE"], timeout=(5, 30))
    reply.raise_for_status()
    output = reply.json()["ins_api"]["outputs"]["output"]
    if output["code"] != "200":
        raise ToolError(f"{switch}: {output['msg']}")
    return output["body"]


if __name__ == "__main__":
    mcp.run()
```

Examples of calls and answers:

```text
Leaf101, vpc       {'vpc-domain-id': '100', 'vpc-peer-status': 'peer-ok', ...
Leaf101, reload    ToolError Allowed: ['Leaf101', 'Leaf102'], ['resources', 'temperature', 'vpc']
Spine201, vpc      ToolError Allowed: ['Leaf101', 'Leaf102'], ['resources', 'temperature', 'vpc']
```

The model supplies a **word from a list**, never a command or an address. A tool `run_cli(command)` would need the same number of lines and would give the agent everything that the account can do.

<!-- section: permissions | objectives: 5.3.1 -->
## Permissions at each layer

| Layer | Question | Setting |
| --- | --- | --- |
| Client | Which tools can the agent see, and which need approval? | List of permitted tools, confirmation for writes |
| MCP server | Who can call it, and with which arguments? | Client authentication, validation of inputs, rate limit |
| Platform account | What can be done at most? | Nexus Dashboard: `observer` role. APIC: `read-all` role in the necessary security domain. NX-OS: `network-operator` role |
| Network | From where? | Management VRF, ACL that permits only the server |

Rules that apply to all three platforms:

- **One account per agent**, not the account of an administrator. The audit log then separates the agent from people, and you can revoke it alone.
- An API key of Nexus Dashboard has all the rights of its user. A "read-only key" of an administrator doesn't exist: create a user with the read-only role.
- On NX-OS, a command that one role permits is permitted, even if another role of the same user denies it. Give the account of the agent one role only.
- Read access isn't harmless. `network-operator` can read the whole device: the server must return only the useful fields.
- Never pass the token of the client on to the platform: the MCP specification forbids this *token passthrough*. The server uses its own identity for the platform.

> **Exam tip.** If a question gives an agent that must only diagnose, choose the read-only account **on the platform**. Hiding the write tools in the client, or writing "do not modify" in the prompt, is weaker.

<!-- section: writes | objectives: 5.3.1 -->
## When the agent must change something

Start with reading, and add changes only for a precise need. Three designs, from the safest to the most dangerous:

| Design | Path of the change | Protection |
| --- | --- | --- |
| **Propose** | The agent opens a merge request in the Git repository of the fabric | Review, pipeline, dry run, history: nothing new to build |
| **Execute after approval** | A tool prepares the change and shows the exact difference; a person approves; a second tool applies **that** change. It receives only the identifier of the stored change, never the commands again | Approval outside the model, checkpoint or snapshot before |
| **Execute alone** | Direct call | Only for limited, reversible actions, with a rate limit and an automatic stop |

The first design respects the source of truth. If an agent modifies a leaf directly although Nexus Dashboard manages it, the switch becomes `outOfSync` and by default the next deployment cancels the correction. The agent must act where the intent is: Git, Nexus Dashboard or the APIC, not on the device below.

Nexus Dashboard can impose the approval itself. With change control, off by default, each change belongs to a ticket: a Designer prepares it, an Approver accepts or denies it, and a Support Engineer deploys it.

The approval must show the commands or the payload, not the summary written by the model. A person who approves forty requests a day no longer reads them: reserve approval for actions that matter.

<!-- section: key-points -->
## Key points

- The model chooses a tool; the agent and the server execute it, with a platform account.
- MCP standardizes discovery (`tools/list`) and calls (`tools/call`) on stdio or Streamable HTTP. The API of the platform remains underneath.
- Nexus Dashboard 4.3.1 and later includes a read-only MCP server at `/api/v1/mcp`, with an API key and the RBAC of its user.
- For ACI and NX-OS: a community server without support, or your own with a few precise tools.
- Limit at the platform first (`observer`, `read-all`, `network-operator`), then in the server, then in the client.
- For changes, prefer a merge request, or an approval on the exact difference.
