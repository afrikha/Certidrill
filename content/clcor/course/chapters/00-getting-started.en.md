CLCOR is the core exam of CCNP Collaboration: voice, video, meetings and messaging on Cisco products. It assumes that you know networking at CCNA level, and nothing in the course assumes that you have ever configured a phone system. Half of the work is a new vocabulary, the other half is a small set of decisions that return in every domain. This chapter explains the format, how to read stems and exhibits, the answers that the exam sets against each other, the current product names and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Operating Cisco Collaboration Core Technologies v2.0 (350-801 CLCOR) |
| Version | v2.0 since February 3, 2026, the only version; no later one announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, usually online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$400 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Collaboration Core; the core exam of CCNP Collaboration (with one concentration exam) and the qualifying exam of CCIE Collaboration |

The six sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Infrastructure and Design | 15 % | 11 to 18 |
| 2.0 Protocols and Endpoints | 10 % | 21 to 26 |
| 3.0 On-Premises Call Control | 30 % | 31 to 39, then 310 |
| 4.0 Voice Gateways and Session Border Controllers | 10 % | 41 to 44 |
| 5.0 Cloud and Hybrid Services | 25 % | 51 to 59 |
| 6.0 Media and QoS | 10 % | 61 to 63 |

In version 2.0, the cloud became a section of its own. Cisco also writes four exclusions in the topics: SRST, Skinny phones, Jabber and H.323. Books and videos made for version 1.x still spend many pages on them.

Certidrill questions come in four types:

- one answer among four;
- several answers: "(Choose two.)" with five options, "(Choose three.)" with six;
- matching by drag and drop: items onto categories or definitions;
- ordering: configuration or process steps in sequence.

Every type is scored all or nothing, because Cisco publishes no partial credit. Cisco's performance-based items become exhibits here: a SIP message, a router configuration, a table of patterns, a phone status, a list of quality figures or an API exchange, then the question.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic announces the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1–1.3, 3.1, 3.5, 4.3, 5.1, 5.2, 5.7, 5.9, 5.10, 6.2, 6.3 | A company, a requirement, sometimes a calculation | The product, the design choice, the role or the result |
| Deploy, Implement, Configure | 2.1, 3.2, 3.3, 3.6, 3.7, 4.1, 5.3–5.6, 5.8, 6.4 | A requirement, often a partial configuration | The missing object or setting, or the order of the steps |
| Troubleshoot | 1.4, 1.5, 2.2, 2.3, 3.4, 4.2, 6.1 | A symptom and an output | The cause, the next check or the fix |

Read an exhibit in this order:

1. Read the question first. Does it want a cause, a setting, a value or a step?
2. Find the world. On-premises means Cisco Unified Communications Manager (Unified CM), Unity Connection and IOS XE routers. Cloud means Webex Calling and its administration portal, Control Hub. The same need has another answer in each.
3. Say which part of the call fails: registration of the phone, dialing, call setup, sound, or a feature in the middle of the call.
4. Look for the value that contradicts the requirement.
5. Remove the options that are real features, but of the other world or of another part of the call.

A short example. A lobby phone is registered to Unified CM and calls its colleagues normally. When a visitor dials 9 1 555 0142, the call fails. The administrator collects this:

```text
Pattern       Partition     Sends the call to
2XXX          PT-Internal   phones 2000 to 2999
9.1555XXXX    PT-Outside    route list RL-Telco

Calling search space of the phone and of its line: PT-Internal
Trunk to the telephone company: in service
```

You will learn these words in chapter 32, but the logic is already visible. A pattern belongs to a partition, and a phone sees only the partitions of its calling search space. The dialed digits match the second pattern, and the lobby phone isn't allowed to see it. An option such as "restart the trunk" names a real action, but the exhibit says that the trunk works. The answer is in the list of partitions.

> **Exam trap.** An option can describe a real feature correctly and still be wrong, because it acts at another stage. A call that is refused during dialing has no codec problem, and a call that connects without sound was routed correctly.

> **Exam tip.** In a calculation of bandwidth, traffic or cluster size, every figure that you need is in the stem or the exhibit. If you feel that you must remember a capacity limit, read the exhibit again.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

Read this table once now, then come back after each module: a line that you can explain with an example is a line that you know.

