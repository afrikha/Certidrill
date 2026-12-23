An assistant writes a playbook for a leaf in ten seconds, and the playbook looks like the work of a colleague. This changes where the effort goes: less typing, more specification, review and testing. Domain 5 asks for two descriptions. The first is how AI helps the development of network automation. The second is what can go wrong in a given solution that contains an AI, from the prompt to the switch. This chapter covers both without depending on a product: the exam tests the principles. Agents and MCP servers are the subject of the next chapter.

<!-- section: where-it-helps | objectives: 5.1.1 -->
## Where AI helps, and how much to check

| Task | What the assistant does well | Its usual fault in a data center |
| --- | --- | --- |
| First draft of a playbook, script or template | Structure, loops, error handling | A module, option or API path that doesn't exist or is obsolete |
| Conversion (CLI to Ansible, Python to Terraform) | Repetitive mapping | Loses a default value, or changes the meaning of absence |
| Explanation of existing code | Reading order, purpose of each function | Explains what the names suggest, not what the code does |
| Unit tests and test data | Many cases, quickly | Tests that confirm the bug, because they come from the same draft |
| Parsing `show` output | Tables, regular expressions | Assumes that `ROW_` is always a list |
| Documentation, commit messages | Summary of a diff | Announces a check that nobody ran |

Three levels of assistance exist, and the control grows with the autonomy:

| Form | It can | You control |
| --- | --- | --- |
| Completion in the editor | Propose the next lines | Each line, when you accept it |
| Chat | Produce a file from a description | The file, before it enters the repository |
| Coding agent | Read the repository, change several files, run commands | Its permissions and its branch, then the complete diff |

A language model predicts plausible text; it doesn't consult the switch. It mixes platforms (IOS XE syntax on NX-OS), generations (the deprecated Legacy APIs of Nexus Dashboard Fabric Controller) and releases. An invention that looks credible is called a **hallucination**.

<!-- section: prompt | objectives: 5.1.1 -->
## Give the context the model doesn't have

"Write a playbook to add a VLAN" leaves the model to guess everything that matters. A useful request for the data center contains:

| Element | Example |
| --- | --- |
| Platform and version | Nexus 9000, NX-OS 10.6(x), standalone, **not** ACI |
| Who owns the configuration | "These leafs are managed by Nexus Dashboard": then the right answer isn't `cisco.nxos` |
| Tool and version | `cisco.nxos` collection, the version of `requirements.yml` |
| Current state | "The trunk already carries VLANs 10 and 20" |
| Constraints | Idempotent, `state: merged`, secrets from a vault, no `nxos_command` for configuration |
| Expected result | The commands that the switch must receive, and the check after the change |
| An example of your code | A role of the repository, to obtain the same conventions |

The second line prevents the most expensive error. On a fabric managed by a controller, a correct playbook applied directly to a leaf creates a configuration drift. In ACI, a leaf isn't configured by CLI at all: the request must speak of tenants, EPGs and the APIC.

Documentation supplied with the request (module page, YANG model, OpenAPI file) reduces inventions. This is the principle of **retrieval-augmented generation (RAG)**: the application looks for relevant extracts and adds them to the prompt. It reduces errors, it doesn't remove them. The document base needs a review too: label each document with its platform and release, otherwise the application adds an IOS XE or an old NX-OS extract to the prompt.

<!-- section: review | objectives: 5.1.1, 5.2.1 -->
## Review a generated playbook

The request was: "Create VLAN 30 and allow it on the server trunk of Leaf101." The trunk already carries VLANs 10 and 20. The assistant answers:

```yaml
---
- name: Create VLAN 30 and allow it on the server trunk
  hosts: all
  gather_facts: false
  vars:
    ansible_connection: ansible.netcommon.network_cli
    ansible_network_os: cisco.nxos.nxos
    ansible_user: admin
    ansible_password: Example-Pass-1
  tasks:
    - name: Create VLAN 30
      cisco.nxos.nxos_vlans:
        config:
          - vlan_id: 30
            name: APP30
        state: overridden

    - name: Allow VLAN 30 on the trunk
      cisco.nxos.nxos_config:
        parents: interface Ethernet1/10
        lines:
          - switchport trunk allowed vlan 30
```

