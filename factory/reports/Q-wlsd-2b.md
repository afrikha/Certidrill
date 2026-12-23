# Q-wlsd-2b — questions 2.2.1 and 2.3.1 (2026-12-23)

35 questions in `content/wlsd/questions/infrastructure/` (`wlsd-2b-*`): 2.2.1 = 18, 2.3.1 = 17. Types: single 26, multi 6, dragdrop 2, ordering 1 (one single more than the task's approximate mix, whose sum is 34). Difficulty 9 / 17 / 9. 11 exhibits. Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-2b-` → `0 problem(s)`. The right answer is the longest option in 6 of 26 single questions; positions a 6, b 8, c 6, d 6.

## Sources read

`www.cisco.com` pages were read with WebFetch, which returns extracts and paraphrases: check the wording before quoting.

- Licences: Cisco Wireless Ordering Guide; 9800 licences FAQ; licensing feature matrix; Cisco Networking Subscription data sheet; How Smart Licensing Using Policy Works.
- Licences, `documentation.meraki.com` (curl, full text): Campus Gateway guide; subscription compliance; co-termination compliance; management mode for unified licences; feature tier update; Wi-Fi 7 unified licensing; device backward compatibility; network binding.
- RRM: AI-Enhanced RRM deployment guide; 17.18 chapters RRM and Coverage Hole Detection; best practices guide (characters 100,000 to 300,000); RRM white paper, TPC chapter (AireOS period, principle only).

## Points to check

- `lic-release-holds-back`, `lic-unified-minimum`: the ordering guide requires unified licences for Wi-Fi 7 and 17.15.2 for the 9800. In `lic-unified-minimum`, the DNA licences and the unified ones are on two different controllers, so the unsettled mix on one controller isn't tested.
- `lic-three-buildings-two-controllers`: the rule "one level per controller" is in the stem as a term of the agreement. The FAQ states it, but says that it doesn't cover Smart Licensing Using Policy.
- `lic-two-lines-for-advantage`, `lic-advantage-for-availability`: they follow the feature matrix read today. Reread it before publishing.
- `lic-tier-after-the-claim`: the page says that the tier is "typically" Essentials after the claim; the stem shows the tier.
- `lic-order-wifi7-on-site`: the page gives claim and binding as prerequisites, then the mode, then the access points. Creating and binding the network are one step in the question.
- `lic-forgotten-renewal`: no duration of the grace period is asked.
- `lic-older-meraki-on-site`: from the backward compatibility page (MR models are cloud-native, a unified licence doesn't convert them).
- `rrm-dd-four-areas`: the conclusions are a reading of power, signal, neighbors, width and channels, all shown in the exhibit (doubt of C-wlsd-4). No Cisco table gives them.
- `rrm-hole-without-correction`: rests on "minimum and maximum power settings override TPC and coverage hole adjustments" (17.18 RRM chapter).
- `rrm-laboratory-on-the-campus`: near `wlcor-7b-cat-buildings-to-select`, but the decision is different (move a building to another controller). `rrm-tower-two-controllers` is near `wlcor-2a-rrm-rf-group-name-case` (there: spelling of the name; here: RF group against mobility group).
- `rrm-interval-review` and `rrm-default-values-review` both use the DCA interval, with different answers (FRA interval; DCA interval).
- When this batch was finished, the folder held only 16 questions of 2a (power, no overlap) and none of 2c, 2d and 2e: compare `rrm-width-for-one-hall`, `rrm-hole-without-correction` and `rrm-ceiling-report` with 2c (RF profiles) and the high-density batch.

## Chapter to complete / correct

- `24-rrm-ai-enhanced-rrm`: "The same paper says that TPC can't correct a badly placed access point." The extract that I read doesn't contain this statement. It says that moving the access points is preferable to correcting with the TPC settings. Proposed: "The same paper prefers moving the access points to correcting their positions with TPC settings." Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/tpc.html
- `23-licensing-architectures`: three facts tested here aren't in the chapter. It is near its word limit: cut before adding.
  - "Term licences for Wi-Fi 7 in the co-termination model are for cloud management only; on-site or mixed management needs a subscription. Set the network to on-premises management before you add the access points, otherwise they restart." Source: https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Selecting_Management_Mode_for_Next_Gen_Hardware_with_Unified_Licenses
  - "In the dashboard, the level is a setting of each network, usually Essentials after the subscription is claimed." Source: https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_Feature_Tier_Update
  - "A unified licence can cover an older Meraki access point, but doesn't let a 9800 manage it." Source: https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Device_Backward_Compatibility

## Access and rules

- Every www.cisco.com WebFetch was alone in its message; no curl on that site. No refusal. Three guessed Meraki addresses answered 404 and were not used.
- No git command, no sub-agent. No instruction addressed to an AI was seen. Pages kept in the private scratch folder only.
