# Q-clcor-3c — questions 3.3.3, 3.3.4 and 3.3.5 (2026-12-23)

59 questions in `content/clcor/questions/callcontrol/`: 3.3.3 = 18, 3.3.4 = 14, 3.3.5 = 27. Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 29 medium, 15 hard. 25 exhibits, all of 15 lines at most. Right answers of the singles: a 10, b 11, c 11, d 11.

Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-3c-`, 0 problem; `content:validate`, 0 problem, 0 warning. The correct answer is the only longest option in 7 of 43 singles, and ties for longest in 6 more. The matches of the hardest pattern exhibits were replayed with a short script (arithmetic only, not a cluster).

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- Guide for 15: call routing (`chapter_010010`) and partitions (`chapter_010000`).
- Validated design 12.x, call control, whole page in three reads.
- Troubleshooting Guide 12.5(1), dial plans; notes 22325 (partitions and CSS) and 109588 (time-of-day example); Device Mobility chapter of the 12.5(1)SU4 feature guide.
- Old guides that still open: system guide 4.2(1), time-of-day routing and partitions; administration guide 4.2(1), time period; 4.x design guide, dial plan (whole page).

## Facts that rest on older guides

- **End time later than start time, night cut in two periods, a period in use can't be deleted**: 4.2 guides (`tod-two-periods-night`, `tod-period-facts`). The guide for 15 sends the reader to the online help for these fields.
- **Time-of-day settings apply to the hunt pilot, not to its member lines**: 4.2 (`tod-hunt-pilot-not-lines`). The stem says "a Unified CM cluster", without a release.
- **Call Forward All set during open hours, fast busy after closing**: 4.2 (`tod-forwarding-after-hours`), same wording of the stem.
- **Design with an unrestricted list on the phone and blocking patterns on the line**: 4.x design guide (`css-count-two-designs`, `css-line-device-roles`, `css-block-one-prefix`). The stems describe the design; the count needs no formula from memory.
- **Device mobility**: 12.5 guide; the stem of `css-roaming-phone` states the rule.

## Doubts

- **Local route group without a value**: the validated design 12.x says that the route list goes on to the next entry, and that calls fail if no entry is valid. The guide for 15 doesn't treat this case. Used in `lrg-falls-to-standard`, `lrg-which-sites-fail`, `lrg-new-site-no-exit`, `lrg-match-call-exit`.
- **Local route group of a call that enters by a trunk** (`lrg-voicemail-callout`): the documented rule is the device pool of the originating device, and the validated design gives applications a device pool with route groups for this reason. No Cisco page shows this exact call.
- **Local route group with extension mobility** (`lrg-extension-mobility`): application of two documented rules; the stem states that the phone keeps its device settings.
- **Number of characters in a CSS**: the guide for 15 gives 1024 for the list, note 22325 gives 512 for one CSS and 1024 for the combined one. `css-short-partition-names` gives no figure.
- **Renaming a partition**: note 22325 says that the partition stops working until a restart (old releases). Not tested.
- Not asked: local route group of a forwarded call, overlapping periods, calls in progress when a schedule ends, `Year on` as a range of dates (note 109588 gives a range, the 4.2 guide a single date).

## Overlap with other batches

Compared with `clcor-3a-`, `clcor-3b-` and `clcor-1a-`. No file of 3d, 3e or 3f was in the folder at the last check. 3d (tools) can meet `css-call-works-one-way` and `css-match-symptom-cause`.

## Access

- Every `www.cisco.com` WebFetch was alone in its message. No `curl` there, no refusal, no instruction to an AI seen. No git, no sub-agent, no page saved.

## Chapter to complete / correct

No error found in chapters 32 and 33. Optional additions:

- Chapter 33, `local-route-group`, after "During the call, Unified CM replaces it with the route group written in the **device pool of the calling device**.": a name left at `<None>` in the device pool is skipped, and the route list goes on to its next entry; if no entry has a value, the call fails. The validated design ends each list with the Standard Local Route Group. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
- Chapter 32, `time-of-day`, after "Outside it, the partition is left out of the search, as if it weren't in the CSS.": for a hunt pilot, only its own partition counts, not those of the member lines; a Call Forward All to a number whose partition is closed gives a fast busy tone. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_2_1/ccmsys/a03tod.html
- Chapter 32, `class-of-service`, after "Other objects have a CSS too:": a member of a pickup group needs the partition of the group in the CSS. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/trouble/12_5_1/cucm_b_troubleshooting-guide-1251/cucm_b_troubleshooting-guide-1251_chapter_0101.html
- Chapter 32, `line-and-device-css`, after "The device CSS keeps only what everybody needs, such as the emergency numbers.": with extension mobility, the line CSS follows the user and the device CSS stays with the phone, so the local emergency numbers belong on the device. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
