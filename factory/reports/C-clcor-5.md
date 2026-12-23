# C-clcor-5 — course chapters 32, 33, 34, 35 (2026-12-23)

| Chapter | Words | Objectives |
|---|---|---|
| `32-partitions-css-time-of-day` | 2,149 | 3.3.5, 3.3.4 |
| `33-route-patterns-lists-groups` | 2,146 | 3.3.1, 3.3.3 |
| `34-translation-transformation` | 2,148 | 3.3.2 |
| `35-authorization-codes-toll-fraud` | 2,153 | 3.3.6, 3.2.1 |

Check: `check-cert.ts clcor` on the four chapters, 0 problem.

## Settled: points that were open in the pipeline notes

- **Order of partitions as a tie-breaker**: settled by pages that open today. Troubleshooting Guide 12.5(1), "Dial Plans and Routing Issues" (`UC/cucm/trouble/12_5_1/cucm_b_troubleshooting-guide-1251/cucm_b_troubleshooting-guide-1251_chapter_0101.html`): the best pattern of each partition, then the best of these; for an equal match, the partition listed first; null partition last. Same rule in the 4.1(3) and 10.0(1) system guides below.
- **Closest match before order**: 4.1(3) page: the order "serves only to break ties when equally good matches occur in two different partitions".
- **Line CSS before device CSS**: 4.1(3) page ("places the line calling search space in front of the device calling search space") and tech note 22325. The guide for 15 only says that the two are combined.

## Sources read (www.cisco.com with WebFetch, which returns extracts)

`UC/` = `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/`; `SG/`, `FG/`, `SD/` as in R-cisco-30.

| Subject | Page |
|---|---|
| Route patterns, lists, groups, local route group, translation and transformation patterns, schedules | `SG/` chapter_010010 |
| Partitions, CSS, time zone of a partition, class of service table | `SG/` chapter_010000 |
| Calling party normalization | `SG/` chapter_010110 |
| FAC and CMC | `FG/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html`; `SD/voice-unified-communications/unified-communications-manager-callmanager/81541-fac-config-ex.html` |
| OffNet transfer, classification, ad hoc conference | `FG/cucm_mp_e7a4c89c_00_external-call-transfer-restrictions-12-0.html` (and its 14SU2 version) |
| Call Forward All CSS policy | `FG/cucm_mp_c9779fc8_00_call-forwarding-12-0.html` |
| Partitions and CSS, trace fields, `<None>` | `SD/voice-unified-communications/unified-communications-manager-callmanager/22325-part-css-tn.html` |
| Time-of-day example | same folder, `109588-tod-routing-example00.html` |
| OPTIONS ping | `SD/unified-communications/unified-communications-manager-callmanager/214218-configure-options-ping-between-cucm-and.html` |
| Validated design 12.x, call control (normalization, CSS, local route groups, localization) | `https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html` (characters 0 to 198,000) |
| Validated design 14, security (toll fraud) | `https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/security.html` (first 100,000 characters) |
| Preferred Architecture 15 overview (+E.164 routing, toll fraud) | `https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf` |
| Old guides that still open | `https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/` + `4_1_3/ccmsys/a03ptcss.html`, `4_2_1/ccmsys/a03rp.html`, `4_2_1/ccmsys/a03tod.html`, `4_2_1/ccmcfg/b03rtpat.html`, `4_2_1/ccmcfg/b03rtgrp.html` |
| System guide 10.0(1), route plans (Japanese page) | `https://www.cisco.com/c/ja_jp/td/docs/vauc/callcntrl/ucmgr-callmgr-/cg/001/CUCM_BK_SE5FCFB6_00_cucm-system-guide-100/CUCM_BK_SE5FCFB6_00_cucm-system-guide-100_chapter_010000.html` |

## Doubts (question writers: don't rest a question on these)

- **Facts found only in guides older than 15**, taught without a version: transformations of a route list override those of the route pattern (4.2, 10.0); Top Down and Circular for route groups (4.2); a time period can't cross midnight (4.2); the next member is tried when a device is busy or out of service (4.2). A question may use them if the exhibit gives the setting and its effect.
- **Default distribution algorithm of a route group**: Circular in 4.2, not found for 15. Not taught.
- **A device in several route groups**: "only one" in 4.2, allowed in the guide for 15. Not taught.
- **Stop Routing flags**: the three parameters exist (10.0 guide). Their defaults were seen only in community posts that disagree. The chapter gives no default; that True means "stop" is read from the names and those posts.
- **Overlapping time periods, a date against a weekday, calls in progress when a schedule ends**: no page found. Not taught.
- **Time zone Originating Device for a call that comes from a trunk**: not described. Use a phone as the caller.
- **Order of discard digits, mask and prefix when all three are set**: the pages list the fields in this order but don't state that they apply in it. Examples use a mask alone, or discard then prefix (as the validated design does).
- **A transformation CSS on the gateway together with route list transformations**: no page found on which one wins.
- **Local route group of a forwarded or transferred call**: not described. Questions should use a direct call from a phone.
- **FAC and speed dials**: the guide for 15 contradicts itself (interactions table: possible with pauses; restrictions table: codes can't be configured on speed-dial buttons). Not taught.
- **`+` and Unity Connection**: `SG/` chapter_010110 says not supported, Preferred Architecture 15 says +E.164 extensions are supported. Not taught here; chapter 38 should avoid it.
- **Block pattern in the line CSS beaten by a closer pattern in the device CSS** (chapter 32) and the **permanent fallback partition** for day and night numbers: applications of the documented matching rules, not designs copied from a Cisco page.
- **Prefix and strip in one field** (`+:1`): the table shows prefix, then number of digits to strip; the text of the extract said the opposite. Not taught.

## Access

- `UC/cucm/admin/10_0_1/…` and `UC/cucm/admin/9_0_1/…` (English) open on a landing page; not cited.
- The validated design 15 PDF `control.pdf` is over the size limit of the tool: not read. The design facts come from 12.x and 14, and agree with the Preferred Architecture 15 overview.
- Every `www.cisco.com` WebFetch was alone in its message; no `curl` there, no refusal, no instruction to an AI seen.
- **One slip**: a `git status --short` was run (read-only) in the first message, before the rules file had been read. No other git command.
- WebSearch was used to find page addresses; no fact rests on a search summary alone, except the note above on the Stop Routing flags.

## Chapter to complete / correct

None in these four chapters. Chapters 31 and 36 did not exist when these were written: check that 31 defines the closest match, urgent priority and T302, and that 36 presents Dialed Number Analyzer, because 32 and 33 refer to them.
