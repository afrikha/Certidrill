Organizations meet artificial intelligence twice: their employees **use** generative AI applications made by others, and their developers **build** applications and agents on top of models. The risks are related, but the traffic, the owner and the enforcement point differ. Cisco answers with two products. In **Cisco Secure Access**, AI Access and AI Guardrails protect the use of third-party AI. **Cisco AI Defense** protects the AI applications that the organization develops. This distinction decides most questions. DLP in general is in chapter 43, tenant controls in chapter 44.

<!-- section: use-or-build | objectives: 3.3.1, 3.4.1 -->
## Use or build: which product

| Question | AI Access and AI Guardrails (Secure Access) | Cisco AI Defense |
| --- | --- | --- |
| Whose application? | A third party's generative AI application or model repository | An application, model or agent the organization develops or runs |
| Who is protected? | Employees and the data they send | The application, its model, its users and its data |
| Where is it enforced? | On the user's internet traffic, in Secure Access | In front of the application's model connections, or called by the application itself |
| Example | Staff send customer data to a public chatbot | The assistant on the company's website reveals orders |

Both use the same three families of guardrails: **security**, **privacy** and **safety**. The family named in a stem therefore does not choose the product; the application does.

The AI Defense data sheet makes the same split: applications built by the enterprise are protected from development to runtime by AI Defense, while the use of third-party generative AI, including **shadow AI** (applications used without approval), is protected through Secure Access.

> **Exam trap.** "Prompt injection" alone does not mean AI Defense. An employee's prompt to a public AI application is inspected by an AI Guardrails rule in Secure Access; a visitor's prompt to the assistant that your developers published is inspected by AI Defense runtime protection.

<!-- section: ai-defense-components | objectives: 3.3.1 -->
## What AI Defense does, from inventory to runtime

Cisco describes AI Defense as a purpose-built AI security solution to manage the risks of developing and deploying AI models, applications and agents. Its components follow the life of an application:

| Component | Question it answers | What it does |
| --- | --- | --- |
| **AI Inventory** | What AI do we run? | Discovers models, agents and Model Context Protocol (MCP) servers in the organization's cloud environments |
| **AI Supply Chain Risk Management** | Can we trust what we import? | Scans model files, repositories and MCP servers for hidden risks before they reach development or production, and gives a risk score |
| **AI Red Teaming** | How can this application be abused? | Runs automated adversarial tests against a model or application and reports its safety and security weaknesses |
| **AI Runtime Protection** | Is this prompt or answer acceptable now? | Applies security, privacy and safety guardrails to prompts, responses, agent tool calls and MCP traffic in production; can also enforce lists of allowed and blocked tools |

The four are complementary:

1. You cannot protect an application nobody declared: inventory comes first.
2. Scan models and MCP servers before developers use them.
3. Red teaming (also called **validation** in Cisco documents) finds weaknesses **before** users do. It observes and reports; it does not sit in the traffic.
4. Runtime protection acts on live traffic. Cisco says that the validation report helps to refine the policies that runtime protection enforces.

Test results and controls are aligned with public references: the OWASP Top 10 for LLM applications, MITRE ATLAS and the NIST AI Risk Management Framework.

> **Exam trap.** Red teaming and runtime protection both mention prompt injection. "Test the assistant against known attack techniques before the launch" is red teaming; "block the attack when a customer tries it" is runtime protection.

<!-- section: ai-defense-runtime | objectives: 3.3.1 -->
## Runtime protection: gateway or API

In AI Defense, each protected chat application is declared as an **application** that contains one or more **connections**, which represent the model APIs it calls. A runtime **policy** is attached to a connection.

| Point | AI Defense gateway | Inspection API |
| --- | --- | --- |
| Position | Proxy between the application and its users or model | Called by the application's own code |
| Traffic seen | Every prompt and response that crosses the gateway | Only what the application submits |
| Decision | Policy rules can **block** the prompt or the response | A result is returned; the **application** decides what to do |
| Change needed | In the configuration of the application, replace the URL of the model with the URL of the gateway | Call the API and act on the answer |

