350-901 AUTOCOR is the core exam of CCNP Automation and CCIE Automation. It assumes CCNA Automation (200-901) knowledge, such as REST, data formats, Python, Git and Docker basics, and the NETCONF and RESTCONF overview. It checks that you can build, run and secure complete automation solutions: Ansible, Terraform, RESTCONF and Python against Cisco platforms, Git and GitLab CI/CD pipelines, simulation in Cisco Modeling Labs, telemetry, logging and change validation, and, new in v2.0, AI-assisted development, MCP servers and agents. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names and versions to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing, Deploying and Managing Network Automation Systems v2.0 (350-901 AUTOCOR) |
| Version | v2.0, first test date February 3, 2026. It replaced DEVCOR v1.1, whose last test date was February 2, 2026. No later version had been announced as of December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, available online within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$400, or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None formally; CCNA Automation level knowledge is assumed |
| What it earns | Cisco Certified Automation Specialist – Core. With one concentration exam (for example 300-435 ENAUTO or 300-635 DCNAUTO), it earns CCNP Automation; it is also the core exam of CCIE Automation |

The four sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network Automation | 30 % | 11 to 16 |
| 2.0 Infrastructure as Code | 30 % | 21 to 27 |
| 3.0 Operations | 20 % | 31 to 35 |
| 4.0 AI in Automation | 20 % | 41 to 45 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items become exhibits in Certidrill: a playbook, a Terraform file or plan, a RESTCONF request and its response, a `.gitlab-ci.yml` file and a job log, a `docker-compose.yml` file, Git output, pyATS output or MCP server code, followed by the question.

> **Exam tip.** v2.0 is not a renamed DEVCOR. It went from five domains to four and tests solutions built with a tool (Ansible, Terraform, RESTCONF, Python) instead of single-platform APIs. Application design patterns, databases, release packaging, Intersight, UCS, FDM, AppDynamics, NSO and applications hosted on devices are out of scope. Infrastructure as code, operations and AI are in.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Construct, Use | 1.1–1.4, 1.6, 2.1, 2.3, 2.4, 2.7, 4.3, 4.4 | A requirement and incomplete code, a request or a file | The missing line, key, method, URI, command or order of steps |
| Implement, Integrate | 2.6, 3.2, 3.4, 3.6 | A design need in an existing solution | Where and how the piece fits: handler, destination, check, secret store |
| Diagnose, Interpret | 2.2, 2.5, 3.3, 4.2 | Logs, a pipeline job output, a Compose file, an AI solution design | The cause, the effect or the risk |
| Select, Describe, Evaluate | 1.5, 3.1, 3.5, 4.1, 4.5 | A business or technical situation | The approach, the component, the step, or whether a recommendation is right |

Read a code question in this order:

1. Read the question first: a fix, a missing line, an output, a cause?
2. Note the facts of the stem: device names and addresses, which module or provider, which method, what must change and what must stay.
3. Find the decisive detail. Typical ones are the state (`merged` or `overridden`), the method (`PUT` or `PATCH`), the target URI (parent or resource), the keyword (`needs`, `rules`, `depends_on`) and the Git option (`--soft` or `--hard`).
4. Check the syntax against the tool's documentation: a real module name with the wrong nesting is still wrong.
5. Eliminate options that would work but break a stated constraint (idempotence, no downtime, no secret in the repository, no change outside the listed items).

Professional-level distractors are valid code that fails one detail. Two options often differ by one word, a missing module prefix, a `%2F`, or one level of indentation, and that difference decides.

