Two methods named in topic 3.4 take a design from the first question to daily operation. The **Risk Management Framework** (RMF) of NIST SP 800-37 answers "is the risk of this system acceptable, who decided, and is that still true?". **Cisco SAFE** answers "which security does each business flow need, and where do we place it?". CAPEC (chapter 34) is a catalog of attack patterns; the RMF and SAFE are processes with ordered steps. This chapter shows what each step produces and how to use both together.

<!-- section: rmf-steps | objectives: 3.4.2 -->
## The seven steps of the RMF

[SP 800-37 Revision 2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf) describes one preparatory step and six main steps:

| Step | Question | What the designer gives or receives |
| --- | --- | --- |
| **Prepare** | What is our context, our risk tolerance, our priorities? | Roles, risk strategy, common controls, authorization boundary, requirements |
| **Categorize** | How bad would a loss be? | Impact level of the system and its information |
| **Select** | Which controls reduce the risk to an acceptable level? | A set of controls, adapted to the system |
| **Implement** | Are they in place, and described as built? | The design is built; differences from the plan are documented |
| **Assess** | Are they correct, working, and producing the desired result? | Assessment report, corrections, plan for the rest |
| **Authorize** | Is the remaining risk acceptable? | A decision by a senior official |
| **Monitor** | Is it still acceptable after changes? | Ongoing assessment, reports, updated documents, disposal |

The RMF is mandatory for the US federal government; other organizations can use it voluntarily. It names no product and draws no architecture.

Is the order fixed? An organization that applies the RMF to a system for the first time typically follows this sequence. After Prepare, however, the steps **can** be carried out in another order, for example in agile development. Controls can also be assessed as soon as they are implemented, before all of them are ready. The acceptance of the risk always comes before operation. During Monitor, a change can send you back to an earlier step.

> **Exam trap.** Categorize comes before Select: controls chosen before the impact is known can't be justified. Likewise, Assess comes before Authorize: the official decides on evidence.

<!-- section: rmf-design-decisions | objectives: 3.4.2 -->
## Design decisions hidden in the steps

**The authorization boundary (Prepare).** It defines what the system includes, and therefore what is protected, assessed and authorized. Elements with the same mission and similar security requirements usually belong together. If a system holds information of several impact levels, the whole system takes the **highest** one. Separating the sensitive part into its own system can therefore avoid applying the strictest controls everywhere.

**Common controls (Prepare).** A common control is provided once and **inherited** by several systems, such as the physical protection of a data center. A **hybrid** control is partly inherited and partly done by the system. Reuse saves work, but a weakness in a common control reaches every system that inherits it, so its assessment results are made available to their owners. If a common control isn't sufficient for one system, its owner supplements it with a control of the system itself.

**Selection and tailoring (Select).** A baseline, such as those of SP 800-53B, is a starting point. Tailoring adapts it: remove what doesn't apply, add what the threats require, set the parameters. When a control can't be applied, a **compensating control** replaces it, and the reason is written down. For a highly specialized or limited system, the organization can instead generate its own set of controls.

**The documents (Implement, Assess).** The security plan is updated with the controls **as built**. After a correction, the assessor assesses again and completes the report, without changing the original result. The **plan of action and milestones** lists the weaknesses still to correct, and goes into the authorization package.

**The decision (Authorize).** Only the **authorizing official** can accept the risk, and this can't be delegated. The answer can be yes, yes with conditions, or no. A test in real conditions, for example, can receive a short authorization with few users. For a shared service that another organization has already authorized, the customer's official can give an **authorization to use**, after a review of the provider's package.

> **Exam trap.** "The assessor found no critical weakness, so the system can go live" skips a step. An assessment measures; an authorization accepts the risk.

<!-- section: rmf-lifecycle | objectives: 3.4.2 -->
## The RMF in the life of a design

NIST calls the RMF a **system life cycle approach**, and ties each task to a phase:

| Moment | RMF work | If you skip it |
| --- | --- | --- |
| The project starts: need, concept | Prepare (system level), Categorize | Security arrives after the architecture, as costly additions |
| Development or purchase | Select, begin Implement | Contracts omit the security requirements |
| Installation and tests | Finish Implement, Assess, Authorize | Production starts with an unknown risk |
| Operation | Monitor, with continued authorization decisions | The documents describe a system that no longer exists |
| End of life | Disposal, a task of Monitor: sanitize the media, update the inventory, examine inherited controls | Data survives the system; another system loses a control that it inherited |

A design is never "authorized forever". **Ongoing authorization** needs two things: an initial authorization based on a complete review, and a monitoring program that checks the controls at defined frequencies. A significant change can lead to a **reauthorization**, complete or targeted.

**Which step comes next?** Look for the last completed output in the stem:

| The stem says | Next step |
| --- | --- |
| "The impact of a loss is approved as high for integrity" | Select the controls |
| "The controls are in place and the plan reflects what was built" | Assess |
| "The assessment report and the plan of action are complete" | Authorize |
| "The system runs with its authorization; a new partner link is requested" | Monitor: analyze the impact of the change, then return to the steps concerned |

**What the RMF doesn't do.** It doesn't say which firewall to place, or where, and it doesn't prove that no attack will succeed. Its typical failure is a perfect file about a system that has changed since.

<!-- section: safe-model | objectives: 3.4.3 -->
## SAFE: start from the business flow

The [SAFE overview guide](https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-overview-guide.html) presents SAFE as a security model and a method. The model divides the problem in two ways:

- **Places in the network**: where things are, such as a branch, a data center, the cloud or the internet edge.
- **Secure domains**: what must be operated everywhere, that is management, security intelligence, compliance, segmentation, threat defense and secure services.

