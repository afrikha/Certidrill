# QZ-wlcor-47-policies-ise-mdm — quiz report (2026-12-23)

`content/wlcor/quizzes/47-policies-ise-mdm.yaml`: 10 questions, 6 on 4.5.4 and 4 on 4.5.6. Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 6 `single` questions, and tied with the three others in 1 more; positions c, d, a, b, c, d.

## Sources

- www.cisco.com with WebFetch (extracts): 17.18 guide, "WLAN Security" and "Downloadable ACL"; note 213970; ISE 3.5 guide, "Secure Access" (characters 100,000 to the end); MDM and UEM integration guide.
- documentation.meraki.com with curl: CoA, WPA2-Enterprise with RADIUS.
- learn.microsoft.com with curl: Intune action **Retire** (the wipe action was seen in a search extract only; its effect is also described on the Retire page).

## Doubts

1. 06: the guides give the periodic request, the open sessions and the CoA, in this order. That the MDM server marks the device first, and that the rules are evaluated again after the CoA, follows from the chapter and from "it will reauthorize".
2. 08: the guide says that the GUID is available only with certificate-based methods. That ISE uses the MAC address when there is no GUID is stated in the stem.
3. 09, user U3: the note says that a missing ACL excludes the client. The page doesn't treat a missing ACL together with a valid VLAN; the question follows the rule of the note, and the fallback of the guide speaks only of VLANs.
4. 10, ticket 2: the stem says that the fallback is configured, because the result of a VLAN missing from the flex profile depends on it (doubt 8 of C-wlcor-5).
5. 07: the firewall and the addresses are invented.
6. Not tested: DNS or ACL entries for the registration redirect, behaviour of ISE when the MDM server fails (mock exam), value 240 minutes.

## Rule slips and access

- Every www.cisco.com WebFetch of this chapter was alone in its message.
- 404 on two learn.microsoft.com addresses that I guessed. No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- No wrong sentence found in chapter `47-policies-ise-mdm`.
- Section "wrong-object", paragraph "FlexConnect with local switching": it could say what happens when the VLAN isn't in the flex profile and `aaa-override vlan fallback` is configured (VLAN of the policy profile, or the VLAN of the controller with VLAN central switching). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wlan_security_9800.html
- Section "mdm-role", sentence "Removing the MDM's profile from a lost phone, or erasing the phone, is an MDM action.": it could distinguish the two Intune actions, **Retire** (company settings and data only) and **Wipe** (factory settings). Source: https://learn.microsoft.com/en-us/intune/device-management/actions/retire
