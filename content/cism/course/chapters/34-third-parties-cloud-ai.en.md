An organization can hand over the work, but it stays answerable to its customers, regulators and board for what happens to its information. This chapter follows a supplier from selection to exit, then applies the same reasoning to cloud services and to artificial intelligence, where the question "who is responsible for what?" is easy to get wrong.

<!-- section: supplier-tiering | objectives: 3.4.1 -->
## Ranking suppliers and doing due diligence

Effort must follow risk. A complete inventory of suppliers comes first: nobody can rank relationships that they do not know about, including services bought on a department's credit card.

| Criterion | Question |
| --- | --- |
| Data | What information does the supplier hold or see, and of which class? |
| Access | Does it connect to our network or administer our systems? |
| Criticality | How long can the business work without it? |
| Substitution | Could we replace it, and how fast? Do several services depend on the same company? |
| Subcontracting | Who else stands behind it? |

> **Exam trap.** The amount of the contract is not a measure of risk. A cheap maintenance firm with a permanent remote connection can be a higher risk than the largest supplier of office furniture.

**Due diligence takes place before signature**, because that is when the organization can still negotiate, ask for improvements or walk away. The depth depends on the tier:

| Tier | Reasonable evidence |
| --- | --- |
| High | Independent assurance report or certification whose **scope covers the service**, test results, continuity evidence, interviews or a visit, list of subcontractors, financial health |
| Medium | Questionnaire supported by documents, certificate, incident history |
| Low | Standard terms and a short check |

A questionnaire is the supplier's own statement. Its value rises when important answers are verified. A certificate is not a complete answer either: read its scope, its date, its exceptions and what it leaves to the customer.

When a gap is found, the security manager does not veto alone. The options go to the business owner: correction before signature, a contractual commitment with a date, compensating measures on our side, another supplier, or a formally accepted risk.

> **Exam tip.** "A business unit is about to sign with a supplier that will process customer data. What should the security manager do **first**?" Assess the risk that this relationship brings. The clauses, the controls and the monitoring all derive from that assessment.

<!-- section: contract-security | objectives: 3.4.2 -->
## Putting security into the contract

What is not in the contract is a favor. Clauses are derived from the assessed risk, written with procurement and legal, and proportionate to the tier.

| Clause | What it must settle |
| --- | --- |
| Security requirements | Measurable minimum measures, linked to the class of the data, rather than "adequate security" |
| Data | Ownership, permitted uses, location, confidentiality, separation from other customers |
| Assurance | A right to audit, or independent reports at an agreed frequency, and correction of findings |
| Incident notice | What triggers it, the delay, the contact, the content, cooperation and access to evidence |
| Subcontractors | Prior information or approval, and the same requirements passed down |
| Service and continuity | Service levels, recovery objectives, participation in tests |
| Changes | Notice of changes that affect security, location or ownership |
| Exit | Return of data in a usable format, deletion with proof, assistance, end of access |
| Remedies | Consequences of a failure, including termination |

Points that decide questions:

- **Incident notice** must leave the organization enough time to meet its **own** legal and contractual deadlines. "Without undue delay" gives nothing to measure. The trigger should include suspected incidents that affect our data, not only confirmed breaches.
- **Right to audit** is not always granted, especially by large cloud providers. An independent report with a suitable scope is then a realistic substitute, provided that somebody reads it and follows up on the exceptions.
- **Subcontractors**: our contract binds only our supplier. The requirements reach the next level only if the supplier must pass them down.
- **Liability and insurance** share the financial consequences. They do not lower the likelihood of an incident, restore a reputation or remove accountability.

> **Exam trap.** "The contract makes the supplier fully liable, so the risk has been transferred" is wrong as a conclusion. Part of the financial loss is transferred. Accountability for the information stays with the organization.

<!-- section: monitoring-exit | objectives: 3.4.3 -->
## Monitoring the relationship and ending it cleanly

A due diligence file describes the supplier on the day it was written. During the relationship:

- Collect the evidence that the contract provides for, at a frequency set by the tier, and **act** on the exceptions.
- Reassess at planned intervals **and** when something changes: new service, new data, merger, new subcontractor, incident, financial difficulty, new law.
- Review the supplier's access as you review that of staff: named accounts, least privilege, limited in time, logged.
- Include critical suppliers in incident and continuity exercises, with contacts that have been tested.
- Report supplier risks to their business owner, and record them in the risk register like any other.

| Fact in the stem | Best next step |
| --- | --- |
| The annual report of a critical supplier shows a serious exception | Assess the effect on our own data and service, then agree a correction plan with a deadline |
| The supplier refuses the audit that the contract allows | Escalate with the contract owner and legal, using the contractual remedies |
| The supplier has been bought by another company | Reassess: control, location, subcontractors and access may have changed |
| The supplier announces an incident | Activate our own response procedure, find out which of our data and connections are affected, limit the connection if necessary |

**Exit** is planned before entry, for a normal end and for a sudden one such as bankruptcy. The checklist: revoke logical and physical access, recover equipment and badges, change shared secrets, recover the data in a usable format and check that it is complete, have the remaining copies deleted (backups and subcontractors included) and obtain proof, remind the supplier of the obligations that survive, update the inventory.

> **Exam trap.** Order matters. Ask for deletion only **after** the data has been recovered and verified, and after checking that no legal duty requires keeping it. Access, on the other hand, ends as soon as it is no longer needed, not at the next review.

<!-- section: cloud-responsibility | objectives: 3.4.4 -->
## Sharing responsibility in the cloud

The split depends on the service model, on the provider's implementation and on the contract. In general:

| Element | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Buildings, hardware, virtualization | Provider | Provider | Provider |
| Operating system | Customer, unless the provider manages it as an option | Provider, mostly | Provider |
| Application | Customer | Customer | Provider |
| Settings of the service in use | Customer | Customer | Customer |
| Users, access rights | Customer | Customer | Customer |
| Data: what is stored there, its class | Customer | Customer | Customer |
| Accountability for the information | Customer | Customer | Customer |

The last four rows never move. Many cloud incidents come from settings and access rights, which are on the customer's side whatever the model.

The more managed the service, the more routine security work the provider takes on, such as updates. That can be a real gain for an organization with a small team. In return the customer has less visibility and depends more on evidence supplied by others.

Steps for a manager:

1. Classify the data and check legal limits (location, sector rules, personal data) **before** choosing the service.
2. Write a responsibility matrix: for each control, provider, customer or both, with a named person on our side.
3. Obtain assurance on the provider's share: independent reports, certifications, answers to a recognized set of principles such as the NCSC's 14 cloud security principles. Check the scope, the period and the **controls that the report expects the customer to run**.
4. Verify our own share: secure configuration standard, strong authentication, logs, reviews. A provider's certificate says nothing about our settings.
5. Prepare incidents and exit: who investigates, which logs are available, how to leave.

A managed service provider that administers the cloud on our behalf is a third participant with privileged access. It needs due diligence of its own, least privilege and traceable actions.

> **Exam trap.** Data is exposed because a storage area was left public. The provider holds a security certification. Who is responsible? The customer, for its configuration. The certification covered the provider's controls only.

> **Exam tip.** If employees already use an unapproved cloud service, find out what it is used for and which data is in it, assess the risk, then provide an approved route. An immediate block with no alternative interrupts work and pushes the use out of sight. If sensitive data is being exposed at this moment, limiting the exposure comes first.

<!-- section: ai-governance | objectives: 3.4.5 -->
## Governing the use of artificial intelligence

AI does not call for a separate universe of governance. The usual instruments apply (inventory, classification, risk assessment, supplier management, change management, incident response), extended to a few specific risks. NIST's AI Risk Management Framework 1.0, a voluntary framework, organizes the work in four functions: **Govern, Map, Measure, Manage**.

| Topic | What the manager puts in place |
| --- | --- |
| Inventory | Systems in use, purpose, owner, data, supplier, including AI functions added to existing software |
| Acceptable use | Approved tools, permitted data by class, uses that need approval, what must be checked by a person |
| Data exposure | No confidential data in a tool whose terms allow reuse or retention that we do not accept; access rights applied to what the assistant can search |
| Manipulated inputs | Prompt injection and data poisoning treated as threats; limited privileges for the system |
| Supplier models | Due diligence and clauses: use of our data for training, change of model version, incidents, rights over content |
| Human oversight | A person with the competence, time and authority to correct or stop the system, according to the impact of the decision |
| Life cycle | Tests before release, monitoring afterwards, a way to switch off, clean retirement |

Three risks to recognize:

- **Prompt injection.** Instructions hidden in a message, a document or a web page make the model do something unintended. *Indirect* injection comes through content that the system reads, without any action by the user. Filters help but do not remove the risk. The manager's lever is to **limit what the system can reach and do**, and to require human confirmation for consequential actions.
- **Data poisoning.** Training or reference data is altered to influence results. Provenance and integrity of the data matter.
- **Confident errors.** A generated answer can be false and well written. People tend to trust automated output, so "a human reviews it" means little if that person approves everything without the means to check.

| Situation | Best first step |
| --- | --- |
| Staff paste contracts into a public assistant | Establish which data was exposed and treat it under the incident procedure if needed; then clarify the rules and offer an approved tool |
| Management wants an AI policy, and nobody knows what is in use | Inventory and assess the uses. A policy without facts will miss them |
| An assistant that reads incoming mail will be able to make payments | Assess the risk; separate reading from acting, restrict rights and keep human approval for payments |
| A supplier adds an AI function to a product already in use | Reassess the supplier and the data flow before enabling it |
| A model is used to help decide on loans or hiring | Involve legal and privacy, define human oversight and the way to contest a result, test before use |

> **Exam trap.** A total ban on AI and unrestricted freedom are both weak answers. The best answer lets the business obtain the benefit within an assessed and accepted level of risk. The owner of the business process accepts the residual risk, not the security manager and not the supplier.

<!-- section: key-points -->
## Key points

- Inventory, then rank by data, access, criticality and ease of replacement. Never by price alone.
- Due diligence comes before signature, and its depth follows the tier. A certificate is worth its scope.
- Requirements, assurance, incident notice, subcontractors and exit belong in the contract. Notice must fit our own deadlines.
- Outsourcing moves work and some financial loss. Accountability stays.
- Monitor by tier, reassess on change, treat supplier access like staff access.
- At exit: recover and verify the data, then obtain deletion with proof; end access without delay.
- In every cloud model the customer keeps its data, its users and its settings.
- For AI: inventory, rules by data class, limited privileges against manipulated inputs, supplier clauses, and oversight by someone who can really intervene.
- Sources to go further: [NIST SP 800-161 Rev. 1](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final), [NCSC supply chain security guidance](https://www.ncsc.gov.uk/collection/supply-chain-security), [NCSC on shared responsibility](https://www.ncsc.gov.uk/collection/cloud/understanding-cloud-services/cloud-security-shared-responsibility-model), [NIST SP 800-144](https://csrc.nist.gov/pubs/sp/800/144/final), [NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf), [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf).
