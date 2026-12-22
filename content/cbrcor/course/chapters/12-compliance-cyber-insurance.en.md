Topic 1.4 gives you a situation and asks which compliance standard, and therefore which industry, it belongs to. The reflex is always the same: which data, whose data, which kind of organization, and who demands the proof. Topic 1.5 asks what cyber risk insurance is for: it covers part of the financial consequences of an incident. It does not repair a weakness, prevent an attack or remove the organization's own duties. This chapter gives the purpose of each standard at exam level; it is not legal advice.

<!-- section: law-standard-attestation | objectives: 1.4.1 -->
## Law, industry standard, certification or audit report

The items named in the topic are not of the same nature, and the difference decides many questions:

| Nature | Named in the topic | Who requires it | Result |
| --- | --- | --- | --- |
| Law or regulation | FISMA, SOX, GDPR, data privacy laws | A government or the European Union | Legal obligation; authorities can act |
| Industry standard | PCI DSS | Payment brands and banks, through contracts | Validation of compliance, contractual consequences |
| Government program | FedRAMP | US federal agencies that buy cloud services | Authorization or certification of a **cloud service** |
| International standard | ISO/IEC 27001 | Nobody by law; customers and tenders often ask for it | Certificate of the **management system** |
| Audit report | SOC 1, SOC 2, SOC 3 | Customers of a service provider, and their auditors | Report by an independent CPA firm |

The Cisco topic prints "ISO 27101". Read it as **ISO/IEC 27001**, the information security management standard.

**Compliance is not security.** An audit shows that defined requirements were met, in a defined scope, at a date or during a period. A system outside the scope, or a flaw published after the audit, can still be exploited.

> **Exam trap.** In this topic, **SOC** means System and Organization Controls, a family of audit reports, not a security operations center. "The prospect asks for our SOC 2 report" is about assurance on a provider's controls, not about analysts on shift.

<!-- section: standards-industry | objectives: 1.4.1 -->
## From the standard to the industry

| Standard | Protects | Typical industry or organization | Clue in the stem |
| --- | --- | --- | --- |
| PCI DSS | Cardholder data and sensitive authentication data | Retail, e-commerce, hospitality, payment processors, banks: every entity that stores, processes or transmits card data, or can affect its security | Card numbers, point of sale, merchant, cardholder data environment |
| FISMA | Information and systems of the US federal government | US federal agencies, and contractors that operate a system on their behalf | Agency, federal information system, NIST SP 800-53 controls |
| FedRAMP | Federal data in the cloud | Cloud service providers that sell to US federal agencies | SaaS or cloud platform + federal agency |
| SOX | Accuracy of financial statements | Publicly traded companies in the US, in any sector | Listed company, financial reporting, internal controls, auditors |
| SOC 1 | Provider controls that matter to its customers' financial reporting | Outsourced services such as payroll or transaction processing | "Internal control over financial reporting" |
| SOC 2 | Provider controls for security, availability, processing integrity, confidentiality or privacy | SaaS, data centers, managed service providers | Trust services criteria, vendor assessment |
| GDPR | Personal data of people in the European Union | Any sector, inside or outside the EU | EU residents or customers, supervisory authority, 72 hours |
| ISO/IEC 27001 | Information in general, through an information security management system (ISMS) | Any sector, any country | ISMS, certification, continual improvement |
| Other data privacy laws | Personal or health data of a population | Depends on the law | The country, state or type of data named in the stem |

**HIPAA**, the US health law, is not in Cisco's list but is a typical "data privacy" case and a frequent distractor. It applies to covered entities (health care providers, health plans, clearinghouses) and to their business associates. It protects health information, so it points to health care. Another example is **FERPA**, which protects students' education records at institutions that receive funds from the US Department of Education.

Three points complete the table:

- **PCI DSS** (current version 4.0.1) follows the card data, not the sector. A hospital cafeteria that takes cards is concerned; a shop that never touches card data because a provider handles the whole payment has a much smaller scope. A cloud provider's attestation covers its own part: it doesn't make the customer compliant.
- **FISMA**, the Federal Information Security Modernization Act of 2014, updates the 2002 law of the same acronym. NIST SP 800-53 states that its controls are mandatory for federal information systems, a term that includes systems used or operated by a contractor on behalf of an agency.
- **FedRAMP** offers standardized, reusable security assessments of cloud services, so that every agency does not repeat the same review. It doesn't replace the agency's decision: each agency still authorizes its own use of the service. Its process has been changing since 2025; the exam tests what it is for.

