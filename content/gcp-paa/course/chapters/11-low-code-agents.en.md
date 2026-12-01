Not every agent needs code. Google offers two low-code builders that the exam treats differently: **Gemini Enterprise Workflow Builder**, where employees build chat agents and automated workflows over company data, and **Customer Experience Agent Studio** (CX Agent Studio), the evolution of Dialogflow CX for customer-facing chat and voice agents. Both are steered by instructions, and both are only as good as the enterprise data they reach. Stems give a user group, a process and a constraint (deterministic steps, approval, permissions, file types) and ask which builder, step, setting or data configuration fits.

<!-- section: workflow-builder | objectives: 1.1.1, 1.1.2 -->
## Gemini Enterprise Workflow Builder

Workflow Builder is the no-code, low-code platform inside the Gemini Enterprise web app for creating, managing and turning on agents. It builds two kinds of agent:

| Kind | Behavior | Typical use |
| --- | --- | --- |
| **Chat agent** | Conversational, single-step or multi-step, mostly non-deterministic responses that depend on what the user asks | A policy assistant that answers HR questions from connected documents |
| **Workflow** | A sequence of steps that combines AI automation and human intervention; logic can be deterministic or not | Every new supplier email is summarized, checked against a contract, approved by a manager, then filed |

**Building.** You describe the agent in natural language and Workflow Builder generates a first version, or you work in the visual designer. A chat agent's main node has a **name**, a **description**, **instructions** (the agent's objectives, tasks and behaviors), a **model**, **data sources and tools**, optional **knowledge files** and starter prompts; you add **subagents** from the main node to split a complex task. The documentation recommends a Flash model for low-latency lookups and everyday conversation, and a Pro model for complex multi-step reasoning or multi-document synthesis. Leaving the canvas without creating the agent leaves it in draft. A conversational prompt can't connect Cloud sources data stores such as BigQuery or Cloud Storage: use the designer for those.

**Workflows** are made of a trigger, steps and actions:

| Element | Options |
| --- | --- |
| Trigger | Manual start; **App event**, which polls a connected connector (Gmail "When an email is received", Google Calendar, Google Drive, Jira Cloud, ServiceNow, SharePoint, Outlook, OneDrive, Teams, Confluence); recurring schedules |
| Flow control steps | **Condition** (branch on criteria), **Filter** (pass only matching items), **Loop** (run steps for each item of a list) |
| Other steps | AI steps, actions in connected tools, an existing agent added as a step, MCP server tools, **human-in-the-loop** steps such as a sign-off before publishing |
| Test | Simulate the workflow before turning it on |

Event triggers poll: an event can take 5 to 10 minutes to start a run, order is not guaranteed, and manual retries of failed sessions are not supported. If an administrator unlinks the connector, the trigger pauses silently. Add filters so the workflow runs only on the events that matter.

**Governance.** An administrator enables Workflow Builder in the app's feature management and controls which connectors, tools and permissions builders can use; agents are shared with specific users or groups.

> **Exam trap.** A business team that wants to automate its own process inside Gemini Enterprise, with an approval step and no code, points to a **Workflow Builder workflow** with a human-in-the-loop step. Building an ADK agent, or a CX Agent Studio agent that faces customers, is more effort than the requirement asks.

<!-- section: cx-flows | objectives: 1.1.1 -->
## CX Agent Studio and state-based flows

CX Agent Studio is a low-code conversational agent builder for customer experience, built on ADK and presented as the successor to Dialogflow CX. Its agents are driven by **instructions** and **tools** (MCP, OpenAPI, Python code), with variables, guardrails, callbacks and handoff rules. For strictly deterministic parts of a conversation, it calls a **flow-based agent**: an existing Dialogflow CX flow that keeps control until it reaches `END_SESSION`, then returns control to the CX Agent Studio agent. Input variables are passed to the flow as session parameters, and output parameters come back as variables.

| Use a flow for | Don't use a flow for |
| --- | --- |
| Sequential data collection and validation, authentication based on session parameters | Canned responses (use an agent callback) or intent classification (let the model do it) |

Flows are state machines made of **pages** (the states) and **handlers**:

| Handler | Called when | Notes |
| --- | --- | --- |
| **Intent route** | The user input matches an intent | Consumed: only the first matching route runs |
| **Condition route** | A condition on parameters is true | Not consumed: several can run |
| **Event handler** | A named event fires | `sys.no-match-default`, `sys.no-input-default`, `sys.invalid-parameter`, `webhook.error`, `webhook.error.timeout`, `flow-failed` and others |

