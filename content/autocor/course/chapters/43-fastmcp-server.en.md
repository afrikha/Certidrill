The Model Context Protocol (MCP) is the standard way to give an AI agent access to tools and data. An MCP server exposes functions and information; any MCP-capable host (an IDE, a chat application, your own agent) connects to it and lets the model use them. The exam asks you to construct such a server in Python with FastMCP: complete the decorator, choose between a tool, a resource and a prompt, type the parameters, pick the transport, and predict what the client sees. The code below follows the FastMCP 4.x documentation (December 2026), which builds on the MCP Python SDK; the core API it uses (`FastMCP`, `@mcp.tool`, `@mcp.resource`, `@mcp.prompt`, `run()`, `Client`) is the same in FastMCP 2 and 3.

<!-- section: mcp-architecture | objectives: 4.3.1 -->
## MCP architecture and primitives

| Participant | Role | Example |
| --- | --- | --- |
| MCP host | The AI application that coordinates one or more MCP clients | An IDE, a chat application, a custom network assistant |
| MCP client | One per server: keeps the connection and gets context from it | Created by the host for each configured server |
| MCP server | Program that provides context: tools, resources, prompts | A FastMCP server wrapping RESTCONF, Catalyst Center or Meraki APIs |

MCP has a **data layer** (JSON-RPC 2.0 messages: discovery, primitives, notifications) and a **transport layer** (stdio or Streamable HTTP). The server primitives differ by who decides to use them:

| Primitive | What it is | Controlled by | Protocol methods | Network example |
| --- | --- | --- | --- | --- |
| Tool | Executable function with a JSON Schema for its input | The model | `tools/list`, `tools/call` | `get_interfaces(device)`, `set_description(...)` |
| Resource | Read-only data identified by a URI | The application | `resources/list`, `resources/read`, `resources/templates/list` | `inventory://devices`, a device's facts |
| Prompt | Reusable message template with arguments | The user | `prompts/list`, `prompts/get` | "Check interface X on device Y" |

A host typically lists the tools (`tools/list`), passes their names, descriptions and input schemas to the model, and runs the calls the model asks for (`tools/call`).

The protocol evolves by dated revisions. The `2026-07-28` revision made MCP stateless: the `initialize` handshake of earlier revisions (`2025-06-18`, `2025-11-25`) is replaced by per-request metadata and a `server/discover` method, protocol sessions are removed from Streamable HTTP, and sampling, roots and protocol logging are deprecated. FastMCP 4 negotiates either era per connection, so the server code in this chapter does not change.

> **Exam trap.** Data the model only needs to read (an inventory, a configuration template, documentation) fits a **resource**; an operation with parameters that queries or changes a device fits a **tool**. A prompt does not execute anything: it returns messages.

<!-- section: building-tools | objectives: 4.3.1 -->
## Building the server and its tools

Install with `pip install fastmcp` (check with `fastmcp version`). This server gives an agent read access to interface state through RESTCONF on IOS XE, with the device list taken from the source of truth.

```python
import os

import requests
from fastmcp import FastMCP
from fastmcp.exceptions import ResourceError, ToolError

mcp = FastMCP("network-info", mask_error_details=True)

# Extract of the source of truth: device name -> management address
DEVICES = {"R1": "192.0.2.11", "SW1": "192.0.2.21"}
HEADERS = {"Accept": "application/yang-data+json"}


@mcp.tool(annotations={"readOnlyHint": True, "openWorldHint": True}, timeout=30.0)
def get_interfaces(device: str) -> list[dict]:
    """Return the name and admin state of every interface of a device.

    Args:
        device: Device name from inventory://devices, for example R1.
    """
    if device not in DEVICES:
        raise ToolError(f"Unknown device {device}. Read inventory://devices.")
    url = f"https://{DEVICES[device]}/restconf/data/ietf-interfaces:interfaces"
    resp = requests.get(
        url,
        headers=HEADERS,
        auth=(os.environ["RESTCONF_USER"], os.environ["RESTCONF_PASSWORD"]),
        timeout=10,
    )
    resp.raise_for_status()
    items = resp.json()["ietf-interfaces:interfaces"]["interface"]
    return [{"name": i["name"], "enabled": i.get("enabled")} for i in items]


if __name__ == "__main__":
    mcp.run()
```

What FastMCP derives from the decorated function:

| From | Becomes |
| --- | --- |
| Function name `get_interfaces` | Tool name (override with `name=`) |
| Docstring text above `Args:` | Tool description (override with `description=`) |
| `Args:` entries | Parameter descriptions in the schema (FastMCP 3.2.4 and later) |
| Type hints, defaults | Input JSON Schema: `device` is a required string; a parameter with a default is optional |
| Return annotation `list[dict]` | Output schema and structured content; the result is also sent as text content |

Rules worth knowing: `*args` and `**kwargs` are not supported for tools (FastMCP must build a complete schema); synchronous tools run in a thread pool, so a blocking `requests` call does not block other requests; a primitive return such as `-> int` is wrapped as `{"result": ...}` in the structured content, and the FastMCP client unwraps it in `result.data`.

