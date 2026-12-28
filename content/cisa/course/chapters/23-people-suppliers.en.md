Most IT controls depend on people, and more and more of those people work for someone else. An employee who changes department and keeps every old right, or a supplier that nobody has assessed since the signature, can undo expensive technology. This chapter follows the employee from recruitment to departure, then the supplier from the sourcing decision to the exit. At each stage, the auditor looks for the control, its owner and the proof that it worked.

<!-- section: staff-controls | objectives: 2.3.1 -->
## Controls over IT staff, from hiring to departure

| Stage | Control | What the auditor tests |
| --- | --- | --- |
| Before access | Screening adapted to the sensitivity of the job and allowed by law | For a sample of hires, the date of the check compared with the date of first access |
| Arrival | Signed confidentiality and acceptable use terms, training, rights that match the role | Rights granted compared with the approved request |
| In the job | Clear job descriptions, supervision, rotation, leave, cross-training | Actual leave records, coverage of key tasks |
| Transfer | Old rights reviewed and removed, new ones approved | Rights of people who moved, compared with their present job |
| Departure | Access disabled in time, credentials revoked, equipment returned, knowledge handed over | Date of departure compared with the date each account was disabled |

These steps are found in the personnel security controls of [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final). Screening comes **before** access, and may be repeated for sensitive positions.

Four practices look alike in exam options. Their purposes differ:

| Practice | Main purpose | Limit |
| --- | --- | --- |
| Job rotation | A new person sees the work and may discover irregularities; skills spread | Rotated staff may keep old rights and accumulate them |
| Mandatory leave of consecutive days | Someone else does the work, so a fraud that needs daily attention may surface | Useless if the person keeps working remotely, or if nobody replaces them |
| Cross-training | Continuity: the work goes on without the key person | It can create a new conflict of duties |
| Separation of duties | Prevents one person from both acting and hiding | Two people can cooperate |

So the stem decides. "Detect a possible fraud by a trusted employee" suggests mandatory leave with a replacement. "Avoid dependence on one administrator" suggests cross-training and documentation. The same person never taking leave can be a sign of dedication, of a staffing problem or of something to hide: check before you conclude.

**Transfers are easier to miss than departures.** When people leave, the payroll process gives a signal. When they move, the new manager asks for new rights and nobody asks to remove the old ones. After three moves, an employee may be able to create a supplier and pay it. To find these cases, compare the rights with the present role, and don't rely on the transfer form.

**Departures** have two versions. For a planned departure, access ends on the last day at the latest and the handover starts earlier. For a dismissal, or when the person has powerful rights, access should be cut at the time of the announcement or just before. Remember what is often forgotten: shared passwords, remote access, cloud services outside the central directory, keys and badges, and accounts of contractors, whom the human resources system may not know. The supplier must be obliged to report when its own staff with access leave or change jobs.

To test departures, start from the human resources list and look for the accounts. Starting from the list of closed accounts would only show the cases that worked.

> **Exam trap.** The greatest concern after a departure is an active account, above all a privileged one. A missing exit interview or a laptop returned late is a weakness, but it doesn't give the former employee a way in.

<!-- section: sourcing-decision | objectives: 2.3.2 -->
## Deciding to outsource

An organization may keep a service in house, share it with other entities or buy it. The auditor doesn't choose. The question is whether management decided on complete and honest information.

| Element | Question | Warning sign |
| --- | --- | --- |
| Strategy | Is the activity a source of advantage, or a common service? | The skills that set the organization apart are being sold |
| Business case | Were all options compared on the same basis, over the full duration? | Only the supplier's price is counted; transition, supervision and exit costs are missing |
| Risk | Which data, which countries, which dependence, before signature? | The risk assessment is dated after the contract |
| Retained skills | Who will be able to specify, check and challenge the supplier? | The whole team is transferred, including those who understand the service |
| Obligations | Do laws and customer contracts allow it? Is approval required? | Legal counsel was consulted after the choice |
| Exit | How could we leave, and at what price? | "We will see at the end of the contract" |

