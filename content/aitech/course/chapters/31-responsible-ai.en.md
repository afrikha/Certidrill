A recruitment team receives 500 applications for one job family. An AI system reads each one and proposes a shortlist. It saves two weeks of work, and three months later a rejected candidate asks why. Was the tool fair? Did the candidate know about it? Who answers? Could it do harm, and who can stop it? Responsible AI answers these questions. This chapter follows the recruitment case through the principles the exam names: fairness, bias mitigation, transparency, accountability and safety. Privacy and security have chapter 32, threats chapter 33, and the organization that enforces all this chapter 34.

<!-- section: principles | objectives: 3.1.1, 3.1.2, 3.1.3 -->
## The principles, and the question each one asks

| Principle | Question to ask about the system | Sign that it is missing |
| --- | --- | --- |
| **Fairness** | Do comparable people get comparable results? | One group is rejected far more often, with the same qualifications |
| **Bias mitigation** | What do we do to find and reduce harmful bias? | Nobody ever measured the results group by group |
| **Transparency** | Do people know that AI is used, for what, and with which limits? | Candidates learn from a journalist that a machine sorted them |
| **Accountability** | Which person or team answers for the result and can correct it? | "The system decided" is the only answer available |
| **Safety** | Can the system hurt people, health, property or the environment, and can it be stopped? | No test of dangerous cases, no way to switch it off |

Published lists differ. Cisco's Responsible AI principles are transparency, fairness, accountability, privacy, security and reliability. The NIST AI Risk Management Framework describes a trustworthy system as valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed. In a question, read the facts and find which question of the table has no answer.

The principles are separate: a transparent system is not necessarily accurate, secure or fair. Telling candidates that a tool sorts them does not make the sorting fair.

> **Exam trap.** Read what the case complains about. "Nobody told the customers" is transparency. "Nobody can say who approved it" is accountability. "One group is refused more often" is fairness.

<!-- section: where-bias-comes-from | objectives: 3.1.1 -->
## Where bias comes from

A biased result needs no bad intention. NIST groups the sources in three families, and says each can occur without any prejudice.

| Family | What it means | In the recruitment case |
| --- | --- | --- |
| **Systemic** | Habits and rules of an organization or of society | For ten years, the company mostly hired from two schools |
| **Computational and statistical** | Errors of the data or the method, often a sample that doesn't represent the people concerned | Few applications from one region in the examples used to build the tool |
| **Human-cognitive** | The way people read information and decide | A recruiter trusts the score and no longer opens the file |

Three common mechanisms:

- **Learning the past.** A model built on past decisions learns those decisions, good or bad. If the past was unbalanced, the model repeats the imbalance, faster and on more people.
- **Missing people.** A group that is rare in the data is often served less well. A language model may also work less well in some languages or dialects than in others.
- **Proxies.** A proxy is a harmless-looking field that carries the information of a sensitive one. Remove the origin of the candidates, and the postcode may still reveal it. The distance between home and office may look like a neutral criterion, yet it can disadvantage whole neighborhoods.

> **Exam trap.** Deleting the sensitive column is not enough to make a system fair. The information can come back through proxies. And without that column, kept apart under strict access, the team can no longer compare the results of the groups.

Generative models carry bias too. Asked for pictures of managers or doctors, an image model may show mostly one type of person. Few-shot examples can add their own bias: see chapter 22.

<!-- section: measuring-fairness | objectives: 3.1.1 -->
## Measuring fairness: look inside the average

The recruitment team checks the tool on 500 past applications. Experienced recruiters have marked who was really qualified.

| | Group A | Group B | Total |
| --- | --- | --- | --- |
| Applications | 400 | 100 | 500 |
| Really qualified | 150 | 40 | 190 |
| Shortlisted by the tool | 120 | 12 | 132 |
| Qualified and shortlisted | 105 | 10 | 115 |
| **Qualified people the tool kept** | **70 %** | **25 %** | 61 % |
| **Correct decisions, all files** | **85 %** | **68 %** | 82 % |

The total says that 82 % of the decisions are correct. By group, the picture changes: the tool keeps 70 % of the qualified people of group A, and 25 % of those of group B. Group A holds four files out of five, so it dominates the average and hides the problem.

The method:

1. Name the groups that could be treated differently: demographic, linguistic, geographic.
2. Choose the measure that matches the harm. Here the harm is a qualified person rejected.
3. Compute it for each group, never only in total.
4. Look for the cause of a gap before correcting it.
5. Measure again after the correction, and regularly in production.

There is no single definition of fairness. Equal shortlisting rates and equal treatment of qualified people are two different targets. The organization must choose, and write down why.

<!-- section: bias-mitigation | objectives: 3.1.1 -->
## Reducing harmful bias

| Cause found | Action |
| --- | --- |
| A group is almost absent from the data | Collect representative data; until then, don't use the tool for that group |
| The past decisions were unbalanced | Review the labels, or change what the model learns |
| A field acts as a proxy | Remove or replace it, then measure again |
| The tool is good for one language only | Test in each language, limit the use to the validated ones |
| Reviewers follow the score blindly | Train them, show the evidence, give them time and the right to disagree |
| The use has changed since the tests | Test again for the new use and the new population |