A route with both an intent and a condition needs both. Routes on the flow's start page are **flow-level**: their intent routes stay in scope on every page of the flow, but flow-level **condition-only** routes and groups are evaluated only while the start page itself is the current page. **Route groups** are reusable sets of routes. Evaluation order for intent routes is page-level, page-level groups, flow-level, then flow-level groups; event handlers are evaluated from parameter level (reprompts) to page level to flow level. A handler that has a transition target ends evaluation. Targets are a page, another flow's start page, or a symbolic page such as `END_FLOW`, `END_SESSION`, `PREVIOUS_PAGE` or `CURRENT_PAGE`.

| Requirement | Configuration |
| --- | --- |
| Reprompt, then hand over to a human after repeated misunderstanding | Event handlers on `sys.no-match-default` (and numbered no-match events), transition to an escalation |
| A payment API times out | A `webhook.error.timeout` event handler with a fallback response |
| "Cancel" must work on every page of the flow | An intent route on the flow's start page (flow-level), or a route group |

> **Exam trap.** Design CX Agent Studio as the routing layer and treat flows as black boxes with explicit inputs and outputs. Bouncing the conversation back and forth between a flow and a generative agent is the pattern Google calls unacceptable. Playbooks are not a drop-in replacement for flows.

<!-- section: instructions | objectives: 1.1.2 -->
## System instructions and prompt templates

Instructions are the system prompt of a low-code agent. In CX Agent Studio, the **Restructure instructions** button converts free text into the recommended XML-like layout:

```text
<role>Order-support agent for an online bookstore.</role>
<persona>
  Friendly and concise.
  <primary_goal>Resolve order questions in as few turns as possible.</primary_goal>
</persona>
<constraints>Never promise a refund; refunds go to {@AGENT: Refund Agent}.</constraints>
<taskflow>
  <subtask name="Order status">
    <step name="Identify order">
      <trigger>The user asks where an order is.</trigger>
      <action>Ask for the order number, then call {@TOOL: get_order_status}.</action>
    </step>
  </subtask>
</taskflow>
<examples>
  [user] Where is my order 4471?
  [model] (calls get_order_status) Your order shipped yesterday and arrives Friday.
</examples>
```

| Technique | How it appears |
| --- | --- |
| **Role and persona** | `<role>`, `<persona>` with `<primary_goal>` |
| **Constraints** | `<constraints>`: what the agent must never do |
| **Step-by-step (chain-of-thought) guidance** | `<taskflow>` subtasks and steps, each with a trigger and an action, to make the model reason in order |
| **Few-shot examples** | `<examples>` with `[user]` and `[model]` turns, plus tool-call blocks; use sparingly, after clear instructions |
| **Template variables** | `{variable}` (dynamic), `{{variable}}` (static), `{@TOOL: name}`, `{@AGENT: name}`; conditional blocks by channel or modality |
| **Shared rules** | **Global instructions** in the application settings, sent with every agent's instructions on every turn (brand tone, general dos and don'ts) |

Write instructions in English: the agent detects the user's language and answers in it. In Workflow Builder, the same principles apply to the instructions field: clear objectives, specific and unambiguous wording, bounds on output (length, format, tone), and complex tasks split into subagents, each with its own role.

> **Exam tip.** Wrong tone everywhere points to global instructions; a step skipped in a multi-step procedure points to a `<taskflow>`; a wrong output format the model keeps producing points to one or two few-shot examples. A fact the agent doesn't know is a data problem, not an instruction problem.

<!-- section: enterprise-data | objectives: 1.2.1 -->
## Connecting enterprise data securely

Gemini Enterprise agents read company data through **data stores** created by **connectors**: Google sources (Google Drive, Gmail, Google Calendar, BigQuery, Cloud Storage, Spanner) and third-party sources (SharePoint, OneDrive, Outlook, Jira Cloud, Confluence, ServiceNow and more). The same Agent Search technology indexes the content and retrieves it to ground answers.

| Mode | How it works | Choose it when |
| --- | --- | --- |
| **Ingestion** | Data is copied into the index and kept in sync | Best search quality; accepts storage cost and sync delay |
| **Federation** | Queries go to the source at request time; nothing is copied | Data must stay in the source or indexing is not allowed; search quality may be lower; the query (which can contain parts of the conversation) goes to every enabled third-party backend, which can link it with the user's identity and applies its own terms |

