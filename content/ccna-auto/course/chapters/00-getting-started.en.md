CCNA Automation checks that a network engineer can work like a developer: read and write short Python scripts, call REST APIs and understand their answers, use the APIs of Cisco platforms and devices, package and secure an application, automate the network with Ansible, Terraform, NETCONF and RESTCONF, and still know the network fundamentals that make an API call succeed or fail. Most questions show code or an API exchange and ask what it does, what is wrong with it or which line completes it. This chapter explains the format, how to read those exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Automating Networks Using Cisco Platforms (200-901 CCNAAUTO) v1.1 |
| Former name | DevNet Associate (200-901 DEVASC); holders were migrated to CCNA Automation on February 3, 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300 or Cisco Learning Credits; English and Japanese on the exam page (Certidrill: English only) |
| Validity | 3 years, renewable with Continuing Education credits or by retaking exams |
| Prerequisites | None |

The six sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Software Development and Design | 15 % | 11 to 13 |
| 2.0 Understanding and Using APIs | 20 % | 21 to 23 |
| 3.0 Cisco Platforms and Development | 15 % | 31 to 35 |
| 4.0 Application Deployment and Security | 15 % | 41 to 44 |
| 5.0 Infrastructure and Automation | 20 % | 51 to 56 |
| 6.0 Network Fundamentals | 15 % | 61 to 64 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (steps of a process, a pipeline or a Git workflow in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: a script, a request and its response, a playbook or a diff, then the question.

<!-- section: reading-questions -->
## Reading a question

The exhibit tells you what kind of reasoning is expected:

| Exhibit | What to look at first | Typical question |
| --- | --- | --- |
| Python script | Imports, the URL and method of each call, how the response is parsed, the loop and the condition | What does the script print? Which line completes it? |
| HTTP request and response (`curl`, raw HTTP) | Method, URL path and query, headers (`Authorization`, `X-Auth-Token`, `Content-Type`), status code | Why did the call fail? Which status code is returned? |
| JSON, XML or YAML payload | Nesting: objects versus lists, keys, namespaces | Which expression extracts the value? Is the document valid? |
| Ansible playbook, Terraform file, Dockerfile | Module or resource names, the order of instructions, variables | What does it do? Which line is wrong? |
| Git commands, diff, conflict | Current branch, staged versus unstaged, the `+`/`-` lines, the markers | Which command is next? What will the commit contain? |
| YANG model, NETCONF or RESTCONF exchange | `container`, `list`, `key`, `leaf`; port and transport; the RESTCONF URL | Which URL or payload matches the model? |
| Sequence diagram or network description | Who calls whom, ports, NAT, proxies, firewalls | Why does the application not reach the API? |

Read code exhibits in this order:

1. Read the question first: output, error, missing line or cause?
2. Follow the data: what the call returns, then how the code navigates it (`["response"]` on a dict, `[0]` on a list).
3. Check every detail that decides the answer: HTTP method, header name, status code, indentation, quote style, function name (`json.loads` versus `json.load`).
4. Eliminate options that are real but belong to another tool, another platform or another step.

> **Exam trap.** Distractors are almost always real: a real status code, a real Git command, a real Cisco API header. They fail on one detail of the exhibit. Before choosing, check the option against the exact method, path, header or line number the exhibit shows.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| `json.loads` | `json.load` | String in, Python object out, versus a file object in |
| `git fetch` | `git pull` | Downloads commits without touching your files, versus fetch plus merge (or rebase) |
| Staged changes | Unstaged changes | `git diff --staged` versus `git diff` |
| `PUT` | `PATCH` | Replaces the whole resource, versus modifies part of it; `PUT` and `DELETE` are idempotent, `POST` is not |
| 401 Unauthorized | 403 Forbidden | Missing or invalid credentials, versus authenticated but not allowed |
| 400 Bad Request | 404 Not Found | Malformed request or body, versus a resource or path that does not exist |
| 201 Created | 204 No Content | A resource was created, versus success with no body to return |
| Basic authentication | Encryption | Basic auth encodes the credentials in Base64, it does not encrypt them: use HTTPS |
| NETCONF | RESTCONF | XML over SSH on port 830, versus XML or JSON over HTTPS |
| Docker image | Container | The read-only template, versus a running instance of it |
| `CMD` | `ENTRYPOINT` | Default command that `docker run` arguments replace, versus the fixed executable they are appended to |
| Continuous delivery | Continuous deployment | Every change is ready to release with a manual approval, versus released to production automatically |
| Ansible | Terraform | Agentless, runs the ordered tasks of a playbook over SSH or APIs, versus declares the end state and tracks it in a state file |
| XSS | CSRF | Injects a script into pages that other users load, versus makes a logged-in user's browser send an unwanted request |
| Waterfall | Agile | Sequential phases with testing late, versus short iterations with working software each time |
| MVC | Observer | Separates data, presentation and input handling, versus notifies subscribed objects of a change |

<!-- section: product-names -->
## Product names in December 2026

The exam topics and Certidrill use the current names. Older books, labs and blog posts use names that are now history:

| Older name or product | Current name or status |
| --- | --- |
| DevNet Associate (DEVASC) | CCNA Automation (CCNAAUTO); "DevNet" remains in the topics for resources such as Sandbox, Code Exchange and Learning Labs |
| Cisco DNA Center | Cisco Catalyst Center |
| vManage (Cisco SD-WAN) | Cisco Catalyst SD-WAN, managed with SD-WAN Manager |
| SecureX | Retired; Cisco XDR |
| AMP for Endpoints | Cisco Secure Endpoint |
| Threat Grid | Cisco Secure Malware Analytics |
| Firepower | Cisco Secure Firewall (the exam topics still say Firepower) |
| VIRL | Cisco Modeling Labs |
| Webex Teams | Webex |

A retired name is never the correct answer. The authentication schemes differ by platform and are tested: Catalyst Center issues a token that later calls send in the `X-Auth-Token` header, the Meraki Dashboard API uses an API key, and Webex uses a bearer access token.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (data formats, development methods, Git) and module 2 (APIs) are assumed by everything else.
2. Practice, don't only read. Install Python 3 with the `requests` and PyYAML packages, Git, Docker and Ansible on your machine. Parse JSON, XML and YAML; call a public API; commit, branch, merge and resolve a conflict on purpose.
3. Use the Cisco DevNet Sandbox labs to call the real APIs named in the topics (Catalyst Center, Meraki, IOS XE RESTCONF and NETCONF) and to read their documentation pages; Cisco Modeling Labs for a virtual network.
4. Keep a one-page sheet of status codes, ports (SSH 22, NETCONF 830, HTTPS 443...) and the authentication header of each Cisco platform, and review it daily.
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
