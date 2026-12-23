# QZ-wlcor-72-netconf-yang — quiz of chapter `72-netconf-yang` (2026-12-23)

`npx tsx factory/check-quiz.ts wlcor 72-netconf-yang`: 0 problem(s), 0 warning(s). 10 questions, objective 7.2.1: 7 single, 1 dragdrop, 1 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Right answers of the `single` questions: a 2, b 2, c 2, d 1. The right answer is the longest option in 1 of 7 (tie).
- Pages read: RFC 6241 and RFC 7950 (full text), the ncclient manager page, and the NETCONF page of the 17.18 programmability guide (WebFetch, extract).
- Nothing was sent to a real controller.

## Overlap with the bank

The 19 `wlcor-7a-nc-*` questions were read first. The nearest ones:

- `nc-replace-loses-security`: question 4 has the opposite case (no `operation`, so a merge that keeps the security).
- `nc-create-every-night`: question 10 also runs every night, but compares `delete`, `remove` and the default operation.
- `nc-candidate-lock-refused`: question 8 asks what a `commit` applies when the candidate is shared.

## Doubts

- Questions 4 and 10 rest on RFC 6241. The controller's guide has no example of these operations on a WLAN. The stem of question 10 names the RFC, and its exhibit is a table, because the keys of the list `wlan-cfg-entry` weren't confirmed (report C-wlcor-9).
- Question 6: the page says that the user must have privilege level 15. It doesn't give the error text for a lower level, so the stem quotes none. Read-only users of level 1 aren't tested: the extract of the 17.18 page doesn't mention them.
- Question 9: whether the lock must also cover running isn't tested. The stem speaks of the candidate only.
- Not tested, as asked by C-wlcor-9: saving to startup, the deletion example of the deployment guide, keys in a URL, named AAA lists.

## Chapter to complete / correct

- Chapter `72-netconf-yang`, sentence "`discard_changes()` removes an old draft before the new work." comes after `m.locked("candidate")` in the script. RFC 6241, section 7.5, says that the lock isn't granted if the candidate has uncommitted changes. An old draft would therefore make the lock fail before `discard_changes()` is reached. Call `discard_changes()` before the lock, or change the sentence. Source: https://www.rfc-editor.org/rfc/rfc6241.txt
- Same chapter, possible addition: the changes that are not committed are discarded when the lock is released (RFC 6241, section 8.3.5.2). Same source.
- The sentence "Since IOS XE 17.5, a user of privilege **1** can be allowed to read" wasn't found in the extract of the 17.18 page. It comes from the deployment guide: confirm it there.

## Access

- One page of `www.cisco.com` read, alone in its message. No `curl` on that site, no git, no sub-agent. No page addressed an instruction to an AI.
