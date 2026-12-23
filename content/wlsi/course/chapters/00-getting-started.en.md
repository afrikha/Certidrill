WLSI is the implementation concentration exam of CCNP Wireless. It assumes that you can already bring a controller, access points and WLANs into service, and asks you to go further: branches behind a WAN link, voice and video, multicast, location, guests, monitoring and hardening. This chapter explains the format, how to read a question, the answers that the exam sets against each other, the current product names, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Wireless Advanced Solutions v1.2 (300-120 WLSI) |
| Version | v1.2, live since March 19, 2026. No later version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Result | Pass or fail, usually available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price | US$300 or Cisco Learning Credits |
| Languages | English and Japanese. This course is in English |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Wireless Advanced Solutions. With the core exam 350-101 WLCOR, it also earns CCNP Wireless |

One Cisco page, the page of the exam itself, shows 120 minutes and US$400. Those are the values of the core exam. The exam topics document, the certification page and the Cisco Learning Network give 90 minutes. Check the duration and the price when you book.

The eight sections of the exam topics:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 FlexConnect | 15 % | 11 to 15 |
| 2.0 QoS on a Wireless Network | 10 % | 21 to 23 |
| 3.0 Multicast | 10 % | 31 to 33 |
| 4.0 Location Services | 10 % | 41 to 43 |
| 5.0 Advanced Location Services | 10 % | 51 to 55 |
| 6.0 Security for Wireless Client Connectivity | 20 % | 61 to 66 |
| 7.0 Monitoring | 15 % | 71 to 75 |
| 8.0 Device Hardening | 10 % | 81 to 83 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Every type is scored all or nothing. Cisco also uses performance-based items. Here, their substance becomes an exhibit: a configuration, a `show` output, RADIUS attributes, a mapping table, client events or report data.

> **Exam tip.** This course assumes WLCOR knowledge: RF, tags and profiles, how an access point joins, WPA2 and WPA3, roaming. A chapter recalls a rule in one line, then goes from the requirement to the configuration, the check and the failure.

<!-- section: reading-questions -->
## Reading an implementation question

Most topics of this exam start with "Implement" or "Deploy". A question gives you a requirement and part of a configuration, or a configuration that doesn't do what was expected.

| The question asks | What it gives you | What the right answer must do |
| --- | --- | --- |
| "Which setting meets the requirement?" | A need, often with a constraint | Meet the need **and** the constraint |
| "What is missing?" | A configuration that looks complete | Add the one object or link that nothing else supplies |
| "What is the cause?" | A symptom and an output | Explain what fails and what still works |
| "What happens when...?" | A design and an event, such as a WAN failure | Follow from the design, not from what you would prefer |
| "Put the steps in order" | A procedure | Respect dependencies |

Before you read the options, find three facts. In a wireless question, they often decide everything:

1. **The access point mode**: local mode, FlexConnect or fabric.
2. **The switching mode** of the WLAN: central or local.
3. **The authentication**: open, pre-shared key, 802.1X or web, and where it happens.

Here is the method on a small case. A shop has FlexConnect access points. The WAN link fails. Employees who were already connected keep working, but a laptop that arrives later can't connect. One option says that the VLAN is missing from the trunk; another says that the WLAN uses 802.1X and the access point can't reach a RADIUS server. The connected employees prove that the VLAN and the trunk work, so the first option falls. Only *new* clients fail, and new clients need authentication. The second option explains both facts.

