# FIX-clcor-bank-callcontrol-1 — correction pass, CLCOR, `clcor-3a-*`, `clcor-3b-*`, `clcor-3c-*` (2026-12-23)

161 questions read (3a 52, 3b 50, 3c 59); 14 files changed, 0 in 3b. No wrong key was found. Counts of the pattern exhibits, masks, discards, schedules and local route groups were checked again by reading, without a script, and agree with the keys.

Checks: `factory/validate.ts` on the three prefixes, 0 problem; `content:validate -- --cert clcor`, 0 problem, 0 warning.

`SG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_ ; `FG/` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/ ; `CVD12` = https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html

## Changed files

- `clcor-3a-incoming-ring`: rewritten. It had the same answer as `clcor-3a-wrong-trunk-class` (set the trunk to OffNet). It now asks for the classification of two trunks, one internal and one to the provider. Source: `FG/cucm_mp_e7a4c89c_00_external-call-transfer-restrictions-12-0.html`
- `clcor-3a-closer-beats-block`: doubt 5 of Q-clcor-3a settled. The design guide says that a blocked pattern "must be at least as specific as the route patterns". Added to the explanation; this page replaces the 5.x guide in the references. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/4x/42dialpl.html
- `clcor-3a-forward-all-policy`: with the activating policy, Unified CM fills in the Forward All fields at each activation. The exhibit now says that the line has never been forwarded, and the explanation gives this behavior. Source: `FG/cucm_mp_c9779fc8_00_call-forwarding-12-0.html`
- `clcor-3a-significant-digits`: the page defines the two fields, but the text read doesn't state their order. The stem now gives it. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_1_3/ccmcfg/b06trunk.html
- `clcor-3a-conference-drop`: the explanation now says that the guide recommends Never against accidental ends. Source: `FG/cucm_mp_a61d542b_00_ad-hoc-conferencing-12-0.html`
- `clcor-3a-uri-alias`: the stem says that the caller's calling search space reaches the URI and the line; reference title corrected. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- `clcor-3a-night-schedule`, `clcor-3a-three-measures`, `clcor-3a-translation-second-search`: title of the same PDF corrected ("Release 15", as on its cover).
- `clcor-3c-lrg-falls-to-standard`: rewritten. It tested the same decision as `clcor-3c-lrg-match-call-exit`. It now asks where to add the Standard Local Route Group in the route list. Source: `CVD12`
- `clcor-3c-lrg-match-call-exit`, `clcor-3c-lrg-which-sites-fail`: the stem now gives the rule for a local route group without a value. Source: `CVD12`
- `clcor-3c-lrg-two-facts`: option b was ambiguous ("add names to the default local route group"); reworded. Source: `SG/chapter_010010.html`
- `clcor-3c-tod-holiday-agents-ring`: rewritten. It had the same answer as `clcor-3c-tod-fallback-listed-first` (list the scheduled partition first). The fault is now a holiday period that is too short. Source: https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_2_1/ccmsys/a03tod.html

## Doubts settled without a change

- Route list settings replace those of the route pattern; order discard, called party transformation, prefix; Top Down and Circular for route groups; a hunt pilot overrides the partitions of its members: stated in the 4.x design guide.
- Only the hunt pilot's time settings count; Call Forward All after closing gives a fast busy tone; the start time must precede the end time: 4.2 page on time-of-day routing.
- Route filters only with `@`; a trunk used directly by a route pattern isn't available for a route group; a route list contains only route groups and local route groups: `SG/chapter_010010.html`.
- Editing a route pattern resets the trunk to which it points; Run On All Active Unified CM Nodes; **Do Not Wait For Interdigit Timeout On Subsequent Hops** for fixed lengths only; called party transformation CSS of a device pool without effect for phones: `CVD12`.
- SIP trunks use only the type Unknown; transformation patterns in a non-null partition that isn't used for routing: `SG/chapter_010110.html`.
- Rerouting calling search space of the trunk to Unity Connection: note 119337.
- Close pairs compared, also with `clcor-3d-fac-*` and `clcor-3d-up-*`: no other pair has the same decision with the same facts. The titles of 3e and 3f show no overlap, except restriction tables (`clcor-3f-uc-restriction-table-order`), which is a different decision from `clcor-3a-voicemail-rerouting`.

## Not confirmed / left as is

- **Local route group without a value**: the validated design 12.x speaks of a fallback to the Standard Local Route Group, the last entry of its route lists, and of failed calls when no entry is valid. It has no general sentence on the next entry, and the guide for 15 says nothing. The stems give the rule, except `lrg-new-site-no-exit`, where the only entry has no value.
- **Closest transformation pattern** (`clcor-3b-tp-closest-transformation`): no sentence found; the stem gives the rule.
- `clcor-3a-translation-opens-exit`, `clcor-3b-tp-two-translations-chain`, `clcor-3c-lrg-voicemail-callout`: applications of documented rules, not Cisco examples.
- Not read again in this pass: note 200477, note 214218, note 117727, note 109588, the 5.x design guide, the 4.2 pages on partitions, route plans and time periods, the 12.5 troubleshooting guide, and the 12.5 device mobility chapter. The Q- reports read them.
- `clbpa15x.pdf` has the old title in other CLCOR files outside this scope (domain `design` and the quizzes 11, 13, 14 and 15).

## Priority for the human review

- `clcor-3c-lrg-match-call-exit` and `clcor-3c-lrg-which-sites-fail`: the skipped entry is taken from a design guide for 12.x; check it once on a release 15 system.
- `clcor-3a-significant-digits`: field names and order from a 4.1(3) page; check the labels on release 15.

## Access

- **Two slips**: the WebFetch of the call forwarding page went out in the same message as another www.cisco.com WebFetch, and that of the ad hoc conferencing page with a shell command. The others were alone. No `curl`, no refusal, no instruction to an AI seen, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `35-authorization-codes-toll-fraud`, section `css-protections`: with **With Activating Device/Line CSS**, Unified CM fills in the Forward All calling search spaces with those of the line and the phone at each activation, so a value written by hand doesn't last. Source: `FG/cucm_mp_c9779fc8_00_call-forwarding-12-0.html`
