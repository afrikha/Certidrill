# Q-wlcor-1a — QUESTIONS, WLCOR domain `rf`, objectives 1.1.1 and 1.2.1 (2026-12-23)

## Result

48 files in `content/wlcor/questions/rf/`, prefix `wlcor-1a-`: 30 for `1.1.1`, 18 for `1.2.1`.

- Types: 35 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 24 medium, 12 hard. 18 questions have an exhibit.
- The correct answer is the longest option in 8 of the 35 `single` questions (limit: 11). Its position: a 7, b 10, c 11, d 7.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-1a-`: `0 problem(s)`. `content:validate` gives no warning on the references.
- The main calculations (path loss, link levels, delays, Fresnel radius, order of levels) were checked with a script.

## Sources

www.cisco.com pages were read with WebFetch, which returns extracts chosen by a tool, not full pages. Long pages (RF reference guide, best practices, AP configuration, RRM) were read in part.

- The three ITU recommendations (P.1238-11, P.525-4, P.526-15) were read in the PDF text saved today by C-wlcor-1; the PDF files were downloaded again with curl and answered. The P.1238 passages were read in edition 10; their key phrases were then searched and found in edition 11. The references point to their `/rec/` pages, the only ITU path that `lib/vendors.ts` accepts. These pages lead to the PDF. Newer editions may exist: not checked.
- Meraki pages: read from the text saved today by C-wlcor-1, and opened again to check the address and the title.
- The titles of the Cisco E-Learning pages (3.7.2, 3.7.3, 3.7.4) are their section headings.
- The title of the best practices guide is the one already used in the bank: the extract didn't show it.

## Points for the reviewer

1. **Old sources.** The definitions of refraction, diffraction and scattering come from an old Cisco E-Learning course, and the voice facts (reciprocal gain, matched power) from an old VoWLAN guide. Only general principles are taken from them.
2. **Losses per material, sensitivities and coefficients** are in the stem or the exhibit. The sensitivity tables use values close to one access point guide, attributed to a client or to no model.
3. **`wlcor-1a-order-required-level`** gives no table. It relies only on the direction of the change (higher MCS, wider channel), which the sensitivity table of the guide shows. The reason given (more noise in a wider channel) is general knowledge, as C-wlcor-1 says (doubt 7).
4. **`wlcor-1a-read-client-detail`** says in the stem that the values are measured by the access point (C-wlcor-1, doubt 10).
5. **`wlcor-1a-power-level-number`**: the columns are those of the 17.18 guide. The guide prints an asterisk before some power values; it is left out and nothing depends on it.
6. **`wlcor-1a-directional-against-late-copies`** and **`-longer-delay-spread`**: the ITU text states the effect for a line-of-sight path, which the stems say.
7. **Overlap.** No file of the batches 1b, 1c or 1d was in the folder when this batch was finished, so nothing could be compared. To compare later: `survey-offset-weakest-device`, `improve-uplink-level` and `optimistic-survey` with 1b (1.2.3); `max-distance-doublings`, `limiting-direction` and `read-client-detail` with 1c (1.2.4, 1.3.1).

## Rule slips and access

- **Two slips on www.cisco.com**: the fetch of the note 82068 (omni and directional antennas) went out with a shell command, and the E-Learning pages 3.7.5 and 3.7.1 were fetched in one message. The other fetches were alone. No curl on that site.
- No page refused access. No instruction addressed to an AI was seen. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- None required. Optional, chapter 13, "a wider channel lets more noise in": more streams also need a stronger signal (HE20, MCS 11, 5 GHz radio: -66 dBm with one stream, -60 dBm with four). Source: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/cw916x/cw9166/install-guide/b-hig-cw9166i/tx-power-rx-sensitivity.html