> **Exam trap.** FISMA and FedRAMP both say "US federal". FISMA concerns the **agency** and its systems; FedRAMP concerns the **cloud service** the agency wants to use. "A SaaS vendor wants its first federal customer" points to FedRAMP.

> **Exam trap.** SOX is not a bank regulation. It applies to publicly traded companies of any industry, because it protects the reliability of financial statements. For a security team, that means access control, change management and logs on the systems that produce those statements.

<!-- section: soc-reports | objectives: 1.4.1 -->
## Choosing between SOC 1, SOC 2 and SOC 3

An organization that outsources a service needs assurance about controls it can't inspect itself. The AICPA suite answers three needs:

| Report | Subject | Audience |
| --- | --- | --- |
| SOC 1 | Controls relevant to the customers' internal control over financial reporting | Customers and the auditors of their financial statements |
| SOC 2 | Controls relevant to security, availability, processing integrity, confidentiality or privacy, in detail | Customers and partners who assess the risk of the provider |
| SOC 3 | The same areas, with less detail | General public: can be distributed freely |

The type is a separate question. A **Type 1** report covers the design of the controls at a specified date. A **Type 2** report also covers whether they operated effectively over a period, so it gives more assurance.

| The stem says | Answer |
| --- | --- |
| A listed company outsources payroll, and its auditors need assurance | SOC 1, preferably Type 2 |
| A customer wants proof that the provider's security controls worked all year | SOC 2 Type 2 |
| Marketing wants a report to publish on the website | SOC 3 |
| A customer wants a certificate for the management system | ISO/IEC 27001 |

Read the report before trusting it: which services are in scope, which period, which exceptions the auditor noted, and which controls the customer must operate itself (listed as **user entity responsibilities**).

<!-- section: inferring-from-evidence | objectives: 1.4.1 -->
## Inferring the standard during an investigation

The analyst meets compliance through evidence. Which data was exposed decides who must be told and how fast:

```text
CASE 2026-1187  Data classification summary (exported by the DLP team)
System          Records  Fields found                                   Data subjects
shop-db01       18,204   card number, expiry date, cardholder name      Worldwide customers
shop-db01       18,204   email, postal address                          6,950 in EU countries
erp-fin02            0   general ledger, no export detected             -
```

- **Suggests**: PCI DSS, because of cardholder data, **and** GDPR, because personal data of people in the EU is involved. One incident often falls under several regimes.
- **Does not prove**: that the records left the network. The report shows what the system holds. Access and egress logs are needed to establish exposure.
- **Next**: preserve the evidence, establish exposure, and inform the legal and privacy teams now, without waiting for the end of the investigation.

Under GDPR, the **controller** (the organization that decides why and how personal data is processed) notifies the supervisory authority within 72 hours of becoming aware of a personal data breach, unless a risk to people is unlikely. If the risk is high, it also informs the people concerned without undue delay. A **processor**, such as a hosting provider, notifies its controller without undue delay. The most serious infringements can cost up to 20 million euros or 4 % of worldwide annual turnover, whichever is higher.

For US federal agencies, CISA's playbook requires notification to CISA within one hour of incident determination. Other regimes and contracts have other deadlines: the playbook must list them, and the legal team decides. Each deadline starts from its own event (incident declared, breach known, card data confirmed), so the first event doesn't always give the first deadline.

> **Exam trap.** The location of the server or of the head office doesn't decide whether GDPR applies. A company in the United States that offers goods to people in the EU is concerned. The clue is the people, not the country of the data center.

> **Exam tip.** When two standards fit, choose the one that matches the **most specific** clue. "A cloud provider needs assurance reports for its customers": SOC 2. Add "the customers are US federal agencies": FedRAMP.

<!-- section: insurance-purpose | objectives: 1.5.1 -->
## The purpose of cyber risk insurance

Risk can be accepted, mitigated, avoided, or transferred or shared. **Cyber risk insurance** (cyber insurance, cybersecurity insurance) is the usual example of transfer: against a premium, an insurer bears part of the financial consequences of an incident. NIST SP 800-40 Rev. 4 describes it as "sharing some of the consequences with another party".

