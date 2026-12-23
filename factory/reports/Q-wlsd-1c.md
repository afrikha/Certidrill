# Q-wlsd-1c — question report (2026-12-23)

52 standalone questions in `content/wlsd/questions/survey/`, prefix `wlsd-1c-`, English only, all `draft`.

| | |
|---|---|
| Objectives | 1.3.1: 16, 1.4.1: 19, 1.5.1: 17 |
| Types | single 37, multi 9, dragdrop 4, ordering 2 (the task's approximate mix adds up to 53) |
| Difficulty | easy 14, medium 25, hard 13 |
| Exhibits | 17 |
| Right answer in `single` | a 9, b 10, c 10, d 8; longest option in 4 of 37 |

Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-1c-` → `52 files, 0 problem(s)`.

## Access and rules

- **Rule slip, once**: the WebFetch of the CleanAir chapter (www.cisco.com) went out in the same message as a local `ls` of the scratch folder. The 12 other www.cisco.com WebFetch calls were alone in their message. No `curl` on that site.
- Other sites (Meraki, Hamina, Ekahau, Oscium, Cornell LII): `curl` with its own User-Agent, no refusal.
- The Hamina pages point readers to an `llms.txt` index: ignored.
- No git command, no sub-agent, pages kept in the private scratch folder.

## Sources read

- www.cisco.com (WebFetch extracts, check the wording before quoting): site survey guidelines (116057), site survey FAQ (68666), CleanAir, spectrum analysis and configuration model chapters (17.18), CW9176 deployment guide, design guide for large public networks (first 100,000 characters), best practices (characters 0 to 250,000), VoWLAN troubleshooting guide (site survey chapter). Wireless Phone 9821 guide: WebFetch couldn't decode the PDF; the text was extracted from the copy that it saved. The spectrum analysis chapter and the phone guide are not cited.
- documentation.meraki.com: site surveys, GNSS validation. docs.hamina.com: site surveys, AP on a stick, surveys to design. www.ekahau.com: five articles. www.oscium.com: Chanalyzer. 47 CFR 15.407.

## Choices

- Powers, thresholds, losses, documentation of a model and rules of a design are in the stem or the exhibit. All budgets were recomputed.
- No question on: the order of spectrum analysis and design, AP on a stick as an addition or an alternative to a model, the distance for measuring a wall, the command of site survey mode, the 20 % retry value, an overlap percentage.
- Four drafts repeated a decision or a scenario of `wlsd-1d-`: three were replaced (zone for the spectrum analyzer, loss of one access point, aisles that nobody walked) and one was moved to another case (`busy-air-between-two-fairs`).

## Doubts

- No page states these points as a rule; the measurements or the stem give the deciding fact: cause read from a pattern of differences (`six-db-at-every-point`, `loss-of-wall-type-b`), changing one setting at a time (`three-changes-in-one-night`), waiting for stable access points (`ten-access-points-not-connected`), too many radios (`too-many-radios-on-the-floor`), recording channel and power (`compare-after-six-months`).
- `controller-of-another-country`: the guide says that the access point keeps the country code of its controller. That this doesn't suit another country is the consequence drawn in the explanation.
- To compare at the correction pass: `dd-evidence-to-next-step` (next step) with `wlsd-1d-met-dd-readings-to-cause` (cause); `green-map-without-a-verdict` with `wlsd-1d-tool-green-map-of-the-contractor`; `busy-air-between-two-fairs` (setting) with `wlsd-1d-met-arena-without-visitors` (judgment); `proof-for-an-unused-channel` with `wlcor-1b-camera-not-reported`.

## Chapter to complete / correct

None found in chapters 15, 17 and 18.