> **Exam trap.** "Make the device match exactly", "replace" and "remove anything not listed" point to replace semantics: `overridden` or `replaced` in Ansible, `PUT` in RESTCONF. "Add", "update one value" and "keep the rest" point to merge semantics: `merged`, `PATCH`. Read which one the requirement asks for before looking at the options.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Ansible `merged` | Ansible `overridden` | Adds or updates the listed items; makes the whole resource match the task and removes what is not listed |
| `--check` | `--diff` | Simulates without changing; shows before and after (and changes the device when used alone) |
| Terraform resource | Terraform data source | Creates and manages an object; only reads an existing one |
| Deleting a resource block | A `removed` block with `destroy = false` | Destroys the object on the next apply; stops managing it and leaves it on the device |
| RESTCONF `PUT` | RESTCONF `PATCH` | Creates or replaces the target; merges into a target that exists |
| RESTCONF `POST` | RESTCONF `PUT` | Target is the parent, fails with 409 if the child exists; target is the resource itself |
| `application/yang-data+json` | `application/json` | The RESTCONF media type; not a RESTCONF media type (415 from a strict server) |
| `git merge --squash` | `git rebase` | Stages all the branch's changes for one new commit on the current branch (you then run `git commit`), no merge commit; replays the branch's commits on a new base and rewrites them |
| `git reset` | `git revert` | Moves the branch pointer (history rewritten, for local work); adds a commit that undoes another (safe on shared branches) |
| `reset --soft` / `--mixed` / `--hard` | Each other | Keeps index and working tree; resets the index only (default); resets index and working tree |
| GitLab artifacts | GitLab cache | Job output passed to later stages of the same pipeline; dependencies kept between pipelines to save download time |
| `stages` order | `needs` | Jobs start when the previous stage is complete; a job starts as soon as the jobs it lists finish |
| Compose `depends_on` | Compose `links` | Start order, and with `condition: service_healthy` waits for the health check; not needed to communicate, since services reach each other by name on the default network |
| Telemetry dial-in | Telemetry dial-out | The collector connects and subscribes, the subscription ends with the session; the device connects to the receiver from configuration, and it persists across reboots |
| `pyats learn` | `pyats parse` | Builds a feature model from several commands; turns one `show` command into structured data |
| MCP tool | MCP resource | A function the model calls to act or compute; data the server exposes by URI, which the client application adds as context |
| Prompt injection | Excessive agency | Input that redirects the model's behaviour; an agent with more tools, permissions or autonomy than its task needs |

<!-- section: names-versions -->
## Version notes and product names

Write and answer with the current names. Several SDKs and modules keep the old ones.

| Current name | Formerly | Where the old name survives |
| --- | --- | --- |
| CCNP Automation | Cisco Certified DevNet Professional | Older study material |
| CCNA Automation, CCIE Automation | DevNet Associate, DevNet Expert | Older study material |
| 350-901 AUTOCOR | 350-901 DEVCOR (v1.1, retired) | The DEVCOR Official Cert Guide covers the old topics |
| Cisco Catalyst Center | Cisco DNA Center | The `dnacentersdk` Python SDK and the `cisco.dnac` Ansible collection |
| Cisco Catalyst SD-WAN, SD-WAN Manager | Cisco SD-WAN, vManage | The exam topics still write "Cisco SD-WAN" |

A retired name is history, never a correct answer. The course is written for these versions: Cisco IOS XE 17.18.x, Catalyst Center API 3.1.6, Catalyst SD-WAN Manager API 26.2, Meraki Dashboard API v1, Cisco Modeling Labs 2.11, the Terraform provider `CiscoDevNet/iosxe` 1.3.0 and the Ansible collection `cisco.ios` 11.7.1. The AI domain is vendor-neutral: code that calls a language model reads the model name from configuration, for example `os.environ["LLM_MODEL"]`, and no answer depends on one AI vendor's product. Security content is defensive: you learn to recognize and mitigate a risk, not to exploit it.

<!-- section: study-plan -->
## A study plan that works

1. Read the Network Automation module first (chapters 11 to 16). Each tool chapter uses the same objects (VLANs, OSPF, interfaces, ACLs, asset data), so compare how Ansible, Terraform, RESTCONF and Python express the same change.
2. Build a lab in Cisco Modeling Labs with two or three IOS XE routers or switches. Run every playbook with `--check --diff` before the real run, read every `terraform plan`, and send every RESTCONF request with `curl` before you script it. Break things on purpose: wrong URI, wrong media type, missing `netconf-yang`, `overridden` with one item.
3. Run a small GitLab CE instance and a runner, for example with Docker Compose. Make the pipeline lint, plan, deploy to the CML lab and validate with pyATS, then fail each stage on purpose and read the job logs.
4. For the AI domain, write a FastMCP server with one read-only tool, connect an agent to it, and list what could go wrong: which data leaves the network, which tool could change configuration, what checks the output.
5. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes, on questions you haven't seen before.
