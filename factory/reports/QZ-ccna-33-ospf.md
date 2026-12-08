# QZ-ccna-33-ospf — report

File: `content/ccna/quizzes/33-ospf.yaml` (10 questions, English only). `npx tsx factory/check-quiz.ts ccna 33-ospf` → 0 problem(s), 0 warning(s).

Objectives: 3.3.1 (q1, q5, q7), 3.3.2 (q4, q6), 3.3.3 (q2, q9, q10), 3.3.4 (q3, q8). Positions 6–10: multi, single, dragdrop, multi, dragdrop.

## Pages fetched (2026-12-07/08)

- Understand OSPF Neighbor States (13685-13): 2-Way = DR/BDR election, ExStart primary, Exchange = DBD packets, Loading.
- Catalyst 9300 IOS XE 17.12 "Configuring OSPF": router ID = highest interface address, loopback preferred; hello 10 s, dead 4 × hello.
- OSPF Command Reference "ip ospf fast-reroute per-prefix through R": priority 0–255, default 1, 0 = never DR/BDR, multiaccess only; network types; router-id must be unique and takes effect at reload or process restart; "by default, the dead interval is 4 times the hello interval".
- Review OSPF FAQ (9237-9): no DR on point-to-point links.
- RFC 2328 section 9.4 (and 7.3): BDR promoted when no DR is declared, new BDR elected, existing DR accepted regardless of priority.

## Doubts and unverified points

- **Chapter doubt (OSPFv3 router ID, section `ospfv3` and its Exam trap)**: the chapter says an IPv6-only router needs `router-id` or OSPFv3 does not start. The caller reports that Cisco's IPv6 command reference says recent IOS XE picks one automatically. To be settled by the correction pass. No quiz question relies on it.
- q3: the rule "loopback preferred, highest address" is from the Catalyst 9300 guide. That a loopback not matched by any `network` statement can still give the router ID is my reading of the rule (it is not stated in so many words on a fetched page).
- q5/q6: `FULL/  -` and priority 0 for a point-to-point neighbor, and "EXSTART = MTU mismatch", come from the chapter. No fetched page shows them explicitly (the mock bank cites 13689-17 and 13688-16, which I did not fetch to save the fetch budget).
- q7: relies on the dead interval following a configured hello interval (4 × hello) when no dead interval is configured. Cisco states the 4 × hello default. The `| include Timer` output line copies the format used in the chapter and the mock bank.
- Chapter `point-to-point` Exam trap ("if only one end is point-to-point… neighbors can reach Full, yet routes are missing"): not checked against a fetched page; not used.
- The OSPF FAQ (9237-9) does not describe router ID selection (only "highest IP address" in an error-message answer). It is not a good source for that topic.

No chapter or mock-exam question edited.
