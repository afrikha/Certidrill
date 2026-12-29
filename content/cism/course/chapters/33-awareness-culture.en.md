People can cause an incident by mistake, and they are also the ones who notice what tools miss. An awareness program is worth its budget when it changes what people do and how fast they report, not when it fills a training register. This chapter covers the plan, its measurement and the culture that makes both possible.

<!-- section: awareness-training-plan | objectives: 3.3.1 -->
## Designing the plan by audience and role

Three activities are often confused:

| Activity | Aim | Example |
| --- | --- | --- |
| Awareness | Attention and simple reflexes, for everyone | A short message on how to report a suspicious call |
| Training | The skill to do a task | Secure coding practice for developers |
| Education, professional development | Broader understanding for specialists | A degree or a professional path for the security team |

The plan starts from **risk and need**, not from a catalogue of courses:

1. Identify the behaviors that matter for the organization's main risks: past incidents, audit findings, new obligations, new technology.
2. Divide the audience and define what each group must be able to do.
3. Assess what each group already knows and does. The difference is the learning gap.
4. Choose content, format and frequency for that gap.
5. Set the measures and record the starting point **before** launching.
6. Deliver, evaluate, correct.

| Audience | What it needs |
| --- | --- |
| All staff, including contractors | Acceptable use, handling of information, recognizing manipulation, how and when to report |
| Senior leaders | Their decisions and accountability, targeted fraud, their role as an example, crisis exercises |
| Privileged users | The consequences of their rights, separate accounts, handling of secrets |
| Developers, engineers | Security requirements, secure design, the use of third-party components |
| Finance, human resources, customer service | The frauds aimed at them, checks through a second channel, personal data |
| Incident responders, security staff | Role-based skills, exercises |

**Timing** matters as much as content. Training belongs at arrival (before sensitive access is given), at each change of role, at regular intervals and after an event that changes the risk. One long annual session is easy to administer and quickly forgotten. Short, repeated and job-related messages last longer.

**Leadership support** is what turns a campaign into a norm: budget and time, a message in the leaders' own voice, managers who release their teams, and leaders who follow the rules themselves. An executive who demands an exemption from strong authentication undoes months of messages.

> **Exam tip.** To obtain support, present the program as a way to reduce a named business risk, with a measure of success. To give a program its **best** start, tailor it to roles and risks. The same generic course for all is the typical wrong answer.

> **Exam trap.** Training cannot repair a process that makes secure behavior impossible. If staff share passwords because creating an account takes three weeks, the fix is the process. Repeating the rule changes nothing.

<!-- section: measuring-behavior | objectives: 3.3.2 -->
## Measuring behavior, not attendance

Completion is easy to count and sometimes legally required, so keep it. It proves that a course was followed. It does not prove that anyone acts differently.

| Level | Question | Example | Value |
| --- | --- | --- | --- |
| Activity | Did they take part? | 98 % of staff completed the course | Compliance evidence |
| Learning | Do they know? | Results of a test before and after | Shows knowledge on the day |
| Behavior | Do they act differently? | Reporting rate, time to first report, sensitive documents left at printers | Shows effectiveness |
| Outcome | Is the risk lower? | Fewer incidents of the type targeted, lower losses | What leadership wants, but other causes also play a part |

Good practice for a sound measure:

- **Baseline first.** Without a starting value, an improvement cannot be shown.
- **Compare like with like.** An easy simulated message and a very convincing one cannot be compared. Record the difficulty.
- **Combine sources.** Service desk tickets, observations, interviews and incident causes say more together than one percentage.
- **Look at trends by group**, to direct the next effort, rather than at individuals to find someone to blame.
- **Allow time.** A behavior does not change in the week after a poster.

**Phishing simulations** deserve care. The click rate alone is a poor measure: it varies with the difficulty of the message, and nobody recognizes every attempt. The **reporting rate** and the **time to the first report** say more, because one fast report allows the security team to protect everyone else. Prepare the exercise with human resources and legal, tell staff that such exercises take place, use the results to help, and do not punish. The UK's NCSC warns that punishing people for clicking erodes trust and makes them hide real mistakes. It also considers simulations overemphasized: no training teaches people to spot every message, so technical filters, easy reporting and a quick response must share the work.

| Fact in the stem | Reading |
| --- | --- |
| Completion rises to 99 %, incidents caused by staff stay level | The program is delivered but not effective: review content, relevance and the obstacles in daily work |
| Reported suspicious messages double after a campaign | Usually a good sign: people report more. Check how many reports are useful before concluding that attacks doubled |
| Click rate falls while reports fall too | Not necessarily progress: people may ignore messages, or fear the consequences |
| One department has far worse results | Find out why (workload, tools, type of messages), then target it |

