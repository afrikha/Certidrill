SSCA is the cloud access exam of CCNP Security. It assumes the general knowledge of the core exam (350-701 SCOR) and checks that you can connect users, devices and branches to applications wherever they run: prove who is connecting, decide what they may reach, steer the traffic to Cisco Secure Access, protect workloads with Cisco Secure Workload and read the logs that result. Version 2.0 is a major rewrite of the exam formerly called SCAZT. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing and Implementing Secure Cloud Access for Users and Endpoints v2.0 (300-740 SSCA) |
| Version | v2.0 since August 27, 2026; v1.0, called SCAZT, had its last test date on August 26, 2026; no later version announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | A Cisco Certified Specialist certification in secure cloud access; with the core exam 350-701 SCOR, the CCNP Security certification |

The five sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Concepts | 10 % | 11 to 14 |
| 2.0 Identity | 20 % | 21 to 26 |
| 3.0 Policies | 30 % | 31 to 36 |
| 4.0 Access | 30 % | 41 to 49 |
| 5.0 Operations | 10 % | 51 to 53 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: an access rule table, a posture profile, SAML or SCIM settings, an activity search extract, a Secure Workload policy list or an IPsec tunnel configuration, then the question.

> **Exam tip.** Be careful with SCAZT books and courses: they cover v1.0. The SAFE framework, OpenID Connect, reverse proxy, Secure Network Analytics and the whole Threat Response section are no longer in the topics. New in v2.0: identity intelligence, SCIM, phishing-resistant MFA, AI Defense, AI Access and AI Guardrails, eBPF with Cilium and Tetragon, and the hands-on configuration of Secure Access.

<!-- section: what-to-expect -->
## What the exam expects you to do

Cisco describes v2.0 as a move from theory to execution. Two products carry most of the configuration topics:

- **Cisco Secure Access**, the security service edge (SSE): DNS security, secure web gateway, data loss prevention, CASB, private access for workloads and users.
- **Cisco Secure Workload**: application discovery, microsegmentation, policy analysis and enforcement on workloads.

Cisco Duo and Cisco Secure Client complete the picture on the user side; Cisco ISE, ThousandEyes, Cisco XDR and Splunk Enterprise appear through their integration with Secure Access.

These products are configured in graphical consoles whose menus change. Learn what a setting does, which object holds it and what must exist before it, not the path to its page. This course writes option names in **bold** and leaves menu paths, licence names and product versions out.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Describe | 1.1, 1.3–1.6, 2.1, 3.1–3.5 | A short situation or requirement | The concept, component or feature that fits |
| Select | 1.2, 5.1 | A requirement or an attack | The mitigation, the process or the tool |
| Implement, configure | 2.2–2.6, 4.1–4.6 | A requirement, often with a partial configuration | The missing setting, rule or prerequisite, or the order of the steps |
| Determine | 3.6, 3.7 | An application, its users and constraints | The policy and the place that enforces it |
| Interpret | 5.2, 5.3 | A report, a flow list, a dashboard extract | What happened, what is abnormal, what to do next |
| Integrate | 5.4 | Secure Access and a SOC tool | The connection method, the data that flows |

Read an exhibit in this order:

1. Read the question first: a cause, a setting, a tool, a verdict?
2. Note the hard facts of the stem: managed or unmanaged device, client installed or not, public or private application, what must keep working.
3. In a rule table, go from top to bottom and stop at the first rule that matches; if none does, apply the default rule.
4. In SAML or SCIM settings, compare each value with the one the other side expects.
5. Eliminate options that are real features but fail one stated detail: a client-based method on a device where nothing can be installed, an API scan when the upload must be blocked in real time.

Professional-level distractors are rarely absurd. Two options often differ by a single word (client-based or browser-based, real time or SaaS API, authentication or provisioning), and that word decides.

