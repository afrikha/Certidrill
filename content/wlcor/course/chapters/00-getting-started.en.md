WLCOR is the core exam of CCNP Wireless. It assumes that you know Wi-Fi and networking at CCNA level, and it checks that you can calculate a radio link, bring access points online, connect clients safely, find why a connection fails and read a short script. Two platforms share the exam: the Catalyst 9800 controller with IOS XE, and the Meraki dashboard. This chapter explains the format, how to read stems and exhibits, the answers that the exam sets against each other, the current product names and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Operating Cisco Wireless Core Technologies v1.0 (350-101 WLCOR) |
| Version | v1.0 since March 19, 2026, the only version; no later one announced in December 2026 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 95 to 105 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, usually online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$400 or Cisco Learning Credits; English and Japanese (Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Wireless Core; the core exam of CCNP Wireless (with 300-110 WLSD or 300-120 WLSI) and of CCIE Wireless (with the practical exam) |

The seven sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 RF Fundamentals | 15 % | 11 to 15 |
| 2.0 802.11 Technology Fundamentals | 10 % | 21 to 24 |
| 3.0 Wireless Network Implementation | 10 % | 31 to 33 |
| 4.0 Wireless Network Operation | 20 % | 41 to 48 |
| 5.0 Client Connectivity Configuration | 20 % | 51 to 56 |
| 6.0 Wireless Monitoring and Management | 15 % | 61 to 65 |
| 7.0 Automation and AI | 10 % | 71 to 74 |

These weights come from the official PDF of the exam topics. The Learning Network page prints 10 % for section 1.0, but its total is then 95 %: trust the PDF.

Certidrill questions come in four types:

- one answer among four;
- several answers: "(Choose two.)" with five options, "(Choose three.)" with six;
- matching by drag and drop: items onto categories or definitions;
- ordering: configuration or process steps in sequence.

Every type is scored all or nothing, because Cisco publishes no partial credit. Cisco's performance-based items become exhibits here: a configuration, a `show` output, a join log, a table of measured levels, a JSON answer or a short Python script, then the question.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic announces the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1–1.4, 2.1–2.3, 3.1, 5.4, 6.4, 7.2, 7.4–7.6 | A situation, a requirement or a few values | The phenomenon, the result of the calculation, the component, the trade-off |
| Implement, Configure | 3.2, 3.3, 4.1–4.5, 5.1–5.3, 5.5, 6.2 | A requirement, often a partial configuration | The missing setting, the right profile, the order of the steps |
| Manage, Troubleshoot | 6.1, 6.3 | A symptom and an output | The cause, the next check or the fix |
| Interpret | 7.1, 7.3 | A script, a request or an API answer | What the code does, which value results |

Read an exhibit in this order:

1. Read the question first. Does it want a cause, a setting, a value or a step?
2. Find the platform. The same need has different answers on a Catalyst 9800 and on the Meraki dashboard.
3. Note the hard facts: band, channel width, security type, access point (AP) mode, switching mode, what works and what fails.
4. Look for the value that contradicts the requirement.
5. Remove the options that are real features, but of the other platform, the other band or another stage of the connection.

A short example. Users complain about voice calls in one corridor. The survey gives these values:

```text
Location   RSSI       Noise floor
Office     -66 dBm    -93 dBm
Corridor   -62 dBm    -78 dBm
```

The corridor has the stronger signal, so an option such as "raise the transmit power because the signal is weak" sounds natural and is wrong. The signal-to-noise ratio (SNR) is the difference between the two columns: 27 dB in the office, only 16 dB in the corridor. The noise is the problem. Most RF questions work like this one: every number that you need is in the stem, and one short subtraction decides.

> **Exam trap.** Units decide RF questions. A level is in dBm, a gain or a loss is in dB, an antenna gain is in dBi. An option that gives the right number with the wrong unit is wrong.

> **Exam tip.** A power limit depends on the country, the band and the class of access point. If a stem gives all three, it wants you to use them. Never apply a limit from memory to another country.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| +3 dB | Double the distance | +3 dB doubles the power; in free space, doubling the distance costs 6 dB |
| RSSI | SNR | RSSI is the level of the received signal in dBm; SNR is its distance above the noise, in dB |
| Co-channel interference | Adjacent-channel interference | Devices on the same channel wait for each other; overlapping channels corrupt each other's frames |
| WLAN profile | Policy profile | On the 9800, the first holds the SSID and its security; the second holds what happens to the client's traffic, such as its VLAN |
| Policy tag | Site tag and RF tag | The policy tag joins WLAN and policy profiles; the site tag carries the AP join and flex profiles; the RF tag carries the RF profiles |
| AP mode | Management mode | Local, FlexConnect, monitor, sniffer or bridge; against managed by a controller or by the Meraki cloud |
| CAPWAP control (UDP 5246) | CAPWAP data (UDP 5247) | Control is protected by DTLS; data isn't encrypted by default |
| WPA3-Personal (SAE) | Enhanced Open (OWE) | SAE proves that both sides know the password; OWE encrypts but authenticates nobody |
| 802.11k | 802.11v and 802.11r | k gives a list of neighbors; v suggests a better AP; r shortens the key exchange |
| Local web authentication | Central web authentication | The controller handles the login; or a server such as Cisco ISE does |
| Association | 4-way handshake | Association comes first; the handshake then creates the encryption keys |
| Radioactive trace | Packet capture | Logs of what the controller did for one client; against the frames and packets themselves |
| NETCONF | RESTCONF | RPCs in XML over SSH; HTTP methods over HTTPS with JSON or XML; both use YANG models |

Two rules about 6 GHz return in several domains. First, WPA2 isn't allowed there: a WLAN needs WPA3 or OWE, with protected management frames. Second, only Wi-Fi 6E and Wi-Fi 7 devices have a radio for this band: a Wi-Fi 6 phone never sees a network that exists only in 6 GHz.

> **Exam trap.** An option can describe a real feature correctly and still be the wrong answer, because it acts at another stage. A client that fails before association has no problem with its IP address, and a client that waits for DHCP on a WPA3 WLAN has already finished its 4-way handshake.

<!-- section: product-names -->
## Product names in December 2026

The exam and Certidrill use the current names. Older books and videos use names that are now history:

| Older name or product | Today |
| --- | --- |
| Cisco DNA Center | Cisco Catalyst Center |
| Cisco DNA Spaces | Cisco Spaces |
| AutoRF on the Meraki dashboard | Radio Resource Management (RRM) |
| AireOS controllers | Last support on January 31, 2027; the Catalyst 9800 family with IOS XE is the current controller |
| Embedded controller on access points | No longer sold; the controller runs on an appliance, in a virtual machine or on a switch in a fabric |
| Prime Infrastructure | No longer sold; Catalyst Center or the Meraki dashboard |
| Meraki Systems Manager | No longer sold; "mobile device management" is a function, provided by other products |

Commands in this course follow IOS XE 17.18. The hardware model, the licence and the price never decide a question.

FlexConnect design, quality of service, multicast and location have their own exam, 300-120 WLSI. Here, know what a FlexConnect access point is and how it treats traffic, not how to design a hundred branches with it.

<!-- section: study-plan -->
## A study plan that works

1. Start with module 1 and do every calculation by hand. The tables of chapter 12 become reflexes in a few days, and they return in the chapters on limits, channel width and troubleshooting.
2. Learn the connection of one client as a story: scan, authentication (SAE takes place here), association, 802.1X if the WLAN uses it, 4-way handshake, IP address, traffic. Chapter 24 gives the frames, chapters 51 to 53 the identity, chapter 64 the failures.
3. Draw the 9800 configuration model from memory: which profile goes in which tag, and which tag goes on the access point. Half of section 4.0 becomes easier.
4. Practise on two platforms. A virtual Catalyst 9800-CL lets you create WLANs, profiles and tags and read `show` outputs. For the dashboard, read the Meraki documentation next to chapters 42, 45 and 46.
5. Spend 40 % of your time on sections 4.0 and 5.0: together, they are 40 % of the exam.
6. For automation, read Python scripts and JSON answers until you can say what a short script prints without running it.
7. After each module, take a mock exam. For every question, even a correct one, say why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes, on questions that you haven't seen before.

Watch the clock. With about 100 questions in 120 minutes, you have a little more than one minute for each. Short "Describe" questions pay for the long exhibits: answer them quickly, and keep the time for outputs and calculations.

> **Exam tip.** Write the reference values of chapter 12 as soon as the exam starts, if you are given something to write on: 0 dBm is 1 mW, 10 dBm is 10 mW, 20 dBm is 100 mW, 30 dBm is 1 W, then 3 dB up or down for a factor of two.

<!-- section: key-points -->
## Key points

- 350-101 WLCOR v1.0: 120 minutes, pass or fail, no published question count or passing score.
- Sections 4.0 and 5.0 weigh 20 % each, 1.0 and 6.0 weigh 15 %, the three others 10 %.
- Always identify the platform first: Catalyst 9800 with IOS XE, or the Meraki dashboard.
- In an exhibit, look for the value that contradicts the requirement; in a calculation, check the unit.
- A strong signal with a high noise floor is still a bad link.
- 6 GHz means WPA3 or OWE, protected management frames, and Wi-Fi 6E or Wi-Fi 7 clients.
- Retired products and old names are never the point of a question.
