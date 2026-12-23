SDSI is the design exam of CCNP Security. It assumes that you know what firewalls, VPNs, MFA and a SIEM do (350-701 SCOR) and asks which of them meets a customer's requirements, how to change an architecture when the requirements or the risk change, and what the next step is. It asks for no configuration and no command. This chapter explains the format, how to read a design question, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing Cisco Security Infrastructure v1.0 (300-745 SDSI) |
| Version | v1.0, the only one so far. The 2026 update of the other CCNP Security exams left it unchanged, and no later version had been announced in December 2026 |
| Duration | 90 minutes |
| Questions | Number not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Cisco doesn't list them for this exam |
| Result | Pass or fail, available within 48 hours. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English on Certidrill |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Designing Cisco Security Infrastructure. With the core exam 350-701 SCOR, it also earns CCNP Security |

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Secure Infrastructure | 30 % | 11 to 19, 110 and 111 |
| 2.0 Applications | 25 % | 21 to 28 |
| 3.0 Risk, Events, and Requirements | 30 % | 31 to 36 |
| 4.0 Artificial Intelligence, Automation, and DevSecOps | 15 % | 41 to 44 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching, such as compliance documents onto situations; and ordering, such as the steps of a pipeline. Cisco publishes no partial credit, so every type is scored all or nothing. Exhibits are short tables: requirements, flows, assets, risks, an incident timeline, the stages of a pipeline.

> **Exam tip.** The topics are broad: 16 numbered topics, of which only two are divided into lettered items. They name technologies and three frameworks (MITRE CAPEC, NIST SP 800-37 and Cisco SAFE), but no Cisco product and no regulation. Learn what a technology is for and where it stops, not where to click.

<!-- section: what-to-expect -->
## What the exam expects you to do

SDSI starts where the other security exams stop. Compare the same subject in two exams:

| Subject | An operations or core exam asks | A design exam asks |
| --- | --- | --- |
| MFA | How does a push request work? | Which factor resists a phishing proxy for staff who may not carry a phone? |
| VPN | Which parameters must match? | Which tunnel suits 300 branches with changing addresses and direct traffic between them? |
| Firewall | Which rule matches this packet? | Which kind of firewall sees traffic between two containers on the same host? |
| Incident | What does this log line show? | What must change in the architecture so that the same attack fails next time? |

For each technology in this course, prepare four short answers:

1. Which **requirement** does it meet?
2. What does it **not** protect?
3. What must exist **before** it works: an agent, a certificate, an inventory, a proxy in the path?
4. What happens **when it fails**: does traffic pass, does it stop, who notices?

A Cisco product appears in this course only as the means to meet a need. Versions, licenses and prices are not design criteria here, unless a stem states a budget.

<!-- section: reading-questions -->
## Reading a question

The verb of the topic tells you what the question asks:

| Verb | Topics | What to look for |
| --- | --- | --- |
| Select | 1.1, 1.3 to 1.5, 2.1, 2.2, 4.2 | The only option that meets every requirement |
| Select the next step | 4.3 | What minimizes risk now, given what has already been done |
| Modify | 1.2, 3.2, 3.3 | The change to an existing architecture that closes the stated gap and keeps the rest |
| Describe | 2.3, 3.1, 3.4, 4.1 | The role of a tool, a framework or a policy |
| Match | 3.5 | The document that applies to the situation |

Work in this order:

1. Read the last sentence first: a choice, a change, the next step, a role?
2. Underline the requirements and the constraints. "Without installing software", "traffic must stay encrypted up to the server" and "no interruption of production" are worth more than the name of the company.
3. Test **every** option against **every** requirement. One failure eliminates it.
4. If two options remain, find the constraint you haven't used yet.
5. Check that your choice answers the question asked. A detection tool is wrong when the stem says "prevent", even if it is a good tool.

**A short example.** A clinic has infusion pumps that accept no software and no supplicant. If a pump is compromised, it must not reach the patient database. Pumps must keep talking to their management server.

| Option | Test |
| --- | --- |
| Endpoint detection agent on each pump | Fails: no software can be installed |
| 802.1X with certificates on each pump | Fails: no supplicant |
| Passive intrusion detection on the pump network | Fails: it reports the connection to the database but doesn't stop it |
| Pumps in their own segment, with only the flow to the management server allowed | Meets all the requirements |

The first three are respectable controls. They lose because each fails a sentence of the stem.

| Words in the stem | Think of |
| --- | --- |
| "users approve requests they didn't start" | Push fatigue: a factor with a code or with proximity |
| "a fake site relays the login in real time" | Phishing-resistant MFA, bound to the real site |
| "the sender's real mailbox was used" | Email authentication passes: verification of the request, mailbox protection |
| "contractors' own devices", "nothing to install" | Browser-based access to one application |
| "copy of the traffic", "no added latency" | Passive detection, which can't block a packet in line |
| "data must stay confidential for 20 years" | Quantum computing: key establishment first |
| "the secret was pushed to the repository" | Revoke it first, then clean up |