> **Exam trap.** When asked for the **best** evidence that awareness works, prefer a change in observed behavior linked to the objective of the program. Completion rates, satisfaction surveys and the number of sessions describe effort.

<!-- section: culture-reporting | objectives: 3.3.3 -->
## A culture where mistakes are reported early

Culture is what people consider normal when nobody is checking. Its most useful product for a security manager is **speed**: an employee who says "I clicked and I entered my password" within five minutes changes the outcome of the incident.

People speak up when four conditions hold:

- **It is safe.** An honest mistake brings help, not humiliation. NCSC's culture principles call this psychological safety.
- **It is easy.** One known channel, a button or a number, that works even if the person's computer does not.
- **It is useful.** The reporter gets thanks and a result.
- **Leaders do it too.** A director who tells their own mistake teaches more than a poster.

Fair treatment does not mean absence of rules. Distinguish between:

| Case | Response |
| --- | --- |
| Honest error, reported | Thank, support, correct the cause |
| Workaround because the rule prevents the work | Correct the rule or the tool with the people concerned, then explain it |
| Reckless and repeated disregard of a known rule | Management and human resources apply the disciplinary process |
| Deliberate harm | Investigation led with human resources and legal, evidence preserved |

> **Exam trap.** A stem may describe an employee who reported their own mistake and a manager who wants a sanction "as an example". The sanction buys silence for the next incident. Handle the incident, thank the person and treat the cause. The security manager does not impose sanctions in any case.

<!-- section: insider-risk | objectives: 3.3.3 -->
## Reducing insider risk with proportionate measures

An insider is anyone with legitimate access: employee, contractor, partner or supplier staff. Most of the harm is accidental. Malicious acts are rarer but can be severe, because the person already has access and knows what is valuable. A third case mixes the two: an outsider who uses stolen credentials looks like an insider.

An insider program is **shared**. Human resources, legal, privacy, physical security, line management and security each hold a part of the picture, and none should act alone.

| Moment | Proportionate measures |
| --- | --- |
| Before hiring or engagement | Checks suited to the sensitivity of the role and allowed by local law; confidentiality terms |
| During | Least privilege, segregation of duties, mandatory leave or rotation in sensitive functions, monitoring focused on critical assets and privileged users, support for people in difficulty |
| Change of role | Remove rights that are no longer needed |
| Departure | Coordinated date and time, access removed, equipment returned, reminder of continuing obligations. Closer review of recent activity where the risk justifies it |

**Monitoring** is where proportion matters most. It must be lawful, limited to a stated purpose, known to staff, and subject to rules on who sees the results. The strictest measures go to the most critical assets and to high-risk access, not to everyone. Blanket or secret surveillance can break the law and weakens the trust on which reporting depends. Before extending it, involve legal, privacy and human resources.

| Situation | Best first step |
| --- | --- |
| Monitoring suggests that an employee is copying customer files before leaving | Inform human resources and legal and follow the agreed procedure, preserving evidence. Do not confront the person alone |
| An administrator is about to be dismissed | Agree with human resources on the moment of the announcement, so that access ends at the same time |
| Management asks for full recording of all staff screens | Assess the risk, legality and proportion with legal and privacy, then propose targeted measures |
| Several staff send work files to personal mailboxes | Find the business need first. A safe way to work remotely may remove most cases |

> **Exam tip.** In a personnel case, the best answer usually keeps four things together: human resources and legal involved, evidence preserved, access adjusted to the risk, confidentiality respected.

<!-- section: key-points -->
## Key points

- Start from risks and learning gaps, divide by audience and role, and record the starting point before launching.
- Contractors and leaders are part of the audience. Leaders' own behavior sets the norm.
- Completion shows compliance. Reporting rate, time to report and fewer targeted incidents show effect.
- Read a rise in reports with care: it often means that the culture improves.
- Phishing simulations are for learning: prepared with human resources and legal, announced, never punitive.
- Honest mistakes are met with help, and workarounds are a sign that a rule or a tool needs repair.
- Insider risk is handled with human resources and legal, by lawful measures focused on critical assets and high-risk access.
- Sources to go further: [NIST SP 800-50 Rev. 1](https://csrc.nist.gov/pubs/sp/800/50/r1/final), [NCSC cyber security culture principles](https://www.ncsc.gov.uk/collection/cyber-security-culture-principles), [NCSC on phishing](https://www.ncsc.gov.uk/guidance/phishing), [NCSC on malicious insiders](https://www.ncsc.gov.uk/guidance/reducing-data-exfiltration-by-malicious-insiders).
