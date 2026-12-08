# QZ-ccst-net-13-cloud-services — report

File: `content/ccst-net/quizzes/13-cloud-services.yaml`. It has 10 questions, en + fr, all on objective 1.4.1. `npx tsx factory/check-quiz.ts ccst-net 13-cloud-services` gives 0 problem(s) and 0 warning(s), both before and after the candidate reread.

Types: 1–5 single (difficulty 1, 1, 2, 2, 2). 6 multi (choose two), 7 dragdrop, 8 dragdrop, 9 single with exhibit, 10 multi (choose three), all at difficulty 3.

## Pages fetched (all references)
- NIST SP 800-145, The NIST Definition of Cloud Computing (nvlpubs.nist.gov). I read the PDF text locally with pdftotext: the five characteristics, the three service models and the four deployment models.
- NIST SP 800-46 Rev. 2 (nvlpubs.nist.gov). Read the same way: the split-tunneling passage and its glossary definition.
- Cisco, "What Is a Virtual Private Network (VPN)?": remote access is computer to network, site-to-site is network to network.
- RFC 9110, HTTP Semantics: https uses TCP 443 by default, http uses TCP 80.
- Cisco, "Troubleshooting Overview" (tr1901): gather facts, then narrow the possibilities.
- Webex Help, "Delete a user from your organization in Control Hub": a full administrator deletes the user, who can then no longer sign in.
- Also fetched but not cited: the Cisco "Understand Ping and Traceroute Commands" and "Understanding Jitter in Packet Voice Networks" pages. The ping-blocked and jitter decisions are already well covered by bank questions (5a, 3b, 6a, 1a), so I dropped those topics.

## Choices and doubts
- **Overlap with the mock exam.** The 21 bank questions for 1.4.1 already cover most single decisions, so the quiz tests other ones: community cloud, on-premises virtualization, site-to-site VPN for a branch, SaaS for hybrid work, outbound HTTPS after a SaaS move, telling hybrid cloud apart from multicloud, community cloud and hybrid work, all five NIST characteristics together, locating a fault across home, office link, provider and switch, the effect of an office outage under split tunneling, and responsibilities across SaaS, PaaS and IaaS together. Questions 7 and 10 still touch decisions the bank tests one at a time (self-service; IaaS customer and PaaS provider responsibilities), but here they are combined with other items.
- **Q6, multicloud.** NIST does not define "multicloud". Under NIST, two public clouds *bound together* for portability would count as hybrid. So option b says explicitly that the two services are not linked, and the answer does not depend on the word "multicloud".
- **Q2, private cloud.** Virtual machines on owned hosts are taught as "on premises", following the chapter's trap. "Private cloud" is deliberately left out of the options, because NIST allows an on-premises private cloud if the five characteristics are present.
- **Q10, accounts.** NIST does not say outright that the customer manages SaaS user accounts. That point rests on the Webex Control Hub page, where the customer's full administrator deletes users.
- **Q8 and Q9, fault location.** These rest on reasoning from the split-tunneling definition (SP 800-46) and the general method in tr1901. No fetched page lays out the exact symptom-to-location mapping.
- **Q5 exhibit.** This is a technician's note, not command output, so no output layout is claimed.
- **Chapter and bank.** I found nothing wrong or out of date in chapter 13 or in the 1.4.1 mock-exam questions. One small point: the chapter's sentence that two separate public providers are "multicloud" is right only if they are not bound together, and NIST's hybrid definition allows any two distinct clouds. A FIX-course pass could add "not linked" to that sentence.