> **Exam trap.** Never choose an option because it is newer, broader or "best practice". An answer that adds capabilities nobody asked for and misses one requirement is wrong; a modest control that meets them all is right.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Check at login | Continuous trust | One decision, valid until the session ends; signals evaluated again during the session |
| MFA | Phishing-resistant MFA | Two factors, some of which a fake site can relay; a signature bound to the real site |
| SPF, DKIM | DMARC | Authorized servers, signature of a domain; link between those results and the visible From domain, plus a policy |
| MPLS VPN, GRE | IPsec | Separate or carry traffic, without encrypting it by themselves; encrypts and authenticates it |
| IPS | IDS | In line, can block; on a copy of the traffic, alerts |
| Network firewall | Web application firewall | Connections and applications on the network; the content of web requests |
| TLS offloading | Re-encryption | Clear text behind the device that ends TLS; a new TLS session toward the server |
| Kubernetes namespace | Network policy | Organizes resources; limits traffic, if the network plugin enforces it |
| SIEM | SOAR | Collects and correlates events; runs response workflows |
| CAPEC | ATT&CK, CWE | Attack patterns against applications; observed adversary behavior, and weaknesses in software |
| Mitigate a risk | Accept, avoid, share or transfer it | Reduce it with a control; the other possible responses |
| Containment | Redesign | Stops the incident now; prevents the same path later |
| PCI DSS | SOC 2, GDPR | A standard for payment card data; a report on a service organization, a law on personal data |
| Image scanning | Runtime detection | Finds known flaws before deployment; sees what a container does |

> **Exam trap.** "SSL" in the topics means TLS. The exam keeps the old words "SSL offloading" and "SSL decryption", but the protocol in use today is TLS. The two spellings are never two different answers.

<!-- section: product-names -->
## Names in December 2026

The topics were written in 2024. Some names and standards have changed since.

| Need | Name to know | Older name, product or document |
| --- | --- | --- |
| Access of users to the internet and to private applications, from the cloud | Cisco Secure Access | Umbrella, which it replaces |
| Email protection | Cisco Secure Email Threat Defense | Secure Email Premier, ended |
| Firewall management from the cloud | Security Cloud Control | Cisco Defense Orchestrator |
| Remote access to industrial equipment | Cyber Vision Secure Remote Access | Secure Equipment Access |
| Network policy and runtime security with eBPF | Cilium, Tetragon | – |
| Investigation across tools | Cisco XDR | SecureX, ended |
| DMARC | RFC 9989 | RFC 7489, obsolete |
| Incident response guidance | NIST SP 800-61 Rev. 3 | Rev. 2, withdrawn |

A retired name is history, never a correct answer. If an older book recommends Umbrella or Panoptica for a new design, keep the requirement it describes and drop the product.

<!-- section: study-plan -->
## A study plan that works

1. Read chapter 11 first. Its method and design principles are used in every other chapter.
2. Then follow the weights: sections 1.0 and 3.0 make up 60 % of the exam. Candidates who come from operations often neglect section 3.0, with its frameworks, compliance documents and redesign after an incident.
3. For each decision table, hide the answer column and find the answer. Then do the reverse: hide the requirement and say when you would choose this control.
4. Redo each worked example with one requirement changed, and decide whether the answer changes. This is the best training for this exam.
5. Learn by heart only the lists that have an order or fixed members: the seven steps of SP 800-37, the three phases of SAFE, the scope of each compliance document.
6. If a function is new to you, read the SCOR chapter on it. SDSI doesn't explain again how it works.
7. After each module, take a mock exam. For every question, including the ones you got right, name the requirement that eliminates each wrong option.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.

> **Exam tip.** Sixty questions in 90 minutes leave a minute and a half each. Long stems are not harder, but they contain more constraints: read the last sentence first, then the requirements, and leave the story for the end.

<!-- section: key-points -->
## Key points

- 300-745 SDSI v1.0: 90 minutes, pass or fail, valid 3 years. With 350-701 SCOR it earns CCNP Security.
- Weights: Secure Infrastructure 30 %, Applications 25 %, Risk, Events, and Requirements 30 %, AI, Automation, and DevSecOps 15 %.
- A design exam: select, modify, describe, match. No configuration, no commands, no legal details.
- A wrong option fails a requirement that the stem states. The right one meets them all, even if it looks modest.
- For each technology, know the requirement it meets, what it doesn't protect, what it needs, and how it fails.
- Words such as "prevent", "without installing", "real mailbox" or "copy of the traffic" decide between two good options.
- "SSL" means TLS. Use current names; a retired product is never the answer.
