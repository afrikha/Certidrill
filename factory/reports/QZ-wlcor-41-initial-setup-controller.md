# QZ-wlcor-41-initial-setup-controller — quiz of chapter 41 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. File: `content/wlcor/quizzes/41-initial-setup-controller.yaml`, 10 questions, all for 4.1.1.

- Types: single 6, dragdrop 2, multi 1, ordering 1. Positions 6-10: dragdrop, multi, ordering, single, dragdrop.
- Right answers of the singles: c, a, d, b, b, c. The right answer is the longest option in 1 of 6.
- Check: `npx tsx factory/check-quiz.ts wlcor 41-initial-setup-controller` → 0 problems, 0 warnings.

## Sources read (www.cisco.com, WebFetch, which returns extracts)

17.18 guide: `m_config_model` (whole page, in two parts), `m_countries_and_regulations`, `m_config-wmi`; configuration model note 213911; best practices (first 100,000 of 324,861 characters); CW9800M installation guide, setup wizard; trustpoint troubleshooting page. The wizard, interface and country pages are not cited: no question rests on them.

## Doubts

1. **What a filter matches.** The 17.18 guide speaks of Ethernet MAC addresses in its summary and of names in the procedure; the best practices say names only. The quiz uses names (questions 4 and 10).
2. **Question 6.** `show ap tag sources` and `show ap filters active` were checked in sample outputs of the guide, `wireless config validate` in the best practices.
3. **Question 10.** The exhibit is a table written for the question, not a command output. The default policy profile uses VLAN 20 there; the default policy tag itself isn't changed.

## Close to mock-exam questions, with another decision

- 09 and `wlcor-4a-saved-tags-second-controller`: result when the contents differ, against conditions.
- 10 and `wlcor-4a-dd-tag-source`: VLAN obtained, with an inactive filter and a disabled profile, against name of the source.
- 07 and `wlcor-4a-join-profile-replaced`: which changes disconnect access points, against effect of one change.

## Access

**One slip**: the WebFetch of `m_countries_and_regulations` went out with the reading of a local file in the same message. Every other www.cisco.com WebFetch was alone. No refusal, no instruction addressed to an AI. No git.

## Chapter to complete / correct

No wrong sentence found in `41-initial-setup-controller`. Optional additions:

- After "`WLC-2` must still have tags with the same names.": the content of the tag comes from the controller that the access point has joined, so the VLAN can differ. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- Table of the section "Verifying the setup": add `show ap filters active` and `show ap tag sources` (question 6 uses them). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_config_model.html
