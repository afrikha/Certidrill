The Increment is the third artifact, and the Definition of Done is its commitment. Together they answer a simple question: what exactly is finished? This chapter covers what an Increment is, when it can be delivered, who defines Done, and what happens to work that does not reach that level.

<!-- section: increment-properties | objectives: 5.1.1 -->
## What an Increment is

An Increment is a concrete step toward the Product Goal. Four properties identify it:

| Property | Meaning | Contrary example |
| --- | --- | --- |
| Additive | It adds to all the previous Increments | A separate prototype that does not work with the existing product |
| Verified | It is checked thoroughly, so that all the Increments work together | A new feature tested alone that breaks an earlier one |
| Usable | It has to be usable in order to provide value | A database layer that no one can use yet |
| Done | It meets the Definition of Done | A feature "finished except for the tests" |

**Verification covers the whole.** Because each Increment is added to the earlier ones, testing the new part only is not enough. The result must work with what already exists.

**Usable does not mean released.** An Increment can be usable without being delivered to users on the same day. Whether and when to deliver is a separate decision.

**Who is accountable?** The entire Scrum Team is accountable for creating a valuable, useful Increment every Sprint. The Developers are the people committed to creating any aspect of a usable Increment, but an answer that isolates one tester, one architect or the Scrum Master is wrong.

**Relation to the goals.** Do not mix the levels:

| Element | Relation to the Increment |
| --- | --- |
| Product Goal | The long-term target that the Increment brings closer |
| Sprint Goal | The reason for the Sprint in which the Increment is created |
| Definition of Done | The commitment of the Increment: the quality it must have |

> **Exam trap.** A document, a design or a layer of the architecture is not an Increment merely because it was planned and completed in the Sprint. The result must be usable and meet the Definition of Done. "The first Sprints produce only the architecture" contradicts the accountability to create a useful Increment each Sprint.

<!-- section: several-increments | objectives: 5.1.2 -->
## Several Increments in one Sprint

A Sprint can produce more than one Increment. Each time a Product Backlog item meets the Definition of Done, an Increment comes into existence. A team that completes items on days three, six and nine has created three Increments, and their **sum** is presented at the Sprint Review.

| Statement | True or false |
| --- | --- |
| A Sprint produces exactly one Increment | False: several are possible |
| The Increment is created at the Sprint Review | False: it exists as soon as an item meets the Definition of Done |
| The Sprint Review presents only the last Increment | False: it presents the sum |
| The Increment replaces the previous one | False: it is additive |

At least one Increment is expected from each Sprint, since the Scrum Team is accountable for a valuable, useful Increment every Sprint.

<!-- section: delivery | objectives: 5.1.2 -->
## When an Increment can be delivered

An Increment may be delivered to stakeholders **before the end of the Sprint**. The Guide is firm on the consequence:

> "The Sprint Review should never be considered a gate to releasing value." (The Scrum Guide, 2020)

The condition is the Definition of Done. Work that does not meet it cannot be released.

| Question | Answer |
| --- | --- |
| Can we release on day four of the Sprint? | Yes, if the Increment meets the Definition of Done |
| Must we wait for the Sprint Review? | No |
| Must we release at the end of every Sprint? | No. The Guide requires a usable Increment, not a release |
| Do the stakeholders have to approve first? | Not according to Scrum |
| If we have already released, do we still hold the Sprint Review? | Yes. Its purpose is to inspect the outcome and adapt, and feedback from real use makes it richer |

The Guide does not state in one sentence who decides on the release date. The Product Owner is accountable for maximizing the value of the product, so a question about whether releasing now is worthwhile points to them. The Developers ensure that the work is Done.

An organization may have legal or contractual checks before delivery. When these are part of the quality the product needs, it is useful to include them in the Definition of Done, so that "Done" really means that nothing hidden remains.

> **Exam trap.** Two opposite mistakes appear in the options: "an Increment can be released only after the Sprint Review" and "an Increment must be released every Sprint". Both are false.

<!-- section: definition-of-done | objectives: 5.2.1 -->
## The purpose of the Definition of Done

The Definition of Done is a formal description of the state of the Increment when it meets the quality measures that the product requires. Its main effect is **transparency**: everybody shares the same understanding of what was completed.

Without it, "finished" means "coded" for one person, "tested" for another and "in production" for a third. The Sprint Review then inspects something that nobody can evaluate, and forecasts become unreliable.

**The moment of birth.** As soon as a Product Backlog item meets the Definition of Done, an Increment is born. No ceremony, signature or event is needed. Conversely, work that does not meet it is not part of any Increment.

Example of a Definition of Done for a web application (the Guide gives no example and no list):

