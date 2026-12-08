The CCST IT Support exam checks that you can work as a first-line support technician: take a ticket, ask the right questions, follow a problem-solving method, find information on a Windows or macOS device, recognize ports, cables and components, help users reach network resources, spot threats and escalate what is not yours to fix. It asks for no server administration, no scripting and no network design. This chapter explains the format, the interpersonal skills the scenarios expect, how to read the questions, the answers the exam sets against each other, the names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Cisco Certified Support Technician (CCST) IT Support, exam 100-140 |
| Duration | 50 minutes |
| Questions | Not published by Cisco ("the number of questions on your exam may vary"); Certidrill mock exams have 40 to 50 |
| Formats | Not listed by Cisco, which mentions performance-based items; Certidrill renders them as exhibits |
| Result | Cisco publishes no passing score; Certidrill mock exams pass at 80 % |
| Delivery | Certiport |
| Languages | English, Arabic, Chinese, Spanish, French, Japanese, Portuguese |
| Price | US$125 |
| Prerequisites | None formal |
| Validity | 5 years for a certification earned on or after July 15, 2025 |

The exam topics (dated April 5, 2024) have six sections. Cisco publishes no weights: Certidrill weights its mock exams by the number of objectives in each section.

| Section | Certidrill weight | Course chapters |
| --- | --- | --- |
| 1. IT Support Job Tasks and Responsibilities | 15 % | 11 |
| 2. Hardware Issues | 20 % | 21 to 24 |
| 3. Connectivity and Resource Access Issues | 20 % | 31 to 33 |
| 4. Operating System and Application Issues | 30 % | 41 to 43 |
| 5. Common Threats and Preventions | 10 % | 51 |
| 6. Job Tools | 5 % | 61 |

Certidrill questions come in four types: one answer among four; two answers among five ("Choose two."); drag-and-drop matching (ports, cables, tools or threats onto categories); and ordering (problem-solving or procedure steps in sequence). Every question is scored all or nothing.

> **Exam tip.** Section 4 (Windows, macOS, mobile, cloud and applications) is the largest. Know where each setting lives on both Windows 11 and macOS, not just on the system you use every day.

<!-- section: interpersonal-skills -->
## Interpersonal skills in the scenarios

The exam topics list four interpersonal best practices that are "not specifically tested as discrete objectives", but "some scenarios on the test require understanding these best practices":

- professional communication with users;
- active listening;
- explaining technical concepts to a non-technical audience;
- vocabulary suited to the situation.

In practice, when two options both fix the problem, the one that respects the user wins:

| Situation | Best behaviour |
| --- | --- |
| The user is upset and talks fast | Let them finish, then restate the problem in your own words to confirm it |
| The user describes the symptom vaguely | Ask open questions first ("What happens when you…?"), then closed ones to confirm ("Does it happen on Wi-Fi too?") |
| The user does not know technical terms | Plain words and short steps ("the cable that goes into the wall"), never jargon or acronyms without explanation |
| You need to control the user's computer remotely | Ask permission first and tell the user what you are about to do |
| The fix will take longer than expected | Say so, give a realistic time and how you will follow up |
| The user caused the problem | Explain how to avoid it next time, without blame |
| The request is outside your role or rights | Explain that you are escalating it, to whom, and what happens next |

> **Exam trap.** The fastest technical answer is not always right. Taking over a session without asking, closing a ticket before the user confirms the fix, or answering with jargon are wrong even when the fix itself works.

<!-- section: reading-questions -->
## Reading a question

Most stems describe a short support situation (a user, a device, a symptom, a ticket) and ask for the next step, a tool or a cause. Turn the situation into a keyword:

| Words in the question | Think of |
| --- | --- |
| "What should the technician do first?" | Define the problem and gather information before changing anything |
| "The user forgot the password and calls the help desk" | Verify the caller's identity before any reset |
| "The task is outside the technician's permissions" | Escalate, do not work around it |
| "The fix worked" | Verify with the user, then document and close |
| "Address 169.254.x.x" | APIPA: no answer from DHCP |
| "Ping by IP address works, ping by name fails" | DNS |
| "Which app is using all the CPU right now?" | Task Manager (Windows), Activity Monitor (macOS) |
| "What happened before the crash last night?" | Event Viewer (Windows), Console (macOS) |
| "Exact processor, memory and OS version" | System Information, About This Mac |
| "Touching a memory module" | ESD wrist strap attached to the chassis |
| "Analog video connector" | VGA |
| "One cable for video and audio" | HDMI or DisplayPort |

> **Exam trap.** Absolute words ("always", "never", "only", "all") deserve a second look. A USB-C port does not always carry video, and a reboot does not always fix a problem.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| SLA response time | SLA resolution time | First contact with the user versus problem actually fixed |
| Impact | Urgency | How many people or how much business is affected versus how fast it must be fixed |
| Task Manager | Event Viewer | Live processes and performance versus history of logged events |
| Activity Monitor | Console | Live processes and resources versus log messages and reports |
| `ipconfig` | `ifconfig` | Windows command versus macOS (and older Linux) command |
| APIPA (169.254.x.x) | IPv6 link-local (fe80::) | IPv4 self-assigned when DHCP fails versus always present on IPv6, a problem only if no global address appears |
| DNS | DHCP | Resolves names to addresses versus hands out addresses |
| Security group | Distribution group | Grants permissions versus only an e-mail list |
| Remote Desktop | Remote Assistance, Quick Assist | Signs in to the computer as a user versus shares the session the user is already in |
| UTP | STP | Unshielded twisted pair versus shielded, for electrically noisy places |
| DVI-D | DVI-I | Digital only versus digital and analog |
| USB-C (connector) | Thunderbolt (interface) | A connector shape versus a capability that uses that shape |
| Predictive AI | Generative AI | Forecasts or classifies from data versus creates new text, images or code |

<!-- section: names-versions -->
## Names in December 2026

The exam topics were written in 2024. Certidrill teaches what they state and uses today's names:

| In the exam topics | What Certidrill uses | Note |
| --- | --- | --- |
| Entra ID | Microsoft Entra ID | Formerly Azure Active Directory (Azure AD) |
| Windows | Windows 11 | Windows 10 support ended on October 14, 2025 |
| System Settings (macOS) | System Settings | Formerly System Preferences |
| Cisco Webex | Webex | Same product |
| Webex Desk Pro screens | Cisco Desk Pro | Collaboration device with a touch screen |
| adgpupdate | `adgpupdate` | Delinea (formerly Centrify) agent command for Linux and UNIX; `gpupdate` is the Windows command |
| PC Anywhere | Quick Assist, Remote Desktop, Webex, TeamViewer, VNC | pcAnywhere is discontinued: never a correct answer |

A Certidrill question that depends on a version names it in the stem. Retired names are never a correct answer.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: chapter 11 (tickets and the problem-solving steps) gives the method that every scenario uses.
2. Practise on your own devices: open Task Manager, System Information and Event Viewer on Windows; Activity Monitor, About This Mac and Console on a Mac; run `ipconfig /all`, `ifconfig`, `ping`, `tracert` or `traceroute` and `nslookup`.
3. Look at the back of a desktop, a laptop and a monitor and name every port; learn the problem-solving steps in order.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 50 minutes on questions you haven't seen before.
