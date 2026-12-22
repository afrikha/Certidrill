A support engineer asks an AI agent: "Is the problem at branch 12 in the campus, on the router or on the Meraki side?" To answer, the agent needs data from three platforms, and it can't open an SSH session or guess a token. Topic 5.4 asks you to construct an MCP server with **FastMCP** that gives it this data. You know the REST clients (chapters 23 and 32); here, you turn them into a few well-described tools. The code uses FastMCP 4.2.

<!-- section: design | objectives: 5.4.1 -->
## Design the tools before the code

An MCP server offers three types of object:

| Object | Who decides to use it | Example here |
| --- | --- | --- |
| **Tool** (`@mcp.tool`) | The model, during its reasoning | "List the active P1 issues" |
| **Resource** (`@mcp.resource("uri")`) | The application, which reads it by URI | List of the routers that the server knows |
| **Prompt** (`@mcp.prompt`) | The user, who selects a template | "Diagnose a branch" |

The most common design error is one tool per API endpoint. The agent must then find a site ID, use it in a second call, then sort three pages of JSON, and it makes errors at each step.

| | One tool per endpoint | One tool per question |
| --- | --- | --- |
| Number of tools | Hundreds: the model chooses badly | Fewer than ten |
| Result | Raw JSON, long, full of unused fields | A few selected fields |
| Security | `POST` and `DELETE` included | Only what you wrote |
| Authorization, pagination, tasks | Left to the model | Done in the code |

So the server has these tools:

| Tool | Platform and call | Parameters |
| --- | --- | --- |
| `interface_problems` | IOS XE, RESTCONF operational data | `device`, a name and not an address |
| `campus_issues` | Catalyst Center, `/dna/intent/api/v1/issues` | `priority`, `limit` |
| `branch_devices_down` | Meraki, device availabilities | None |

<!-- section: lifespan | objectives: 5.4.1 -->
## Open the clients once: the lifespan

Each controller client needs an authentication. If each tool call created a client, the agent would request a new Catalyst Center token for each question. The **lifespan** runs once when the server starts, gives its result to all the tools, and closes the connections at the end:

```python
import os
from dataclasses import dataclass
from typing import Annotated, Literal

import meraki
import requests
from catalystcentersdk import CatalystCenterAPI
from fastmcp import Context, FastMCP
from fastmcp.exceptions import ToolError
from fastmcp.server.lifespan import lifespan
from pydantic import Field

EDGES = {"R1": "10.10.1.1", "R2": "10.10.2.1"}  # from the source of truth
ERRORS = "Cisco-IOS-XE-interfaces-oper:interfaces/interface"
READ_ONLY = {"readOnlyHint": True}


@lifespan
async def clients(server):
    iosxe = requests.Session()
    iosxe.auth = (os.environ["IOSXE_USER"], os.environ["IOSXE_PASSWORD"])
    iosxe.verify = os.environ["CA_BUNDLE"]
    iosxe.headers["Accept"] = "application/yang-data+json"
    try:
        yield {
            "iosxe": iosxe,
            "catalyst": CatalystCenterAPI(verify=os.environ["CA_BUNDLE"]),
            "meraki": meraki.DashboardAPI(suppress_logging=True),
        }
    finally:
        iosxe.close()


mcp = FastMCP("enterprise-network", lifespan=clients, mask_error_details=True)
```

- The credentials come from the environment. The Catalyst Center client reads `CATALYST_CENTER_BASE_URL`, `CATALYST_CENTER_USERNAME` and `CATALYST_CENTER_PASSWORD`, and the Meraki client reads `MERAKI_DASHBOARD_API_KEY`. None of them is a tool parameter, so the model never sees them.
- `suppress_logging=True` prevents the Meraki SDK from creating a log file at each start.
- `mask_error_details=True` hides the text of unexpected exceptions, which can contain an address or a URL. The option of a parent server doesn't cover the servers that it mounts: set it on **each** server.
- The Catalyst Center client requests its token when it is created. If the controller doesn't answer, the whole server doesn't start. For more independence between the platforms, create each client at its first use.

<!-- section: iosxe-tool | objectives: 5.4.1 -->
## A tool for IOS XE

```python
@dataclass
class InterfaceProblem:
    name: str
    oper_status: str
    crc_errors: int


@mcp.tool(annotations=READ_ONLY, timeout=30.0)
def interface_problems(device: str, ctx: Context) -> list[InterfaceProblem]:
    """List interfaces of an IOS XE router that are not up or have CRC errors.

    Args:
        device: Router name from inventory://iosxe, for example R1.
    """
    if device not in EDGES:
        raise ToolError(f"Unknown router {device}. Read inventory://iosxe.")
    reply = ctx.lifespan_context["iosxe"].get(
        f"https://{EDGES[device]}/restconf/data/{ERRORS}",
        params={"fields": "name;oper-status;statistics/in-crc-errors"},
        timeout=(5, 20))
    if reply.status_code == 401:
        raise ToolError(f"{device} refused the credentials of this server.")
    reply.raise_for_status()
    found = []
    for i in reply.json()["Cisco-IOS-XE-interfaces-oper:interface"]:
        crc = int(i.get("statistics", {}).get("in-crc-errors", 0))
        if i["oper-status"] != "if-oper-state-ready" or crc:
            found.append(InterfaceProblem(i["name"], i["oper-status"], crc))
    return found
```

