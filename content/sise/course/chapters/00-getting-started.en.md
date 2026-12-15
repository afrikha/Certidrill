SISE is the identity concentration exam of CCNP Security. It assumes the ISE and 802.1X knowledge of the core exam (350-701 SCOR) and checks that you can build and run Cisco Identity Services Engine: deploy its nodes, connect identity stores, write policy sets, and deliver guest, profiling, BYOD, posture and device administration services. Version 1.2 is a light refresh of v1.1: same seven sections, same weights, a few topics added and removed. This chapter explains the format, how to read stems and exhibits, the answers the exam sets against each other, the product names to use and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing and Configuring Cisco Identity Services Engine v1.2 (300-715 SISE) |
| Version | v1.2 since August 27, 2026 (v1.1 last test date August 26, 2026); no later version announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail, online within 48 hours; Cisco publishes no score and no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and languages | US$300 or Cisco Learning Credits; English (some Cisco pages also list Japanese; Certidrill: English only) |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Security Identity Management Implementation; with the core exam 350-701 SCOR, the CCNP Security certification |

The seven sections of the exam topics don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Architecture and Deployment | 10 % | 11 and 12 |
| 2.0 Policy Enforcement | 25 % | 21 to 27 |
| 3.0 Web Auth and Guest Services | 15 % | 31 to 33 |
| 4.0 Profiler | 15 % | 41 to 43 |
| 5.0 BYOD | 15 % | 51 to 53 |
| 6.0 Endpoint Compliance | 10 % | 61 to 63 |
| 7.0 Network Access Device Administration | 10 % | 71 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching (items onto categories or definitions); and ordering (configuration or process steps in sequence). Cisco publishes no partial credit, so every type is scored all or nothing. Cisco's performance-based items are rendered as exhibits: a policy set or authorization rule described in text, an authorization profile, a Live Logs or Live Sessions detail with its failure reason, a profiling policy, a posture requirement, a portal setting, a TACACS+ command set, or a Catalyst 9000 switch configuration, then the question.

> **Exam tip.** v1.2 added host modes (2.4.d), BYOD device lifecycle operations (5.4) and the Posture Work Center (6.3), and removed the SAML identity provider, REST ID, the block list/allow list topic, the compliance module, posture agents and operational modes, and the supplicant/authenticator/server topic. Older books and videos still teach them. Cisco's SISE training now covers ISE 3.4 and 3.5; Certidrill teaches ISE 3.5 without features that arrived only in a patch.

<!-- section: reading-questions -->
## Reading a question

The verb of each exam topic tells you the shape of its questions:

| Verb in the topic | Topics | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Configure | 1.1, 2.1, 2.3, 2.4, 2.6, 2.7, 3.1–3.3, 4.4, 5.2, 5.3, 6.2, 6.3, 7.2 | A requirement, often with a partial ISE policy or switch configuration and a symptom | The missing setting, rule, condition or command, the order of the steps, where to fix it |
| Implement | 2.5, 4.1–4.3, 5.4 | A situation (an endpoint without a supplicant, a probe that sees nothing, a lost phone) | The service, probe, CoA type or lifecycle action that solves it, and its prerequisite |
| Describe | 1.2–1.4, 2.2, 5.1, 6.1, 7.1 | A requirement or a short situation | The persona, deployment size, appliance, identity store, BYOD component, posture option or AAA protocol that fits |

Read an exhibit in this order:

1. Read the question first: a cause, a setting, a persona, a step, a policy result?
2. Note the hard facts of the stem: node count, identity store, authentication method, endpoint type, what must be allowed and what must be blocked.
3. Walk the policy the way ISE does: policy set first, then authentication rule, then authorization rules from top to bottom; the first match wins. Then check what the authorization profile actually returns.
4. In a Live Logs detail, the failure reason and the steps usually name the cause: an unknown user, a wrong identity store, a certificate not trusted, a rule that never matched.
5. Eliminate options that are real ISE features but solve another problem (profiling instead of posture, authentication instead of authorization, a guest portal instead of BYOD onboarding).

Professional-level distractors are rarely absurd: each one is a real menu, setting or command that fails one stated detail. Two options often differ by a single word (join point or scope, multi-auth or multi-domain, Lost or Stolen, central or local web authentication), and that word decides.

