Generative AI and machine learning enter a company by two doors. Employees **use** assistants made by others, and developers **build** applications on top of models. Topic 2.3 asks you to describe the design policies that answer the impacts of these technologies. A policy here is a decision that can be applied and checked: who may use what, with which data, with which rights, under which supervision. This chapter gives those policies, the controls that enforce them, and their limits. AI as a tool of the defender is in chapter 41.

<!-- section: use-or-build | objectives: 2.3.1 -->
## Two situations, two sets of policies

| Question | Employees use third-party AI | The company builds or runs AI |
| --- | --- | --- |
| Main fear | Confidential data leaves; unapproved tools appear (shadow AI) | The application is manipulated, reveals data or acts wrongly |
| Where a control can stand | On the user's web traffic, on the endpoint, in the contract | Around the model: prompts, responses, tools, data sources |
| Who decides | Security, legal, business | Application owner, with security |
| Example of a product | Cisco Secure Access | Cisco AI Defense |

Cisco's AI Defense documentation makes the same division: AI Defense protects the AI applications that the company develops and deploys, and Secure Access covers the risk of third-party AI applications.

Start every scenario with this question. The same words, "sensitive data in a prompt", lead to a control on web traffic in the first case and to a control in front of the model in the second.

> **Exam trap.** A product that protects the company's own chatbot doesn't see an employee who pastes a contract into a public assistant.

<!-- section: governance | objectives: 2.3.1 -->
## Governance: the four functions of the AI RMF

The NIST AI Risk Management Framework (AI RMF 1.0) organizes the work in four functions. **Govern** runs through the other three.

| Function | Question | Policies that result |
| --- | --- | --- |
| **Govern** | Who decides, under which rules? | Roles, inventory of AI systems, rules for suppliers, a contingency plan if a high-risk AI system of a third party fails, legal requirements |
| **Map** | In which context, with which impacts? | Purpose of the system, data used, limits, human oversight, decision to go on or stop |
| **Measure** | How do we know that it works and stays safe? | Tests before deployment **and** regularly in operation, attack simulations |
| **Manage** | What do we do about the risks? | Priorities, treatment, incident response, retirement of the system |

The framework is voluntary and describes outcomes, not products. It doesn't replace the law on personal data, nor the general risk process of chapter 35. In a design question, its first practical result is the **inventory**: nobody can protect an assistant that nobody declared.

<!-- section: policy-for-use | objectives: 2.3.1 -->
## Policies for the use of third-party AI

A usable policy starts from the **data**, because the same tool may be harmless for a public text and forbidden for a patient file.

```text
Data class      Approved assistant            Any other AI application
                (company contract)
Public          Allowed                       Allowed, with a warning
Internal        Allowed                       Blocked
Confidential    Allowed after removal of      Blocked
                personal data; logged
Secret          Blocked                       Blocked
```

Each line needs a control:

| Policy | Control | What it doesn't cover |
| --- | --- | --- |
| Know which AI applications are used | Discovery from web or DNS logs | Devices and networks that send no logs |
| Only approved applications | Web access rules, with a good approved alternative | Personal phones |
| No confidential data in prompts | DLP on the content of prompts, with decryption (chapters 22 and 23) | Rephrased content, photos of a screen |
| Data isn't used to train the supplier's model | Contract and settings of the service | Can't be verified by a network control |
| Users know the rules | Training, message at the moment of the block | Deliberate misuse |

Blocking everything is rarely a good design. People move to their phones, and the company loses all visibility. When the stem says that the business needs the tool, choose "allow, with control of the data".

> **Exam trap.** A web filter decides **whether** the application opens. It doesn't decide **what** the user sends. "Employees may use the assistant but not submit customer records" needs content inspection.

<!-- section: threats-lifecycle | objectives: 2.3.1 -->
## Threats along the life of a model

Machine learning adds targets that traditional applications don't have: the training data, the model itself and its behavior. NIST AI 100-2 separates **predictive** AI (which classifies or forecasts) from **generative** AI. OWASP keeps a list for applications built on language models.

| Threat | When | Concerns | Design policy |
| --- | --- | --- | --- |
| **Data poisoning** | Training, fine-tuning, documents that feed answers | Both | Trusted sources, traced origin, versions of the data, tests |
| **Compromised model or library** | Acquisition | Both | Approved suppliers, scan before use, inventory of models |
| **Evasion** (an input altered to be misclassified) | Use | Mostly predictive | Tests with altered inputs; no decision on the model alone |
| **Extraction of training data or of the model** | Use | Both | Less sensitive data in training, limits on requests, access control |
| **Prompt injection** | Use | Generative | Next section |
| **Unlimited consumption** | Use | Mostly generative | Quotas, size limits, time limits |

What the model learned can come out in an answer: **remove or mask personal data before training**.