> **Exam trap.** A true sentence can be a wrong answer. "The access point trusts DSCP" is correct on a Catalyst 9800, but it doesn't answer a question about a VLAN that ISE returns. Check that the option explains *this* symptom.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | What separates them | Chapter |
| --- | --- | --- | --- |
| Local mode | Local switching | All client traffic goes to the controller; client traffic enters the wired network at the access point | 11 |
| Central authentication | Central switching | Who checks the client; where its data goes. They are separate choices | 11 |
| Split tunneling | VLAN-based central switching | An ACL chooses for each destination; the VLAN returned by RADIUS chooses for the whole client | 13, 15 |
| `permit` in a split tunnel ACL | `permit` in a redirect ACL | Switched locally; redirected to the portal | 13, 62 |
| Metal QoS profile | Custom QoS policy | A ceiling on DSCP; a policy that you write, and the choice for local switching | 21, 22 |
| Multicast over multicast | Media Stream | How the controller reaches access points; how an access point converts the stream to unicast on the air | 31, 32 |
| mDNS bridging | mDNS gateway | Packets stay in their VLAN; the controller learns services and answers | 33 |
| Presence | X/Y location | The device is at the site; the device is at a point on a map | 53, 51 |
| VIP-paired connectors | Active-active connectors | One virtual address, same VLAN; two addresses | 54 |
| CWA | LWA | ISE hosts the portal and sends the redirection; the controller handles the login | 62, 63 |
| Rogue on wire | Honeypot | An unknown access point on your wired network; one that announces your SSID | 72 |
| "Interferer" in the rogue application | RF interferer | A rogue access point with a strong signal; a source of energy such as a microwave oven | 72, 73 |
| Radioactive trace | ISE live logs | What the controller did with the client; why ISE accepted or refused it | 74, 75 |
| Client 802.1X | Access point 802.1X | The client proves itself on the WLAN; the access point proves itself to the switch | 65, 82 |

Three habits help with this table:

- **Name the place.** Client, access point, switch, controller, ISE and cloud each do one part of the work.
- **Name the direction.** For QoS, upstream is from the client to the network, and downstream is the reverse.
- **Name the missing half.** Many features need two settings: a global one and one on the WLAN, or an ACL in the flex profile and the same ACL in the policy profile.

> **Exam trap.** "Allowed" and "permitted" don't mean the same thing in every ACL. Before you read the entries, ask what the ACL does: filter, choose a path, or choose what is redirected.

<!-- section: product-names -->
## Product names and versions

The course is written for Catalyst 9800 controllers with IOS XE 17.18, Catalyst Center 3.3, ISE 3.x, Cisco Spaces with Connector 3, and CMX 11.1. The exam topics name no release.

| You may read | Current situation |
| --- | --- |
| FlexConnect group (topic 1.2.a) | A site tag with its flex profile |
| Smart AP image upgrade (topic 1.2.d) | Efficient image upgrade |
| Multicast Direct (topic 3.5) | Media Stream |
| DNA Center, DNA Spaces | Cisco Catalyst Center, Cisco Spaces |
| Right Now, Behavior Metrics (Cisco Spaces) | Live Occupancy, Visitor Trends |
| CMX | Current, with Detect and Locate and Analytics. Its Connect and Presence functions are retired: portals and presence are Cisco Spaces subjects |
| WLC | A Catalyst 9800. AireOS controllers reach their last day of support on January 31, 2027 |
| 300-430 ENWLSI | The former exam, retired on March 18, 2026 |

Much material on the Internet still describes AireOS. The principles are often the same, but the commands and the screens are not. If a command starts with `config`, as in `config wlan`, it belongs to AireOS.

Out of scope: licenses, prices, lists of hardware models, Prime Infrastructure and the Mobility Services Engine. Controller high availability, RRM and WPA3 in depth belong to WLCOR; the administration of ISE belongs to SISE.

> **Exam trap.** A FlexConnect question may still say "FlexConnect group". On a Catalyst 9800, look for the site tag. No separate group object exists.

<!-- section: study-plan -->
## A study plan that works

1. Start with chapter 11. Switching and authentication modes come back in QoS, multicast, guest access and client security.
2. Read sections 1.0 and 6.0 first: together they are 35 % of the exam. Then read 7.0, which uses the vocabulary of both.
3. For every feature, draw the path of a frame and mark the device that acts: client, access point, switch, controller or server.
4. Keep one page with two columns, "works with central switching" and "works with local switching". Fill it chapter after chapter. Many wrong options are the right answer for the other column.
5. Practice on a 9800-CL virtual controller and one access point if you can. Make one error at a time: a wrong native VLAN, the default site tag, an ACL with the wrong name. Read the output before you repair it.
6. For products that you can't install, such as Cisco Spaces or Catalyst Center, learn what each one receives, computes and shows. The course gives screens in words.
7. After each module, take a mock exam. For every question, including the ones you got right, name the fact that eliminates each wrong option.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.

In the exam, 90 minutes for about 60 questions leaves a minute and a half for each. Answer short questions quickly to keep time for long exhibits. If two options remain, go back to the three facts: access point mode, switching, authentication.
