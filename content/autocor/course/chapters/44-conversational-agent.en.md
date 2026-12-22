A conversational agent lets an operator ask questions in natural language ("Is GigabitEthernet1 up on R1?") and answers them by letting an LLM call tools that read, and sometimes change, the network. The model never touches a device: your application runs a loop that sends the conversation and the tool definitions to the model, executes the tool calls it requests, returns the results and repeats until the model answers. The exam asks you to complete or fix that loop, connect it to MCP servers, and add the controls that keep it safe. Everything here is vendor-neutral: the LLM is reached through whichever SDK your organization uses, and the model name comes from configuration.

<!-- section: agent-architecture | objectives: 4.4.1 -->
## Architecture of a network agent

| Component | Responsibility | Typical implementation |
| --- | --- | --- |
| Chat interface | Takes the operator's question, shows answers and approval prompts | CLI, Webex bot, web page |
| Orchestrator (agent loop) | Owns the conversation, calls the LLM, executes tool calls, enforces limits | Your Python code |
| LLM | Decides whether to answer or to call tools, and with which arguments | Hosted or self-hosted model behind an SDK; model name from `LLM_MODEL` |
| Tools | Do the work: read state, change configuration | MCP servers (chapter 43) wrapping RESTCONF, Catalyst Center, Meraki, pyATS |
| Memory | The conversation history sent with each request | A list of messages kept by the orchestrator |
| Knowledge | Documents the model can be given as context | Runbooks, design standards, retrieved with RAG |
| Guardrails | Allowlists, approval, validation, limits, logging | Code in the orchestrator and in the tools |

The MCP documentation describes the flow from the host's side: the client gets the list of available tools from the server, the query is sent to the model with the tool descriptions, the model decides which tools (if any) to use, the client executes the requested calls through the server, the results go back to the model, and this repeats until the model gives a natural-language answer, up to a maximum number of tool turns. FastMCP's client documentation says the same: your application adapts the tool definitions to your model SDK's format, owns the conversation loop and decides which tools it permits the model to call.

> **Exam trap.** "The LLM connects to the MCP server and runs the tool" is wrong. The model only returns a *request* (tool name and arguments). The host application, through its MCP client, executes the call, and only what the application sends back reaches the model.

<!-- section: tool-calling-loop | objectives: 4.4.1 -->
## The tool-calling loop

This agent uses the FastMCP client to reach the `network-info` server of chapter 43. `chat_completion` is the one place where provider-specific SDK code goes: it translates the neutral message list below into that SDK's request format, sends it with `MODEL`, and translates the reply back.

```python
import asyncio
import os

from fastmcp import Client
from fastmcp.client.transports import StdioTransport

MODEL = os.environ["LLM_MODEL"]  # model name from configuration
MAX_TOOL_TURNS = 5
ALLOWED_TOOLS = {"get_interfaces"}  # read-only allowlist
SYSTEM = (
    "You are a network operations assistant. Answer only from tool results "
    "and say so when the tools cannot answer. Never invent device output."
)


async def chat_completion(messages: list[dict], tools: list[dict]) -> dict:
    """Adapter to the LLM SDK that the organization uses (provider-specific).

    Sends MODEL, messages and tools; returns
    {"content": str, "tool_calls": [{"id": str, "name": str, "arguments": dict}]}.
    """
    raise NotImplementedError


async def ask(client: Client, history: list[dict], question: str) -> str:
    history.append({"role": "user", "content": question})
    tools = [
        {"name": t.name, "description": t.description, "parameters": t.input_schema}
        for t in await client.list_tools()
        if t.name in ALLOWED_TOOLS
    ]
    for _ in range(MAX_TOOL_TURNS):
        reply = await chat_completion([{"role": "system", "content": SYSTEM}, *history], tools)
        history.append({"role": "assistant", **reply})
        if not reply["tool_calls"]:
            return reply["content"]
        for call in reply["tool_calls"]:
            if call["name"] in ALLOWED_TOOLS:
                result = await client.call_tool(call["name"], call["arguments"], raise_on_error=False)
                output = result.content[0].text if result.content else ""
            else:
                output = f"Tool {call['name']} is not allowed."
            history.append({"role": "tool", "tool_call_id": call["id"], "content": output})
    return "Stopped: tool-call limit reached."


async def main() -> None:
    env = {k: os.environ[k] for k in ("RESTCONF_USER", "RESTCONF_PASSWORD")}
    transport = StdioTransport(command="python", args=["network_info.py"], env=env)
    history: list[dict] = []
    async with Client(transport) as client:
        while (question := await asyncio.to_thread(input, "> ")) != "quit":
            print(await ask(client, history, question))


if __name__ == "__main__":
    asyncio.run(main())
```

