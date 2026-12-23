# QZ-wlsi-52-location-accuracy — report (2026-12-23)

10 questions on 5.3.1: single 7, multi 1, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 7 `single` questions (question 8: four options of equal length).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full text:

- Cisco Spaces: Detect and Locate: Configure Cisco FastLocate, Location Accuracy
- CMX 11.1.1, Detect and Locate service
- 9800 guide 17.18: NMSP, Cisco Hyperlocation
- Catalyst Center 2.3.7, 2D and 3D floor maps (first 100,000 of 173,087 characters)

The title of the Location Accuracy page follows the table of contents of the guide and the pattern of the other pages: the full browser title was not seen.

## Doubts and choices

- No question asks for an accuracy figure in meters (unsettled in the pipeline notes).
- Questions 4, 6 and 9 go from a symptom to a cause. Cisco has no such table: the deciding fact is in the stem or the exhibit (inspection of the ceiling, common date, factor of two, replaced antenna, wrong floor).
- Question 2: "the client must not move" is in the chapter. The Cisco Spaces page asks for an associated client whose source is COMPUTE, and one pointer position per test point. The CMX page asks for a pause each time the device is moved.
- Question 8: the hull was recomputed for the four options. Only 55, 35 contains both points.
- Question 10: the guide says that the thresholds can't be modified while Hyperlocation is enabled, and that the reset threshold must be lower than the current trigger threshold. The second rule isn't in the chapter: it is in the stem.
- Question 7: the exhibit is an extract. That the site tag selects the AP join profile is taught in chapter 12.

## Chapter to complete / correct

Chapter `52-location-accuracy`:

- section `fastlocate`, "And the detection thresholds can't be modified while Hyperlocation is enabled": the rule covers the detection, trigger **and reset** thresholds. To complete with "the reset threshold must be lower than the current trigger threshold". Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_hyperlocation_cg.html
- section `controller`, `nmsp notification interval rssi clients 5`: the 17.18 extract shows the syntax with the keyword `interval` before the value, and a range of 1 to 180 seconds (already doubted by C-wlsi-5; confirmed). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_ewlc_nmsp.html
- section `placement`, "not only in the center": the Catalyst Center guide adds that access points in the center give good data on devices that would appear at equal distance from the others. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html

No mock-exam question of 5.3.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