| Don't confuse | With | Difference | Chapter |
| --- | --- | --- | --- |
| Signaling | Media | Signaling sets up and ends the call; media is the sound and the picture. They can take different paths | 11 |
| CUBE | Expressway | CUBE connects SIP trunks, typically to a telephone company; Expressway lets users and partners in from the internet | 14 |
| Region | Location | A region limits the bit rate of one call; a location limits the total of all calls on a link | 12 |
| High availability | Disaster recovery | Another node takes over at once; or a backup rebuilds what was lost | 13 |
| Encrypted signaling | Encrypted media | TLS protects the SIP messages; SRTP protects the sound | 15 |
| SAML single sign-on | OAuth | SAML tells an application who logged in; an OAuth token says what a client may access | 17 |
| Early offer | Delayed offer | The media description is in the first SIP request; or the other side offers first | 24 |
| Partition | Calling search space | A partition is where a number is placed; a calling search space lists the partitions that a caller can reach | 32 |
| Route list | Route group | An ordered list of route groups; a route group holds gateways and trunks | 33 |
| Translation pattern | Transformation pattern | The first changes the number and routes the call again; the second only changes the number | 34 |
| Forced authorization code | Client matter code | The first checks an authorization level; the second records who will be billed | 35 |
| LDAP synchronization | LDAP authentication | The first imports the users; the second checks their password against the directory | 310 |
| Inbound dial peer | Outbound dial peer | A router matches both for one call: one for the leg that arrives, one for the leg that leaves | 41 |
| Transcoder | Media termination point | The first joins two different codecs; the second serves needs such as a mismatch of keypad-tone methods | 44 |
| Location | Dial plan | On Webex Calling, a location is a site with its numbers; a dial plan routes calls toward the premises | 52, 53 |
| Integration | Bot | On the Webex APIs, an integration acts for a user; a bot has its own identity | 57 |
| Loss | Jitter | Packets that never arrive; packets that arrive with an irregular delay | 61 |

> **Exam trap.** "Location" exists in both worlds with two meanings. On Unified CM it is a tool that counts bandwidth. On Webex Calling it is a site. The stem names the world: check it before you answer.

<!-- section: product-names -->
## Product names in December 2026

The exam and Certidrill use the current names. Older material uses names that are now history:

| Older name or product | Today |
| --- | --- |
| CallManager, CUCM | Cisco Unified Communications Manager, release 15, written Unified CM here; Cisco pages and commands still use the older words |
| Webex Teams | Webex App |
| Hybrid Call Service | Retired; Hybrid Calling for Webex Devices is what remains of it |
| Prime Collaboration Provisioning and Assurance | Retired |
| Prime Collaboration Deployment | Still current: a tool for upgrades and migrations of clusters |
| RFC 2833 (keypad tones in RTP) | RFC 4733; many screens still print 2833 |
| H.323 on CUBE | No longer supported by current IOS XE releases; SIP only |
| Cloud Connected UC (exam topics) | Webex documentation writes Cloud-Connected UC: the same service |

The versions behind this course are Unified CM 15, Unity Connection 15, Expressway X15 and the current IOS XE 17 releases. The phone model, the licence, the price and the menu path never decide a question.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapter 11 and don't leave it until you can explain call control, trunk, gateway, signaling and media to a colleague. Every other chapter uses these words without defining them again.
2. Learn one call as a story: the phone finds its server and registers, a user dials, call control decides, SIP rings the other side, RTP carries the voice, somebody hangs up. Chapters 21 to 26 give the messages, chapter 31 the decision, chapter 61 the sound.
3. Spend more than half of your time on sections 3.0 and 5.0: together, they are 55 % of the exam. For the on-premises dial plan, draw tables of patterns, partitions and calling search spaces on paper, and route calls by hand.
4. Keep two columns in your notes, on-premises and cloud. For each need, such as blocking international calls or adding a phone, write the object used in each world.
5. Practise what you can. A lab with Unified CM or a Webex test organization is ideal. Without one, read real SIP messages and router configurations line by line until each line has a meaning.
6. Do the calculations of chapter 12 by hand once. After that, they are easy points.
7. After each module, take a mock exam. For every question, even a correct one, say why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes, on questions that you haven't seen before.

Watch the clock. With about 100 questions in 120 minutes, you have a little more than one minute for each. Short "Describe" questions pay for the long exhibits: answer them quickly, and keep the time for the SIP messages and the tables of patterns.

> **Exam tip.** If your background is networking, begin each troubleshooting question with the services that you already know. A wrong clock, a missing DNS record or a wrong DHCP option explains many failures that look like telephony. Chapter 18 lists what a phone and a cluster ask of each service.

<!-- section: key-points -->
## Key points

- 350-801 CLCOR v2.0: 120 minutes, English only, pass or fail, no published question count or passing score.
- On-Premises Call Control weighs 30 %, Cloud and Hybrid Services 25 %; the four others share 45 %.
- SRST, Skinny, Jabber and H.323 are outside the exam.
- First identify the world, Unified CM or Webex Calling, then the part of the call that fails.
- In an exhibit, look for the value that contradicts the requirement; in a calculation, use only the figures given.
- Many wrong options are real features that act at another stage of the call.
- Start with the vocabulary of chapter 11: all the other chapters depend on it.