With the **Inspection API**:

- Each connection has its own API key, and the policy is found from this key. Regenerating the key deactivates the previous one immediately: its use returns `401 Unauthorized`.
- The application must submit every turn that it wants inspected, the answers of the model included. AI Defense does not retrieve the history of a conversation.
- Violations of the **policy** appear as events and in the API response. If the request itself names the rules to check, violations are in the response only, and no event is generated.
- To inspect the result of an MCP tool call, send it with the `method` and `params` of the call. MCP notifications are not inspected.

A policy selects guardrails, a direction (prompt, response or both) and whether to block. A violation raises an alert in the event log; if blocking is configured, the content does not reach the user or the model.

```text
Application: Order assistant (built by the company)     Connection: production model API
Guardrail family    Example of content                                Direction           Action
Security            Instructions that try to override the assistant   Prompt              Block
Privacy             Card or health data of another customer           Prompt, Response    Block
Safety              Toxic or harmful content                          Prompt, Response    Block
```

**Data location.** The control plane is a service in Cisco's cloud. The data plane, where validation and runtime processing take place, can be used as SaaS or deployed in the customer's private cloud or on the customer's own AI infrastructure. In the customer-hosted deployments, application, model and agent data stay in the customer's environment and only management metadata goes to Cisco, over a connection that is opened from the data plane only. It answers "prompts must not leave the company".

> **Exam trap.** "Violations appear in the results, but harmful answers still reach users" describes the API model used without an action in the code, or a guardrail that only alerts. Act on the result, use the gateway, or enable blocking.

<!-- section: ai-access | objectives: 3.4.1 -->
## AI Access: see and control third-party AI

**AI Access** is the Secure Access capability that lets employees use generative AI applications and model repositories safely. The requirement decides the function:

| Requirement | Function in Secure Access |
| --- | --- |
| Know which AI applications employees use | **App Discovery**: it needs logging in the rules, and its labels do not block anything (chapter 44) |
| Allow the approved application, block the others | Internet access rules with those applications as destinations (chapter 34) |
| Keep users in the company's tenant of an approved application | Tenant controls (chapter 44) |
| Stop personal data or prompt injection | AI Guardrails rule |
| Control source code files sent to an AI application | Real-time DLP rule with the built-in Source Code identifier; it relies on machine learning and does not work on form data (chapter 43) |
| Stop the download of a risky model file | **AI supply chain blocking** in the security profile |
| Inspect what an AI agent exchanges with an MCP server | **AI semantic inspection** in the security profile |

**AI supply chain blocking** identifies and blocks attempts by users to download AI model files with one of three risks: **prohibited suppliers**, **copyleft licenses** (which can restrict how the model is used) and **code execution** (the file can run arbitrary code). It needs a security profile for internet access with **Decryption** and **AI Supply Chain Blocking** enabled, and at least one internet access rule that uses this profile. The AI Supply Chain report lists each model with its allowed and blocked downloads and its risk categories.

**AI semantic inspection** analyzes the messages between AI agents and MCP servers, and gives each one a verdict: Block or Allow.

| Threat category | Meaning |
| --- | --- |
| Data exfiltration | Credentials, personal data or training data extracted through the tool |
| Prompt injection | Text that tries to override the agent's instructions |
| Tool poisoning | Hidden instructions or backdoors placed in a tool |
| Tool shadowing | A tool registered under the name of a legitimate one, so that the agent calls the wrong one |

Its conditions are precise: MCP servers hosted **publicly** on the internet; traffic that arrives by remote access VPN, SD-WAN or IPsec tunnels; a security profile with **Decryption** and **AI Semantic Inspection**; and an internet access rule with the **Allow** action that uses this profile. No software is needed on the client for it.

> **Exam trap.** Supply chain functions exist on both sides. AI supply chain blocking in Secure Access stops a **user's download**; AI Supply Chain Risk Management in AI Defense **scans** the models, repositories and MCP servers that developers bring into their own applications.

<!-- section: ai-guardrails-rule | objectives: 3.4.1 -->
## AI Guardrails rules

