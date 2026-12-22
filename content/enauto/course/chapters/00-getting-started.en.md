ENAUTO is the enterprise concentration exam of CCNP Automation, and it also counts for CCNP Enterprise. It checks that you can automate a campus, branch and WAN network with code: directly on IOS XE devices, through the controllers (Catalyst Center, SD-WAN Manager, Meraki dashboard), and, new in v2.0, with AI tools. Most topics start with the verb "Construct", so you must read and complete scripts, payloads, playbooks and templates, not only describe them. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Automating and Programming Cisco Enterprise Solutions v2.0 (300-435 ENAUTO) |
| Version | v2.0, first test date February 3, 2026. It replaced v1.1. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, available online within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300, or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Automation Specialist - Enterprise Automation and Programmability. It is a concentration exam of CCNP Automation (with the core exam 350-901 AUTOCOR) and of CCNP Enterprise (with 350-401 ENCOR) |

The five sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network Automation Foundation | 10 % | 11 and 12 |
| 2.0 Device-Level Network Automation | 25 % | 21 to 27 |
| 3.0 Controller-Based Network Automation | 30 % | 31 to 36 |
| 4.0 Operations | 20 % | 41 to 45 |
| 5.0 AI in Automation | 15 % | 51 to 53 |

The platforms in scope are Cisco IOS XE, Meraki, Catalyst Center, SD-WAN, Identity Services Engine (ISE) and ThousandEyes. ISE matters only through its APIs, for segmentation and policy enforcement. For ThousandEyes, you query and interpret test results; you don't design the tests.

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items become exhibits in Certidrill: a Netmiko or ncclient script, a RESTCONF request, a YANG tree, a playbook, a Jinja template with its output, an EEM applet, a telemetry subscription or a webhook payload, followed by the question.

> **Exam tip.** v2.0 is a major revision. The separate domains for DNA Center, SD-WAN and Meraki are gone, and the controllers are treated together. On-box automation, advanced Jinja, Ansible with controllers, security automation, software image management, simulation and the whole AI section are new. Git operations, virtual environments, API styles, Meraki Location Scanning, MV Sense and captive portal are no longer listed. Study material written for v1.1 covers the wrong exam.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Construct, Configure, Implement | 1.3, 1.4, 2.1–2.5, 2.7, 3.1–3.5, 4.3–4.6, 5.4 | A requirement and incomplete code, a payload, a template or a subscription | The missing line, argument, method, URI, node or order of steps |
| Troubleshoot | 2.6, 3.6 | A request and its error, a log, a script that fails | The cause and the fix |
| Interpret | 1.5 | A tree diagram | What a symbol means, which node is writable, which payload fits |
| Describe | 1.1, 1.2, 4.1, 4.2, 5.1–5.3 | A design question or a short situation | The model, the protocol, the platform feature, the risk |

Read a code question in this order:

1. Read the question first: a missing line, an output, a cause, a fix?
2. Place the code in a layer: CLI over SSH (Netmiko), NETCONF (ncclient), RESTCONF or a controller API over HTTPS, or code that runs on the device itself. Each layer has its own ports, methods and errors.
3. Note the facts of the stem: platform, device name, model or module, datastore, what must change and what must stay.
4. Find the decisive detail: a module name instead of a prefix, `PUT` instead of `PATCH`, `candidate` without a `commit`, a missing `expect_string`, a token in the wrong header, an asynchronous task whose result nobody read.
5. Eliminate the options that would run but break a stated constraint (nothing else removed, no secret in the code, no change saved before validation).

Professional-level distractors are real functions, arguments, keywords and endpoints that fail one stated detail. Two options often differ by one word or one level of nesting, and that difference decides.