A model from outside deserves its own tests. Hidden behavior planted in it can [persist after fine-tuning](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf), and a good score on a public benchmark proves little: [OWASP](https://genai.owasp.org/llmrisk/llm032025-supply-chain/) warns that a model can be tuned to pass it.

> **Exam trap.** Poisoning attacks the **learning or the sources**, evasion attacks the **input at the time of use**. Verifying the origin of data answers the first, not the second.

<!-- section: prompt-injection | objectives: 2.3.1 -->
## Prompt injection: limit what the model can do

A language model receives instructions and data through the same channel. An attacker can therefore place instructions where the application expects data:

- **Direct**: the user writes them in the prompt.
- **Indirect**: they are hidden in a page, a file or a message that the model reads for an honest user.

OWASP warns that no foolproof prevention is known. Filters reduce the risk. The design must assume that some attempts succeed, and limit the **consequences**:

| Policy | Effect |
| --- | --- |
| **Fewest tools, fewest rights** | An assistant that only reads can't delete. Tasks that need different levels of access go to separate agents |
| **Act with the user's rights**, not with a powerful technical account | It can't obtain more than the user could |
| **Authorization outside the model**, in the target system | A persuaded model still receives a refusal |
| **Human approval** for actions with serious effects | A payment or a deletion waits |
| **Output treated as untrusted** | A generated command or page isn't executed without validation |
| **Filters on prompts and responses** (guardrails) | Known attempts and personal data are stopped |
| **Attack tests** before launch and after changes | Weak points are found first |

Two false solutions appear often. The **system prompt** ("never reveal...") guides the model, but [OWASP](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/) states that it is neither a secret nor a security control: put no password or key in it. And a **network firewall** controls connections: a malicious instruction travels in an allowed request, in normal language.

> **Exam trap.** If the stem says "must be impossible", a filter isn't the answer, because it works by probability. Remove the right or the tool, or enforce the rule in the target system.

<!-- section: company-data | objectives: 2.3.1 -->
## Assistants that read company documents

With **retrieval-augmented generation** (RAG), the application searches the company's documents and gives the extracts to the model. The usual design error is a search index that has read everything, queried by a technical account. Any employee can then obtain the salary list by asking politely.

- **Filter before the model.** The search returns only documents that **this user** may read. An instruction such as "don't show salaries to others" comes too late: the model has already received them.
- **Separate the indexes** of customers or groups that must never mix.
- **Control what enters.** A document added to the base can carry a hidden instruction or false facts.
- **Log** the question, the documents retrieved and the answer, and protect this log: it contains sensitive data.

<!-- section: control-placement | objectives: 2.3.1 -->
## Where to place guardrails, and how they fail

| Placement | Strength | Limit |
| --- | --- | --- |
| **Proxy between the application and the model** | Sees and can block every exchange that crosses it, without trusting the code | Direct calls to the model avoid it: block that path |
| **Service called by the application** | Can check each step, tool calls included | Works only if the developer calls it and respects the result |
| **Inspection hosted by the supplier** | Quick to start | Prompts leave the company |
| **Inspection in the company's environment** | Prompts stay inside | Infrastructure to operate |

Decide the behavior on failure. If the guardrail doesn't answer, a public leisure assistant may continue; one that reads medical files should stop. False positives matter too: observe first, adjust, then block.

<!-- section: worked-example | objectives: 2.3.1 -->
## Worked example: a travel insurer's assistant

The assistant answers customers, reads the documents they upload, and can start a refund.

```text
R1  A customer never obtains another customer's file
R2  An instruction hidden in an uploaded document can't cause a refund
R3  Uploaded documents are still read automatically, day and night
R4  Prompts and documents stay in the company's environment
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. Next-generation firewall with decryption, and a system prompt that forbids refunds | **Fails** | **Fails** | Met | Met |
| B. Filter for prompts and responses, hosted by a supplier | Reduced, not guaranteed | Reduced, not guaranteed | Met | **Fails** |
| C. Search with the customer's own rights; the assistant only prepares refunds, and an employee approves them in the refund system; guardrails in the company's environment | Met | Met | Met | Met |
| D. An employee reads every document before the assistant | Not covered | Reduced | **Fails** | Met |

**C** is the answer. R1 and R2 contain "never" and "can't": they need rules outside the model. The guardrails of C remain useful, as a second and different barrier.

**What remains open in C.** The assistant can still give wrong advice, so test its answers and offer contact with a person. The employee may approve by habit: show the source document with the request. Many requests can raise the cost: set quotas.

**Change one requirement.** If the assistant had no refund function, R2 would disappear, and the approval with it. The best protection of a tool is not to connect it.

<!-- section: decision-table | objectives: 2.3.1 -->
## Requirement to policy

| Requirement | Policy or control | Tempting but insufficient |
| --- | --- | --- |
| Staff may use an assistant, without customer data | Approved application and DLP on prompts | Web filter alone |
| Know all AI systems of the company | Inventory and discovery | Annual declaration |
| The agent must not delete records | A tool and an account that only read | Instruction in the system prompt |
| Answers respect the rights on documents | Search filtered by the user's rights | Filter on the answers |
| A downloaded model contains no malicious code | Approved source and scan before use | Test of the quality of the answers |
| False examples can't enter the training | Verified origin and versions of the data | Filter on prompts |
| One user can't exhaust the budget | Quotas and size limits | Larger capacity |

<!-- section: key-points -->
## Key points

- Ask first: use or build? The data path and the control differ.
- AI RMF 1.0: Govern across Map, Measure and Manage; begin with an inventory.
- For use: decide by data class, approve a good tool, inspect the content, settle training in the contract.
- For machine learning: poisoning at the source, evasion at use, extraction from the model.
- Prompt injection can't be fully prevented: reduce tools and rights, authorize outside the model, require approval.
- Filter documents before the model reads them. The system prompt isn't a security control.
