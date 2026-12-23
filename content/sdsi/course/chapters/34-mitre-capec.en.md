Topic 3.4 names three frameworks used in the lifecycle of a security design. This chapter covers the first, MITRE CAPEC, a public catalog of attack patterns. It explains what an entry gives to a designer, how the catalog differs from ATT&CK, CWE and CVE, at which stages of a project it helps, and where it stops. NIST SP 800-37 and Cisco SAFE, which are processes and not catalogs, are in chapter 35.

<!-- section: what-capec-is | objectives: 3.4.1 -->
## A catalog of the ways to attack

CAPEC means **Common Attack Pattern Enumeration and Classification**. An **attack pattern** describes the common approach that adversaries use to exploit a known weakness. MITRE compares it to a design pattern, but used to destroy instead of to build. A designer can therefore read it backward: if the attack needs three conditions, remove one of them.

An entry answers these questions:

| Field of an entry | What the designer does with it |
| --- | --- |
| Description | Understand the approach, in words that a team can share |
| **Prerequisites** | See which condition of the design makes the attack possible |
| **Related weaknesses** (CWE) | Give developers the mistakes to avoid |
| Likelihood of attack, typical severity | Get a first order for the discussion |
| Consequences | Link the pattern to confidentiality, integrity or availability |
| **Mitigations** | Find candidate requirements and controls |
| Execution flow | Prepare authorized tests (explore, experiment, exploit) |
| Taxonomy mappings | Pass to ATT&CK or OWASP when a link exists |

Several weaknesses can be listed for one pattern. They are not all necessary: any of them may be enough. Correcting only the first of the list isn't a proof.

> **Exam trap.** CAPEC entries describe **how** an attack is made, not its result. There is no "denial of service" pattern: denial of service is a consequence that many patterns can cause.

<!-- section: levels-and-views | objectives: 3.4.1 -->
## Levels and views: enter by the right door

The entries form a hierarchy, from general to precise:

| Level | Content | Example | Use it for |
| --- | --- | --- | --- |
| **Category** | A group of patterns with a common characteristic; not an attack itself | Subvert Access Control | Find your way |
| **Meta** | An abstract approach, often without a specific technology | Command Injection (CAPEC-248) | Architecture and design threat modeling |
| **Standard** | A specific technique, one piece of a complete attack | SQL Injection (CAPEC-66) | Requirements for a component |
| **Detailed** | A precise technique against a precise technology, with a complete flow | Blind SQL Injection (CAPEC-7) | Test cases, code review |

At the start of a project, the technology isn't chosen. The **meta** level is then the right one, and MITRE says that it is particularly useful for architecture and design. A detailed pattern is useful later, when the team knows which database it uses.

Two main **views** present the same patterns:

- **Mechanisms of Attack** groups them by the technique used, such as "Engage in Deceptive Interactions", "Inject Unexpected Items" or "Subvert Access Control".
- **Domains of Attack** groups them by the place attacked: software, hardware, communications, supply chain, social engineering and physical security.

The second view is practical for a design review: take each domain in turn and ask whether the project covers it. A team that thinks only of its software finds there the delivery of its hardware and the call to its help desk.

> **Exam trap.** CAPEC isn't limited to web applications. MITRE describes its focus as application security, but the catalog also has patterns for social engineering, supply chain, communications and physical access.

<!-- section: capec-attack-cwe-cve | objectives: 3.4.1 -->
## CAPEC, ATT&CK, CWE and CVE

This is the comparison to know. Each catalog answers one question:

| Catalog | Question | Example | Typical use |
| --- | --- | --- | --- |
| **CWE** | Which type of mistake makes the product weak? | CWE-89, SQL injection weakness | Coding rules, code analysis |
| **CVE** | Which known vulnerability exists in this product? | One flaw in one version of a product | Patch management |
| **CAPEC** | How does an attacker exploit a type of weakness? | CAPEC-66, SQL Injection | Threat modeling of an application, developer training, penetration tests |
| **ATT&CK** | What does the adversary do, before and after the entry, during an operation? | T1078, Valid Accounts | Detection coverage, threat hunting, adversary emulation |

A chain links them: a **weakness** (CWE) can lead to a **vulnerability** in a product (CVE), and an **attack pattern** (CAPEC) describes the way to exploit it. ATT&CK looks at the whole operation inside the network, with phases such as persistence, lateral movement and exfiltration.

CAPEC and ATT&CK refer to each other when it is useful. For example, Use of Known Domain Credentials (CAPEC-560) points to the technique Valid Accounts, and Adversary in the Middle (CAPEC-94) to the technique of the same name. Not every entry has such a link, so don't build a method that needs one.

Use the vocabulary of the stem:

- "Before the code is written", "abuse case", "developers", "weakness": CAPEC, with CWE.
- "What does our SOC detect of this group's behavior?", "hunting", "lateral movement": ATT&CK.
- "Is our version affected?": CVE.

> **Exam trap.** SQL injection appears in CWE **and** in CAPEC. In CWE it is the mistake of the developer: input isn't neutralized. In CAPEC it is the method of the attacker.

<!-- section: capec-in-lifecycle | objectives: 3.4.1 -->
## Where it helps in the lifecycle

MITRE lists a benefit for each stage. This table translates them into the work of a security designer:

