# QZ-wlsi-11-switching-operating-modes — end-of-chapter quiz (2026-12-23)

`content/wlsi/quizzes/11-switching-operating-modes.yaml`: 10 questions on 1.1.1 (single 6, multi 1, dragdrop 2, ordering 1). `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 6 singles.

## Sources (www.cisco.com, WebFetch, extracts and not full pages)

- 17.18 configuration guide, `m-sniffer-cg.html` (three parts): states of a WLAN, 16 VLANs per access point, 128 kbps, guest access with local authentication.
- FlexConnect branch deployment guide (two parts): 300 ms and 100 ms, two RADIUS servers in standalone mode, returned VLAN missing on the access point.
- Notes 213945 and 213921: VLAN of a centrally switched WLAN, no relay on the access point, same VLAN name in both profiles.

## Doubts

- The "round-trip time of 100 ms" beside the 128 kbps (question 8) comes from the chapter; the extract read today shows only the bandwidth sentence. The site of the question fails both values, so the answer doesn't depend on it.
- Question 4: "16 VLANs per AP" doesn't say "locally switched". The count of the question follows note 213945 (the access point isn't aware of the VLAN of a centrally switched WLAN).
- Exhibits are shortened, with invented names and addresses.

## Rules and access

Every www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- No sentence of `11-switching-operating-modes` was found wrong.
- Same chapter, "Connected and standalone: what survives": the additions requested in `Q-wlsi-1a.md` still apply; no question rests on them.