Its purpose is to make a rare but severe loss bearable, for an organization that has already reduced its risk to a reasonable level. NIST SP 800-39 says that a transfer shifts responsibility or liability for a risk, but states the limit: it reduces neither the likelihood of a harmful event nor its consequences in terms of harm to operations, assets and people.

| Insurance can | Insurance can't |
| --- | --- |
| Pay part of the response and recovery costs | Patch a vulnerability or stop an attack |
| Compensate lost income during an interruption, if the policy covers it | Restore data without a usable backup |
| Cover legal defense and claims from third parties | Remove the organization's own duties toward the people whose data it protects |
| Give access to a breach hotline, lawyers or investigators, if included | Restore customer trust |

Coverage is usually described in two parts. The US Federal Trade Commission gives these examples:

| First-party coverage: the organization's own costs | Third-party coverage: claims by others |
| --- | --- |
| Forensic investigation of the breach | Payments to consumers affected by the breach |
| Recovery and replacement of lost or stolen data | Claims and settlements in disputes or lawsuits |
| Customer notification and call center | Costs of litigation and of answering regulators |
| Income lost through business interruption | Other settlements, damages and judgments |
| Crisis management, public relations, cyber extortion | |

Every policy is different. The deductible is the part that the company pays first; the limit is the most that the insurer pays. Amounts and exclusions are in the contract, not in a general rule. If a vendor holds the data, check that the policy covers attacks on it.

> **Exam trap.** "The company bought insurance, so the vulnerability no longer needs a fix" is wrong. The likelihood hasn't changed, and the insurer may refuse to pay, or to renew, if the security that the company declared doesn't exist.

<!-- section: insurance-in-practice | objectives: 1.5.1 -->
## Insurance in the life of a security team

**Before the policy.** Cisco notes that insurers analyze the strength of a company's cybersecurity posture before issuing a policy, that a strong posture gives access to better coverage, and that insurance should complement security technology within a risk management plan. The security team supplies the evidence: which controls exist, where, and since when. An inaccurate answer is a risk in itself.

**During the policy.** Insurance is a risk response to monitor like any other. NIST SP 800-40 Rev. 4 gives the example of not letting the insurance lapse. A major change, such as an acquisition or a new online service, is a reason to review the coverage.

**During an incident.** The playbook should say who calls the insurer, when, and whether the contract requires using approved lawyers or investigators. Keep the evidence, the timeline and the costs: a claim must be documented.

| Situation | Best response |
| --- | --- |
| Frequent phishing with small losses | Mitigate: training, MFA, filtering. Insurance is poorly suited to frequent, small losses |
| Rare event that could cost several months of revenue, controls already in place | Transfer the remaining financial risk with insurance |
| Obsolete service that nobody needs | Avoid: remove it |
| Low risk within tolerance, expensive fix | Accept, documented by the risk owner, and monitor |
| Known exploited flaw on an internet-facing server | Mitigate now: insurance changes nothing about exposure |

> **Exam tip.** The word that signals insurance is **financial**: "limit the financial impact", "cover the cost of a breach", "residual risk after controls". If the requirement is to reduce the probability of an incident, insurance is a distractor.

<!-- section: key-points -->
## Key points

- Find the data, the people concerned and the kind of organization; the standard follows. Several standards can apply to one incident.
- PCI DSS: card data. FISMA: US federal agencies. FedRAMP: cloud services for those agencies. SOX: publicly traded companies. GDPR: personal data of people in the EU, wherever the company is. ISO/IEC 27001: certified ISMS, any sector.
- SOC here means audit reports: SOC 1 financial reporting, SOC 2 trust services criteria, SOC 3 public version; Type 1 at a date, Type 2 over a period.
- PCI DSS is an industry standard and ISO/IEC 27001 a voluntary standard, not laws. Compliance in scope is not proof of security.
- GDPR: 72 hours to notify the authority, unless a risk to people is unlikely.
- Cyber insurance shares the financial consequences of residual risk. It lowers neither likelihood nor harm, and it complements controls instead of replacing them.
- First-party coverage pays the organization's own costs; third-party coverage pays claims made by others.
