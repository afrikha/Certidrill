# QZ-clcor-56-cloud-messaging — end-of-chapter quiz (2026-12-23)

File: `content/clcor/quizzes/56-cloud-messaging.yaml`, 10 questions, English only, draft. World: Webex App messaging, managed in Control Hub.

- Objective 5.6.1 ×10. Difficulty 1, 1, 2, 2, 2, then 3 ×5.
- Types: 6 single, 3 multi, 1 dragdrop. Right answers of the single questions: a 2, b 1, c 2, d 1.
- Check: `npx tsx factory/check-quiz.ts clcor 56-cloud-messaging` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-23)

`https://help.webex.com/en-us/article/`: `agrt8`, `ne9iydeb`, `pesuw`, `baztm6`, `nvxjt52`, `nr70c1m`, `nwiba54`, `6kmeef`, `n0wbhrz`, `gw1w6c`, `n5uf91x`, `nqmr56k`, whole pages with `curl`, all answered 200. `www.cisco.com` was not needed. No refusal. No instruction addressed to an AI in the text read.

## Doubts

1. Questions 3 and 10 use **Allow selected groups only** with a **block** list only: with an allow list, the page contradicts itself (C-clcor-9).
2. Question 6: the page doesn't name the groups that are on neither list. It says that other groups can't communicate with a blocked group, and that an allowed group can communicate with everyone. The right pairs rest on the second sentence.
3. Question 7: **Restrict external file sharing** isn't mentioned, because the page describes it in two ways.
4. Question 8: the page limits the hold to spaces "owned by your organization". That the partner's own retention then applies follows from the space policy page. The stem says that nobody at the partner is under a hold.
5. Question 9: the page calls the switch **Group Spaces**. The exhibit describes it in words, because the name alone doesn't say what it does.
6. Question 2: the delay (up to 8 hours) comes from the page of the settings templates, which speaks of settings at the level of the organization, of a template or of a user.

## Chapter to complete / correct

`56-cloud-messaging`: nothing wrong found on the points tested. To complete:

- Section `internal`: enforcement. The page says that the policy "typically involves removing violating users in group spaces and putting 1:1 spaces into read-only mode", when people are added to a space and when a user changes groups. So, unlike External Communication, this policy can remove an existing member. The key point "A new restriction applies to people who join. It doesn't remove existing members" is true for External Communication only and should say so. Source: https://help.webex.com/en-us/article/ne9iydeb
- The additions of `Q-clcor-5d.md` remain valid.
