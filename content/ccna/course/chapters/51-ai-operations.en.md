The CCNA v2.0 exam expects a network engineer to work with AI tools the way they work with any other tool: know what each kind of AI can and cannot do, give it the right input, and check its output before it touches the network. This chapter covers the two AI objectives: what agentic AI brings to network operations compared with generative AI and classic automation, and how to build a prompt for a generative AI system from its components (persona, instructions, context, data classification and output format). Questions describe a situation and ask which description, which prompt or which reaction to an assistant's recommendation is correct.

<!-- section: ai-families | objectives: 5.1.1 -->
## From scripts to agents

Several generations of tools help operate a network. They differ in who decides what to do next.

| Approach | What it does | Who decides the next step | Network example |
| --- | --- | --- | --- |
| Rules and scripts | Runs fixed if-then logic written in advance | The author of the script | A script that backs up every configuration at 2 a.m. |
| Machine learning (AIOps) | Learns a baseline, detects anomalies and patterns, raises alerts or recommendations | A human, after reading the alert | Alert: Wi-Fi onboarding time on floor 3 is above its baseline |
| Generative AI | A large language model (LLM) produces text, code or configuration from a prompt, one answer per request | A human, who reads the answer and acts | Explain this `show ip ospf neighbor` output; draft an ACL |
| Agentic AI | One or more AI agents pursue a goal: plan steps, call tools, observe the results, adapt and act, within limits set by people | The agent, inside its guardrails, with human approval for risky actions | Find why branch 12 is slow, collect evidence from several systems, propose a fix and apply it after approval |

Generative AI is **reactive**: it answers a prompt and stops. It does not log in to devices or check that its answer is true. **Agentic AI** adds autonomy around the model: an agent receives a goal, breaks it into tasks, uses **tools** (run show commands, query a controller or a monitoring API, read logs, open a ticket), feeds what it observes back into its reasoning, and loops until the goal is met or it needs a human. Several specialized agents can cooperate, each with a defined role and scope.

| Agent capability | Meaning |
| --- | --- |
| Goal | A desired outcome ("restore performance at branch 12"), not a single question |
| Planning and reasoning | Breaks the goal into ordered steps and revises the plan from what it observes |
| Tool use | Calls APIs, CLI commands or other systems to gather data and to act |
| Memory and context | Keeps the results of previous steps and the state of the investigation |
| Action | Changes something (configuration, ticket, notification), within its permissions |
| Collaboration | Hands tasks to other agents or asks a human to validate |

> **Exam trap.** "Generates a configuration snippet when asked" describes generative AI. "Detects an anomaly against a baseline" describes machine learning analytics. Only an answer that combines a goal, multi-step reasoning, tool use and action (with oversight) describes agentic AI.

<!-- section: agentic-operations | objectives: 5.1.1 -->
## The role of agentic AI in network operations

Cisco calls this operating model **AgenticOps**: agents that investigate and act across domains, with people keeping oversight. A typical troubleshooting workflow, as Cisco describes it for a slow branch:

1. A monitoring agent detects an anomaly in telemetry (for example path and application measurements).
2. A diagnostic agent correlates data from several sources: wireless logs, switch and router state, security events.
3. The work is split between agents (path traces, configuration checks) and the results are reconciled.
4. Domain reasoning identifies the likely root cause, for example a misconfigured router on a redundant path.
5. Before any remediation, the orchestration layer checks the data and enforces policy.
6. A remediation agent **proposes** a fix; an engineer reviews and **approves** it.
7. The agent applies the fix, verifies the result, and the workflow is recorded for next time.

Where agents help most: correlating many data sources faster than a person, running repetitive diagnostics at any hour, summarizing large volumes of logs and events, preparing a change with its evidence, and keeping a written reasoning trace. Where people stay essential: deciding on changes with business impact, approving actions, and judging whether the evidence is right.

