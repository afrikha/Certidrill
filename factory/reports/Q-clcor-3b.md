# Q-clcor-3b — questions 3.3.1 and 3.3.2 (2026-12-23)

50 questions in `content/clcor/questions/callcontrol/`: 3.3.1 = 23, 3.3.2 = 27. Types: single 37, multi 8, dragdrop 3, ordering 2 (the task's approximate mix added up to 49). Difficulty: 13 easy, 25 medium, 12 hard. 16 exhibits. Right answers of the singles: a 8, b 11, c 8, d 10.

Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3b-`, 0 problem. Correct answer longest option, ties included, in 13 of 37 singles; strictly longest in fewer than a third (most of the 13 are ties between patterns, numbers or names).

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- Guide for 15, call routing (`chapter_010010`) and calling party normalization (`chapter_010110`).
- Validated design 12.x, call control (characters 0 to 200,000).
- 4.x design guide, dial plan (`https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/4x/42dialpl.html`): the HTML page opens today (first 100,000 characters).
- System guide 4.2(1), route plans; tech notes 214218 (OPTIONS ping) and 117727 (route pattern, list, group).

## Facts that rest on older guides

- **Route list settings replace those of the route pattern**: 4.x design guide ("completely overrides") and 4.2 guide. Used in `rp-route-list-override`.
- **Next member tried when a device is busy or out of service**: 4.2 guide. Used in `rp-failover-trace`; the exhibit gives the state of each gateway.
- **Circular and Top Down for route groups**: the 4.x design guide says that route groups support both. The guide for 15 describes them on the line group page, where the text on Circular says "(n+1)th member of a route group". The validated design uses Circular for a route group of gateways. Used in `rp-circular-next-member` and `rp-top-down-backup`.
- **Order discard, mask, prefix**: the 4.x design guide states it ("in the order indicated"). `tp-discard-mask-prefix` gives the order in the stem, so it doesn't rest on this page.

## Doubts

- `Use Originator's Calling Search Space`, `Do Not Wait For Interdigit Timeout On Subsequent Hops` and `Run On All Active Unified CM Nodes` are described in the validated design 12.x; the extract of the guide for 15 doesn't treat the first two.
- `tp-closest-transformation`: that the closest transformation pattern is applied is stated in the stem; the validated design uses overlapping patterns in this way, but no sentence was found that states the rule.
- `tp-two-translations-chain`: two translations in a row are an application of the documented rule ("routes the call again"), not a Cisco example with the same numbers.
- Not asked, as listed in C-clcor-5: Stop Routing flags, default algorithm of a route group, transformation CSS together with route list transformations, strip digits in the prefix field, a device in several route groups.

## Access

- **One slip**: the first WebFetch of the validated design (`control.html`) went out in the same message as a local shell command (`ls`). Every other `www.cisco.com` fetch was alone in its message. No `curl` there.
- The 11.5(1)SU1 chapter on transformation patterns opens on a landing page: not used, not cited.
- No refusal, and no instruction to an AI seen. No git, no page saved.
- The other batches of the domain had no file in the folder at the last check, so the drafts couldn't be compared with them. Possible neighbours: 3a (digit analysis), 3c (CSS, local route group) with `tp-second-search-css-too-narrow`, `tp-use-originator-css`, `tp-format-per-gateway`.

## Chapter to complete / correct

No error found in chapters 33 and 34. Two optional additions:

- Chapter 34, `digit-tools`, after "Translation patterns, route patterns, route lists and transformation patterns use the same few tools.": the order is discard, then mask, then prefix. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/4x/42dialpl.html
- Chapter 33, `routing-chain`, after "A route pattern can also point **directly** to one gateway or trunk, but there is no second choice": editing a pattern resets the device to which it points, so the validated design uses a route list even for one trunk. In `trunks`, the setting **Run On All Active Unified CM Nodes** isn't taught. Both are asked (`rp-pattern-resets-trunk`, `rp-run-on-all-nodes`). Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