> **Exam trap.** An HTTP success code doesn't always mean that the change is done. Many Catalyst Center operations are asynchronous: the response carries a task identifier, and the result is in the task. When a script "succeeds" and nothing changed, look for the step that checks the outcome.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Native YANG model | OpenConfig or IETF model | Covers the features of IOS XE, Cisco only; vendor-neutral, a subset of the features |
| `[key]` in a tree | `*` in a tree | The list's key leaves; a list or leaf-list, so several instances |
| YANG prefix | Module name | Used in the tree and inside YANG; used in RESTCONF JSON and URIs |
| NETCONF | RESTCONF | XML over SSH (port 830), datastores, locks, commit; XML or JSON over HTTPS, stateless, no lock |
| `PUT` | `PATCH` | Creates or replaces the resource; merges into it |
| `send_command` | `send_config_set` | One EXEC command, waits for the prompt; a list of configuration lines, enters and leaves configuration mode |
| Running datastore | Candidate datastore | Edits apply at once; edits wait for a `commit` |
| `merged` | `replaced` or `overridden` | Ansible adds or updates; it makes the listed resources, or the whole resource type, match exactly |
| ZTP | Plug and Play | The device fetches and runs a script given by DHCP; the device contacts a controller that onboards it |
| EEM applet | Guest Shell script | Reacts to events with CLI actions; a Linux container that runs Python |
| Jinja | Velocity | `{% if %}` and `{{ var }}`; `#if` and `$var`. Catalyst Center templates accept both languages |
| ISE ERS API | ISE OpenAPI | Two REST interfaces of the same product, with different paths and resources |
| Periodic telemetry | On-change telemetry | Sends at a fixed interval; sends when the value changes |
| Webhook | Polling | The controller calls your receiver when an event occurs; your script asks again and again |
| MCP tool | MCP resource | A function the AI agent can call; data it can read |

<!-- section: product-names -->
## Names to use

| Current name | Formerly or variants | Note |
| --- | --- | --- |
| Cisco Catalyst Center | DNA Center | Python SDK `catalystcentersdk`. In Ansible, `cisco.dnac` is deprecated in favour of `cisco.catalystcenter` |
| Cisco Catalyst SD-WAN Manager | vManage | The REST API stays under `/dataservice` |
| Meraki Dashboard API v1 | API v0 | Base path `/api/v1` |
| ThousandEyes API v7 | Earlier versions | Base path `/v7` |
| Cisco YANG Suite, pyang | | The two tools the topics name for YANG |
| Netmiko, ncclient | | CLI over SSH; NETCONF |
| Jinja | Jinja2 | `Jinja2` remains the name of the Python package and the wording of topic 3.3 |
| Cisco Modeling Labs | VIRL | The simulation platform |

A retired name is history, never a correct answer. Device content is written for Cisco IOS XE 17.18.x. The AI section is vendor-neutral, except for the AI features inside Cisco's own controllers: no answer depends on a particular language model.

Out of scope, even though nearby material includes them: GitLab pipelines, Terraform, Docker, sources of truth, TLS certificate management and conversational agents belong to AUTOCOR. Python basics, REST basics and JSON syntax are assumed.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapters 11 and 12. YANG trees and payloads weigh only 10 %, but ncclient, RESTCONF, telemetry and troubleshooting all depend on them.
2. Build a lab: one or two IOS XE nodes in Cisco Modeling Labs, or a DevNet sandbox, and a Python environment with `netmiko`, `ncclient`, `requests` and `pyang`. Enable `netconf-yang`, `restconf` and `ip http secure-server`.
3. Make the same change four ways: Netmiko, ncclient, RESTCONF and Ansible. Then break each one on purpose (wrong namespace, wrong method, wrong `device_type`, missing privilege) and note the error you get. That is exactly what topics 2.6 and 3.6 ask.
4. For each controller, write one script that authenticates, reads an inventory, makes one change and checks the result. Note where the token goes, whether the call is asynchronous, and how the API paginates and limits the rate.
5. Type the code yourself instead of reading it. The exam removes one line and asks for it, and you recognize only what you have written.
6. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
7. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.