The starting point of the method is the **business flow**: a role that uses an application to do some work. SAFE sorts flows by type of user: **internal** (employees), **third party** (vendors, partners, guests) and **customers**. Don't forget the flows without a person: systems also communicate with each other inside a data center. Each flow crosses an attack surface with four parts: the human, the device, the network and the application.

A **capability** is a security function, not a product: "intrusion prevention", "identity", "posture assessment". You select it according to the risk, the threats and the policy of the flow. The guide groups capabilities:

| Group | When it is needed | Example |
| --- | --- | --- |
| **Foundational** | Every business flow | Firewall, intrusion prevention, flow analytics |
| **Access** | Users, devices or servers that access or provide a service | Identity, posture |
| **Business** | Risks of a practice that the first two don't cover | Email security, web security |

> **Exam trap.** "Install a firewall of this model" isn't a capability. In SAFE, the product comes last. A project that starts with a parts list skipped two phases.

<!-- section: safe-phases | objectives: 3.4.3 -->
## The three phases of SAFE

| Phase | Work | Result | Error to avoid |
| --- | --- | --- | --- |
| **1. Capability** | Define the business flows; attach capabilities that answer their threats, risks and policy | A list of functions per flow, each with its reason | Capabilities that no flow justifies |
| **2. Architecture** | Arrange the capabilities into a logical architecture | A drawing where each flow can still be followed | A drawing in which one flow bypasses its controls |
| **3. Design** | Create the specific design | Products, configuration, services and cost | Choosing products before the flows are known |

The method serves an existing network too. Draw the flow, place its capabilities, and compare with what is installed. What is missing is a **gap** with a business reason. "The supplier flow has no posture check" is clearer to a manager than "we need another license".

Cisco also publishes **validated designs**: tested examples that help in phase 3. They don't know your flows, so phases 1 and 2 remain yours. One logical architecture can have many physical designs: a product can change without a return to phase 1. When a provider operates the place, the **service level agreement** is the main tool to control the capabilities.

**What SAFE doesn't do.** It has no step where somebody accepts a risk, and it isn't proof of compliance. Some product names in the guide are old: take the method from it, and check the current product.

> **Exam tip.** To order SAFE items, follow the level of detail: function (capability), logical position (architecture), product and cost (design).

<!-- section: rmf-or-safe | objectives: 3.4.2, 3.4.3 -->
## Which method answers which need

| Need stated in the scenario | Method | Why the other one fails |
| --- | --- | --- |
| A named official must accept the remaining risk in writing | RMF, Authorize | SAFE has no acceptance of risk |
| Show managers which security each business activity needs | SAFE, capability phase | The RMF works by system, not by flow of activity |
| Adapt a catalog of controls to a system of moderate impact | RMF, Select | SAFE has no impact levels |
| Decide where inspection stands between branch and cloud | SAFE, architecture phase | The RMF draws no architecture |
| List the known ways to attack a login form | Neither: CAPEC | Both are processes, not catalogs |

They combine well. This correspondence is the reading of this course, not a table from NIST or Cisco:

```text
RMF            SAFE used inside the step
Prepare        Business flows and places help to draw the boundary
Select         Capabilities per flow help to tailor the controls
Implement      Architecture, then design with products
Assess         Follow each flow and test the capabilities on it
Monitor        A new flow, or a changed one, starts the loop again
```

<!-- section: worked-example | objectives: 3.4.2, 3.4.3 -->
## Worked example: a regional water company

A water company opens a portal where outside maintenance firms see their work orders. The portal reads data from the maintenance database.

```text
R1  The director of operations accepts the remaining risk before opening
R2  Each control must be justified by a use that managers understand
R3  Physical security and identity services already run by the company
    are not assessed again for this project
R4  A change to the portal triggers a new look at the risk
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. Copy a validated design and buy its products | **Fails** | **Fails**: no flow studied | Not covered | **Fails** |
| B. SAFE, three phases | **Fails**: no acceptance | Met | Not covered | **Fails**: no monitoring step |
| C. RMF with an unchanged baseline of controls | Met | **Fails**: a list without a link to the use | Met, common controls | Met |
| D. RMF, with SAFE flows to tailor and place the controls | Met | Met | Met | Met |

**D** is the answer. In practice:

1. **Prepare**: the boundary contains the portal and its link to the database. The identity service and the building are common controls. The director is the authorizing official.
2. **Categorize**: false work orders could endanger people, so integrity counts most.
3. **Select**: the third-party flow "technician, own tablet, internet, portal" leads to strong authentication, web application protection and segmentation toward the database. The firm's tablet accepts no agent; limited access and session logging compensate.
4. **Implement**: the capabilities are placed at the edge and in the data center, then products are chosen.
5. **Assess**: a test shows that the portal can reach the whole database. The team corrects it, and the assessor checks again.
6. **Authorize**: the director accepts what remains, for example a stolen but still open tablet, with a condition on session length.
7. **Monitor**: a firm asks to upload photos. The impact analysis leads back to Select: file inspection is missing.

**What remains open.** If nobody reports the photo upload to the risk owner, R4 fails in practice, even with the right method.

**Change one requirement.** Without R1, R3 and R4, option B would be enough, and faster.

<!-- section: key-points -->
## Key points

- RMF (SP 800-37 Revision 2): Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor. After Prepare, NIST allows another order.
- The boundary fixes the scope; the highest impact level applies to the whole system. Common controls are inherited, hybrid ones only in part.
- Assess measures, Authorize accepts. Only the authorizing official accepts the risk.
- Monitor covers operation, change and disposal.
- SAFE starts from business flows (internal, third party, customer) and an attack surface: human, device, network, application.
- SAFE phases: capability (functions), architecture (logical places), design (products, configuration, services, cost).
- RMF for decisions about risk, SAFE for what to place where.
