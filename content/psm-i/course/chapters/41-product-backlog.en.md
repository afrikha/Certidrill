Scrum has three artifacts, and each one contains a commitment. This chapter starts with that structure, then studies the first pair: the Product Backlog and the Product Goal. Expect short questions on pairing, on who orders and who sizes, and on what makes an item ready for selection.

<!-- section: artifacts-commitments | objectives: 4.1.1 -->
## Three artifacts, three commitments

The artifacts represent work or value. They are designed to make key information as transparent as possible, so that everybody who inspects them adapts from the same basis.

Each artifact contains a **commitment**. It supplies information that improves transparency and focus, and gives a reference against which progress can be measured.

| Artifact | Commitment | What the commitment makes clear |
| --- | --- | --- |
| Product Backlog | Product Goal | Where the product is going in the long term |
| Sprint Backlog | Sprint Goal | Why this Sprint is worth doing |
| Increment | Definition of Done | What quality "complete" means |

The commitments reinforce empiricism and the Scrum values, for the Scrum Team and for its stakeholders.

Common wrong answers name something else as an artifact or a commitment:

- A burn-down chart, a release plan or a task board is not a Scrum artifact. A team can use them, and the Guide names burn-downs as one way to forecast progress, but the three artifacts are the only formal ones.
- The Definition of Done is not a fourth artifact. It is the commitment of the Increment.
- The items selected for a Sprint are not a commitment. The selection is a **forecast**; the commitment is the Sprint Goal.

Why does transparency matter so much here? Important decisions rest on the perceived state of the artifacts. If the Product Backlog hides half of the known work, the Product Owner and the stakeholders decide on a false picture. That lowers value and raises risk.

> **Exam trap.** Watch pairs that are plausible but crossed, such as "Sprint Backlog: Definition of Done" or "Increment: Sprint Goal". Learn the table by row.

<!-- section: product-backlog | objectives: 4.1.2 -->
## The Product Backlog: emergent, ordered, single source

Three characteristics define the Product Backlog, which lists what is needed to improve the product.

| Characteristic | Meaning | Consequence |
| --- | --- | --- |
| Emergent | It is never final; it changes as the team, the product and the environment teach something | No complete list is required before the first Sprint |
| Ordered | Items come one after another | Two items are not both "number one" |
| Single source | All work undertaken by the Scrum Team comes from it | No parallel list for a department, a manager or technical work |

**Ordered is the word of the Guide.** It does not prescribe a criterion. Value, risk, dependencies, cost or learning can all count. An answer that imposes one formula, such as "always the highest business value first" or "always the smallest first", goes beyond the Guide.

**Who is accountable?** The Product Owner, for effective Product Backlog management:

- developing and explicitly communicating the Product Goal;
- creating and clearly communicating the items;
- ordering the items;
- ensuring that the Product Backlog is transparent, visible and understood.

The Product Owner can do this work or let others do it, for example ask Developers to write items. The accountability does not move with the task. A stakeholder who wants a change tries to convince the Product Owner.

**What does an item look like?** The Guide imposes no format. User stories are a popular practice, not a rule. Defects, technical improvements, research and features can all be items, since the list covers whatever the product needs.

**One product, one Product Backlog.** When several Scrum Teams work on the same product, they share the same Product Backlog, the same Product Goal and the same Product Owner. Separate lists for each team would break the single source.

> **Exam trap.** "The Product Backlog must be complete and approved before the first Sprint" is false. It emerges, and the Guide defines no preparation phase or "Sprint Zero".

<!-- section: refinement | objectives: 4.1.3 -->
## Refinement: an ongoing activity

Product Backlog refinement means breaking items down and defining them further, so that they become smaller and more precise. The team adds details such as a description, an order and a size. Which attributes are useful varies with the domain of work.

| Question | Answer |
| --- | --- |
| Is refinement an event? | No. It is an ongoing activity |
| Does it have a timebox? | No, the Guide sets none |
| When does it happen? | As needed during the Sprint. The Scrum Team may also refine items in Sprint Planning |
| Is a dedicated meeting forbidden? | No. A team can organize one if it helps, but Scrum does not require it |
| Does every item need the same detail? | No rule says so. Detailing distant items early is often waste, since they may change or disappear |

Many teams include the Product Owner and the Developers in refinement: one knows the need, the others know the work. The Guide does not fix a list of participants.

<!-- section: ready-sizing | objectives: 4.1.3 -->
## Ready for selection, and who sizes

An item is deemed **ready for selection** in Sprint Planning when the Scrum Team can get it Done within one Sprint. Items usually reach the necessary transparency through refinement.

Two consequences:

1. An item that is too large for one Sprint has to be broken down before it is selected.
2. The criterion is the ability to finish, with the Definition of Done respected. It is not a checklist signed by someone.