> **Exam trap.** A working authentication is not a working authorization. "The user authenticates but gets the wrong access" points to the authorization rules, their order, or the profile's attributes; "the user is rejected" points to the authentication policy, the identity store or the EAP method. Read which one the stem describes before choosing.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Policy Administration node (PAN) | Monitoring node (MnT) | Holds and replicates the configuration, the single point of administration; collects logs and produces reports and Live Logs |
| Policy Service node (PSN) | pxGrid node | Answers RADIUS and TACACS+ requests and runs portals, profiling and posture; shares context with other security products |
| Join point | Scope | One join to an Active Directory domain, usable in authorization conditions; a set of join points for authentication only |
| Native Active Directory | LDAP identity source | Supports MS-CHAP (PEAP-MSCHAPv2) and nested groups; plain-text password binds and direct groups only |
| Multi-host | Multi-auth | The first authenticated host opens the port to every host behind it; every host is authenticated individually |
| Multi-domain | Single-host | One data device and one voice device, each authenticated; one client only |
| Central web authentication (CWA) | Local web authentication (LWA) | All guest portals; ISE redirects the browser and authenticates; credentialed portals only, the switch or controller presents the pages |
| Hotspot portal | Self-registered or sponsored portal | No credentials, optional access code and acceptable use policy; guests get accounts, created by themselves or by a sponsor |
| Lost | Stolen | Blocked List group, certificate not revoked; certificate revoked and Blocked List group |
| Temporal agent | Cisco Secure Client agent | Runs once and removes itself, no custom remediation; stays installed and can remediate |
| Posture requirement | Posture policy | Conditions plus a remediation action; requirements applied to users or groups by operating system and other conditions |
| RADIUS | TACACS+ | UDP 1812 and 1813 (legacy 1645 and 1646), network access; TCP 49, device administration with command authorization and accounting |

<!-- section: product-names -->
## Product names in December 2026

SISE v1.2 and Certidrill use the current names. Older material uses names that are now history:

| Older name | Current name |
| --- | --- |
| AnyConnect Secure Mobility Client | Cisco Secure Client (including AnyConnect) |
| Cisco DNA Center | Cisco Catalyst Center |
| Azure Active Directory (Azure AD) | Microsoft Entra ID |
| Catalyst 9800 Series Wireless Controllers | Cisco 9800 Series Wireless Controllers (including the CW9800 models) |
| AireOS wireless LAN controllers | History; current controllers run IOS XE |

The exam topics name only two products besides ISE itself: Cisco TrustSec (2.6) and the Cisco ISE Posture Work Center (6.3). Topic 5.2 says "Cisco wireless LAN controllers" without a product line; Certidrill uses the 9800 Series. A retired name is never a correct answer: if an option says "DNA Center", it is history, not a trick.

<!-- section: study-plan -->
## A study plan that works

1. Read module 1 (architecture) first: personas, deployment sizes and node limits are short, factual and examined directly.
2. Spend the most time on section 2.0 (25 %): identity stores, 802.1X for wired and wireless, IBNS 2.0 and host modes, MAB, TrustSec and policy sets. Build them in a lab with ISE and a Catalyst 9000 switch, then break them on purpose and read Live Logs.
3. Learn every flow as a sequence: the guest redirect, profiling then CoA, BYOD onboarding, posture with client provisioning. Ordering questions ask for exactly these steps.
4. For each service, know which ISE menu configures it and which result the network device receives (VLAN, downloadable ACL, SGT, redirect URL and ACL).
5. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
6. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 300-715 SISE v1.2: 90 minutes, performance-based, multiple choice and drag-and-drop, pass or fail; US$300; valid 3 years.
- Passing earns Cisco Certified Specialist – Security Identity Management Implementation; with 350-701 SCOR, CCNP Security.
- Section 2.0 Policy Enforcement weighs 25 %; sections 3.0, 4.0 and 5.0 15 % each; sections 1.0, 6.0 and 7.0 10 % each.
- New in v1.2: host modes, BYOD lifecycle, Posture Work Center. Gone: SAML IdP, REST ID, block/allow lists, compliance module, posture agent modes.
- Most topics say Configure or Implement: expect a policy or configuration, a symptom, and a question about the exact setting.
- Walk policy sets, authentication rules and authorization rules in order; first match wins.
- Use current names: Cisco Secure Client, Catalyst Center, Microsoft Entra ID, Cisco 9800 Series Wireless Controllers.
