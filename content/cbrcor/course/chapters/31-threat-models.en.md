A threat model describes a system from two sides: how it could be attacked, and what protects it. NIST calls threat modeling a form of risk assessment that models aspects of the attack and defense sides of a logical entity, such as a piece of data, an application, a host or an environment. Topic 3.1 asks you to **analyze the components** of a model: name each one, find what is missing or wrong, link a threat to the right place, and choose the control that answers it.

<!-- section: four-questions | objectives: 3.1.1 -->
## Four questions, four groups of components

No single method is a standard. OWASP organizes the work around four questions, and most methods fit into them:

| Question | Component produced | A model without it… |
| --- | --- | --- |
| What are we working on? | Scope, data flow diagram, assets, entry points, trust levels, assumptions | Lists generic threats that do not concern this system |
| What can go wrong? | Threats, attack vectors, ranking | Describes the architecture, but says nothing about security |
| What are we going to do about it? | Response to each threat, control, owner | Is a list of fears |
| Did we do a good enough job? | Review, tests, date, version | Becomes false without anybody noticing |

NIST SP 800-154 (a draft of 2016 that NIST plans to finalize) gives a data-centric sequence of four steps:

1. Identify and characterize the **system and data** of interest.
2. Identify and select the **attack vectors** to include in the model.
3. Characterize the **security controls** that mitigate these vectors.
4. **Analyze** the threat model.

> **Exam trap.** Do not start with the threats. If a stem asks for the **first** step, choose the answer that defines the system, its data and its boundaries. STRIDE, scores and controls come after.

<!-- section: system-components | objectives: 3.1.1 -->
## The system side: what a diagram must show

A data flow diagram (DFD) uses a small vocabulary:

| Element | Meaning | Question to ask |
| --- | --- | --- |
| External entity | A person or system outside the application that interacts with it | How do we know who it is? |
| Process | A task that handles data | With which privileges does it run? |
| Data store | A place where data is kept (it does not modify the data) | Who can read, change or delete it? |
| Data flow | Movement of data, with a direction | Can it be read or altered on the way? |
| Trust boundary | The line where the level of trust changes | What is checked when data crosses it? |

Four lists complete the diagram:

- **Entry and exit points**: the interfaces where data comes in (form, API, file import, administration port) and goes out (page, report, error message). An attack needs an entry point.
- **Assets**: what an attacker wants. Data, but also abilities: running code on the server, creating accounts, reading the audit data.
- **Trust levels**: the rights granted to each external entity, linked to the entry points and to the assets (anonymous visitor, authenticated user, administrator, service account).
- **Authorized locations of the data** (SP 800-154): storage, transmission, execution environment, input and output. A printed copy is an output.

Write the **assumptions and external dependencies** too: "the database accepts connections from the application server only", "servers follow the hardening standard". An assumption that nobody checks is often where the attack passes.

```text
THREAT MODEL  Patient portal                 Version 1.4   Owner: Digital services   Reviewed 2026-02-10
ID    Entry point           Description                                Trust levels
1     HTTPS port            All pages are reached through it           1 Anonymous  2 Patient  3 Clerk
1.1   Login page            Accepts an email address and a password    1 Anonymous
1.2   Record API            GET /api/records/<number>                  2 Patient  3 Clerk
2     Partner import        CSV file from the laboratory, each night   4 Laboratory account
Assets    A1 Patient records   A2 Clerk accounts   A3 Availability of appointments
Boundaries  Internet | web server      web server | database
Changes since review   2026-06: mobile application, 2026-09: clerks work from home
```

- **It shows** four entry points, and which rights each one requires.
- **It does not show** a trust boundary for the laboratory, although entry point 2 receives data from another organization. Two changes are also later than the last review: remote clerks and the mobile application are not in the model.
- **Next**: add the boundary and the new flows, then identify the threats of these parts first.

> **Exam trap.** A trust boundary is not only the internet edge. It exists wherever the level of trust changes: between two services with different rights, between a tenant and a shared platform, between a partner and you. "Inside the network, so trusted" is the error that the question hides.

<!-- section: stride | objectives: 3.1.1 -->
## The attack side: STRIDE

STRIDE gives six prompts to apply to each component, flow and boundary. Each category violates one security property:

| Category | Violated property | Example on the portal | Type of control |
| --- | --- | --- | --- |
| Spoofing | Authentication | Login with a patient's stolen password | Multifactor authentication |
| Tampering | Integrity | Laboratory file changed before the import | Signature or MAC, authorization |
| Repudiation | Non-repudiation | A clerk denies having changed a record, and no log exists | Protected audit trail, time stamps |
| Information disclosure | Confidentiality | A patient reads the record of another patient | Authorization on each object, encryption |
| Denial of service | Availability | Repeated requests make the appointment page unusable | Throttling, filtering |
| Elevation of privilege | Authorization | A patient obtains a clerk's rights | Least privilege, checks on the server |

The category follows the **effect described**, not the technique. A modified token that gives access to another person's account is spoofing. The same token modified to change the role from patient to clerk is elevation of privilege.

A MAC doesn't hide the content. If several parties hold the same key, it doesn't show which of them sent the message.

> **Exam tip.** Look for the property in the stem. "Cannot prove who did it" is Repudiation. "Was read" is Information disclosure. "Was changed" is Tampering. "Cannot be reached" is Denial of service. "Can now do more than allowed" is Elevation of privilege.

STRIDE isn't always the best choice:

| The team must analyze… | Method |
| --- | --- |
| Threats in a technical design | STRIDE |
| All the paths to one high-value goal | Attack tree: the goal is the root, the ways to reach it are the branches. One OR branch is enough; a path with AND steps needs them all |
| The abuse of a valid workflow or business rule | Misuse or abuse cases |
| Privacy harms | LINDDUN |
| Application threats linked to business impact | PASTA |
| Risk to critical assets in the whole organization | OCTAVE |

<!-- section: attack-vectors | objectives: 3.1.1 -->
## Breaking a threat into attack vectors

SP 800-154 breaks an attack into **vectors**, each with three parts: a **source** of malicious content, a potentially vulnerable **processor** of that content, and the **content** itself.

| Vector | Source | Processor | Content |
| --- | --- | --- | --- |
| V1 | Attacker who has a stolen password | Login page | Valid credentials of a patient |
| V2 | Script injected in a page | The patient's browser | Code that copies the session token |
| V3 | Authenticated patient | Record API | Request with another patient's record number |

This decomposition is useful for two reasons. First, each vector is an **opportunity to detect or stop** the attack before the next one: a malicious attachment crosses the mail relay, the filter and the mailbox before anybody opens it. Second, it shows weaknesses that are not software flaws: V1 misuses a login page that works exactly as designed.

Keep the vocabulary apart:

- **Threat**: a circumstance or event with the potential to cause harm. **Vulnerability**: for SP 800-154, any trust assumption about people, processes or technology that can be violated. The misuse of a feature counts, even without a software flaw.
- **Attack model**: one scenario and one path, that is, one or more vectors in sequence. The processor of one vector often becomes the source of the next.
- **Threat model**: the attack models **and** the controls that try to disrupt them.
- **Attack surface**: all the vectors directly against a particular system.

> **Exam trap.** "Attack" does not always mean malicious. SP 800-154 also counts inadvertent violations, and SP 800-30 includes errors, failures and natural events among the threat sources. A model that contains only external attackers is incomplete: look for the insider, the mistake and the supplier.

<!-- section: controls-analysis | objectives: 3.1.1 -->
## Controls, scores and response

For each selected vector, note the possible controls, how well each one works, and its negative effects: cost, maintenance, functionality, usability, performance. The example in SP 800-154 scores effectiveness from 0 (none) to 3 (high), and each negative effect from 1 (high) to 3 (low). It then multiplies the effectiveness by the total of the negative effects. Applied to the portal:

```text
                                Cost  Maint.  Funct.  Usab.  Perf.  Total   V1        V2      V3
Longer passwords                 3      3       3       1      3      13    1 x 13=13  0       0
Multifactor authentication       2      2       3       2      3      12    3 x 12=36  0       0
Authorization check per record   2      3       3       3      3      14    0          0       3 x 14=42
```

- **It shows** that multifactor authentication is a better answer to V1 than longer passwords (36 against 13), although its own total is lower, and that the check per record answers V3.
- **It does not show** that the portal is protected: no control has any effect on V2. The empty column is the main finding.
- **Next**: add a control for V2 (output encoding, protection of the session cookie), then calculate again.

The scale is an example, not a rule: each organization chooses its own scale and weights. A score helps to compare options; it does not measure the risk exactly. Before the scores, a rule can eliminate the poor options, for example a high cost **and** a high impact on usability **and** a low effectiveness.

Every threat then receives a response:

| Response | Example |
| --- | --- |
| Mitigate | Add multifactor authentication |
| Eliminate | Remove the function that exports all the records, and test that it no longer answers: hiding the button removes nothing |
| Transfer | Entrust payment to a provider by contract, or insure the loss |
| Accept | Document who accepts the risk, why, and until when |

The result can be read as a profile: threats that are **not mitigated**, **partially mitigated** or **fully mitigated**.

> **Exam trap.** Transfer does not reduce the likelihood or the harm. An insured portal is as vulnerable as before. And a threat "accepted" without a name and a reason was not accepted: it was forgotten.

<!-- section: keep-alive | objectives: 3.1.1 -->
## Keeping the model useful

OWASP advises an update after a new feature, a security incident, or a change of architecture or infrastructure. In a security operations team, the model also helps you to:

- **Prepare detection.** Each threat that is only partially mitigated needs a log and a rule. For V3: record the account and the record number of each request, and alert when one account reads many numbers in sequence.
- **Investigate faster.** The diagram says which systems a compromised account could reach, so where to look next. Follow the indirect paths too: a script written by one account and run by another.
- **Learn from incidents.** If an attack used a path that the model does not contain, correct the model, not only the server.

Review questions for an existing model: does the diagram match the system in production? Does each threat have a response and an owner? Can each mitigation be tested? Can the people who need the model read it, and only them? A threat model lists your weaknesses: protect it as sensitive information.

> **Exam tip.** In the cloud, add the shared responsibility to the model. For each control, say whether the provider or the customer operates it. A threat "covered by the provider" that is in fact the customer's task (identity, configuration, data) is a classic gap.

<!-- section: key-points -->
## Key points

- Order: define the system, find the threats, choose the responses, check the result. The system comes first.
- System side: external entities, processes, data stores, data flows, trust boundaries, entry and exit points, assets, trust levels, data locations, assumptions.
- STRIDE: Spoofing breaks authentication, Tampering integrity, Repudiation non-repudiation, Information disclosure confidentiality, Denial of service availability, Elevation of privilege authorization.
- An attack vector has a source, a processor and a content. Attack models plus controls form the threat model.
- Compare controls by effectiveness **and** negative effects, and look for the vector that no control covers.
- Responses: mitigate, eliminate, transfer, accept (documented). Transfer does not make the event less likely.
- Update after a new feature, an incident or an architecture change.
