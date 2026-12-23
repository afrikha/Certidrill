# QZ-clcor-55-cloud-meetings — end-of-chapter quiz (2026-12-23)

File: `content/clcor/quizzes/55-cloud-meetings.yaml`, 10 questions, English only, draft. World: Webex Meetings, managed in Control Hub.

- Objective 5.5.1 ×10. Difficulty 1, 1, 2, 2, 2, then 3 ×5.
- Types: 7 single, 2 multi, 1 dragdrop. Right answers of the single questions: a 1, b 3, c 1, d 2. The right answer is the longest option in 1 of 7.
- Check: `npx tsx factory/check-quiz.ts clcor 55-cloud-meetings` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-23)

`https://help.webex.com/en-us/article/`: `ov50hy`, `txzp4bb`, `n3ijtao`, `nlapmibb`, `n5uf91x`, `nqmr56k`, `5suuxb`, `n8pgczj`, `nsxa4hz`, whole pages with `curl`, all answered 200. `www.cisco.com` was not needed. No refusal. No instruction addressed to an AI in the text read.

## Doubts

1. Question 8: the policy is a **block** list on purpose. The page doesn't say how a person who isn't signed in is treated when only approved domains are allowed. All the people were invited, so the setting about colleagues who weren't invited doesn't matter.
2. Question 10: `n5uf91x` ranks user setting, site and session type at the same level. The stem says that no user setting or session type changes the feature.
3. Question 6: the approved external list contains "Webex sites". That each site of the same company must be added follows from this rule; the page has no example with two sites of one partner. The stem excludes a restriction on the supplier's side.
4. Question 7: the page describes the effect of a shorter period in its questions and answers ("applies to all recordings, new or old"). The two periods are given in the stem.
5. Question 9: the page names a TLS connectivity issue as a cause of the retry through the PSTN. The expired certificate is the evidence of the exhibit, not an example of the page.

## Chapter to complete / correct

`55-cloud-meetings`: nothing wrong found on the points tested. Optional:

- Section `site-accounts`, end of the first paragraph on automatic licenses: if no host license is left, the user of both groups receives the attendee role. Source: https://help.webex.com/en-us/article/n3ijtao
- The additions of `Q-clcor-5d.md` remain valid.

Mock exam: `clcor-5d-meet-template-build` has an action whose id is `off`, a word that YAML 1.1 parsers read as false (rule of wave 15). The checker of the repository accepts it. Rename it, for example `disable`, in the body and in the sequence.