`ansible-playbook --syntax-check` accepts it, and `ansible-lint` answers:

```text
Passed: 0 failure(s), 0 warning(s) in 1 files processed of 1 encountered. Last profile that met the validation criteria was 'production'.
```

Neither tool knows your intent. These are the commands that the modules calculate for a switch that has VLANs 1, 10 and 20 (`cisco.nxos` 14.1.0):

```text
overridden:  no vlan 1, no vlan 10, no vlan 20, vlan 30, name APP30
merged:      vlan 30, name APP30
```

| Defect | Consequence | Correction |
| --- | --- | --- |
| `state: overridden` | Asks for the deletion of every VLAN that isn't listed | `merged` |
| `switchport trunk allowed vlan 30` | **Replaces** the list: 10 and 20 leave the trunk | `add 30`, which `nxos_l2_interfaces` generates with `merged` |
| `hosts: all` | The request named one switch | A group and `--limit Leaf101`, with `serial: 1` |
| Password in the file | In Git history forever | Ansible Vault or a secret manager |

The corrected tasks:

```yaml
---
- name: Create VLAN 30 and allow it on the server trunk
  hosts: leafs
  gather_facts: false
  serial: 1
  tasks:
    - name: Create VLAN 30 and keep the others
      cisco.nxos.nxos_vlans:
        config:
          - vlan_id: 30
            name: APP30
        state: merged

    - name: Add VLAN 30 to the trunk
      cisco.nxos.nxos_l2_interfaces:
        config:
          - name: Ethernet1/10
            trunk:
              allowed_vlans: "30"
        state: merged
```

Each layer of control finds a different kind of error:

| Check | Finds | Misses |
| --- | --- | --- |
| Syntax check, lint | Malformed YAML, unknown module | A valid command that is wrong |
| Module documentation | Invented option, meaning of `state` | Your topology |
| `--check --diff`, `terraform plan` | The change on **this** switch: run it on every target | The effect on traffic |
| Lab or virtual switch, with pyATS checks | The effect, if the expected values come from a person or from data captured on a switch, not from the model | Differences between lab and production |
| Review by a person who knows the fabric | The wrong intent | What the tired reviewer doesn't read: keep the diffs small |

> **Exam trap.** "It passed the linter" proves the form, not the effect. For generated code that changes devices, the best answers combine a dry run, a test in the lab and human approval before production.

<!-- section: solution-risks | objectives: 5.2.1 -->
## The risks in a given solution

Exam questions describe a solution and ask what is dangerous. Take this one, at Example Corp. A chat assistant uses a model hosted by a provider. It receives running configurations, syslog messages and tickets. It generates NX-OS commands, and a script sends them to the switches with a `network-admin` account. Follow the data:

| Point | Risk (OWASP Top 10 for LLM Applications, 2025) | Control |
| --- | --- | --- |
| Configurations sent to the provider | **Sensitive information disclosure** (LLM02) | Remove secrets, send only the useful extract, contract on retention and training, or a model hosted internally |
| Syslog, descriptions and tickets read by the model | **Prompt injection** (LLM01), indirect | Treat as data, limit what the model can trigger |
| Libraries, collections and models that are used | **Supply chain** (LLM03) | Approved sources, pinned versions, scan |
| Knowledge base of runbooks | **Data and model poisoning** (LLM04) | Control who writes to it, review changes |
| Commands sent without a check | **Improper output handling** (LLM05) | Validate with code, as input from an unknown user |
| `network-admin` account, automatic execution | **Excessive agency** (LLM06) | Least privilege, human approval |
| Passwords or access rules written in the system prompt | **System prompt leakage** (LLM07) | No secret in the prompt; authorization enforced outside the model |
| Vector database of a RAG that mixes teams or tenants | **Vector and embedding weaknesses** (LLM08) | Access rights in the search, verified and labeled documents |
| Wrong diagnosis stated with confidence | **Misinformation** (LLM09) | Quote the source data, check on the device |
| Loop of requests | **Unbounded consumption** (LLM10) | Quotas, rate limit, timeout |

Two of these deserve details.