| Guardrail | Why it matters |
| --- | --- |
| Human in the loop (approve, override, stop) | Agents can act in a split second; a wrong change spreads at machine speed |
| Least privilege and scoped identity | An agent should only reach the devices and actions of its role, ideally read-only for investigation |
| Policy checks and explicit preauthorization | Only a defined set of actions may run without a person approving each one |
| Audit trail and reasoning trace | Every decision can be reviewed after the fact |
| Verification after the change | A successful command is not proof that the service recovered |

Agent reasoning is **non-deterministic**: the same question can produce a different path or answer. That is why outputs are validated rather than trusted. In Cisco's products, the conversational entry point is **Cisco AI Assistant** (in Cisco Catalyst Center, in the Cisco Meraki dashboard and in Cisco Cloud Control), and **AI Canvas** in Cisco Cloud Control is a shared workspace where operators and agents investigate an issue together. Cisco's Meraki documentation is explicit that an automatic investigation is not authorization to change the network, and that its deep reasoning investigations do not change the configuration.

Evaluating an assistant's recommendation is part of the job. For example:

```text
Assistant recommendation:
"Users in VLAN 10 on SW1 get no IP address since DHCP snooping
was enabled. Fix: configure 'ip dhcp snooping trust' on every
access port Gi1/0/1-24 so that client requests are accepted."
```

The diagnosis is plausible (snooping blocks something), but the fix is wrong and unsafe: trusting the access ports would let any host answer as a DHCP server. The correct fix is `ip dhcp snooping trust` on the uplink toward the legitimate server. Check every recommendation against the configuration, the documentation and the stated requirement before you apply it.

> **Exam tip.** When a question asks for the best use of agentic AI, prefer the answer where the agent gathers evidence and proposes, and a human approves changes. Answers where an agent gets unrestricted write access to production, or where its output is applied without review, are wrong.

<!-- section: prompt-components | objectives: 5.2.1 -->
## The components of a prompt

A prompt is everything you send to a generative AI system for one request. A good prompt for network operations is built from explicit components:

| Component | Role | Network example |
| --- | --- | --- |
| Persona (role) | Who the model should act as: sets vocabulary, depth and point of view | "You are a senior network engineer for Cisco IOS XE campus switches." |
| Instructions (task) | What to do, as a clear verb and scope | "Identify why the OSPF adjacency between R1 and R2 stays in INIT and propose the commands to fix it." |
| Context | The facts the model needs: devices, platform and version, topology, symptoms, recent changes, time window | "Since yesterday's change window; R1 and R2 are connected on 10.1.12.0/30." |
| Input data | The outputs or configurations to analyze, sanitized | The relevant `show` outputs, with secrets removed |
| Constraints | What the answer must respect or avoid | "Do not propose a reload. Use IOS XE syntax only." |
| Output format | How the answer must be shaped so you can use it | "A table: finding, evidence, command. Then the configuration in one CLI block." |
| Data classification | Whether the data may be sent to this AI system at all, and what must be removed first | Configurations are internal data: remove passwords, keys and community strings |

