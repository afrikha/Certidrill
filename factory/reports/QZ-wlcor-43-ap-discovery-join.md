# QZ-wlcor-43-ap-discovery-join — quiz of chapter 43 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. File: `content/wlcor/quizzes/43-ap-discovery-join.yaml`, 10 questions, all for 4.2.1.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Positions 6-10: ordering, multi, dragdrop, single, multi.
- Right answers of the singles: d, b, c, a, b, d. The right answer is the longest option in 0 of 6.
- Check: `npx tsx factory/check-quiz.ts wlcor 43-ap-discovery-join` → 0 problems, 0 warnings. Option 43 strings recomputed with a script.

## Sources read (www.cisco.com, WebFetch, which returns extracts)

Join process note 221056, join troubleshooting note 218396, option 43 note 97066, authorization list note 213916, global-use access point guide, configuration model note 213911.

## Doubts

1. **Question 8.** The note says "the first WLC to respond … that has the most available AP capacity". The stem says that all controllers are the same model, so absolute and relative capacity give the same answer.
2. **Question 9.** The pages give 7 or 8 minutes for the wait; the question only says "several minutes". No access point of the question is claimed.
3. **Question 10.** The exhibit is a list of facts, not a command output. Several releases accept the MAC address with separators; the wrong option concerns an access point that is already in the list, so the format decides nothing.
4. Not tested: wrong clock, default keyword of `capwap-discovery onboarding`, reason column of `show wireless stats ap join summary`.

## Close to mock-exam questions, with another decision

- 04 and `wlcor-4b-fallback-behavior`: no primary controller configured, against normal return.
- 06 and `wlcor-4b-order-first-join`: second pass, against first pass.
- 08 and `wlcor-4b-no-preference-capacity` / `wlcor-4b-secondary-beats-capacity`: four cases at once, with a silent primary controller.
- 09 and `wlcor-4b-cw917x-fast-migration`: DNS name because DHCP can't change, against type `f3`.

## Access

**One slip**: the WebFetch of note 221056 went out with a local command in the same message. Every other www.cisco.com WebFetch was alone. No refusal, no instruction addressed to an AI. No git.

## Chapter to complete / correct

- `43-ap-discovery-join`, section "Country and global-use access points": "If the access point has been claimed in a network, it stays in Meraki mode." The global-use guide adds conditions: it has internet access to the cloud, no Catalyst 9800 with IOS XE 17.15.2 or later is in its VLAN, and no DHCP, DNS or Plug and Play information points to a controller. Chapter 42 gives these conditions; chapter 43 should repeat them or refer to it. Source: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/global-use-ap-dg.html
- Same section, optional: "You can't type it by hand on the controller": the guide also says that the AP join profile must list the country that the access point has learned; otherwise its radios may stay down or work with limits. Same source.