> **Exam trap.** Read what the stem forbids before what it wants. "On contractors' own devices", "without installing software" or "without giving access to the network" each eliminate two options before you compare features.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| SAML | SCIM | Authenticates the user with a signed assertion; creates, updates and deactivates the accounts |
| Standard or Verified Duo Push | Duo Push with Bluetooth proximity verification | Not phishing-resistant; phishing-resistant, like passkeys and FIDO2 security keys |
| Zero trust access (ZTA) | VPN as a service | One private resource at a time, posture evaluated at each access; a network, posture evaluated when the device connects |
| Client-based ZTA | Browser-based ZTA | Cisco Secure Client on an enrolled device; only a browser, with fewer posture options |
| Default internet access rule | Default private access rule | Allows; blocks |
| Real-time DLP rule | SaaS API DLP rule | Inspects traffic as it passes through the proxy; examines files stored in a cloud tenant through its API |
| AI Access, AI Guardrails | AI Defense | In Secure Access, for employees who use third-party AI; a separate product, for the AI applications the organization builds |
| Cilium | Tetragon | Network connectivity and network policy for containers; observation and enforcement of runtime events such as process execution |
| Escaped flow | Rejected flow | In Secure Workload policy analysis: allowed by the network although the analyzed policies deny it; dropped, as the policies intend |
| Security group | Network ACL (AWS) | Stateful, on the instance, allow rules only; stateless, on the subnet, allow and deny rules |
| Policy engine | Policy enforcement point | Decides; enables, monitors and terminates the connection (NIST SP 800-207) |

> **Exam trap.** "Push" alone is not enough to answer a phishing-resistance question. Look for the kind of push: the code of a Verified Duo Push stops users from approving a request they didn't start, but only the variant with Bluetooth proximity verification is phishing-resistant.

<!-- section: product-names -->
## Product names in December 2026

SSCA v2.0 and Certidrill use the current names. Older material uses names that are now history, or products that are being replaced:

| Older name | Today |
| --- | --- |
| Cisco Umbrella | Being replaced by Cisco Secure Access (last order date January 31, 2027); a migration, not a new name |
| AnyConnect | Cisco Secure Client |
| Tetration | Cisco Secure Workload |
| Firepower Threat Defense (FTD) | Cisco Secure Firewall Threat Defense; the exam topics still write "FTD" |
| SecureX | Retired in 2024; investigations are done in Cisco XDR |
| Secure Cloud Analytics | Now part of Cisco XDR |

Three names deserve attention:

- The roaming security module of Cisco Secure Client **keeps the Umbrella name**, even when it sends traffic to Secure Access.
- The exam topics say "clientless" and "Data Loss Protection"; the Secure Access documentation says **browser-based** and **Data Loss Prevention**.
- The exam topics write "multi-cloud defense" in lower case. Cisco also has a product called **Cisco Multicloud Defense**: chapter 13 covers both the idea and the product.

<!-- section: study-plan -->
## A study plan that works

1. Read module 1 (10 %) quickly but completely: zero trust components, ATT&CK mitigations and shared responsibility are the vocabulary of the scenarios that follow.
2. Learn identity (module 2) before access. Certificates, SAML, SCIM and posture come back in every private access question of module 4.
3. Read chapter 34 before chapters 41 to 49: it teaches the rule logic of Secure Access, which every function then applies.
4. For each Secure Access function, write one line for each of these: what traffic it sees, what must exist first, which rule or profile configures it, which report shows the result.
5. For Secure Workload, follow one application through its whole life: scope, discovery, policies, analysis, enforcement. Most questions ask what comes before or after a step.
6. If you can use a trial, a demonstration or a training lab, configure a private resource, a DLP rule and a posture profile, then break them on purpose and find the cause in the logs.
7. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 300-740 SSCA v2.0: 90 minutes, English only, performance-based, multiple choice and drag-and-drop, pass or fail; US$300; valid 3 years.
- With 350-701 SCOR it earns CCNP Security; alone, a Cisco Certified Specialist certification.
- Weights: Concepts 10 %, Identity 20 %, Policies 30 %, Access 30 %, Operations 10 %.
- SCAZT is the former acronym and v1.0: SAFE, OpenID Connect and Threat Response are gone; SCIM, AI features, eBPF and Secure Access configuration are in.
- Learn settings, objects and prerequisites, not menu paths.
- In a Secure Access rule table, the first match wins; the default rule allows internet traffic and blocks private traffic.
- Use current names: Secure Access, Secure Client, Secure Workload, Secure Firewall Threat Defense, Cisco XDR.