Read it step by step:

1. **Tool definitions.** `list_tools()` returns each tool's `name`, `description` and `input_schema` (FastMCP 4 and the MCP Python SDK v2 spell it in snake case; older SDK versions use `inputSchema`). Only allowlisted tools are offered, so the model is unlikely to request another one. It still can, because its reply is untrusted text: the check in the loop, when the call is executed, is what guarantees the allowlist.
2. **Model call.** The system prompt, the whole history and the tool definitions are sent each time.
3. **Answer or tool calls.** No tool call means a final answer: the loop returns it. Otherwise every requested call is executed. A model can request several calls in one turn.
4. **Tool results.** Each result is appended with the `id` of the call it answers, so the model can match results to requests. With `raise_on_error=False`, a failed tool (`is_error`) still produces text, such as "Unknown device R9", which the model can use to correct its arguments instead of crashing the loop.
5. **Limit.** `MAX_TOOL_TURNS` stops a model that keeps calling tools (cost, loops, runaway behavior). It counts model requests, not calls. The calls of the last turn are executed, but their results are not sent to the model for this question: a better stop message lists the calls that ran, so that it never hides an executed write.

`input()` blocks, so it runs on a worker thread (`asyncio.to_thread`) to keep the event loop free for the MCP connection, as the MCP client tutorial does.

| Symptom in an exhibit | Cause |
| --- | --- |
| The model calls the same tool again and again with the same arguments | Tool results are not appended to the history, or not linked to the call `id` |
| The agent forgets the previous question | A new `history` list is created for every question |
| The agent crashes on the first failing call | `call_tool()` without `raise_on_error=False` raises `ToolError` and nothing catches it |
| The loop never ends on a confusing question | No maximum number of tool turns |
| The server starts but every tool call fails with a masked error | Credentials not passed to the stdio subprocess (next section) |

<!-- section: mcp-connections | objectives: 4.4.1 -->
## Connecting the agent to MCP servers

| Connection | Code | Notes |
| --- | --- | --- |
| Local server over stdio | `Client(StdioTransport(command="python", args=["network_info.py"], env=env))` | The client starts and stops the subprocess |
| Script path shortcut | `Client(Path("network_info.py"))` | No configuration options; a bare string path is deprecated in FastMCP 4 (a string will mean a URL) |
| Remote server over HTTP | `Client("https://mcp.example.com/mcp", auth=token)` | Bearer token added to the `Authorization` header; do not include the `Bearer` prefix in the string |
| Several servers | `Client({"mcpServers": {...}})` | Tool names are prefixed with the server name (`inventory_get_devices`) |
| In-memory server | `Client(mcp)` | Tests: no subprocess, no network |

> **Exam trap.** A stdio server inherits only a small allowlist of environment variables (on POSIX: `HOME`, `LOGNAME`, `PATH`, `SHELL`, `TERM`, `USER`). `RESTCONF_USER` and `RESTCONF_PASSWORD` set in your shell do not reach the server unless they are passed through `env`, which is why the agent builds `env` explicitly. Passing only the variables each server needs is also the least-privilege practice of chapter 42.

FastMCP treats a transport source as trusted configuration: a string naming an existing `.py` file starts it as a subprocess, and a configuration dictionary can run any command. An agent that accepts server locations from users must validate them and build the transport explicitly.

<!-- section: prompts-memory-context | objectives: 4.4.1 -->
## System prompt, memory and context

**System prompt.** State the role, the scope ("network operations for the campus sites"), the rule to answer only from tool results, and the expected output format. It shapes behavior, but it is not a security control (chapter 42): limits are enforced in code.

**Tool descriptions are prompts too.** The model chooses tools from their names, descriptions and parameter descriptions. A vague description ("Gets data") leads to wrong or missing calls; a precise one ("Return the name and admin state of every interface of a device") and constrained parameters (`Literal`, `pattern`) lead to correct calls. Fewer, well-separated tools are chosen more reliably than many overlapping ones.

