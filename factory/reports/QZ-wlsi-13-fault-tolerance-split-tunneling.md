# QZ-wlsi-13-fault-tolerance-split-tunneling — end-of-chapter quiz (2026-12-23)

`content/wlsi/quizzes/13-fault-tolerance-split-tunneling.yaml`: 10 questions on 1.2.2 (single 6, multi 2, dragdrop 1, ordering 1). `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 6 singles.

## Sources (www.cisco.com, WebFetch, extracts and not full pages)

- 17.18 guide, `m-sniffer-cg.html`: split tunnel commands, DHCP required, option 6 for Apple iOS, `fallback-radio-shut`, standalone states.
- FlexConnect branch deployment guide (second part): fault tolerance, identical elements, limits, mobility domain.
- Note 215967: `deny` = central, `permit` = local.
- 9800 best practices (from character 225,000): static addresses with split tunneling.
- N+1 white paper (PDF): the extraction tool couldn't read it and saved it outside the repository; its text was extracted with `pdftotext` in the scratch folder and read in full for the tag rules.

## Doubts

- Question 5: that a name written differently in the two profiles sends everything to the controller comes from the chapter's table; the stem gives the symptom, and the question asks for the correction.
- Question 7: the order rests on two constraints written in the stem, not on an order imposed by Cisco. Cisco's procedure also starts with the ACL.
- Question 8: the symptoms are written as "have a problem", because the pages say "not supported" and "for split tunneling to work", without describing what the user sees.
- Not used: the primary and secondary controllers of the AP join profile (pages disagree on their role in fallback), and the number of entries in a split ACL.
- Subnets of question 10, checked twice: 10.60.4.0/23 = 10.60.4.0–10.60.5.255 (wildcard 0.0.1.255); 0.0.3.255 = 10.60.4.0–10.60.7.255, which includes 10.60.6.0/24.

## Rules and access

Every www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- No sentence of `13-fault-tolerance-split-tunneling` was found wrong.
- Same chapter, "Fault tolerance: what it does", list "Limits": the addition requested in `Q-wlsi-1a.md` (client limit not enforced in standalone mode) was seen again in the branch guide: "This feature does not enforce client limit when the FlexConnect is in the standalone state of operation." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html