```text
- Reviewed by another Developer
- Automated tests written and passing, including those of earlier features
- Accessibility checked on the changed pages
- User help updated
- Integrated and running in the test environment
```

It also helps in other places:

| Where | Use of the Definition of Done |
| --- | --- |
| Sprint Planning | Helps the Developers judge how much they can select, and plan all the work needed |
| During the Sprint | Protects quality, which must not decrease |
| Sprint Review | Only work that meets it is presented |
| Sprint Retrospective | It is one of the subjects inspected, and can be improved |

**Definition of Done and acceptance criteria.** The Definition of Done applies to the Increment, so to every item. Acceptance criteria are specific to one item and are a complementary practice: the Guide does not mention them.

> **Exam trap.** A Definition of Ready is not the mirror image of the Definition of Done in Scrum. The Guide names only the Definition of Done.

<!-- section: who-defines | objectives: 5.2.2 -->
## Who creates it, who follows it

| Situation | Who defines it | Rule |
| --- | --- | --- |
| The organization has a standard | The organization | All Scrum Teams follow it **as a minimum** |
| No organizational standard | The Scrum Team | It must create one appropriate for the product |
| Several Scrum Teams on the same product | The teams together | They define it mutually and comply with **the same** one |

Three points need care:

- **As a minimum.** A team can add stricter criteria to the standard. It cannot remove any.
- **The Scrum Team, not only the Developers.** The Product Owner and the Scrum Master take part in creating it when there is no standard. "The Developers alone create it" and "the Product Owner writes it" are both wrong.
- **The Developers must conform to it.** Creation involves the whole Scrum Team; the obligation to conform is expressed for the Developers. They instill quality by adhering to it.

Why the same Definition of Done for several teams? Their work forms one product. If one team considers integration testing necessary and another does not, nobody knows the state of the combined Increment.

> **Exam trap.** "Each Scrum Team working on the product may have its own Definition of Done" is false. On one product, the Definition of Done is common to the teams.

**Can it change?** Yes. The Sprint Retrospective inspects it, and a team often makes it more demanding as it improves. What is not acceptable is to weaken it during a Sprint in order to declare an item finished.

<!-- section: not-done | objectives: 5.2.3 -->
## Work that is not Done

When an item does not meet the Definition of Done:

1. it cannot be released;
2. it is not presented at the Sprint Review;
3. it returns to the Product Backlog for future consideration.

"Future consideration" matters. The item does **not** move automatically to the next Sprint. The Product Owner orders it among the others, and it may be selected in the next Sprint, later or never. The size of what remains is for the Developers to judge.

| Situation | Right answer | Wrong answer |
| --- | --- | --- |
| The item is 90 % complete on the last day | Return it to the Product Backlog | Present it as "almost Done", or count 90 % of it |
| Only the documentation required by the Definition of Done is missing | The item is not Done | Release it and write the documentation in the next Sprint |
| A stakeholder insists on seeing the unfinished feature | Explain that only Done work is presented, and discuss progress openly | Present it as part of the Increment |
| The Product Owner says "it is good enough for me" | The Definition of Done still applies | Accept an exception for this item |
| Time is short | Negotiate scope with the Product Owner | Remove tests, or extend the Sprint |
| No item is Done at the end of the Sprint | Hold the Sprint Review and the Sprint Retrospective, and look for the causes | Cancel the events |

There is no partial state in Scrum: an item meets the Definition of Done or it does not. This strictness protects transparency. Undone work presented as finished creates a false picture, and decisions made on it increase risk.

Being open about unfinished work is not the same as presenting it as a result. The Scrum Team can say at the Sprint Review that an item was not completed, since openness about the work and its challenges is one of the Scrum values.

> **Exam tip.** If a scenario says that something required is missing, stop there: the item is not Done, whatever the pressure. Then choose the option that returns it to the Product Backlog.

<!-- section: key-points -->
## Key points

- An Increment is a step toward the Product Goal: additive, thoroughly verified, usable and compliant with the Definition of Done.
- An Increment is born when an item meets the Definition of Done. Several are possible in one Sprint, and their sum is presented at the Sprint Review.
- Delivery can happen before the end of the Sprint. The Sprint Review is not a gate, and releasing every Sprint is not mandatory.
- The Definition of Done is the commitment of the Increment and creates a shared understanding of completed work.
- Organizational standard: a minimum for all Scrum Teams. No standard: the Scrum Team creates one. Several teams on one product: the same one, defined together.
- The Developers must conform to it.
- Work that is not Done is neither released nor presented. It returns to the Product Backlog, not automatically to the next Sprint.
- Source: The Scrum Guide, November 2020, [scrumguides.org](https://scrumguides.org/scrum-guide.html).