AI Guardrails are configured as a rule type of the **Data Loss Prevention policy**, not as an access rule. The rule inspects prompts, responses and the files embedded in prompts, for the AI applications it names.

| Setting | Choice | Point to remember |
| --- | --- | --- |
| **Severity** | Level chosen from the risk of the rule | It is not the action |
| **AI guardrails data classifications** | Built-in or custom classifications | Custom **classifications** are possible, custom **identifiers** are not: for the company's own terms, add a Real Time DLP rule |
| **Files control** | File labels, size, type | Files without a label can be included; a rule needs at least one criterion among classifications and file criteria |
| **Identities** | Users, groups and others, with exclusions | An exclusion always overrides an inclusion |
| **Destinations** | AI applications, each with **Prompt**, **Response** or **Prompt & Response** | Microsoft Copilot supports Prompt only (December 2026) |
| **Action** | **Monitor** or **Block** | Start with Monitor to measure false positives |
| **Notifications** | Pop-up and email | Email needs users authenticated through Active Directory, with an email address in the UPN field; none for network or tunnel identities |

The classifications cover three areas:

- **Security**: prompt injection, that is, prompts that make a model delete or reveal data, or grant access.
- **Privacy**: personal data such as account, passport or card numbers and medical records.
- **Safety**: harmful or inaccurate content, such as instructions to bypass the protections of a machine.

**Prerequisite.** Prompts travel inside HTTPS. HTTPS inspection must be enabled on the default access policy, or on at least one access rule for the **same identities** as the AI Guardrails rule.

```text
AI Guardrails rule: Protect prompts     Severity: High
  Data classifications   Privacy (built-in), Security (built-in)
  Identities             Include: All employees     Exclude: AI research team
  Destinations           Approved AI application: Prompt & Response
  Action                 Block
Result for an AI research team member: not inspected by this rule, the exclusion wins
```

| Symptom | Likely cause |
| --- | --- |
| The rule never triggers for one department | No HTTPS inspection for these identities, or they are excluded |
| Personal data in answers is not detected | The direction is Prompt only |
| Violations are reported but nothing is stopped | The action is Monitor |
| Users reach another AI application freely | The rule covers only the applications it names: block the others with an internet access rule |

> **Exam tip.** Separate the **application** decision from the **content** decision. "Nobody may use it" is an internet access rule; "they may use it, without personal data" is an AI Guardrails rule. Many requirements need both.

<!-- section: choose-control | objectives: 3.3.1, 3.4.1 -->
## Choosing the control

| Requirement | Answer |
| --- | --- |
| Find the models and agents deployed in our cloud accounts | AI Defense, AI Inventory |
| Check a model file before our developers integrate it | AI Defense, AI Supply Chain Risk Management |
| Prevent staff from downloading models of prohibited suppliers | Secure Access, AI supply chain blocking |
| Stop our assistant from giving another customer's data | AI Defense, runtime protection with a privacy guardrail on responses |
| Stop staff from sending patient data to a public assistant | Secure Access, AI Guardrails rule, privacy, Prompt direction, Block |
| Detect a poisoned tool on a public MCP server used from a branch | Secure Access, AI semantic inspection |

<!-- section: key-points -->
## Key points

- Employees **use** third-party AI: AI Access and AI Guardrails in Secure Access. Developers **build** AI: Cisco AI Defense.
- Security, privacy and safety guardrails exist in both; the application decides, not the family.
- AI Defense: AI Inventory, AI Supply Chain Risk Management, AI Red Teaming (before), AI Runtime Protection (live).
- Runtime: a policy is attached to each connection of an application. The gateway can block; the inspection API returns a result for what the application submits, and the application acts.
- An AI Guardrails rule belongs to the DLP policy: classifications, identities, destinations with a direction, Monitor or Block; HTTPS inspection for the same identities.
- No custom identifiers for AI guardrails; exclusions win; the rule covers only the applications it names.
- AI semantic inspection: public MCP servers, traffic from VPN, SD-WAN or IPsec, decryption and an Allow rule.