**Memory.** A chat-style LLM request carries the conversation it is given: the model keeps nothing between requests in this design, so the orchestrator stores `history` and resends it. History grows with every turn and every tool result, so long sessions hit the model's context window and cost more. Common remedies: keep the last N questions with everything that follows them (cut the history at a `user` message, never between a tool request and its results), summarize older turns, trim large tool outputs (return only the fields needed: name and state, not the whole interface tree), and start a new history per task.

**Grounding.** Answers about the network must come from tool results (live state) or retrieved documents (standards, runbooks), not from the model's training data, which can be outdated (DNA Center is now Catalyst Center; vManage is now SD-WAN Manager). Ask for answers that cite the tool output they rely on, so that an operator can check them (chapter 45).

**Configuration, not code.** The model name (`LLM_MODEL`), the endpoint and the API key come from environment variables or a secrets manager. Changing model then requires no code change, and you can run the same evaluation questions against a candidate model before switching.

<!-- section: guardrails-approval | objectives: 4.4.1 -->
## Approval, limits and other guardrails

A tool that changes configuration needs an explicit human decision. The approval belongs in the orchestrator, where the model cannot skip it:

```python
READ_ONLY = {"get_interfaces"}
NEEDS_APPROVAL = {"set_description"}
ALLOWED_TOOLS = READ_ONLY | NEEDS_APPROVAL


async def approved(call: dict) -> bool:
    """Show the exact call to the operator and wait for an explicit yes."""
    answer = await asyncio.to_thread(
        input, f"Run {call['name']} with {call['arguments']}? [y/N] "
    )
    return answer.strip().lower() == "y"
```

In the loop, a call to a tool in `NEEDS_APPROVAL` runs only if `await approved(call)` returns `True`; otherwise the tool result sent back is "The operator rejected this change." The default answer is no.

| Guardrail | Where | Why |
| --- | --- | --- |
| Tool allowlist per use case | Orchestrator (and `mcp.disable(tags=...)` on the server) | Excessive functionality |
| Least-privilege credentials per server | Server configuration, `env` | Excessive permissions |
| Approval of write calls, showing exact arguments | Orchestrator | Excessive autonomy |
| Argument validation (schemas, patterns) | Server tools | Model output is untrusted input |
| Maximum tool turns, timeouts (`call_tool(..., timeout=...)`, tool `timeout=`) | Orchestrator and server | Loops, hung devices, cost |
| Handling `429` and `Retry-After` from the LLM API or controllers | Adapter and tools | Rate limits (chapter 16) |
| Audit log of questions, tool calls, arguments, results and approvals | Orchestrator | Accountability, incident analysis |
| Redaction of secrets in tool output before it reaches the model | Server tools | Sensitive information disclosure |

**Timeouts.** A `call_tool()` timeout raises `MCPError`, even with `raise_on_error=False`, so the loop must catch it. It means that the agent stopped waiting, not that the tool stopped: the outcome of a timed-out write is **unknown**. Tell the model so, and check the real state before any retry.

> **Exam tip.** When asked where to enforce "a change must be approved by an engineer", choose the application code that executes tool calls (or the downstream change system), not the system prompt and not a tool annotation.

<!-- section: testing-agent | objectives: 4.4.1 -->
## Testing the agent

Because the LLM adapter is one function, the loop can be tested deterministically: replace `chat_completion` with a stub that returns scripted replies (first a tool call for `R9`, then a final answer), connect to the server in memory with `Client(mcp)`, and assert that the error result reached the history, that a non-allowlisted tool was refused and that the loop stops at `MAX_TOOL_TURNS`. Then test with the real model against a lab (Cisco Modeling Labs, chapter 24) using a fixed set of questions whose correct answers you know, and rerun that set whenever the model, the prompt or the tools change.

<!-- section: key-points -->
## Key points

- The application runs the loop: send history and tool definitions, execute requested calls through the MCP client, append results with their call `id`, repeat until a final answer or the turn limit.
- Offer only allowlisted tools; refuse any other name; send tool errors back as results (`raise_on_error=False`).
- Pass credentials to stdio servers through `env`; remote servers take a bearer token; multi-server tool names are prefixed.
- The orchestrator keeps the memory; trim or summarize it to fit the context window.
- Model name, endpoint and keys come from configuration (`LLM_MODEL`), never from code.
- A timed-out write has an unknown outcome: check the state before a retry.
- Write tools need human approval in code, with the exact arguments shown and "no" as the default.