Missing components produce vague or unusable answers. Without context, the model guesses the platform (and may answer with another operating system's syntax). Without an output format, you get prose when you needed a table or a configuration block. Without a persona, the depth may be wrong for the audience. Cisco's own prompting guide for its assistant makes the same point with examples: "Troubleshoot wireless capacity" is weak; asking for client load and channel utilization per access point by band, for a named site and time window, with recommendations for overloaded access points, is strong.

Common output formats and when to ask for them:

| Need | Ask for |
| --- | --- |
| Commands to paste into a device | One `text` block of IOS XE commands, with the prompt or the configuration mode stated |
| A comparison or an audit | A table with named columns |
| Input to an automation tool | YAML (for example an Ansible playbook) or JSON |
| A summary for a manager or a ticket | Short bullet points in plain language |
| A troubleshooting plan | Numbered steps, each with the command that verifies it |

<!-- section: data-classification | objectives: 5.2.1 -->
## Data classification in prompts

Before writing the prompt, decide what data you are about to send and where it goes. Organizations classify data in levels (for example public, internal, confidential, restricted), and their policy says which AI systems may receive each level: a public consumer chatbot may receive public data only, while an enterprise AI service approved by the security team may receive internal data. Cisco's guidance for its own assistants is to keep prompts free of secrets and sensitive data and to share only the personal information that is needed.

| Data in network operations | Typical handling in a prompt |
| --- | --- |
| Passwords and secrets (`enable secret`, `username ... secret`, TACACS+ or RADIUS keys) | Never: remove or replace with a placeholder |
| SNMP community strings, IPsec pre-shared keys, private keys and certificates | Never: remove |
| API tokens, cloud credentials | Never: remove |
| Personal data (user names, client MAC addresses tied to people, badge or HR data) | Only what the task needs, and only to an approved tool |
| Public IP addresses, customer names, site names | Replace with neutral values unless the tool is approved for them |
| Generic syntax questions, public documentation | Fine to send |

A sanitized excerpt keeps the structure and removes the secrets:

```text
hostname EDGE-R1
username admin privilege 15 secret 9 [REMOVED]
snmp-server community [REMOVED] RO 10
tacacs server TAC1
 address ipv4 10.0.50.30
 key 7 [REMOVED]
```

> **Exam trap.** The prompt that is most detailed is not automatically the best: if it pastes a full running configuration with secrets into an unapproved public chatbot, it violates data classification. The best answer combines a clear persona, instructions, context and output format with sanitized data sent to an approved tool.

<!-- section: choosing-a-prompt | objectives: 5.2.1 -->
## Choosing and reviewing a prompt

Exam items show three or four prompts and ask which one to send. Compare them component by component:

| Prompt | Verdict |
| --- | --- |
| "Fix my network." | No persona, no context, no data, no format: the answer will be generic |
| "Here is the running configuration of our core switch with all passwords. Find the problem." | Data classification violated; no symptom, no format |
| "You are a Cisco IOS XE engineer. R2 shows OSPF neighbor R1 stuck in INIT since 09:00 today. The sanitized `show ip ospf interface` outputs of both routers are below. List the parameters that differ in a table (parameter, R1, R2), then give the commands that fix R2 in one CLI block." | Persona, instructions, context, sanitized data and output format: the best choice |
| "As an expert, write a long essay on OSPF." | Persona only; the task and format do not match an operational need |

The answer is a draft, not a change. Before applying it:

- Check that every command exists on the platform and release (an LLM can invent a keyword or mix in another operating system's syntax).
- Check that it matches the stated requirement and does not change more than asked.
- Test in a lab or a maintenance window, keep a rollback, and verify the result with `show` commands.
- If the answer is wrong, refine the prompt: add the missing context, narrow the scope, ask for the evidence behind each finding.

> **Exam tip.** Persona sets the expertise, instructions set the task, context and data give the facts, output format makes the answer usable, and data classification decides what may be sent at all. A question that asks "which component is missing" usually hides an answer that would fix exactly the observed problem: a wrong syntax family (context), prose instead of a table (output format), or a leak of credentials (data classification).

<!-- section: key-points -->
## Key points

- Scripts follow fixed rules; machine learning detects patterns and anomalies; generative AI answers one prompt; agentic AI pursues a goal by planning, using tools, observing and acting.
- Agentic AI in operations: correlate data across domains, diagnose, propose and, after approval, apply and verify changes; humans approve, override and audit.
- Guardrails: human in the loop, least privilege, policy checks, audit trail, verification after the change; agent reasoning is non-deterministic, so outputs are validated.
- Cisco names: Cisco AI Assistant, AI Canvas in Cisco Cloud Control, AgenticOps. An automatic investigation is not authorization to change the network.
- Prompt components: persona, instructions, context, input data, constraints, output format, data classification.
- Never send passwords, keys, community strings or tokens in a prompt; send only data the tool is approved for; sanitize configurations.
- Treat every AI answer as a draft: verify commands, scope and requirement before applying.