[NIST SP 800-35](https://csrc.nist.gov/pubs/sp/800/35/final) treats the purchase of security services as a life cycle that starts with the assessment of the existing situation and ends with closeout. It insists on whole-life cost and on an exit strategy prepared before the start. The reasoning is valid for any IT service.

**Accountability stays.** The supplier performs the work and carries contractual responsibility. The organization still answers to its customers, its owners and the authorities. SP 800-53 (SA-9) says that responsibility for the risk of external services remains with the officials who authorized them. Penalties repay a part of the loss at best; they don't restore trust or data.

With cloud services, the split of tasks depends on the service. The provider usually protects the buildings and the underlying platform, while the customer keeps the control of its data, its users and the settings it can change. An audit should read the written allocation and look for tasks that **each side believes the other is doing**. Typical examples are backup, log review and the removal of accounts.

> **Exam trap.** "Outsourcing transfers the risk" is a half-truth used as a distractor. Some financial consequences can be shared by contract. Accountability and the residual risk remain with the customer.

<!-- section: contract-clauses | objectives: 2.3.3 -->
## Clauses that protect the customer

What isn't in the contract will have to be negotiated later, when the customer has less power. [NCSC guidance on supply chains](https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security) recommends including security requirements, passing them to subcontractors, setting out how incidents are reported, keeping a right to audit, and stating how information is returned or deleted at the end.

| Clause | Must say | Weak version |
| --- | --- | --- |
| Service levels | A measure, a target, a method, a period, a report and a consequence | "Best efforts" or "high availability" |
| Right to audit | Who may audit, what, how often, with access to evidence and subcontractors, or which independent report is accepted instead | A right that needs the supplier's agreement each time |
| Security and privacy | Verifiable requirements, location of data, permitted uses, staff screening | "The supplier follows industry practice" |
| Incident notice | What triggers notice, the time limit, the contact, the content, the cooperation expected | "Promptly inform the customer" |
| Subcontracting | Prior approval or notice, the same obligations passed on, the supplier answers for them | Silence |
| Continuity | Recovery objectives consistent with the customer's needs, tests, results shared | "The supplier has a plan" |
| Change and price | How requests are priced and approved | Free modification by the supplier alone |
| Exit | Assistance, format and return of data, proof of deletion, time limits, end for unacceptable risk | "Data available on request" |
| Ownership | Who owns data, configurations and developments | Assumed, not written |

Some remarks for the difficult questions:

- **A right to audit may be impossible to exercise directly** with a very large cloud provider; the NCSC guidance acknowledges it. The reasonable alternative is a recent independent report with a suitable scope, plus the right to ask questions about it. Simply doing without isn't acceptable for an important service.
- **Service credits don't replace the objective.** If the business can tolerate four hours of interruption and the contract promises recovery in 24 hours, the problem exists even if the supplier fulfills every clause.
- **Time limits must fit together.** If the organization must notify a customer within 24 hours and its supplier has 72 hours to tell it, compliance depends on luck.
- **Clauses follow the risk.** Asking the cleaning company and the payroll provider for the same evidence wastes effort on one and may be too little for the other.

When a clause is missing from a running contract, the first step is to measure the exposure and look for other controls. Then management can negotiate, by amendment or at renewal.

> **Exam trap.** For a customer worried about being able to **verify** a supplier's controls, the deciding clause is the right to audit, or an equivalent independent report. Penalties and service levels act on results; they don't open the door.

<!-- section: supplier-oversight | objectives: 2.3.4 -->
## Oversight and independent assurance reports

After the signature, someone in the organization must own the relationship. [NIST SP 800-161 Rev. 1](https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final) recommends checking again at intervals that suppliers respect the requirements, with a method as rigorous as the service is critical: self-declaration, certificates, assessment by a third party or site visits.

An audit of supplier oversight covers:

1. **A complete list** of suppliers, ranked by criticality and by access to data. Compare it with accounts payable, since unknown suppliers are nevertheless paid.
2. **An owner** for each important supplier, in the business and not only in purchasing.
3. **Follow-up of service levels**, with figures that the customer can verify and not only those of the supplier.
4. **Assurance** obtained, read and acted on.
5. **Changes**: new subcontractors, a takeover, financial difficulty, incidents.
6. **An exit plan** that is still realistic.

Many suppliers provide a report by an independent auditor on their controls. The PCAOB standard on service organizations, [AS 2601](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2601), written for audits of financial statements, gives a useful distinction. One kind of report (often called type 1) covers the description and design of controls **at a date**. The other (type 2) also covers tests of their effectiveness **over a period**. Only the second gives evidence that the controls worked.

Read such a report in this order:

| Check | Question | If the answer is no |
| --- | --- | --- |
| Scope | Does it cover the service, sites and systems that **we** use? | The report may be excellent and irrelevant |
| Period | Does it cover the period that matters to us, and is it recent? | Obtain other evidence for the gap |
| Kind | Were the controls tested over time? | Don't conclude that they operated |
| Opinion | Is it unqualified? | Find out which objectives are affected |
| Exceptions | Do the failures touch our risks? What did the supplier do? | Assess the effect, look for controls on our side |
| Customer-side controls | Do we perform the controls that the report expects **from us**? | The supplier's controls may not be enough alone |
| Subcontractors | Are important ones included or left out? | Obtain separate evidence for them |

Suppose that a payroll provider sends a type 2 report from January to September, with an unqualified opinion. Your review covers the calendar year. The report mentions two exceptions on the removal of access, and says that customers must review the list of their own authorized users every quarter. Three tasks remain. Find evidence for October to December: a letter from the supplier stating that nothing changed helps, but it is only a statement. Decide whether the two exceptions could affect your data. And test whether your organization really performs the quarterly review. If it doesn't, the weakness is yours, not the supplier's.

> **Exam trap.** Filing the report isn't reviewing it. When a stem says "management obtained the report every year", look for whether anyone examined the scope, the exceptions and the customer-side controls.

A security certificate is weaker evidence than it seems. It shows that a management system met a standard within a stated scope. It doesn't list the tests or the exceptions for your service.

<!-- section: situations | objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4 -->
## Situations and best next steps

| Situation | Best next step for the auditor | Why not the tempting alternative |
| --- | --- | --- |
| Five former employees still have active accounts | Check whether the accounts were used after departure, and inform management at once | Disabling them yourself is an operational act |
| The only expert on a key system plans to retire | Assess the handover plan, documentation and cross-training | Extending the contract postpones the problem |
| A supplier refuses an audit | Read the contract, then look at what other assurance exists | Recommending termination before knowing the risk |
| Service levels are met every month, but users are unhappy | Verify how and where the supplier measures | More penalties won't correct the wrong measure |
| A critical supplier was taken over by another company | Ask whether the risk assessment, subcontractors and exit plan were reviewed | Waiting for renewal may be too late |

<!-- section: key-points -->
## Key points

- Screen before access, review rights at each transfer, close access on time at departure. Test departures from the human resources list.
- Mandatory leave and rotation help to detect; cross-training protects continuity; separation prevents.
- Outsourcing moves the work. Accountability and residual risk stay with the customer.
- Compare options over the whole life, exit included, and keep enough skills to control the supplier.
- Clauses must be verifiable. Subcontractors carry the same obligations, and time limits must match your own duties.
- An assurance report is worth its scope, period, tests, exceptions and customer-side controls. Read them all, then test your side.
