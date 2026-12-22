# QZ-ensdwi-36-configuration-policy-groups — report

- File: `content/ensdwi/quizzes/36-configuration-policy-groups.yaml`, 10 questions, all `status: draft`, objective 3.7.1. `check-quiz`: 0 problems, 0 warnings.
- Formats 6-10: dragdrop, ordering, single, multi (three), multi (two). Difficulty: 1, 1, 2, 2, 2, then 3.
- Sources: Configuration Groups Reference Guide and Policy Groups Configuration Guide 26.x. The cited pages were fetched with WebFetch on 2026-12-22, and their text and titles were also read from the HTML. No CLI exhibit: the tables of questions 5 and 8 are our own scenario data.

## Facts that earlier reports left open, now read on Cisco pages

- "You cannot add a tag to a device if it is already attached to a device template": in a note of the Using Configuration Groups page (`using-config-groups.html`). FIX-ensdwi-bank-routers had removed this claim from `ensdwi-3c-cg-device-template-conflict` as unconfirmed. Question 7 uses it. The same page adds an exception: a tag can be added while the template attachment task is in progress, but a rule with that tag cannot be applied. The stem of question 7 describes a router already attached.
- No return from the advanced layout, and VPNs read by name and not from CLI: both on the Advanced layout page of the Policy Groups guide (Q-ensdwi-3c had not found them). Questions 8 and 9 use them.

## Inferences to review

- Question 5: Cisco gives the operator examples for new rules. The effect of changing the operator is deduced from these examples and from the note that an edited rule removes devices that no longer match.
- Question 8: Cisco says "CLI template"; the question applies the rule to commands in a CLI Add-On profile. That a VPN list in a Policy Object profile does not help is deduced from the rule that the VPN must be in the Service or Transport profile.
- Question 10: the separate policy group for one router is deduced from the documented push behavior; Cisco does not describe such a pilot.
- Question 10 overlaps in part with `ensdwi-3c-pg-app-priority-push`. That question asks where a change goes; this one asks for a design that limits it.

## Chapter 36, points for FIX-ensdwi-course

- "The Application Priority & SLA workflow does not support custom applications": not found on the pages read. No question depends on it.
- Minimum device release for policy groups: the feature history gives 17.12.1a, the prerequisites give 17.8.1a. No question depends on it.
- Possible additions, documented by Cisco and absent from the chapter: rewrite policies are not supported in policy groups (use the CLI Add-On profile); a dual-router configuration group used with policy groups needs a unique VPN value on each router; tag rules for dual-router groups from 26.1.1.1.
