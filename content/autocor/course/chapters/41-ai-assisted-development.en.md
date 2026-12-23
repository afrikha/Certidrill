AUTOCOR topic 4.1 asks you to **describe the benefits and risks of AI-assisted code development** for network automation, naming three risks in particular: **data privacy**, **IP ownership** and **code validation**. An AI coding assistant (a chat interface, an editor extension or an agent that edits a repository) can draft a playbook, a Terraform module or a RESTCONF payload in seconds. Exam items give a team's situation and ask which benefit is real, which practice exposes data, who is responsible for the generated code, or what must happen before AI-written code reaches the network. The content is vendor-neutral: no answer depends on one AI product or model. Sources: the OWASP Top 10 for LLM Applications 2025 (`genai.owasp.org`), the NIST AI 600-1 Generative AI Profile, and the documentation of the tools used to validate code.

<!-- section: benefits | objectives: 4.1.1 -->
## What AI assistance brings to network automation

The benefits are real when the output is treated as a **draft written by someone who has not seen your network**:

| Benefit | Network automation example | Condition |
| --- | --- | --- |
| Speed on boilerplate | Skeleton of an Ansible playbook, a Jinja2 template, a `.gitlab-ci.yml`, an argument parser | Reviewed and tested like any other contribution |
| Lower entry barrier | A network engineer gets a first Python script that calls a REST API, or a Terraform resource block | The engineer can read and explain every line before using it |
| Explanation | Summary of an unfamiliar script, a YANG module or a regular expression | Checked against the official documentation |
| Translation | CLI intent drafted as a JSON payload for RESTCONF, or a script ported to another library | Paths and leaf names verified in the YANG model |
| Tests and documentation | Unit tests for a parser, pyATS test skeletons, docstrings, a README | Tests reviewed for what they really assert |
| Refactoring | Splitting a long script into functions, adding error handling and logging | Behaviour proven unchanged by tests |

The common thread: AI assistance shortens **writing** time, not **verification** time. The engineer who merges the code stays accountable for it, exactly as for code copied from a forum.

> **Exam tip.** When an answer says the assistant "guarantees" correct, secure or idempotent code, or removes the need for review or testing, it is wrong. The defensible benefits are productivity, learning and consistency, under human review.

<!-- section: data-privacy | objectives: 4.1.1 -->
## Data privacy: what leaves the network in a prompt

Everything placed in a prompt or in the context an assistant reads (open files, the repository, pasted logs) is sent to the service that runs the model, unless the model runs on infrastructure the organization controls. Network automation material is sensitive by nature:

| Material | Why it is sensitive |
| --- | --- |
| Running configurations | Credentials (`secret`, `password`, SNMP communities, routing protocol keys), addressing plan, security policy |
| Inventories, testbeds, source of truth exports | Complete map of devices, management addresses, roles |
| Logs and packet captures | User names, client addresses, sometimes personal data |
| Internal code and API tokens | Intellectual property, and keys that give direct access |

OWASP LLM02:2025 (Sensitive Information Disclosure) lists credentials, confidential business data and personal information among the data at risk, warns that user data can enter model training when it is not sanitized, and recommends clear terms, the ability to opt out of training, transparency on retention and deletion, and guidance to users on not entering sensitive information. NIST AI 600-1 names **data privacy** as a generative AI risk: leakage and unauthorized use or disclosure of personal or sensitive data. OWASP LLM03:2025 adds that unclear terms and data privacy policies of model operators can lead to an application's data being used for training.

Mitigations, from strongest to weakest:

1. **Use only approved tools** whose contract and settings cover retention, training on customer data and data location, or a model hosted on infrastructure the organization controls; never a personal account for company code.
2. **Minimize**: share the function you need help with, not the repository; a sample with documentation addresses (`192.0.2.0/24`, `2001:db8::/32`) and invented host names instead of production data.
3. **Never include secrets**; redact configurations and logs before they leave, deny by default.
4. **Restrict what an agent can read**: exclude secret files and production data from the assistant's context.

```python
import re

SENSITIVE = re.compile(r"\b(secret|password|community|key-string|key)\b", re.IGNORECASE)


def redact_config(config: str) -> str:
    """Replace every line that may hold a credential before text leaves the company."""
    lines = []
    for line in config.splitlines():
        if SENSITIVE.search(line):
            indent = line[: len(line) - len(line.lstrip())]
            lines.append(f"{indent}! line removed: may contain a credential")
        else:
            lines.append(line)
    return "\n".join(lines)
```

The function removes whole lines rather than trying to cut out the value, and it accepts removing too much (`key chain OSPF` goes too): a redaction filter is a safety net under the policy, not a replacement for it.

> **Exam trap.** Masking the password is not the whole privacy problem. A configuration with every secret removed still reveals the addressing plan, the device inventory and the security policy; the question is whether this tool, under these terms, is approved for that data.

<!-- section: ip-ownership | objectives: 4.1.1 -->
## IP ownership: who owns, and what comes with, generated code

Intellectual property raises three distinct questions:

| Question | Risk | Practice |
| --- | --- | --- |
| Can generated code carry someone else's rights? | NIST AI 600-1 lists **intellectual property** as a generative AI risk: eased production or replication of copyrighted or licensed content without authorization. Code that closely reproduces an open-source project may come with that project's license obligations | License and dependency scanning, code review that questions unusually complete or styled blocks, the tool's duplication or reference filters where offered |
| Who owns what the assistant produces? | Ownership and protectability depend on the tool's terms and on applicable law, which treat machine-generated content differently from human work; OWASP notes that diverse software and dataset licenses create legal risk when not managed | Decide by policy (legal review), use tools whose terms on output ownership have been approved, keep human authorship and review in the record |
| Does our own IP leak? | Proprietary code, scripts and designs sent in prompts are disclosed to the provider; NIST AI 600-1 includes eased exposure of trade secrets in the intellectual property risk | Same controls as data privacy: approved tools, minimal context, no confidential code in personal or unapproved tools |

**Provenance** ties these together: record in the merge request or commit message that code was AI-assisted, which tool was used, and who reviewed it. If a license question appears later, the organization can find the affected code.

> **Exam trap.** "The assistant wrote it, so the provider is responsible for it" is wrong on both counts that matter to the exam: the organization that ships the code owns the consequences (bugs, outages, license breaches), and the engineer who merges it is accountable for having reviewed it.

<!-- section: code-validation | objectives: 4.1.1 -->
## Code validation: never trust, always verify

A language model produces plausible text, not verified facts. NIST AI 600-1 calls this **confabulation**: confidently stated but erroneous or false content. OWASP LLM09:2025 (Misinformation) lists **unsafe code generation**, where a model suggests insecure or non-existent code libraries, and describes **package hallucination**: attackers find package names that assistants commonly invent, publish malicious packages under those names, and wait for developers to install them.

Typical defects in generated network automation code:

| Defect | Example | Caught by |
| --- | --- | --- |
| Hallucinated API | A module parameter, SDK method, REST endpoint or YANG leaf that does not exist, or exists only in an older release | Checking the official documentation or YANG model; `terraform validate`; running against CML |
| Retired names and versions | Code written from examples for old DNA Center or vManage releases instead of the current Catalyst Center (API 3.1.6) and Catalyst SD-WAN Manager (API 26.2) references | Documentation check, version pinning |
| Insecure defaults | `verify=False`, hard-coded passwords, `shell=True`, no timeout | Code review, secret detection, static analysis |
| Broken idempotence | A playbook that pushes raw commands every run | A second run in the lab, which must report `changed=0`; `--check` replaces it only for modules that support check mode, because the others do nothing and report nothing |
| Wrong scope | A loop that targets every device instead of a site | Review, small blast radius in tests |
| Invented or typo-squatted dependency | A `pip install` of a package nobody on the team has vetted | Dependency review, pinned versions, internal package mirror |

A draft like the one below runs, which is exactly why it is dangerous:

```python
import requests

r = requests.get("https://192.0.2.11/restconf/data/ietf-interfaces:interfaces",
                 auth=("admin", "Example-Pass-1"), verify=False)
print(r.json())
```

Review findings: the password is hard-coded (secret management), `verify=False` removes server authentication, there is no `timeout` (the call can hang), no `raise_for_status()` (an error body is printed as if it were data), and no `Accept: application/yang-data+json` header (the reply format is left to the device's default).

The validation path for AI-assisted code is the normal one, applied without shortcuts:

1. **Read and understand** every line; reject what you cannot explain.
2. **Check against the source**: official documentation, YANG model, collection or provider reference.
3. **Static checks**: Ansible Lint, `terraform validate` (syntax and internal consistency, no access to remote state or provider APIs), linters and secret detection in the pipeline.
4. **Dry runs**: `ansible-playbook --check --diff` (no result from modules without check-mode support), `terraform plan`.
5. **Simulation**: run it against a Cisco Modeling Labs topology.
6. **Change validation**: pyATS snapshots and tests before and after (chapter 33).
7. **Peer review** in a merge request, with the AI assistance stated.

> **Exam tip.** For "how do you validate AI-generated code", pick the answer that treats it like any untrusted contribution: tests, review and staged deployment through the pipeline. Asking the same or another model whether the code is correct is not validation.

<!-- section: key-points -->
## Key points

- Benefits: faster boilerplate, explanation, translation, tests and documentation; the assistant shortens writing, not verification, and the human who merges stays accountable.
- Data privacy: prompts and assistant context leave the network unless the model is hosted internally; use approved tools with acceptable retention and training terms, minimize, never send secrets, redact deny-by-default (OWASP sensitive information disclosure, NIST data privacy).
- IP ownership: generated code may reproduce licensed code, its ownership depends on terms and law, and prompts can expose trade secrets; use license scanning, approved terms and provenance records (NIST intellectual property, OWASP supply chain).
- Code validation: confabulation and hallucinated APIs or packages (OWASP misinformation); validate with documentation, linters, `terraform validate`, `--check --diff`, `terraform plan`, CML, pyATS and peer review.
- No answer depends on a particular AI vendor or model.
