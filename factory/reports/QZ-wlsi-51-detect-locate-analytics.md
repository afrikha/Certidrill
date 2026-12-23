# QZ-wlsi-51-detect-locate-analytics — report (2026-12-23)

10 questions: single 7, multi 1, dragdrop 2. Objectives: 5.1.1 (4: questions 1, 4, 7, 9), 5.1.2 (6). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 7 `single` questions (a tie: four options of equal length).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full text:

- CMX 11.1.1: Analytics service, Detect and Locate service, Managing Cisco CMX Configuration, appendix 2 (nothing useful, not cited)
- Cisco Spaces: Apps, Location Analytics app; Detect and Locate: Client History, Data Source, FAQ (not cited)

## Doubts and choices

- Question 8: the page says that *visits* of less than five minutes are excluded, and that visitors are unique. That a device with excluded visits only isn't a visitor follows from it (same reading as `wlsi-5a-seven-stays-two-products` and chapter 51).
- Question 10: the association filter of a widget, the threshold that doesn't apply to Dwell Time Breakdown and the SSID filter are three separate statements of the page. The meaning of "associated" is given in the stem.
- Question 9: the count without duplicates on a tag is the workaround that the guide gives for release 10.2.2, still in the 11.1.1 guide (same basis as `wlsi-5a-two-zones-one-visitor-twice`).
- The apps page describes Location Analytics in one sentence; the Path report comes from the page of the app, and needs a subscription. The stem of question 7 says that all the apps are available and names no tier.

## Chapter to complete / correct

Chapter `51-detect-locate-analytics`:

- section `detect-locate-use`, "**Global search**: MAC, IP address…" and "whole hierarchy for a MAC address": to complete with "on CMX, a search by user name, SSID, IP address or manufacturer covers the current floor only". Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_detect_and_locate_service.html
- section `floor-elements`, line "Number per floor | Several | **One** in Cisco Spaces | Several": the CMX guide also says one inclusion region per floor; without one, CMX creates it with the size of the floor. Zones drawn in CMX can't overlap. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_configuration.html
- section `cmx-analytics`, "Wi-Fi Adoption": to complete with "associated = connected at least once during the period of the report". Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_analytics_service.html
- section `dwell-filter`, "Exclude the **SSID** of the staff in the analytics settings": to complete with "an SSID excluded in the location service is excluded from analytics too, and its clients leave the map". Same source.
- "Cisco also advises against comparing device counts between the two" (tethering) and the advice against a comparison with the controller: not found in the extracts of today (Data Source and Location Analytics pages). Not tested here; to confirm on their page.

No mock-exam question of 5.1.1 or 5.1.2 was found wrong.

## Access and rules

- **Rule slip, once**: the fetch of the Client History page went in the same message as a local shell command. The other www.cisco.com fetches were alone. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