| Line | Role |
| --- | --- |
| Type hints and `Args:` | FastMCP builds the **input schema** from them. The docstring is the description that the model reads to choose the tool |
| `ctx: Context` | Injected by FastMCP, absent from the schema. `ctx.lifespan_context` gives the clients |
| `list[InterfaceProblem]` | A dataclass gives an **output schema** and structured content. A list is placed under a `result` key |
| `device not in EDGES` | Allowlist: the agent can't make the server send credentials to an address of its choice |
| `ToolError` | Its message is always sent to the model, even with masked errors. Say what to do next |
| `int(...)` | The 64-bit counters are strings in RESTCONF JSON |
| `timeout=30.0` | Gives an error if the tool is too long, but can't interrupt a **synchronous** function: the error comes only when the function ends. The two values of `requests` are therefore the real limit |

The result includes interfaces that somebody shut down on purpose. If this disturbs the agent, read `admin-status` too and remove them in the code: don't ask the model to do it.

> **Exam trap.** A function without a docstring works, but the model has only its name to understand it. When the agent chooses the wrong tool or invents a parameter, correct the name, the description and the types before you change the model.

<!-- section: controller-tools | objectives: 5.4.1 -->
## Tools for Catalyst Center and Meraki

```python
@mcp.tool(annotations=READ_ONLY, timeout=60.0)
def campus_issues(
    ctx: Context,
    priority: Literal["P1", "P2", "P3", "P4"] = "P1",
    limit: Annotated[int, Field(ge=1, le=50)] = 20,
) -> list[dict]:
    """List active Catalyst Center Assurance issues of one priority."""
    reply = ctx.lifespan_context["catalyst"].issues.issues(
        priority=priority, issue_status="ACTIVE")
    keep = ("issueId", "name", "deviceRole", "siteId", "last_occurence_time")
    return [{k: i.get(k) for k in keep} for i in reply.response[:limit]]


@mcp.tool(annotations=READ_ONLY, timeout=60.0)
def branch_devices_down(ctx: Context) -> list[dict]:
    """List Meraki devices whose dashboard status is offline or alerting."""
    rows = ctx.lifespan_context["meraki"].organizations \
        .getOrganizationDevicesAvailabilities(
            os.environ["MERAKI_ORG_ID"], total_pages="all",
            statuses=["offline", "alerting"])
    return [{"name": r["name"], "serial": r["serial"], "status": r["status"],
             "networkId": r["network"]["id"]} for r in rows]


@mcp.resource("inventory://iosxe", mime_type="application/json")
def iosxe_inventory() -> dict:
    """Routers that interface_problems accepts."""
    return {"routers": sorted(EDGES)}


if __name__ == "__main__":
    mcp.run()
```

- `Literal` and `Field(ge=1, le=50)` put the permitted values in the schema. FastMCP refuses `P9` before your function runs, and the error returned to the agent lists the correct values.
- The tools **select fields**. The answer uses less of the model's context, and personal data stays on the server.
- `total_pages="all"` handles the pagination of Meraki. The model doesn't know that a second page exists.
- `last_occurence_time` has a spelling mistake in the API itself: copy it as it is.
- The SDK marks `issues.issues()` as deprecated from Catalyst Center 3.2.1: the successor is `GET /dna/data/api/v1/assuranceIssues` (chapter 43). The fields have other names, so check the list `keep` when you migrate.
- For SD-WAN Manager, the method is the same: put the session class of chapter 32 in the lifespan, and return the name, the `health` and the `reason` of the edges from `/health/devices`.
- For a controller operation that takes minutes, don't keep the call open. One tool starts it and returns the task ID, another tool reads the status.

`READ_ONLY` is information for the client, which can then avoid a confirmation. The real protection is a read-only account on each controller (chapter 52).

<!-- section: composition | objectives: 5.4.1 -->
## Several platforms, generated tools, long results

When several teams each maintain a server, a parent server can group them:

```python
from fastmcp import FastMCP
from fastmcp.server.middleware.response_limiting import ResponseLimitingMiddleware

from campus_server import mcp as campus
from meraki_server import mcp as branches

noc = FastMCP("noc")
noc.mount(campus, namespace="campus")
noc.mount(branches, namespace="meraki")
noc.add_middleware(ResponseLimitingMiddleware(max_size=50_000))
```

The namespace becomes a prefix: `list_issues` is called `campus_list_issues`, which prevents two tools with the same name. The link is live: a tool added to `campus` later appears in `noc`.

`FastMCP.from_openapi()` generates tools from an OpenAPI document. By default, **every** endpoint becomes a tool, so filter them:

```python
import httpx2
from fastmcp import FastMCP
from fastmcp.server.providers.openapi import MCPType, RouteMap


def readonly_server(spec, base_url, token):
    return FastMCP.from_openapi(
        openapi_spec=spec,
        client=httpx2.AsyncClient(
            base_url=base_url, headers={"X-Auth-Token": token}, timeout=30),
        route_maps=[
            RouteMap(methods=["GET"],
                     pattern=r"^/dna/intent/api/v1/(issues|site-health)$",
                     mcp_type=MCPType.TOOL),
            RouteMap(mcp_type=MCPType.EXCLUDE),
        ],
    )
```

The first rule that matches wins, so the last one excludes everything else. Without it, the default rules expose the rest. This method is good for a prototype. Note that a fixed token expires after one hour with Catalyst Center.

<!-- section: run | objectives: 5.4.1 -->
## Run it and connect the agent

| Transport | Start | Use |
| --- | --- | --- |
| **stdio** (default) | `mcp.run()`; the client starts the process | One user, on one workstation |
| **Streamable HTTP** | `mcp.run(transport="http", host="127.0.0.1", port=8000)`, URL ending in `/mcp` | Shared server, behind TLS, with client authentication |

Many clients read a file of this form:

```json
{
  "mcpServers": {
    "enterprise-network": {
      "command": "/opt/mcp/venv/bin/python",
      "args": ["/opt/mcp/enterprise_network.py"],
      "env": {"CA_BUNDLE": "/etc/ssl/certs/lab-ca.pem"}
    }
  }
}
```

A client normally gives the process only a small part of its environment, so a variable that isn't declared is missing. Don't write the secrets in this file: use a wrapper that reads the vault, or the input mechanism of your client.

> **Exam trap.** With stdio, the standard **output** carries the protocol messages. A `print()` in a tool or in a library can break the session. Write logs to the standard error or with `ctx.info()`.

<!-- section: test | objectives: 5.4.1 -->
## Test without a model and without a network

`Client(mcp)` connects to the server in memory. The controllers are replaced, so the test runs in a pipeline (with `pytest-asyncio` in `auto` mode):

```python
import pytest
from fastmcp import Client
from fastmcp.exceptions import ToolError

import enterprise_network as srv


class FakeReply:
    status_code = 200

    def raise_for_status(self):
        pass

    def json(self):
        return {"Cisco-IOS-XE-interfaces-oper:interface": [
            {"name": "Gi1", "oper-status": "if-oper-state-ready",
             "statistics": {"in-crc-errors": "0"}},
            {"name": "Gi2", "oper-status": "if-oper-state-no-pass",
             "statistics": {"in-crc-errors": "12"}}]}


@pytest.fixture
async def client(monkeypatch):
    for name in ("IOSXE_USER", "IOSXE_PASSWORD", "CA_BUNDLE"):
        monkeypatch.setenv(name, "test")
    monkeypatch.setattr(srv, "CatalystCenterAPI", lambda **kw: None)
    monkeypatch.setattr(srv.meraki, "DashboardAPI", lambda **kw: None)
    monkeypatch.setattr(srv.requests.Session, "get", lambda *a, **kw: FakeReply())
    async with Client(srv.mcp) as c:
        yield c


async def test_only_faulty_interfaces(client):
    result = await client.call_tool("interface_problems", {"device": "R1"})
    rows = result.structured_content["result"]
    assert [r["name"] for r in rows] == ["Gi2"]
    assert rows[0]["crc_errors"] == 12


async def test_unknown_router(client):
    with pytest.raises(ToolError, match="inventory://iosxe"):
        await client.call_tool("interface_problems", {"device": "R9"})


async def test_all_tools_read_only(client):
    for tool in await client.list_tools():
        assert tool.annotations.read_only_hint
```

Test three things: the content of a normal result, the message of an error, and the list of tools. The last test trusts the annotation: it doesn't detect a write tool that is declared read-only by mistake. To detect every new tool, also compare the tool names with an approved list.

| Symptom | Cause |
| --- | --- |
| The tool doesn't appear in the client | Decorator missing, wrong file started, or an import error: start the script by hand |
| `KeyError` when the server starts | Environment variable not transmitted by the client |
| The agent gets "Error calling tool" without details | Masked exception: read the server log, and raise a `ToolError` for the expected cases |
| The agent sends an IP address as `device` | Description too vague: give an example and the resource to read |
| Validation error on a parameter | Correct behavior: the schema refused the value |
| Answers cut or slow | Result too large: fewer fields, a `limit`, a filter |

<!-- section: key-points -->
## Key points

- One tool per question, not per endpoint. The code does authentication, pagination, conversion and selection of fields.
- The lifespan opens the clients once; the tools read them with `ctx.lifespan_context`. `ctx` isn't in the schema.
- Docstring, type hints, `Literal` and `Field` are what the model sees; a dataclass gives structured output.
- `ToolError` for expected errors, `mask_error_details=True` for the others.
- Credentials come from the environment, targets from an allowlist, rights from a read-only account. An annotation protects nothing.
- `mount()` with a namespace groups servers; `from_openapi()` needs a final `EXCLUDE` rule.
- stdio for one user, HTTP with TLS and authentication for a shared server; no `print()` with stdio. Test in memory with `Client(mcp)`.
