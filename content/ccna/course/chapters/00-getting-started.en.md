The CCNA checks that you can run a small enterprise network with your own hands: read an interface, a routing table or a `show` output and find the fault, pick the IOS XE command that fixes it, and do the arithmetic of IPv4 and IPv6 addressing without mistakes. Version 2.0 of the exam keeps routing and switching at its core, adds troubleshooting of clients and services, and a new section on AI and network operations. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Administering Cisco Solutions (200-301 CCNA) v2.0 |
| Dates | v2.0 from February 3, 2027; v1.1 can be taken until February 2, 2027 |
| Duration | 120 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 100 to 110 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300; English and Japanese (Certidrill: English only) |
| Validity | 3 years |
| Prerequisites | None |

The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Network Infrastructure and Connectivity | 25 % | 11 to 16 |
| 2.0 Switching and Network Access | 25 % | 21 to 24 |
| 3.0 IP Routing | 20 % | 31 to 34 |
| 4.0 Network Services and Security | 20 % | 41 to 46 |
| 5.0 AI, and Network Operations and Management | 10 % | 51 to 53 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items (simulations) are rendered as exhibits: a topology described in text, a configuration or a `show` output, then the question.

> **Exam tip.** v2.0 dropped several v1.1 topics: network component roles, topology architectures, TCP vs UDP, VRFs, wireless controller GUI configuration and AP modes, NTP, QoS, TFTP/FTP, SDN architecture, REST APIs and JSON. Older books and videos still teach them at length; Certidrill keeps them as background only.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | What the question gives you | What it asks |
| --- | --- | --- |
| Diagnose, Troubleshoot, Interpret, Validate | A symptom and an output (`show interfaces`, `show ip route`, `show ip ospf neighbor`, a log line) | The cause, the next hop, the fix |
| Configure | A requirement and often a partial configuration | The command, the keyword, the mode, or the order of the steps |
| Describe, Select, Use | A short situation | The concept, the right prompt, the right approach |

Read a troubleshooting exhibit in this order:

1. Read the question first: what exactly must you find (a cause, a command, a next hop)?
2. Note the hard facts of the stem: addresses and masks, interface names, VLANs, what works and what does not.
3. Scan the output for the field that contradicts the requirement: a status that is down, a mask that differs, a counter that grows, a missing keyword.
4. Eliminate options that are real commands but in the wrong mode, on the wrong device or on the wrong interface.

Prompts are part of the answer. `R1>` is user EXEC, `R1#` privileged EXEC, `R1(config)#` global configuration, `R1(config-if)#` interface, `R1(config-router)#` routing process, `R1(config-line)#` console or vty lines. A `show` command typed at `R1(config)#` needs `do`; `ip address` is accepted only in interface mode.

Some v2.0 stems show the recommendation of an **AI assistant** (a chatbot or an agent) and ask whether it is correct or what is wrong with it. Treat it like a colleague's proposal: check every command and value against the exhibit, and look for the one detail that would break the network or expose data.

> **Exam trap.** Subnetting and routing questions are decided by exact arithmetic. Compute the subnet of every address in the stem before reading the options: distractors are built from the most common slips (off-by-one broadcast, wrong block size, `/12` read as `/16`).

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Longest prefix match | Administrative distance | The router picks the most specific prefix first; AD only breaks ties between sources for the same prefix |
| Administrative distance | Metric | AD compares routing sources (static, OSPF...); metric compares routes from the same protocol |
| Duplex mismatch | Speed mismatch | Duplex: link up, slow, CRC and late collisions; speed: link down |
| Access port | Trunk port | One untagged VLAN versus several 802.1Q-tagged VLANs plus one native VLAN |
| LACP `active` | LACP `passive` | Passive on both ends never forms the channel; at least one end must be active |
| PortFast | BPDU guard | PortFast moves an edge port straight to forwarding; BPDU guard err-disables the port if a BPDU arrives |
| Root guard | Loop guard | Root guard blocks a port that receives a superior BPDU; loop guard blocks a port that stops receiving BPDUs |
| HSRP | VRRP | Cisco protocol, preemption off by default; IETF standard, preemption on by default |
| Static NAT | PAT (`overload`) | One-to-one mapping versus many inside hosts sharing one address with different ports |
| Standard ACL | Extended ACL | Source only, placed near the destination; source, destination, protocol and ports, placed near the source |
| `ip helper-address` | DHCP server | The relay goes on the interface facing the clients, pointing to the server's address |
| A record | CNAME record | Name to IPv4 address versus an alias to another name; PTR maps an address back to a name |
| SNMPv2c | SNMPv3 | Community string in clear text versus users with authentication and encryption |
| Generative AI | Agentic AI | Produces content on request versus plans and takes actions with tools toward a goal |

<!-- section: product-names -->
## Product names in December 2026

The v2.0 exam and Certidrill use the current names. Older material uses names that are now history:

| Older name or product | Current name or status |
| --- | --- |
| Cisco DNA Center | Cisco Catalyst Center |
| AireOS wireless LAN controllers | Catalyst 9800 wireless controllers (AireOS is history) |
| Prime Infrastructure | Retired; never a correct answer |
| Classic Cisco IOS | Cisco IOS XE on Catalyst 9000 switches and ISR 4000 / Catalyst 8000 routers; the exam topics still say "IOS devices" |

Cisco Meraki is the cloud-managed family (switches, access points, security appliances). Cisco AI Assistant and AI Canvas were announced in beta or alpha stages: questions test what agentic AI does in operations, not the release status of a product.

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 (interfaces, addressing, clients, DHCP) is assumed by everything else.
2. Build a lab: Cisco Modeling Labs, Packet Tracer or a few real devices. Type every configuration of the course, then break it on purpose (wrong mask, native VLAN mismatch, passive interface, missing `overload`) and read the `show` output that results.
3. Drill subnetting every day until a /20 to /30 question takes under a minute, and IPv6 prefixes and EUI-64 until they are mechanical.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 120 minutes on questions you haven't seen before.