Ingested data stays current through syncs: **full** sync (whole state, including deletions), **incremental** sync (additions and updates since the last sync; default every 3 hours; no deletions, no identities), **entity** sync and **identity** sync (users and ACL groups, as often as every 30 minutes). Incremental syncs must run more often than full syncs.

**Access control.** To enforce source permissions, configure an **identity provider**: **Google Identity** (recommended, including federation with an OIDC or SAML 2.0 IdP) or a third-party IdP through **Workforce Identity Federation**. Microsoft 365 ingestion sources (SharePoint, OneDrive, Outlook) require Microsoft Entra ID with Workforce Identity Federation. Gemini Enterprise respects the source ACLs: users only get results they can open in the source, and it never grants extra permissions.

| Fact | Consequence |
| --- | --- |
| Access control is chosen at data store creation | It can't be turned on later: recreate the data store |
| One identity provider type per location (global, us, eu) | Changing it means recreating data stores; users get new IDs and lose chat history |
| Up to 3,000 readers (users or groups) per document | Grant access to groups, not long lists of users |

> **Exam trap.** "Employees must only see answers from documents they are allowed to open" is solved by **source ACLs plus an identity provider**, not by creating one agent per department or by filtering in the instructions. Instructions are not a security boundary.

<!-- section: multimodal-data | objectives: 1.2.2 -->
## Ingesting multimodal data

**Documents with images and tables.** Agent Search parses unstructured files before chunking them for retrieval:

| Parser | Handles | Choose it when |
| --- | --- | --- |
| **Digital parser** (default, free) | Machine-readable text, paragraphs only | Simple text documents |
| **OCR parser** | Scanned PDFs, text inside images; first 500 pages of a PDF | Lower-cost OCR of scans |
| **Layout parser** | Paragraphs, tables, lists, titles, headings, images; OCR included; HTML, PDF, DOCX, PPTX, XLSX, XLSM | Complex documents for RAG; recommended over OCR for complex scans |

The layout parser can add **image annotation** (a generated description of each image, attached to its chunk; BMP, GIF, JPEG, PNG, TIFF) and **table annotation**, so the agent can answer questions about a diagram or a table. It requires **document chunking**, which must be enabled when the data store is created (chunk size 100 to 500 tokens, default 500; option to include ancestor headings). Parser changes apply only to newly imported documents. Gemini layout parsing is in Public Preview.

**Video and audio.** Gemini models understand video, images and audio natively. A workflow stores the media in Cloud Storage and passes the `gs://` URI with its MIME type (files up to about 2 GiB); most Gemini 2.5 and 3 models accept about 45 minutes of video with audio, or about 1 hour without audio, and up to 10 videos per prompt. To make media searchable by an agent, convert it into text the retriever can index: transcripts, scene descriptions, extracted entities and timestamps, stored with a link to the original file.

```text
Cloud Storage (new file event) -> Gemini: transcribe and describe (structured JSON)
  -> text + metadata into a data store (Agent Search or RAG Engine)
  -> agent retrieves the text and cites the source media
```

> **Exam trap.** Uploading raw MP4 files to a document data store does not make their content searchable. Extract text and metadata with Gemini first; for scanned or illustrated documents, choose the layout parser with image annotation at creation time.

<!-- section: key-points -->
## Key points

- **Workflow Builder**: chat agents (conversational) and workflows (trigger, steps, Condition, Filter, Loop, human-in-the-loop); admins control connectors and tools; event triggers poll with a 5 to 10 minute delay.
- **CX Agent Studio**: customer-facing agents driven by instructions and tools; deterministic parts in Dialogflow CX flows (pages, intent and condition routes, event handlers such as `sys.no-match-default` and `webhook.error`) that run until `END_SESSION`.
- **Instructions**: role, persona, constraints, `<taskflow>` steps, few-shot `<examples>`, variables; global instructions for shared rules. Instructions don't enforce security.
- **Enterprise data**: ingestion (quality) versus federation (no copy); syncs; an identity provider and source ACLs enforce per-user access, set at data store creation.
- **Multimodal**: layout parser with image and table annotation (chunking at creation); Gemini turns video and audio into indexable text.