| Stage | Use of CAPEC | Result |
| --- | --- | --- |
| Training | Show the attacker's view to developers, buyers and managers | A shared vocabulary |
| Requirements | List the threats; write abuse cases | "The system must refuse..." |
| **Design** | Give context to the architectural risk analysis | Patterns linked to components and flows |
| Implementation | Choose what to review first | Priorities for code review |
| Verification | Guide the penetration tests | Test cases linked to requirements |
| Release and operation | Follow trends and attacks to monitor | Detection ideas |
| Response | Turn lessons into preventive guidance; search the other applications for the same weakness | New requirements after an incident |

The advantage is **traceability**. The same identifier follows a threat from the design review to the test report. When the tester writes "CAPEC-66, blocked", the architect knows which requirement is satisfied. When an incident happens, the identifier tells whether the pattern was forgotten, accepted, or badly mitigated.

<!-- section: pattern-to-requirement | objectives: 3.4.1 -->
## From a pattern to a design requirement

Work in four steps: take a flow or a component, choose the patterns that apply, look at the prerequisites, and write a requirement that removes one or limits the consequence.

| Pattern | Condition it needs | Design requirement | How to verify |
| --- | --- | --- | --- |
| Credential Stuffing (CAPEC-600) | Password alone, no effective throttling | MFA for all users; limited attempts, without locking victims out | Repeated logins from a test account are slowed and refused |
| Adversary in the Middle (CAPEC-94) | A channel whose ends aren't both authenticated | Encryption and mutual authentication between services | A client without a valid certificate is refused |
| Exploiting Trust in Client (CAPEC-22) | The server believes checks made in the browser | Every check is repeated on the server | A modified request is refused |
| Accessing Functionality Not Properly Constrained by ACLs (CAPEC-1) | A function without an access rule | Refuse by default; each function names its roles | A normal user asks for an administrator page |
| SQL Injection (CAPEC-66) | Input used to build a query | Parameterized queries; database account with few rights | Test in the pipeline and before release |

Check that the requirement answers the whole pattern. For CAPEC-600, a limit of attempts per source address doesn't stop an attack that uses thousands of addresses; the second factor removes the condition.

Notice what a network designer would miss without the catalog. A firewall that allows only HTTPS meets the network policy and lets four of these five attacks pass (all except CAPEC-94), because they use the permitted flow. The catalog shows where a control in the application, or a WAF as an additional layer, is needed (chapter 110).

<!-- section: limits | objectives: 3.4.1 -->
## Limits, and how its use fails

- **It isn't a risk assessment.** "High likelihood" in an entry is a general opinion. Your exposure, your data and your controls decide the real level (chapter 32).
- **It isn't complete.** MITRE warns that the patterns listed under a parent aren't the only possible ones. An attack without an entry can still succeed.
- **It isn't a compliance document or an approval.** No authority accepts a risk because a CAPEC list is filled. The decision belongs to the process of chapter 35.
- **It doesn't detect anything.** It is a source of ideas for detection, not a feed of addresses or signatures.
- **Too much detail kills the review.** A team that copies hundreds of entries stops thinking. Start from the diagram, stay at the meta level, and go down only where the risk justifies it.
- **A list without an owner is useless.** Each pattern kept needs a requirement, a test, or an acceptance.

<!-- section: worked-example | objectives: 3.4.1 -->
## Worked example: the booking portal

A hotel group designs a booking portal with a partner API. No code exists yet. The security architect must choose the reference for the design review.

```text
R1  List, before development, the ways an attacker could abuse each
    interface of the portal
R2  Link each of them to the mistakes that developers must avoid
R3  Reuse the same list, with the same identifiers, for the tests
    before the opening
```

| Option | R1 | R2 | R3 |
| --- | --- | --- | --- |
| A. ATT&CK techniques | Partly: centered on operations in a network | **Fails**: not organized by software weakness | Partly: made for emulating adversaries |
| B. CVE search and vulnerability scan | **Fails**: nothing is built, no version to look for | **Fails** | **Fails** |
| C. The seven steps of NIST SP 800-37 | **Fails**: a risk process, not a list of attacks | **Fails** | **Fails** |
| D. CAPEC patterns, chosen for each interface | Met | Met, through the related CWE entries | Met |

**D** is the answer. The others keep their place: SP 800-37 organizes the decision, CVE is useful when components are chosen, and ATT&CK when the SOC prepares the monitoring.

**The result for one interface.** For the partner API, the architect keeps CAPEC-94 and CAPEC-1, and writes two requirements: mutual authentication with each partner, and a rule for every function that refuses by default. The tester receives the same two identifiers.

**What remains open.** The list says nothing about the probability for this hotel group, and a new kind of attack isn't in it. The review is repeated when an interface is added, and the risk that isn't treated goes to the owner of the portal.

**Change one requirement.** If the portal already existed and the need was "show which behaviors of an intruder our SOC can detect", ATT&CK would replace CAPEC as the main reference.

<!-- section: key-points -->
## Key points

- CAPEC is a catalog of attack patterns: how an adversary exploits a type of weakness. The consequence, such as denial of service, isn't a pattern.
- CWE is the mistake, CVE the flaw in a product, CAPEC the attack method, ATT&CK the adversary's behavior during an operation.
- Meta level for architecture, standard for components, detailed for tests. Views by mechanism or by domain.
- Prerequisites and mitigations become design requirements; the identifier links requirement, test and incident.
- It helps at every stage, most of all before the code exists.
- It doesn't rate your risk, isn't complete, and approves nothing.
