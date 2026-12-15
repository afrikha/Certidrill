# QZ-scor-54-email-threat-defense — report (2026-12-15)

Quiz `content/scor/quizzes/54-email-threat-defense.yaml`: 10 questions on 5.7.1 (6 single, 1 multi, 1 dragdrop, 1 ordering; positions 6–10: dragdrop, ordering, multi, single, single). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. `npx tsx factory/check-quiz.ts scor 54-email-threat-defense` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources

All 128 pages of the Cisco Secure Email Threat Defense User Guide (docs.cmd.cisco.com, TOC build 2026-12-01) were downloaded and read; the 15 pages cited were also fetched with WebFetch: High Impact Personnel List, Microsoft O365 Message Source, Mail Delivery and Retry Behavior, Configuration Settings with a Gateway, Calendar Event Remediation, Connection Handling, Create a Custom Action, Initial Gateway Mode Setup, Primary Gateway, Integrate with Microsoft 365, Policy Exceptions, Microsoft Allow Lists and Safe Senders, Base Policy, Define Your Visibility (and Message Bypass Rules, not cited).

## Not in the mock exam

The 23 `scor-5c-etd-*` questions were read first. The quiz tests other decisions: High Impact Personnel list, the undeliverable journal reports recipient, 4xx/5xx delivery retries, Cisco's suggested settings with a gateway (unwanted message analysis off; the mock tests only the SEG header), calendar event remediation, connection handling / Strip Header / recipient exception / Security Mailbox in one matching item, the Gateway Mode setup order, the three Exchange admin center configurations, exact domain matching of policy exceptions combined with Safe Sender precedence, and retrospective remediation needing Read and Write in Gateway Mode.

## Doubts and contradictions in the Cisco guide

- **Exchange allow lists vs threat verdicts (affects the mock exam).** The Base Policy page says that for journal sources "If the sender address belongs to a sender allow-list in Exchange ... mailbox actions are not applied", with no verdict restriction, while the Microsoft Allow Lists and Safe Senders page says allow lists are not honored for Malicious or Phishing verdicts. The chapter states both. The mock question `scor-5c-etd-ms-allow-list-verdicts` relies on the second page; no quiz answer depends on either.
- **"Apply policy to Microsoft Safe Sender messages".** The Content Analysis page says Safe Sender messages with Spam or Graymail verdicts "will not be remediated if this box is checked", but the Allow Lists page says to deselect the box for Secure Email Threat Defense to honor these settings. These say opposite things. Q9 gives the symptom (the message stays in the inbox) and does not mention the checkbox. Its answer rests only on exact domain matching and on exception precedence over Safe Sender handling.
- **Base Policy options for Gateway Mode incoming** list Deliver to Inbox, Deliver to Junk and Drop, but the defaults in the same table are "Deliver to Quarantine" for Threats and Spam. The chapter lists Deliver to Quarantine as an option. No quiz answer depends on it.
- **SCL -1 rule source addresses** (Q8, option c). The Integrate with Microsoft 365 page names the rule "Bypass Spam Filter for SMTP Source" but says to add "the IP addresses for your mail server". In this flow the sending server is Secure Email Threat Defense, as the chapter says ("for mail from Secure Email Threat Defense"). The option is worded that way.
- **Setup order** (Q7). The Setup for using Secure Email Threat Defense as a Gateway page lists "Set up Your Mail Flow" before "Integrate with Microsoft 365". The Initial Gateway Mode Setup page says to integrate with Microsoft 365, then set up the mail flow. The stem decides the order with a stated requirement: Microsoft 365 must already accept the mail over TLS only, without filtering it again, when it starts arriving.
- **Not in the chapter, possible additions (for FIX-scor-course ch54):**
  - a change of the Primary mail server host name applies only to new messages; queued retries keep the original host;
  - policy exceptions copy the base policy's custom actions when they are created;
  - X-CSE-Verdict and X-CSE-Confidence stamping is not available for Supplemental businesses;
  - the Supplemental-to-Gateway policy upgrade and Gateway-to-Supplemental downgrade pages (new in the guide).

  None is tested.
- Q10 assumes that Gateway Mode can use Read visibility (the Initial Gateway Mode Setup page offers it), and that Deliver to Quarantine works there through the X-CSE-Quarantine mail flow rule. The stem states that the integration rules are in place.
