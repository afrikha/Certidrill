# QZ-dcnauto-31-ncclient — quiz of chapter 31 (objective 3.1.1), 2026-12-22

10 questions: 6 single, 1 multi (three answers), 2 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3. The correct option is the longest one in 2 of the 6 `single`. `check-quiz.ts`: 0 problem, 0 warning.

## How the content was checked

- **Pages fetched today**: NETCONF Agent chapter of the NX-OS 10.6(x) Programmability Guide, RFC 6241 (characters 0 to 200000), ncclient `manager` page. Read through a page summariser: short quotes, not checked character by character.
- **Run with ncclient 0.7.2 against a local stand-in NETCONF server** (copy of the one of C-dcnauto-4, with a confirm timer and `persist` added): results of questions 3, 5 and 10, `data-exists` for `create`. This shows what ncclient sends and that the reasoning is consistent, not what a real switch does.
- **Not run**: question 7 as a sequence, question 8 (loss of the management path), question 9 (read only).

## Doubts

- Question 5 (shared candidate): the RFC says that the candidate "can be shared among multiple sessions"; the chapter says that it is shared on NX-OS. The page read does not state it in those words.
- Question 4: the Cisco guide warns that `replace` "sometimes might not work due to run-time default values". The question asks where to put the attribute, not whether the switch accepts the payload.
- Question 7 does not depend on what `cancel-commit` does to the candidate: `discard_changes()` comes after it in every case.
- Question 10, N9K-2: the RFC gives no separate sentence for `persist` without a confirmation; the timeout rule applies in general, and `persist` only covers the end of the session.

## Chapter to complete / correct

`31-ncclient`:
- "Second `commit()` | Confirms. Without it, the switch restores the previous configuration": add that this is also true with `persist`, which protects from the end of the session and not from the timer. Source: https://www.rfc-editor.org/rfc/rfc6241 (section 8.4).
- "| `m.locked("candidate")` | The candidate is shared: without the lock, your commit also applies the edits of others |": right; the source to add is https://www.rfc-editor.org/rfc/rfc6241 (section 8.3).
- The additions already asked in `Q-dcnauto-3a.md` remain valid; the guide read today confirms the 250,000 objects and "the running configuration for the same property must not be edited".

No mock-exam question of 3.1.1 was found wrong.

## Access

No site refused access.