Adding a million files from the same source keeps the same imbalance: quantity doesn't correct representation. Asking the model "are you biased?" or adding "be fair" to the prompt proves nothing: only a measurement on the results shows whether the gap is closed.

Mitigation reduces bias; it does not prove that a system is fair. A system balanced between groups can still be unusable for a person with a disability.

> **Exam tip.** When two answers both sound responsible, choose the one that acts on the cause given in the case. If the data lacks a group, better data beats a new disclaimer.

<!-- section: transparency | objectives: 3.1.2 -->
## Transparency: tell people what they need to know

Transparency means that information about the system and its results is available to the people concerned, in a form adapted to them. Three audiences, three needs:

| Audience | What to tell them | Means |
| --- | --- | --- |
| People affected (candidates, customers) | AI is used, for what purpose, how to reach a person and contest a result | A clear notice before the use, in plain words |
| Internal users (recruiters) | What the tool does well and badly, on which population it was tested | A short guide, limits displayed next to the score |
| Reviewers and auditors | Data used, versions, tests, decisions and who made them | Documentation, logs, the model card (chapter 14) |

Some practical cases:

- **A chatbot on a website.** Say that the visitor is talking to a machine, at the start of the conversation, not in the legal notice.
- **Generated content.** Label images, voices or videos that people could take for real.
- **A decision about a person.** Announce the use of AI before the decision, and give a contact who can review it.

Transparency is not the publication of everything. A notice must be useful to its reader. The weights of the model tell a candidate nothing, and trade secrets can be protected.

> **Exam trap.** Asking the model to justify its own answer is not evidence. A generative model can produce a convincing explanation for a wrong result, with invented reasons or sources. Rely on the recorded data, the sources used and the logs.

<!-- section: accountability | objectives: 3.1.2 -->
## Accountability: a person answers for the result

A model can't be accountable: it can't repair a mistake or be sanctioned. The organization that uses the system keeps the responsibility, even when the model comes from a supplier and even when an agent acts alone.

In the recruitment case, accountability shows in facts:

- a named **owner** of the system, with the authority to change or stop it;
- a **documented use case**: purpose, people concerned, what the tool must not do;
- an **impact assessment** made before the launch, and repeated when the use changes;
- **records** that allow the team to find which version gave which score, and who confirmed it;
- a **channel** for complaints, and a person who must answer.

A human review counts only if it is real. A reviewer who approves 200 files an hour, without the application and without the right to disagree, only signs. The tendency to trust the machine too much is called **automation bias**. Useful oversight needs competence, time, information and authority. Chapter 65 places approvals in an agent.

> **Exam trap.** The supplier answers for its product under its contract and the law. This doesn't remove the duty of the company that chose the tool, gave it its data and applied its results.

<!-- section: safety | objectives: 3.1.3 -->
## Safety: prevent harm, and be able to stop

A safe system does not endanger life, health, property or the environment under the conditions defined for it. Safety is about harm, even without an attacker. **Security** is protection against malicious or unauthorized actions. A maintenance assistant that invents a tightening value is a safety problem; a stranger who changes its manual is a security problem that may become a safety problem.

| Moment | Safety measure | Example: an assistant for maintenance technicians |
| --- | --- | --- |
| Design | Define the allowed use, and the cases to refuse | Covers cleaning and inspection, never the bypass of a safety device |
| Before launch | Test in realistic conditions, dangerous questions included | Experts try 200 questions, some with a wrong machine model |
| In use | Check critical content, keep a competent person in the decision | The value is shown with its page of the manual; the technician confirms |
| In operation | Monitor, collect incidents | Each reported error is examined |
| When it goes wrong | Stop, return to a safe state, use another method | The assistant is switched off and the paper procedure applies |

The effort is proportional to the possible harm. A tool that suggests newsletter titles needs little. When a mistake can cause serious injury, NIST asks for the most urgent and most thorough treatment.

A content filter reduces harmful outputs, it doesn't eliminate them. And a good average is not a safety argument: if 98 of 100 answers are right, the question is what the other two can cause.

<!-- section: key-points -->
## Key points

- Fairness compares people; transparency informs them; accountability gives them someone who answers; safety prevents harm. Find which one the case lacks.
- Bias needs no bad intention: it comes from past practice, unrepresentative data, proxies and human habits.
- A good average can hide a bad result for a small group. Measure by group, with the measure that matches the harm.
- Removing the sensitive column doesn't guarantee fairness. More data of the same kind doesn't either.
- Tell people that AI is used, for what, and how to contest a result. A model's explanation of itself is not evidence.
- People and organizations stay accountable, whatever the supplier or the autonomy of the agent.
- A human review without time, information or authority is a signature, not a control.
- Safety: limit the use, test dangerous cases, monitor, and keep a way to stop. The effort follows the possible harm.