A "Definition of Ready" is an optional practice that does not appear in the Guide. An answer that makes it mandatory is wrong. An answer that uses it to refuse all discussion of an item goes against the collaboration that Sprint Planning expects.

**The Developers who will do the work are responsible for sizing.** The Product Owner can influence them by helping them understand and select trade-offs. For example, the Product Owner may explain that a simplified export would be enough, and the Developers then give a smaller size. The Product Owner does not impose a number.

| Decision | Who |
| --- | --- |
| Order of the items | Product Owner |
| Size of an item | Developers who will do the work |
| Trade-off that makes an item smaller | Discussed together; the Product Owner clarifies what is valuable |
| How many items to select for the Sprint | Developers, through discussion with the Product Owner |
| Sizing unit or technique | Free: the Guide names none |

Story points, planning poker and T-shirt sizes are techniques a team may choose. None is required.

> **Exam trap.** "The Scrum Master sizes the items", "the Product Owner sizes the items because they own the Product Backlog" and "the most senior architect sizes the items" are three versions of the same mistake.

<!-- section: product-goal | objectives: 4.1.4 -->
## The Product Goal

The Product Goal describes a future state of the product. It serves as a target for the Scrum Team to plan against.

| Question | Answer |
| --- | --- |
| Where is it? | **In the Product Backlog** |
| Who is accountable for developing and communicating it? | The Product Owner |
| What is it for the Scrum Team? | Its long-term objective |
| What surrounds it? | The rest of the Product Backlog, which emerges to define **what** will fulfill it |
| How many at a time? | One. The team fulfills or abandons it before it takes on the next |
| How is progress discussed? | At the Sprint Review, with key stakeholders |

The Guide also defines the **product**: a vehicle to deliver value, with a clear boundary, known stakeholders and well-defined users or customers. It can be a service, a physical product or something more abstract. Scrum is therefore not limited to software.

**Product Goal and Sprint Goal** differ in horizon:

| | Product Goal | Sprint Goal |
| --- | --- | --- |
| Horizon | Long term, usually several Sprints | One Sprint |
| Found in | Product Backlog | Sprint Backlog |
| Developed by | Product Owner (accountable) | The whole Scrum Team, in Sprint Planning |
| Ends when | Fulfilled or abandoned | The Sprint ends, or it becomes obsolete |

Example: a library network sets the Product Goal "readers can manage every loan without visiting a branch". One Sprint Goal could be "readers can renew a loan online". The items about renewal, reservations and notifications emerge around the Product Goal, and their order can change without changing the goal.

**When can the next Product Goal start?** After the current one is fulfilled or abandoned. Abandoning is legitimate: if the market makes the goal worthless, continuing only because it was planned contradicts empiricism. Working on two Product Goals in parallel does not fit the Guide, which describes a Scrum Team focused on one objective at a time.

> **Exam trap.** The Product Goal is not a separate document outside the artifacts, and it is not the same thing as a product vision or a mission statement. The Guide does not use those terms. When a question asks where it is found, the answer is the Product Backlog.

<!-- section: situations | objectives: 4.1.2, 4.1.3, 4.1.4 -->
## Situations and answers

| Situation | Answer consistent with the Guide |
| --- | --- |
| A sales manager gives a Developer an urgent request directly | It goes to the Product Owner, who decides whether and where it enters the Product Backlog |
| A team keeps technical improvements in a private list | Make them visible in the Product Backlog, the single source of work |
| The first item is too large to finish in one Sprint | Refine it into smaller items; the Developers size them |
| The Product Owner has no time to write items | They may delegate the writing and remain accountable |
| Two directors want different orders | The Product Owner decides; it is one person, not a committee |
| The Product Goal has been reached, and items remain | The Product Owner develops the next Product Goal; the remaining items stay only if they are still useful |

> **Exam tip.** Look for the verb. "Order" points to the Product Owner, "size" to the Developers, "refine" to an ongoing activity, and "fulfill or abandon" to the Product Goal.

<!-- section: key-points -->
## Key points

- Product Backlog and Product Goal, Sprint Backlog and Sprint Goal, Increment and Definition of Done.
- The Product Backlog is emergent, ordered and the single source of work for the Scrum Team.
- The Product Owner is accountable for it, may delegate the work, and decides the order. The Guide prescribes no ordering criterion and no item format.
- Refinement is an ongoing activity, not an event, with no timebox.
- An item is ready for selection when it can be Done within one Sprint.
- The Developers who will do the work size the items; the Product Owner helps them understand trade-offs.
- The Product Goal is in the Product Backlog. One at a time: fulfill it or abandon it, then take the next.
- Source: The Scrum Guide, November 2020, [scrumguides.org](https://scrumguides.org/scrum-guide.html).
