# Q-gcp-paa-1a — questions, gcp-paa, domain lowcode (1.1.1, 1.1.2)

Files: `content/gcp-paa/questions/lowcode/gcppaa-1a-*.yaml`, 42 questions (1.1.1: 21, 1.1.2: 21), single 38 / multi 4 ("Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing), difficulty 9 / 21 / 12 (21 / 50 / 29 %). English only.
Checks: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-1a-` → 42 files, 0 problem(s); `npm run content:validate -- --cert gcp-paa --prefix gcppaa-1a-` → 0 problem(s), 0 warning(s).
No earlier gcp-paa questions existed, so no stem overlap to check.

## Sources fetched (2026-12-01)
Dialogflow CX: State handlers, Pages, Parameters. CX Agent Studio: Instructions, Flow-based agents, Callbacks (docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio/...). Gemini Enterprise Workflow Builder: overview, flow control steps, event triggers, create a chat agent, human-in-the-loop steps, create a workflow. No page showed a Preview stage.

## Doubts and choices
- **1.1.1 "pages, transition routes, event handlers"** are Dialogflow CX flow concepts; questions test them as flows that CX Agent Studio reuses as flow-based agents (same reading as the course chapter). Workflow Builder questions test triggers, Condition/Filter/Loop and HITL steps instead.
- **1.1.2 "chain-of-thought"**: no Google page names it; tested only as `taskflow` step-by-step guidance (`cxas-taskflow-ordered-steps`).
- `wb-jira-trigger-datastore`: option d (a webhook URL that starts a workflow) is called wrong because the trigger docs describe polling only and no inbound webhook; not explicitly denied by Google.
- `wb-feature-toggle`: the HITL and flow-control pages name the Workflow Builder toggle as the prerequisite; whether builders also need an IAM role was not checked (no IAM option offered).
- `cxas-flow-import-permission`: the Customer Engagement Suite Service Agent + Dialogflow API Client role is from the Flow-based agents setup section; the claim that this identity makes the DetectIntent call is an inference.
- `cxas-data-gap-not-instructions` and `cxas-enforce-tool-limit` rest on the principle "instructions are guidance, not enforcement"; the enforcement mechanism (before_tool_callback returning a dictionary skips the tool) is documented.
- HITL behavior on rejection/timeout, who may approve, and Workflow Builder MCP steps were not documented on the fetched pages and are not tested.
- `wb-event-trigger-facts` relies on the event-trigger page's known issues (order not guaranteed, silent pause on connector unlink, no manual retry, self-sent email doesn't fire the received trigger); these "known issues" may change.