**Errors.** Raise `ToolError` for an error the model can act on (unknown device, invalid range): the client receives a tool result with `isError: true` and the message. With `mask_error_details=True`, other exceptions (an HTTP 401 from the device, a `KeyError`) are masked, so internal details and addresses are not sent to the model; `ToolError` messages are still sent, so keep them safe. The MCP specification distinguishes these **tool execution errors** (`isError: true`, the model can retry with corrected arguments) from **protocol errors** (JSON-RPC errors, such as an unknown tool name). A library can differ: FastMCP 4 returns an unknown or disabled tool as a result with `isError: true`.

<!-- section: resources-prompts | objectives: 4.3.1 -->
## Resources, resource templates and prompts

Add these to the same server:

```python
@mcp.resource("inventory://devices", mime_type="application/json")
def list_devices() -> dict:
    """Devices that this server can query."""
    return {"devices": sorted(DEVICES)}


@mcp.resource("inventory://devices/{name}", mime_type="application/json")
def device_details(name: str) -> dict:
    """Management address of one device."""
    if name not in DEVICES:
        raise ResourceError(f"Unknown device {name}.")
    return {"name": name, "address": DEVICES[name]}


@mcp.prompt
def check_interface(device: str, interface: str) -> str:
    """Ask the model to check one interface with the read-only tools."""
    return (
        f"Use get_interfaces on {device} and report whether {interface} "
        "is administratively enabled. Do not propose configuration changes."
    )
```

| Element | Behavior |
| --- | --- |
| `@mcp.resource("inventory://devices")` | Static resource; the URI is required and unique; the function runs only when a client reads it (lazy) |
| `"inventory://devices/{name}"` | Resource **template**: each `{placeholder}` must match a function parameter; `inventory://devices/R1` calls `device_details("R1")` |
| `{path*}` | Wildcard parameter that can span several `/` segments; a plain `{param}` matches one segment |
| `mime_type="application/json"` | Declared content type. A returned `dict` is serialized to JSON text but keeps the declared type, which is `text/plain` unless set |
| `@mcp.prompt` returning `str` | Becomes one user message; return a list of `Message` objects for several messages, including assistant turns |

FastMCP 4 also screens template parameters for path traversal (`../`, absolute paths) before the handler runs; anchoring a final file path inside a root directory is still the handler's job. MCP prompt arguments travel as strings; FastMCP converts them to the annotated Python types.

<!-- section: validation-annotations | objectives: 4.3.1 -->
## Constrained parameters, annotations and write tools

A write tool needs the strictest input checking, because its arguments come from the model.

```python
from typing import Annotated
from urllib.parse import quote

from pydantic import Field


@mcp.tool(annotations={"destructiveHint": False, "idempotentHint": True}, tags={"write"})
def set_description(
    device: str,
    interface: Annotated[str, Field(pattern=r"^[A-Za-z-]+[0-9/.]+$")],
    description: Annotated[str, Field(max_length=64)],
) -> str:
    """Set the description of one interface; other settings stay unchanged."""
    if device not in DEVICES:
        raise ToolError(f"Unknown device {device}.")
    url = (f"https://{DEVICES[device]}/restconf/data/"
           f"ietf-interfaces:interfaces/interface={quote(interface, safe='')}")
    body = {"ietf-interfaces:interface": {"name": interface, "description": description}}
    resp = requests.patch(
        url,
        json=body,
        headers={"Content-Type": "application/yang-data+json"},
        auth=(os.environ["RESTCONF_USER"], os.environ["RESTCONF_PASSWORD"]),
        timeout=10,
    )
    resp.raise_for_status()
    return f"Description set on {device} {interface}."


mcp.disable(tags={"write"})  # hidden until the change-approval process is in place
```

- `Field(pattern=...)`, `max_length`, `ge`/`le`, `Literal[...]` and `Enum` become JSON Schema constraints; a call that violates them fails validation before the function runs and returns an error the model can read, even with `mask_error_details=True`. Test a pattern against every interface type you manage: the hyphen in the first group is there for `Port-channel10`.
- `quote(interface, safe='')` percent-encodes the `/` of `GigabitEthernet1/0/1` (`GigabitEthernet1%2F0%2F1`), as RESTCONF list keys require. PATCH merges; PUT would replace the whole interface entry (chapter 13).
- By default FastMCP coerces compatible input (the string `"10"` for an `int`); `FastMCP(..., strict_input_validation=True)` rejects it.
- Parameters injected with `Depends()` and the `Context` parameter are excluded from the schema the model sees: use them for credentials or per-request data the model must not supply.

Tool annotations describe behavior to clients:

| Annotation | Default | Meaning |
| --- | --- | --- |
| `readOnlyHint` | false | The tool does not modify its environment |
| `destructiveHint` | true | The tool may perform destructive updates (meaningful only when not read-only) |
| `idempotentHint` | false | Repeating the call with the same arguments has no additional effect |
| `openWorldHint` | true | The tool interacts with external entities (devices, APIs) |

