Topic 3.5 gives a business or technical scenario and asks which document applies. The answer depends on four facts: **which data or service**, **whose**, **what kind of organization**, and **who asks for the proof**. This chapter first separates laws, government programs, standards and reports, then gives the scope of each document and what it changes in a design. It isn't legal advice: the legal team decides which texts apply, and the architect turns them into requirements.

<!-- section: kinds-of-documents | objectives: 3.5.1, 3.5.2 -->
## A law, a program, a standard or a report

| Kind | Examples | Why an organization follows it | What it produces |
| --- | --- | --- | --- |
| **Law or regulation** | GDPR, HIPAA, NIS2, DORA | The law applies to it, whether it wants it or not | Obligations; an authority can check |
| **Government program** | FedRAMP, CMMC | It wants to sell to the government concerned | A recognized assessment |
| **Industry standard** | PCI DSS, ISO/IEC 27001, IEC 62443 | A contract, a customer or its own choice | Requirements to meet, sometimes a certificate |
| **Audit report** | SOC 2 | Its customers want assurance about a service | An auditor's report |

Cisco's topic says "regulatory" and "industry" without naming a document. This course puts laws and programs in the first group, standards and reports in the second.

> **Exam trap.** SOC 2 isn't a law and isn't a list of products to install. It is a **report** on the controls of a service organization. PCI DSS isn't a law either: it is a standard of the payment card industry.

**Compliance isn't security.** A document covers a defined scope. A system outside this scope can be attacked first and used as a bridge.

<!-- section: regulatory-documents | objectives: 3.5.1 -->
## Regulatory documents: who falls under them

| Document | Applies to | Deciding clue | What it isn't |
| --- | --- | --- | --- |
| **GDPR** | Personal data, in any sector, when the organization is established in the European Union **or** targets people there | An organization [established in the EU](https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en), **wherever the processing takes place**; or, for one outside the EU, goods or services offered to people in the EU, or monitoring of their behavior | A rule about where a server stands |
| **HIPAA** | US health care providers, health plans, clearinghouses, and their **business associates** | Health information of patients, handled for such an organization | A rule for every company that knows a health detail |
| **NIS2** | As a rule, medium and large entities in critical sectors of the EU | Energy, transport, water, health, digital infrastructure, managed (security) services, postal services, public administration | A law on personal data |
| **DORA** | Financial entities in the EU, and their ICT providers | Bank, insurer or investment firm; dependence on an ICT supplier | The DORA metrics of software delivery |
| **FedRAMP** | **Cloud services** that process US federal information | A SaaS or cloud provider wants a federal agency as a customer | An approval of the agency's own systems |
| **CMMC** | Contractors of the US defense department | A supplier in a defense contract | A program for all federal suppliers |

Details that separate two close answers:

