WLSD is the design concentration exam of CCNP Wireless. It rarely asks how to configure a feature. It describes a building, its users and its limits, then asks which choice meets every requirement, which information is missing, or what a survey result means. This chapter explains the format, the design method used in the whole course, how to read a question, the answers that the exam sets against each other, the current product names, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing Cisco Wireless Networks v1.2 (300-110 WLSD) |
| Version | v1.2, live since March 19, 2026. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, usually available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price | US$300 or Cisco Learning Credits |
| Languages | English and Japanese. This course is in English |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Wireless Design. With the core exam 350-101 WLCOR, it also earns CCNP Wireless |

The page of the exam on Cisco's site shows 120 minutes and US$400. Those are the values of the core exam. The exam topics document, the certification page and the Cisco Learning Network give 90 minutes. Check when you book.

The four sections of the exam topics:

| Section | Weight | Course chapters | What it decides |
| --- | --- | --- | --- |
| 1.0 Wireless Site Survey | 25 % | 11 to 18 | What the site needs, and whether the design gives it |
| 2.0 Wired and Wireless Infrastructure | 30 % | 21 to 29, 210 | Power, cables, licences, radio settings, special networks |
| 3.0 Mobility | 25 % | 31 to 37 | What happens when a client moves |
| 4.0 WLAN High Availability | 20 % | 41 to 45 | What happens when a device fails |

Mobility has only four topics for 25 % of the exam. Each one therefore weighs more than a topic of another section.

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering. Every type is scored all or nothing. Cisco also uses performance-based items. Here, their substance becomes an exhibit: a list of requirements, survey measurements, a link budget, a power budget, or a design to review.

> **Exam tip.** This course assumes WLCOR knowledge: RF, antennas, tags and profiles, how an access point joins, roaming, RRM basics. A chapter recalls a rule in one line, then goes to the choice.

<!-- section: design-method -->
## The design method: four steps

Every chapter uses the same four steps. Learn them once, and apply them to every question.

| Step | Question to ask | Example |
| --- | --- | --- |
| 1. Requirements | What must work, where, for whom, how well? | Voice calls everywhere, also in the stairs |
| 2. Constraints | What can't be changed? | Ceiling at 12 m, switches with 30 W ports, scanners without WPA3 |
| 3. Choice | Which design meets all of them? | Antenna, number of access points, band, controller model |
| 4. Validation | Which measurement proves it? | Signal at the edge, SNR, channel utilization, a real call while walking |

A **requirement** comes from the business. "Nurses must not lose a call when they walk" is a requirement. A **constraint** comes from the site, the devices, the regulator or the existing network. It limits the choices, whatever the customer wishes.

The surveys have their place in this order:

1. **Layer 1 survey** (chapter 15): find interference that isn't Wi-Fi, before the design.
2. **Predictive survey** (chapter 16): model the floor in a tool, with its walls and antennas.
3. **Pre-deployment survey** (chapter 17): place an access point on site and measure, to correct the model.
4. **Post-deployment survey** (chapter 18): measure the installed network, and compare it with the requirements.

A small case shows the method. A company moves its call center to a floor with a ceiling at 3 m. The customer says: "We want good Wi-Fi for 120 agents." Nothing can be drawn yet. How many devices does an agent use at the same time? Do they make calls on Wi-Fi? On which device, in which bands, with which security? Do they walk while they talk? The answers are:

```text
Requirement   120 laptops, voice and web; no calls while walking
Requirement   -67 dBm and 25 dB of SNR at every desk
Constraint    Laptops: 5 GHz only, two spatial streams, WPA2 and WPA3
Constraint    Access switches: 30 W per port, 1 Gb/s
Validation    Signal, SNR and channel utilization, with the agents present
```

Now each proposal can be tested. A design that counts on 6 GHz fails, because the laptops have no 6 GHz radio. A design with one access point in the middle may reach every desk, yet it puts 120 talking agents in one cell. A validation on an empty floor proves the signal, not the channel utilization.

> **Exam trap.** A design can be technically excellent and still wrong. If one option breaks one stated constraint, it falls, even when it is the fastest, the newest or the most redundant.

<!-- section: reading-questions -->
## Reading a design question

Underline the requirements and the constraints before you read the options. Then test each option against all of them, one after another.

| The question asks | What it gives you | What the right answer must do |
| --- | --- | --- |
| "Which design meets the requirements?" | A site, needs, limits | Break none of them |
| "What information is missing?" | A design that somebody wants to start | Name the fact that could change the choice |
| "What is the flaw in this design?" | A finished plan | Point to the requirement that it breaks |
| "What does the survey show?" | Measurements | Explain all of the values, not only the worst one |
| "How many?" | Clients, watts, decibels, capacities | Compute, then round in the safe direction |
| "Put the steps in order" | A method | Respect dependencies: no validation before installation |