Annotations are **hints**: clients may use them to skip or show confirmation prompts, but they enforce nothing, and the MCP specification tells clients to treat them as untrusted unless the server is trusted (chapter 42). Visibility is the server-side control: `mcp.disable(names=...)`, `mcp.disable(tags=...)` or allowlist mode `mcp.enable(tags={"public"}, only=True)`; disabled tools do not appear in `tools/list` and cannot be called (this visibility API and `timeout=` date from FastMCP 3). `timeout=` (seconds) is opt-in per tool; there is no server-wide default.

> **Exam trap.** Setting `readOnlyHint=True` on a tool that calls `requests.patch` does not make it read-only. The tool's code and the credentials it uses decide what it can change.

<!-- section: transports-running | objectives: 4.3.1 -->
## Transports, running and securing the server

| Transport | How it works | Use |
| --- | --- | --- |
| stdio (default of `run()`) | The client launches the server as a subprocess; JSON-RPC over stdin and stdout | Local tools, desktop hosts, one client per process |
| Streamable HTTP (`transport="http"`) | HTTP POST to one endpoint, optional SSE streaming in responses; default path `/mcp` | Remote or shared servers, many clients |
| SSE (`transport="sse"`) | Original HTTP transport | Deprecated: only for old clients |

```python
if __name__ == "__main__":
    mcp.run(transport="http", host="127.0.0.1", port=8000)   # http://127.0.0.1:8000/mcp
```

```bash
fastmcp run network_info.py:mcp                                   # stdio
fastmcp run network_info.py:mcp --transport http --port 8000      # HTTP
fastmcp dev inspector network_info.py                             # MCP Inspector (stdio)
```

`fastmcp run` imports the server object and ignores the `if __name__ == "__main__":` block, so anything placed there, such as a `mcp.disable(tags={"write"})`, is lost: keep visibility rules at the top level of the module. Default bind address is `127.0.0.1` and default port `8000`; `run()` cannot be called inside an async function (use `await mcp.run_async(...)`).

> **Exam trap.** With stdio, stdout belongs to the protocol: the specification says the server must not write anything to stdout that is not a valid MCP message. A debugging `print()` corrupts the stream; log to stderr instead.

Authentication applies only to the HTTP transports (a stdio server inherits the security of the local process). FastMCP defaults to `auth=None`. To validate bearer tokens issued by your identity provider:

```python
from fastmcp.server.auth.providers.jwt import JWTVerifier

auth = JWTVerifier(
    jwks_uri="https://idp.example.com/.well-known/jwks.json",
    issuer="https://idp.example.com",
    audience="network-info-mcp",
)
mcp = FastMCP("network-info", auth=auth, mask_error_details=True)
```

The `audience` check makes the server reject tokens issued for other services. For servers started with `run()` on a loopback address, FastMCP also validates `Host` and `Origin` headers against DNS rebinding by default.

<!-- section: testing-server | objectives: 4.3.1 -->
## Testing the server with the FastMCP client

The FastMCP `Client` connects to a server object in memory, a script over stdio (passed as a `Path`: a bare string path is deprecated in FastMCP 4) or a URL over HTTP, with the same API.

```python
import asyncio
from fastmcp import Client
from network_info import mcp


async def main() -> None:
    async with Client(mcp) as client:  # in memory: no subprocess, no network
        print([t.name for t in await client.list_tools()])
        print(await client.read_resource("inventory://devices"))
        result = await client.call_tool("get_interfaces", {"device": "R9"}, raise_on_error=False)
        print(result.is_error, result.content[0].text)


asyncio.run(main())
```

| Result attribute | Content |
| --- | --- |
| `result.data` | Python objects rebuilt from structured content (FastMCP only) |
| `result.content` | MCP content blocks, for example `TextContent` with `.text` |
| `result.structured_content` | Raw structured JSON |
| `result.is_error` | `True` for a tool execution error |

By default `call_tool()` raises `ToolError` when the tool fails; `raise_on_error=False` returns the result so the code can inspect `is_error`. Operations run inside `async with client:`, which opens the connection. From a shell, `fastmcp list network_info.py` lists the tools, `fastmcp call network_info.py get_interfaces device=R1` calls one, and `fastmcp inspect network_info.py` prints the server's components.

<!-- section: key-points -->
## Key points

- Host, client (one per server), server. Tools (model-controlled), resources (application-driven, URIs), prompts (user-controlled templates).
- `mcp = FastMCP("name")`, then `@mcp.tool`, `@mcp.resource("scheme://path/{param}")`, `@mcp.prompt`; name from the function, description from the docstring, schema from type hints.
- `ToolError` sends an actionable message (`isError: true`); `mask_error_details=True` hides other exceptions.
- Constrain inputs with `Annotated` and `Field`; annotations are untrusted hints; disable write tools with tags until they are needed.
- `run()` uses stdio; `run(transport="http")` serves `/mcp` on `127.0.0.1:8000` by default; never print to stdout on stdio; add an auth provider for HTTP.
- Test in memory with `Client(server)`; read `result.data`, `result.content`, `result.is_error`.
