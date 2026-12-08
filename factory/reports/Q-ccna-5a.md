# Q-ccna-5a — questions CCNA, operations, objectives 5.1.1, 5.2.1 and 5.3.1 (2026-12-07)

## Output
- 58 files in `content/ccna/questions/operations/`, prefix `ccna-5a-`, English only, all `status: draft`.
- Objectives: 5.1.1 = 20, 5.2.1 = 19, 5.3.1 = 19.
- Types: single 42, multi 10 (9 "Choose two.", 1 "Choose three."), dragdrop 4 (one with `reuse: true`), ordering 2. No scoring NOTE.
- Difficulty: 17 easy / 29 medium / 12 hard (29 / 50 / 21 %).
- 21 stems with a ```` ```text ```` exhibit (agent reports and reasoning traces, prompts and AI answers, configuration excerpts, `show ip ospf interface` output, a policy, a Git log, a YAML data model vs CLI file).
- 8 stems ask the candidate to evaluate an AI recommendation or output: OSPF timers vs area mismatch, a fix pushed to 40 branches on evidence from one, a confidence score, an incident closed without checking the outcome, an "automatic investigation = authorization" claim, a `feature ospf` line in an IOS XE answer, a wrong syntax family, and an assistant that calls device-based steps "infrastructure as code".
- Correct option of `single`: a 8, b 10, c 11, d 13. Multi answers spread across positions.
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-5a-` → `58 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-5a-` → `0 problem(s), 0 warning(s)`.
- `operations/` had no question when I started (the `ccna-5b-` files appeared during the run, on other objectives). I grepped the rest of the bank: the technical facts used in the evaluation stems (OSPF area mismatch, `allowed vlan add`, helper address) are already tested in domains 2–3. Here the stems test the evaluation decision instead (evidence contradicts the conclusion, scope, verification), and I dropped a trunk `allowed vlan add` item that would have duplicated `ccna-2a-allowed-vlan-add`.

## Orchestrator constraint (AI Canvas / AI Assistant stages)
- No correct answer depends on the availability stage of Cisco AI Assistant or AI Canvas or on product-specific features. AI Canvas is not named in any question.
- Two stems state a product behavior as a given in the stem itself, not as something to recall:
  - `prompt-scope-site`: the assistant analyzes the selected network unless the prompt names another one.
  - `multi-cloud-facts`: Meraki devices keep their last configuration while offline. This is architecture, not an AI feature.

## Sources fetched (all used as references; " - Cisco" / " - Cisco Meraki Documentation" suffixes dropped from titles)
- cisco.com "What is agentic operations (AgenticOps)?". It covers:
  - agentic AI as goal-driven agents that reason, sequence tasks, use tools and data, and coordinate;
  - the limits of AIOps (it stops at alerts) and of generative AI (reactive, single-turn);
  - non-deterministic reasoning and the branch-slowdown workflow;
  - human oversight (validate, approve, override) and actions bounded by policy, permissions and audit trails.
- Meraki docs:
  - "Cisco Networking Platform AI Features": "Remove secrets and sensitive data. Share only the personal information necessary", "An automatic investigation is not authorization to change the network", approval or explicit preauthorization of a defined set of actions, "AI results can be incomplete or wrong", and a confidence score that does not guarantee the diagnosis.
  - "Deep Reasoning Mode": it does not modify the network, responses must be validated, and the prompt must name another network explicitly.
  - "Cisco Meraki AI Assistant Prompting Guide: Deep Reasoning Mode": be specific, follow up, scope and time window.
  - "AI Assistant for Networking": clear, specific questions; validate suggestions.
  - "Meraki Cloud Architecture": management data vs user data, last known configuration when offline, latest configuration on reconnect, configuration before deployment.
- Cisco white paper "Solutions - Automate Network Infrastructure using Network as Code":
  - IaC with Git as the source of truth, branches and pull requests, pre-change and post-change validation, and rollback by revert;
  - declarative vs imperative, and drift overwritten by stateful tools;
  - manual device-by-device work as slow, error-prone and inconsistent.
- "Cisco Catalyst Center User Guide, Release 2.3.7.x - Get Started with Catalyst Center": central design, provisioning and policy, and discovery with IP ranges plus CLI, SNMP and NETCONF credentials.
- docs.ansible.com "Basic Concepts": control node, managed nodes, inventory, plays as a loop over hosts, Ansible not normally installed on managed nodes, playbooks written in YAML.
- Tech note "Troubleshoot OSPF Neighbor Problems" (13699-29): the area number and the hello and dead timers must match, and the `show ip ospf interface` "Timer intervals configured" line.
- Budget: 10 WebFetch, 5 web searches.

## Doubts (for review)
1. **`feature ospf` (`prompt-ai-eval-feature`).** The item says that `feature ospf` is NX-OS syntax and that IOS XE has no such command, so IOS XE starts OSPF directly with `router ospf`. This comes from memory: I did not fetch an NX-OS or IOS XE command reference page that shows it, and the item cites only the AI-validation pages.
2. **Persona.** No fetched Cisco page names "persona" as a prompt component. The persona items (`prompt-persona-identify`, `prompt-persona-effect`, `dd-prompt-components`) follow the wording of the exam topic, and their references support only the general prompting and validation guidance.
3. **Type 7 (`prompt-sanitize-placeholder`).** The distractor explanation says that type 7 is a weak, reversible encoding. This is common knowledge, but I did not verify it on a fetched page. The correct answer does not depend on it: a key is a credential whatever its encoding.
4. **Ansible over SSH (`mgmt-ansible-agentless`).** That Ansible reaches the IOS XE CLI over SSH comes from memory and from the course chapter. "Basic Concepts" says only that Ansible is not normally installed on managed nodes.
5. **Exhibit details are my own, not copied from fetched pages:**
   - the `show ip ospf interface | include Area|Timer` excerpt: the "Internet Address …, Area 0, Attached via Network Statement" line;
   - the agent logs, the alert and the policy formats, which are invented;
   - the fake type 9 hash and the type 7 key.
6. **Overlaps with other items:**
   - `ai-eval-ospf-timers` uses an OSPF area mismatch, which is already tested in 3.3.1 (`ccna-3c-*`). Here the decision tested is that the agent's evidence contradicts its conclusion.
   - Some 5.3.1 items (Ansible agentless, playbook use) touch 5.5.1, the scope of the parallel `ccna-5b-` batch. I kept them on the approach level, not on module or parameter syntax.
7. **"AIOps analytics" as a distractor category.** AIOps appears in `dd-ai-kind` and `aiops-vs-agentic`, where Cisco's AgenticOps page uses it as the contrast. Predictive AI/ML is out of scope in v2.0, so AIOps is only background here: no item asks how it works.