**Disclosure.** An NX-OS configuration contains more than passwords: SNMP communities, TACACS+ and BGP keys, but also the names of tenants, addresses, ACLs and the list of peers, which describe your network to an attacker. Removing the secrets doesn't make the rest public. A reversible type 7 password counts as clear text. If a real secret has been sent, **change it**: deleting the conversation isn't enough.

**Prompt injection.** The model receives instructions and data in the same text and can't separate them reliably.

| | Direct | Indirect |
| --- | --- | --- |
| Who writes the text | The user of the assistant | Somebody who controls a source that the assistant reads |
| Data center example | A user asks it to ignore its restrictions | Text in an interface description, an LLDP system name, a syslog message or a ticket |
| Who is attacked | The application | The operator, who asked a normal question |

OWASP states that no method is known to prevent it completely. A better system prompt or a filter reduces the probability; only **limited permissions and approval outside the model** reduce the consequences.

> **Exam trap.** Encryption with TLS doesn't correct a disclosure to the provider: the provider is the end of the tunnel. In the same way, a system prompt that says "never delete a VLAN" isn't an access control.

<!-- section: gate | objectives: 5.2.1 -->
## Put a deterministic control between the model and the switch

The control of the output must be ordinary code, because the model can't be the judge of its own answer. This one examines the commands before the review:

```python
import re
import sys

BLOCKED = {
    r"no vlan": "deletes VLANs",
    r"switchport trunk allowed vlan \d": "replaces the whole trunk list",
    r"(no )?feature ": "starts or stops a feature",
    r"username |snmp-server |aaa ": "changes access to the device",
}


def objections(commands):
    for line in map(str.strip, commands):
        for pattern, reason in BLOCKED.items():
            if re.match(pattern, line):
                yield f"{line!r}: {reason}"


found = list(objections(sys.stdin))
print("\n".join(found) or "no objection: send to human review")
sys.exit(1 if found else 0)
```

With the commands of the first playbook, then with those of the corrected one:

```text
'no vlan 1': deletes VLANs
'no vlan 10': deletes VLANs
'no vlan 20': deletes VLANs
'switchport trunk allowed vlan 30': replaces the whole trunk list

no objection: send to human review
```

A list of forbidden commands always forgets some: `no interface vlan 10` passes here. It's a safety net, not the main protection. Stronger, in this order:

1. The model doesn't write commands but **fills in fields** (VLAN, name, interface) of a template that you wrote and whose values are validated. Test the **whole** value: NX-API separates commands with ` ; `, so the name `APP30 ; no feature bgp` contains a second command. In Python, `re.match` checks the beginning only, `re.fullmatch` checks everything.
2. The account can do only the necessary: an NX-OS role with rules for the features concerned, or a security domain and a role in ACI.
3. The change goes through the normal pipeline: branch, review, dry run, checkpoint, checks after the change.

<!-- section: responsibility | objectives: 5.1.1, 5.2.1 -->
## Rules for the team

- The person who merges is responsible, whoever wrote the code. Refuse a "fix" that only hides the symptom, such as `ignore_changes = all` in Terraform, which makes the plan ignore every later difference. "The assistant produced it" isn't a root cause.
- Install a proposed package only after checking its name and its publisher. Models invent package names, and attackers publish packages under those names.
- Generated code can resemble code under a license: apply the license policy and the scan of your organization.
- Give the assistant neither production credentials nor access to production from the development workstation.
- Log the request, the proposal, the approval and the commands sent. Without this chain, an incident can't be explained.
- Use only the tools approved by the organization: a personal account has other conditions for data.

<!-- section: key-points -->
## Key points

- AI speeds up drafts, conversions, tests and explanations. It doesn't know the state of your fabric, nor who manages it, unless you say so.
- Typical faults in the data center: wrong platform, deprecated API, `overridden` in place of `merged`, trunk list without `add`.
- Lint checks the form; dry run, lab and human review check the effect.
- Follow the data of a solution: what goes out (disclosure), what comes in (indirect injection), what is executed (output handling, excessive agency).
- Prompt injection can't be completely prevented: limit permissions, validate with code, ask for approval.
- A disclosed secret is replaced, not deleted.