Three habits help with numbers:

- **Take the values from the text.** The consumption of an access point, the loss of a wall and the threshold of a phone change with the model. A question gives them. Use the given value, even if you remember another one.
- **Round up what you need, round down what you have.** If a calculation gives 9.2 radios, plan 10. If a switch can feed 12.7 access points, it feeds 12.
- **Keep the units apart.** dBm is a level, dB is a difference, dBi is the gain of an antenna.

Some thresholds depend on the kind of network. A target for **voice** isn't a universal target, and a rule for a **stadium** can be harmful in an office with few access points. Look for the word that names the network: data, voice, video, location, high density.

> **Exam trap.** A command output, a table of measurements or a heat map is evidence in this exam. The question isn't "what does this command do?" but "what does it tell you about the design?"

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | What separates them | Chapter |
| --- | --- | --- | --- |
| Coverage | Capacity | A usable signal everywhere; enough airtime for all the clients | 11, 28 |
| Associated clients | Active clients | Devices that need an address and a place on the radio; devices that send data now | 11 |
| Signal (RSSI) | SNR | How strong; how far above the noise | 18 |
| More transmit power | More antenna gain | Helps the client only; helps both directions, in one direction of space | 13 |
| Predictive survey | Validation | A model before installation; measurements after it | 16, 18 |
| Passive survey | Active survey | Listens only; associates and measures the traffic | 17 |
| Co-channel | Adjacent-channel interference | Same channel, cells take turns; overlapping channels, frames are damaged | 18 |
| Power of a port | Power budget of a switch | What one access point can receive; what all of them can receive together | 21 |
| Higher RX-SOP threshold | Higher transmit power | Smaller receive cell; louder access point | 25 |
| Mesh access point | Workgroup bridge | Extends the infrastructure; connects wired machines as a client | 29, 210 |
| Mobility list | Mobility group | Controllers that know each other; controllers that also share fast roaming | 31, 34 |
| Control path | Data path | Messages between controllers; client traffic between them | 35, 36 |
| SSO | N+1 | A synchronized pair in one place; a separate backup controller, with nothing synchronized | 42, 43 |
| Access point priority | Primary, secondary, tertiary | Who gets a place when the controller is full; where an access point goes first | 45 |

> **Exam trap.** "More" is seldom the answer. More power, more SSIDs, a wider channel and more access points on the same channel each solve one problem and create another. Ask what the extra costs in airtime, watts or interference.

<!-- section: product-names -->
## Product names and versions

The course is written for Catalyst 9800 controllers with IOS XE 17.18, Catalyst Center 3.3 and Cisco Spaces. The exam topics name no release.

| You may read | Current situation |
| --- | --- |
| RxSOP (topic 2.3.c) | Receive start of packet. The documentation writes RX-SOP |
| Embedded Wireless Controller, EWC (topic 4.2.c) | On access points: end of sale since November 29, 2024. Still supported on Catalyst 9000 switches in SD-Access. Learn the principle; don't choose it for a new site |
| DNA Center, DNA Spaces | Cisco Catalyst Center, Cisco Spaces |
| DNA licences | Cisco Networking Subscription, Essentials or Advantage (chapter 23) |
| WLC | A Catalyst 9800. AireOS support ends on January 31, 2027 |
| AP group, FlexConnect group | Policy, site and RF tags |
| Ekahau, Hamina, Chanalyzer (topic 1.7) | Third-party tools. Learn what each kind is for, not its menus |
| 300-425 ENWLSD | The former exam, retired on March 18, 2026 |

The 6 GHz band doesn't appear in the exam topics, but current access points have it. In a design, it is a constraint: the region, the place and the clients decide whether you can use it.

Out of scope: configuration steps, prices, part numbers, Prime Infrastructure, AirMagnet, and the menus of survey tools.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 13 first. They turn the words of a customer into requirements, and every later choice depends on them.
2. Do the calculations by hand: radios for a room, watts for a switch, decibels along a path, access points on a backup controller. Then change one value, and see whether the choice changes.
3. Walk through a building that you know. Note the ceiling height, the walls, the stairs, the machines and the places where people gather. Write ten requirements and constraints.
4. For each chapter, keep a page with three columns: "requirement", "choice", "what breaks it". The third column is where wrong options come from.
5. If you can, open a trial of a planning tool and draw one floor. Move a wall, change the antenna, and read the difference.
6. For mobility and availability, draw two controllers and a few access points. Follow a client that moves, then a controller that fails. Say what is kept and what is lost.
7. After each module, take a mock exam. For every question, name the requirement that each wrong option breaks.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.

In the exam, 90 minutes for about 60 questions leaves a minute and a half for each. Design cases are long: read the last sentence first, to know what is asked, then the case. If two options remain, go back to the list of constraints.
