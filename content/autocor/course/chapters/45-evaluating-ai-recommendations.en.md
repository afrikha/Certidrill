AI assistants and agents now propose diagnoses, commands, playbooks and API calls. Some proposals are right, some are subtly wrong, and a wrong change on a production trunk or routing table costs more than the time saved. The exam shows you a recommendation (an assistant's answer, a generated playbook, a proposed RESTCONF call) together with the actual network state, and asks whether it is accurate, what is wrong with it, or how to verify it before acting. The method is the same every time: treat the recommendation as a hypothesis, check it against authoritative sources, assess its impact, test it safely, then decide.

<!-- section: failure-modes | objectives: 4.5.1 -->
## Why AI recommendations go wrong

OWASP lists misinformation as a core LLM risk: the model produces false or misleading information that appears credible, mainly through hallucination, and **overreliance** (users trusting the output without verification) turns it into incidents. In network automation the errors fall into recognizable categories:

| Failure mode | Example | How you detect it |
| --- | --- | --- |
| Hallucinated syntax or API | A command keyword, Ansible module parameter, RESTCONF path or SDK method that does not exist | Command reference, `ansible-doc`, the YANG model, the API reference |
| Platform or version mismatch | Classic IOS or NX-OS syntax proposed for IOS XE; a feature absent from the running release | Release notes and the configuration guide of that release |
| Stale knowledge | "Use the DNA Center API" or "log in to vManage": current names are Catalyst Center and Catalyst SD-WAN Manager; a deprecated module or option | Current documentation (the `dnacentersdk` and `cisco.dnac` packages keep the old name, the product does not; a separate `catalystcentersdk` package also exists) |
| Wrong context | The recommendation assumes a topology, VLAN or address plan that is not yours | Source of truth and live state |
| Incomplete data | The agent read the first page of a paginated API response, or a truncated tool output, and concludes "no devices are affected" | Pagination and counts in the raw API response |
| Replace instead of merge | A command or method that overwrites a list or a subtree when the intent was to add one item | Command reference and protocol semantics (next sections) |
| Arithmetic and logic errors | A wrong subnet boundary, wildcard mask or ACL order | Recompute; check first-match order and the implicit deny |
| Manipulated output | An injected instruction in device output steered the answer (chapter 42) | Compare with the raw tool output |

A confident tone, detailed explanations and even quoted "output" are not evidence. What counts is agreement with the network state and with the documentation.

<!-- section: verification-workflow | objectives: 4.5.1 -->
## A verification workflow

1. **Restate the claim.** What does the recommendation assert about the current state, and what change does it propose, on which devices?
2. **Check the facts against the actual state.** Collect live data yourself (or check the raw tool output the agent used), not the assistant's summary of it. The data must be more recent than the last change.
3. **Check the intended state.** Compare with the source of truth (NetBox, Nautobot, Git): is the proposed end state the one the design wants?
4. **Check syntax and semantics against official documentation** for the exact platform and release.
5. **Assess impact.** Does it merge or replace? Which other services, VLANs, neighbors or users does it touch? Is it reversible, and how?
6. **Test safely.** Lab (Cisco Modeling Labs), dry run (Ansible `--check --diff`, `terraform plan`), or a canary device.
7. **Decide:** accept, modify or reject; apply through the normal change process; validate afterwards against the expected state (pyATS diff, chapter 33); keep the rollback ready.

> **Exam trap.** Asking the same assistant to "double-check its answer", or asking a second model, is not verification. Independent evidence comes from the devices, the source of truth and the vendor documentation.

<!-- section: checking-state | objectives: 4.5.1 -->
## Checking a recommendation against the network state

An operator asks the assistant to allow VLAN 30 on the uplink trunk of SW1. The assistant answers:

```text
To allow VLAN 30 on the uplink, configure:
SW1(config)#interface GigabitEthernet1/0/24
SW1(config-if)#switchport trunk allowed vlan 30
```

The current configuration of the port:

```text
SW1#show running-config interface GigabitEthernet1/0/24 | begin interface
interface GigabitEthernet1/0/24
 switchport trunk allowed vlan 10,20
 switchport mode trunk
end
```

The IOS XE command reference describes `add` as adding the listed VLANs "to those currently set instead of replacing the list". Without `add`, the list becomes VLAN 30 only, and VLANs 10 and 20 stop crossing the uplink. The accurate recommendation is `switchport trunk allowed vlan add 30`. The assistant's command is valid syntax, which is exactly why it is dangerous: only the comparison with the current state reveals the outage.

Where to get authoritative state:

| Source | What it gives | Good for |
| --- | --- | --- |
| Device CLI (`show` commands) | Running configuration and operational state | Quick manual checks |
| RESTCONF or NETCONF `GET` | Structured configuration and operational data from YANG models | Scripted checks, comparing fields |
| pyATS learn and diff | Structured snapshots of features (`pyats learn ospf --testbed-file testbed.yaml --output before`, documented as `genie learn` in the Genie CLI reference) and the differences between two snapshots | Before/after validation of a change |
| Catalyst Center, SD-WAN Manager, Meraki Dashboard APIs | Inventory, health, assurance issues across many devices | Fabric-wide claims ("all access switches run release X") |
| Model-driven telemetry | Streaming counters and state | Claims about trends or load |
| Source of truth | Intended state: VLANs, addresses, roles | Checking the recommended end state |

> **Exam tip.** When the stem gives both the assistant's claim and an output exhibit, the answer almost always turns on one detail of the output that contradicts or limits the claim: an existing allowed-VLAN list, an interface that is administratively down rather than down/down, a neighbor in a different area, a route learned from a different protocol.

<!-- section: syntax-impact | objectives: 4.5.1 -->
## Checking syntax, semantics and impact

The most frequent harmful mistake is a recommendation that **replaces** where the intent was to **add or modify**. Know the replace-versus-merge pairs:

| Tool | Merges or adds | Replaces | Source |
| --- | --- | --- | --- |
| IOS XE trunk VLAN list | `switchport trunk allowed vlan add 30` | `switchport trunk allowed vlan 30` | IOS XE command reference |
| RESTCONF | `PATCH` merges the nodes of the body into the target resource | `PUT` replaces the target resource (`POST` creates a child) | RFC 8040 (chapter 13) |
| Ansible resource modules (`cisco.ios.ios_vlans`) | `state: merged` (the default) | `state: overridden` makes the VLAN configuration match the task exactly, removing unlisted VLANs; `replaced` rewrites the listed VLANs | docs.ansible.com (chapter 11) |
| Terraform | In-place update (`~`) | `-/+ destroy and then create replacement`; the plan says the resource "must be replaced" | `terraform plan` output (chapter 12) |
| Git | `git revert` adds a commit that undoes another | `git reset --hard` discards commits and working-tree changes | git-scm.com (chapter 21) |

A merge works on the nodes of the data tree, not on the text inside a leaf. A leaf has one value, so a `PATCH` that sends a leaf replaces it, even when the value is a list written as a string, such as the allowed VLANs `"10,20"` of a trunk in the IOS XE native model.

A generated playbook is checked the same way. This task was proposed to "add VLAN 30 to every access switch":

```yaml
- name: Add VLAN 30
  cisco.ios.ios_vlans:
    config:
      - vlan_id: 30
        name: VOICE
    state: overridden
```

The module and its parameters exist (`vlan_id`, `name`, `state`), so a syntax check passes; the semantics are wrong. `overridden` would delete every VLAN that is not in the task. The accurate version uses `state: merged`. Running the playbook first with `ansible-playbook --check -v` against a lab or one device lists the `commands` that the module would send, the `no vlan` lines included. `--diff` adds a before-and-after view only for modules that support it; `ios_vlans` returns commands instead.

Checks per artifact type:

| Recommended artifact | Existence and syntax | Behavior before production |
| --- | --- | --- |
| IOS XE commands | Command reference for the release | Apply in CML; compare `show` output before and after |
| Ansible playbook | `ansible-doc` for every module and parameter; `ansible-playbook --syntax-check` | `--check --diff`, then a canary host |
| Terraform configuration | Provider documentation on the registry; `terraform validate` | `terraform plan`: count of add, change, destroy |
| RESTCONF request | YANG model (YANG Suite, `GET` on the path); RFC 8040 method semantics | Send to a lab device; `GET` the result |
| Python using an SDK or `requests` | Library documentation; the method and endpoint exist in the API reference | Unit tests with recorded responses; lab run |

<!-- section: measuring-accuracy | objectives: 4.5.1 -->
## Measuring the accuracy of an AI assistant

Checking one answer protects one change; an automation team also needs to know how often the assistant is right.

- **Groundedness.** Every factual statement should be traceable to tool output or a retrieved document. OWASP, in its page on prompt injection, recommends evaluating responses with the **RAG triad**: context relevance, groundedness, and question/answer relevance. An answer that cites no tool result for a claim about device state is unverified by construction.
- **Test sets with known answers.** Build questions against a lab topology whose correct answers you know ("Which interfaces on R1 are administratively down?"), score the assistant's answers, and rerun the set whenever the model (`LLM_MODEL`), the system prompt, the tools or the documents change. A regression shows up before production users notice it.
- **Automatic validation.** Validate structured output with code: the proposed command against an allowlist, the generated payload against the YANG model, the playbook with `--check`.
- **Human review with training.** OWASP recommends human oversight for critical decisions, with reviewers trained not to overrely on AI output.
- **Feedback and logs.** Record recommendations, decisions (accepted, modified, rejected) and outcomes; recurring rejections point to a missing tool, a stale document or a prompt to fix.

| Observation | Conclusion |
| --- | --- |
| The answer matches the live state and the documentation, and the plan shows only the expected changes | Accept and apply through change control |
| The diagnosis is right but the command replaces a list | Modify (for example, add `add`) and retest |
| The cited command or parameter does not exist in the documentation for the release | Reject: hallucination |
| The claim covers all devices but the data came from one API page | Reject until the full data set is checked |
| The answer is plausible but no tool output supports it | Treat as unverified; collect the data |

<!-- section: key-points -->
## Key points

- Treat every AI recommendation as a hypothesis: verify against live state, the source of truth and the official documentation for the exact platform and release.
- Typical errors: hallucinated syntax, wrong platform or release, stale names (Catalyst Center, Catalyst SD-WAN Manager), wrong context, incomplete data, replace instead of merge, arithmetic.
- Replace-versus-merge pairs: `allowed vlan` vs `allowed vlan add`, PUT vs PATCH, `overridden` vs `merged`, "must be replaced" in a Terraform plan, `reset --hard` vs `revert`.
- Test before production: CML, `--check --diff`, `terraform plan`, pyATS learn and diff before and after.
- Asking the model to recheck itself is not verification; independent evidence is.
- Measure accuracy over time with grounded answers, known-answer test sets rerun after every model or prompt change, and logged decisions.