- **GDPR**: the [controller](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr) decides why and how personal data is processed; the **processor** acts on its behalf. A hosting company is usually a processor. Outsourcing doesn't remove the controller's duties, and a provider that uses the data for a purpose of its own is a controller for that use. A free service counts as an offer; a website that is merely visible from the EU doesn't target people there. Data that is irreversibly anonymous is outside GDPR.
- **HIPAA**: its Security Rule protects the confidentiality, integrity and availability of **electronic** health information. NIST explains in [SP 800-66](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf) that business associates must comply too. A company that stores patient records for a hospital is concerned, even if it never treats a patient, and so is the [cloud provider that this company uses](https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech) for them. The records that a hospital keeps as an employer are excluded.
- **NIS2** is a [directive](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive): each member state writes it into its national law. It asks for risk management measures, including supply chain security, and for the reporting of significant incidents.
- **DORA** is a [regulation for the financial sector](https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en). It covers ICT risk management, incident reporting, resilience testing and the risk of ICT third parties, with provisions in the contracts and a register of them. NIS2 names some financial entities too, but for risk management and reporting, [DORA applies to them](https://digital-strategy.ec.europa.eu/en/faqs/directive-measures-high-common-level-cybersecurity-across-union-nis2-directive-faqs).
- **FedRAMP** makes a security assessment [reusable by several agencies](https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp). The certification concerns one service offering, not the whole provider. It doesn't replace each agency's own decision to use the service.

> **Exam trap.** "Our data center is in the United States, so GDPR doesn't concern us" is wrong. The place of the server decides nothing. Ask two questions: is the organization established in the EU? If not, does it target people in the EU or monitor them? A clinic in Lisbon falls under GDPR for all its patients, foreign visitors included.

> **Exam trap.** A large hospital in the EU points to GDPR for its patients' data and to NIS2 for the security of a critical service. HIPAA is the tempting wrong answer, because it is a US law.

<!-- section: industry-documents | objectives: 3.5.2 -->
## Industry documents: standards and reports

| Document | Subject | Deciding clue | What it doesn't prove |
| --- | --- | --- | --- |
| **PCI DSS** | Environments where payment account data is stored, processed or transmitted | Card numbers, point of sale, online payment | That other data, such as staff files, is protected |
| **SOC 2** | Controls of a service organization: security, availability, processing integrity, confidentiality or privacy | A customer asks a SaaS or hosting provider for an independent report | That the customer uses the service safely |
| **ISO/IEC 27001** | The **information security management system** of an organization | A certificate valued in many countries; the management of security, not one product | That each system is without weakness |
| **IEC 62443** | Industrial automation and control systems | Factory, power plant, building automation, controllers, zones and conduits, an integrator or a manufacturer of equipment | That office systems are covered |

- **PCI DSS** follows the card data, whatever the sector. It also concerns [every entity that could affect the security](https://www.pcisecuritystandards.org/standards/) of the cardholder data environment, service providers included.
- **SOC 2** has two types. Type 1 looks at the design of the controls at a given date. [Type 2](https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2) also looks at whether they worked during a period. A report covers only the criteria that it names, and lists the controls left to the customer.
- **ISO/IEC 27001** or SOC 2? The first leads to a [certificate for a management system](https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-27001). The second is a detailed report that a customer reads. [ISO/IEC 27002](https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-iso-27001) gives guidelines for the controls; an organization can't be certified against it.
- **IEC 62443** is a [series](https://www.isa.org/standards/isa-62443-series-of-standards), with parts for the owner of the installation, the service provider, the system and the products. Chapter 15 uses its zones and conduits.

> **Exam trap.** The sector alone doesn't give the answer. A water company's payment page points to PCI DSS, its pumps to IEC 62443, and, if the company is in the EU, its customers' addresses to GDPR and its role as a water supplier to NIS2.

<!-- section: compliance-in-design | objectives: 3.5.1, 3.5.2 -->
## What the document changes in the design

**Scope is a design decision.** For PCI DSS, the systems that store, process or transmit card data are in scope, and so are the systems connected to them. This includes a system that gives them a security service (updates, logins), a web server that redirects to the payment page, and recordings of calls in which a card number is read aloud. In a flat network, everything is in scope. The council's [guidance on scoping](https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1_1.pdf) (May 2017, written for version 3.2) explains that segmentation isn't an obligation of the standard, but that it can reduce the scope, the cost and the risk.

To reduce the scope, segmentation must **prevent** communication between the outside systems and the card environment. A firewall that lets an office server connect on one approved port controls the traffic, but this server stays in scope. So does a server that passes through another system, such as a jump host. A VLAN whose traffic is routed without a filter isolates nothing.

The order of the work follows: find every way of accepting cards, follow the flows, add the connected systems, then segment, and apply the requirements to what remains.

The same idea exists elsewhere. NIST [SP 800-171](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r3.pdf), which protects the US government's controlled unclassified information at its contractors, lets an organization limit the scope by isolating the systems that hold it in a separate security domain.

| Need in the document | Design answer | Chapter |
| --- | --- | --- |
| Limit who can reach regulated data | Segmentation, least privilege, strong authentication | 12, 16 |
| Know that an incident occurred, and report it | Telemetry, alerting, response process | 31, 43 |
| Control suppliers | Limited third-party access, requirements in contracts | 14 |
| Keep a service available | Redundancy, tested recovery | 32 |
| Show evidence | Logs, versioned configuration, review records | 42, 43 |

**Several documents at once.** One control can serve several texts: encryption and access logs help with card data and health data. Note which requirement each control answers.

**How it fails.** A new link makes the scope false. Or a provider's report is taken as proof for the whole chain: a certified cloud platform doesn't make the application on it compliant.

<!-- section: method | objectives: 3.5.1, 3.5.2 -->
## Reading a scenario

1. Underline the **data**: cards, health, personal, government, none.
2. Look for the **people and the place**: customers in the EU, a company established there, US patients, a federal agency.
3. Identify the **organization**: merchant, hospital, bank, cloud provider, factory, defense supplier.
4. Find **who asks for what**: a law, a contract, a customer who wants a report, a tender that wants a certificate.
5. If two documents fit, take the one that matches the **most specific** clue.

| Scenario | Document | Tempting wrong answer |
| --- | --- | --- |
| An online shop in Canada sells to people in France and records their purchases | GDPR | PCI DSS: covers their cards, not their purchases |
| A software firm hosts patient records for US clinics | HIPAA, as a business associate | SOC 2: useful, but it isn't the law |
| A SaaS provider prepares its first contract with a US federal agency | FedRAMP | ISO/IEC 27001 |
| A European insurer must control the risk of its cloud providers | DORA | SOC 2: a source of evidence, not the obligation |
| A prospect asks a payroll SaaS for proof that its security controls worked over the last year | SOC 2 Type 2 | PCI DSS: no card |
| A machine builder must show that its controllers are developed securely | IEC 62443 | ISO/IEC 27001: the organization, not the product |
| A museum starts to take card payments at the desk | PCI DSS | GDPR: possible too, but the clue is the card |

<!-- section: worked-example | objectives: 3.5.1, 3.5.2 -->
## Worked example: a hotel group

A hotel group based in Morocco has 30 hotels. It accepts reservations from people in Spain and Germany on its website, and takes cards at the reception and online. It now sells its reservation software to other hotels as a cloud service.

```text
R1  Card data at the reception and on the website is protected as the
    payment industry requires, and the assessment covers few systems
R2  Data about European guests is processed according to the law that
    protects them
R3  Hotels that buy the software want an independent report showing
    that its security controls worked during the year
```

**Documents.** R1: PCI DSS. R2: GDPR, although the company is outside the EU. R3: SOC 2 Type 2. NIS2, HIPAA and FedRAMP match no clue.

| Design option | R1 | R2 | R3 |
| --- | --- | --- | --- |
| A. One network per hotel, card terminals next to office computers | **Fails**: everything is in scope | Possible | Not covered |
| B. Card systems isolated; a PCI DSS assessment sent to the software customers | Met | Not covered | **Fails**: it covers card data, not the software service |
| C. Card systems isolated; guest data inventoried with limited access and a breach process; SOC 2 Type 2 for the software | Met | Met | Met |

**C** is the answer. B shows the usual error: using a good document for a question it doesn't answer.

**What remains open.** The card network is isolated today. If a hotel connects a new reporting server to it, the scope grows.

**Change one requirement.** If the customers accepted a certificate of the management system instead of a detailed report, ISO/IEC 27001 would answer R3.

<!-- section: key-points -->
## Key points

- Four facts give the document: the data, the people, the organization, and who asks for the proof.
- GDPR: any organization established in the EU, wherever it processes personal data, and those outside that offer goods or services to people in the EU or monitor them. HIPAA: US health organizations and their business associates. NIS2: critical sectors in the EU. DORA: EU financial entities and their ICT providers.
- FedRAMP: cloud services for US federal agencies. CMMC: suppliers of the US defense department.
- PCI DSS: payment card data. SOC 2: report on a service organization. ISO/IEC 27001: management system. IEC 62443: industrial control systems.
- Segmentation can reduce the PCI DSS scope only if it prevents communication; a permitted connection keeps the system in scope.
- A provider's certificate or report doesn't make its customer compliant.
