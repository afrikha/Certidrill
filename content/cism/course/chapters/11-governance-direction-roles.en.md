Governance answers three questions before any control is chosen: what is the organization trying to achieve, what is it obliged to do, and who has the authority to decide? A security program that skips them may be technically excellent and still protect the wrong things. This chapter gives you the reasoning behind a large share of exam questions: read the business first, bring in the people who interpret the law, keep governing apart from managing, and put each decision in front of the person who owns it.

<!-- section: business-alignment | objectives: 1.1.1 -->
## Start from the business

Security objectives are derived from the organization's goals. The first category of the Govern Function in the [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf), organizational context, covers the mission, the expectations of stakeholders, the dependencies and the legal, regulatory and contractual requirements. Everything else in a program refers back to it.

The translation goes from goal to security objective, and never the other way round:

| Business goal | What could prevent it | Security objective | Weak objective to avoid |
| --- | --- | --- | --- |
| A regional hospital wants patients to book and be admitted without interruption | Loss of the admission system | Admission service restored within the time the medical teams can tolerate | "Deploy a second data center" |
| A machine manufacturer sells its know-how | Theft of designs by a competitor or a supplier | Designs accessible only to approved project members, suppliers included | "Encrypt everything" |
| An online retailer opens in three new countries | Mishandled customer data, unlawful processing | Personal data handled according to the rules of each country from launch day | "Become the most secure retailer" |

The weak objectives name a tool or a slogan. Nobody can tell whether they serve the goal, or when they have been reached.

Four elements shape what is realistic:

- **Stakeholders.** Customers, regulators, shareholders, partners, staff and suppliers want different things. List them, find out what each expects, and let leadership settle the conflicts.
- **Culture.** A strategy that contradicts the way people work will be bypassed. [NIST SP 800-39](https://csrc.nist.gov/pubs/sp/800/39/final) warns that a risk strategy inconsistent with the organization's culture is difficult, or even impossible, to implement. A research laboratory that values openness won't accept the restrictions of a payment processor without explanation and compromise.
- **Structure.** Size, number of sites and autonomy of the business units decide how much can be run centrally.
- **Dependencies.** The services that others expect from you, and those that you expect from others, show where a failure would hurt.

How do you find all this? Read the business plan and the risk register, then interview the heads of the business units. Ask what they must deliver, what would stop them and how long they could cope. A vulnerability scan can't answer any of these questions.

> **Exam trap.** A new security manager is asked what to do FIRST. Options such as "run a penetration test", "rewrite the policies" or "present a budget" describe useful work, but each presupposes knowledge of the business objectives. Understanding the organization and its goals comes before them, unless the stem says that this has already been done.

<!-- section: governance-structures | objectives: 1.1.1, 1.1.3 -->
## Centralized, decentralized or hybrid

The security organization follows the structure of the enterprise. Three models exist, and most real organizations use a mix:

| Model | Who decides on security | Strength | Weakness | Fits |
| --- | --- | --- | --- | --- |
| Centralized | One central function for everyone | Consistent rules, shared services, clear reporting | Less autonomy; may ignore local needs | Similar activities, one culture, strong central leadership |
| Decentralized | Each business unit for itself | Close to local needs and laws | Inconsistent; one unit can create risk for another | Very different activities or countries |
| Hybrid | The center for what affects everyone, the units for the rest | Common baseline with local adaptation | Requires capable leaders at both levels and a clear boundary | Groups with several lines of business |

In a decentralized or hybrid model, the units must share risk information with each other and with the parent. Otherwise one unit can accept a risk that lands on another, for example through a shared network, without anyone having agreed to it.

<!-- section: obligations | objectives: 1.1.2 -->
## Find the obligations that apply

Obligations come from three directions, and security teams often forget the third:

| Source | Examples | Who interprets it |
| --- | --- | --- |
| Laws and regulations | Personal data protection, sector rules for finance, health or energy, labor law on monitoring staff, retention duties | Legal counsel, the privacy or data protection function, compliance |
| Contracts | Security clauses required by a customer, payment card rules, notification periods promised to partners | Legal counsel with the business owner of the contract and procurement |
| Commitments chosen by the organization | A certification, an industry code, a published privacy notice | Compliance, with the executive who made the commitment |

Which rules apply depends on where the organization operates, whose data it handles, its sector and its customers, and not only on the location of its head office. That is why the same question ("may we record these calls?") can receive different answers in two subsidiaries.

A reliable sequence when a new obligation appears:

1. **Confirm that it applies**, with legal counsel or compliance. The security manager doesn't interpret the law alone.
2. **Translate it into requirements** that can be verified, together with those functions.
3. **Compare** the requirements with the existing controls. You may already meet most of them.
4. **Rate the gaps as risks**, including fines, loss of a license, breach of contract and harm to people.
5. **Propose treatment** to the owners concerned, with costs and dates.
6. **Record** the obligation, its owner, the evidence and the next review in a register.

Keep one control set mapped to all obligations instead of building a separate project per law. The same access review can serve a privacy law, a customer contract and a certification.

Two judgments come back often:

- **When rules conflict** between countries, or a law conflicts with a contract, take the question to legal counsel. "Apply the strictest rule everywhere" sounds safe, but it can be unlawful in one place and needlessly expensive in another.
- **Compliance isn't security.** Meeting a rule shows that a minimum is respected on the subjects the rule covers. Risks outside its scope remain. In the other direction, non-compliance is treated as a business risk with its own impact, and leadership decides with legal advice.

> **Exam trap.** A new law is published and the options include "implement the required controls immediately" and "update the policy". Both come after the analysis: first find out, with legal counsel, whether and how the law applies, then measure the gap.

<!-- section: governing-managing | objectives: 1.1.3 -->
## Governing and managing

Governing means setting direction, allocating authority and checking that results follow. Managing means planning, running and improving the work inside that direction. The [NCSC guidance on speaking to boards](https://www.ncsc.gov.uk/guidance/board-level-cyber-discussions-communicating-clearly) describes the division clearly: executives take most of the decisions, and the board oversees them and answers for the risk.

| | Board | Senior management | Information security manager |
| --- | --- | --- | --- |
| Direction | Approves the long-term strategy and the risk appetite | Turns them into objectives, priorities and tolerances | Proposes the security strategy that supports them |
| Resources | Ensures that they match the ambition | Allocates budget and people | Justifies the needs and uses the resources |
| Risk | Decides which risks are unacceptable; oversees the major ones | Accepts risks within its authority | Assesses, advises, escalates |
| Policy | Expects an approved policy to exist and to be followed | Approves it and shows the example | Drafts it, with the functions concerned |
| Control | Asks for assurance and independent views | Follows performance and corrects course | Measures and reports |

Delegation has rules. Leadership states which decisions it keeps, which it delegates, to whom and up to what limit: for instance, a division head may accept risks up to a given loss, and anything above goes to the executive committee. Without such limits, risks are accepted by whoever happens to be in the room.

**Delegating a task doesn't transfer accountability.** This holds for a subordinate, for a supplier and for a cloud provider. According to research quoted by the NCSC, most boards don't realize that accountability for cyber risk rests with them even when part of the work is outsourced. The security manager must make that visible, and not fill the gap by quietly taking the decision.

> **Exam trap.** The strongest sign of effective governance is not the number of policies or tools. Look for leaders who take part: they set the appetite, assign authority, provide resources, ask for results and act on them.

<!-- section: roles | objectives: 1.1.4 -->
## Who does what

Titles vary, so read the function described in the stem.

| Role | Decides or answers for | Does not do |
| --- | --- | --- |
| Steering committee (business units, IT, security, legal, finance, HR) | Aligns priorities across units, settles conflicts, follows the major initiatives | Run daily operations |
| Information security manager | The program: strategy proposal, policies, advice, measurement, coordination | Accept business risks or classify other people's data |
| Data owner (a business manager) | Classification, rules for use, who may have access, protection needs | Administer the systems |
| Custodian (often IT or a supplier) | Applies the owner's rules: storage, backup, technical access | Decide who deserves access |
| System owner | Purchase, operation and security of a system during its life | Set the rules for data that belongs to someone else |
| Risk owner | Choice of treatment and acceptance of the residual risk, within delegated limits | Delegate that acceptance to the security team |
| Internal audit | Independent assurance to the board or its audit committee | Design or operate the controls that it audits |
| Every user | Follows the rules and reports problems | |

Several principles decide the difficult cases:

- **The data owner is a business role.** The head of human resources owns staff data; the database administrator who stores them is a custodian. If a stem asks who should approve access to payroll data, the answer is the owner, not the administrator or the security manager.
- **The risk owner has authority and budget** over the activity that creates the risk. The person who detected the risk isn't its owner for that reason.
- **Audit stays independent.** If auditors help to design a control, they can't give an objective opinion on it later. They may advise and recommend; management decides and implements.
- **One accountable person per activity.** Several people can be responsible for parts of the work, but shared accountability means that nobody answers for the result.

A RACI chart makes this visible: responsible (does the work), accountable (answers for it), consulted (gives input before) and informed (told afterwards). An example for granting access to a customer database:

| Activity | Data owner | Security manager | IT operations | Internal audit |
| --- | --- | --- | --- | --- |
| Define who may have access | A, R | C | C | |
| Approve each request | A, R | I | I | |
| Create the approved accounts | I | I | A, R | |
| Set the access control standard | C | A, R | C | I |
| Confirm every six months that access is still justified | A, R | C | C | |
| Check independently that the reviews take place | C | C | C | A, R |

**Where should the security manager report?** No position is right for every organization. Two conditions matter more than the box on the chart: direct access to the people who decide on risk, and enough independence to deliver bad news. A manager who reports to the head of IT may see security findings compete with that person's delivery deadlines. If this conflict appears in a stem, look for an answer that opens a path to senior management or a committee, not for one that bypasses the hierarchy in secret.

<!-- section: situations | objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4 -->
## Situations and best next steps

| Situation | Best next step | Why not the tempting alternative |
| --- | --- | --- |
| The board says that security is "IT's business" | Show, on one business objective, what an incident would cost and which decisions belong to the board | More technical training for directors doesn't settle who is accountable |
| Two divisions want opposite rules on personal devices | Bring the risks and the needs of both to the steering committee | Imposing the stricter rule takes a business decision in their place |
| No one can say who owns a critical database | Have senior management appoint a business owner | Making IT the owner "for now" confuses custody with ownership |
| A customer contract requires notice of incidents within one day | Check with legal and the business owner what triggers the clause, then adapt the escalation process | Promising it without testing whether the process can do it creates a breach of contract |
| A business owner wants to accept a risk above the agreed tolerance | Escalate it to the level that has the authority, with analysis and options | Refusing, or signing in the owner's place, are both outside your role |

<!-- section: key-points -->
## Key points

- Business goals come first; security objectives are derived from them and written so that their achievement can be verified.
- Culture and structure limit what will work. The security organization mirrors the enterprise: centralized, decentralized or, most often, hybrid.
- Obligations come from laws, contracts and voluntary commitments. Legal, privacy and compliance interpret them; security translates them into controls with these functions.
- For a new law: does it apply, what is the gap, what is the risk, then the treatment.
- The board sets direction and appetite and oversees; management decides and executes within limits; the security manager advises, runs the program and escalates.
- Tasks can be delegated or outsourced. Accountability can't.
- Owners decide, custodians apply, risk owners accept, auditors check independently.
