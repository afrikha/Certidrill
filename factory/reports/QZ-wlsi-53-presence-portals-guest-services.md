# QZ-wlsi-53-presence-portals-guest-services — report (2026-12-23)

10 questions: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 5.1.3 (2: questions 1, 10), 5.1.4 (3: 2, 5, 8), 5.2.1 (5: 3, 4, 6, 7, 9). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 7 `single` questions.

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full text:

- Cisco Spaces configuration guide: Live Occupancy, Captive Portal App (first 200,000 of 223,589 characters), Engagements, controller configuration (from character 60,000)
- 9800 guide 17.18: DNS-Based Access Control Lists
- Support note 215423

## Doubts and choices

- Question 1: no current Cisco page defines presence with one access point (doubt of C-wlsi-5). The stem gives the access point, the hierarchy and the missing map; the answer follows the chapter.
- Question 4: the guide says that personal details must be captured, otherwise only the MAC address is known. "Nobody receives an SMS" is the consequence for a rule by SMS.
- Question 7: the guide allows a wildcard at the beginning or at the end only. No page describes what the controller does with a wrong entry, so the stem says only that the sign-in fails. Social domains can change: `*.linkedin.com` and `*.licdn.com` are in the guide today.
- Question 8: the captive portal page lists the functions that need RADIUS (session duration, bandwidth, Seamlessly Provision Internet, Deny Internet); note 215423 agrees.
- Question 9: the guide doesn't give one sequence for the whole. The stem sets the rule that decides the order: each object is created when everything that it refers to is ready.
- Question 10: the guide says that a visitor who is on site but disconnected for the configured minutes is considered for the notification. The delay of the message itself isn't documented: the options say "about".
- Avoided: probing devices in Live Occupancy, several rules that match the same visitor, HTTPS interception, the enhanced list bug CSCwi16553.

## Chapter to complete / correct

Chapter `53-presence-portals-guest-services`:

- section `controller`, "These servers accept only **PAP** for web authentication" and the paragraph on RADIUS: to complete with "with RADIUS, the parameter map uses `type webauth` instead of `type consent`". Source: https://www.cisco.com/c/en/us/support/docs/wireless/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html
- section `flexconnect`: to complete with the check on the access point, `show flexconnect url-acl`, and the known bug CSCwi16553 (the enhanced list isn't applied until it is edited). Same source.
- section `location-aware`: to complete with the frequencies **Only Once** and **Once In**, and with "an engagement rule applies to all the SSIDs of its locations". Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_proximity-engine.html
- section `presence`, "A visitor is *active* when the device was present during the **last 10 minutes**": the page adds that the visitor must be connected (already reported by Q-wlsi-5a; confirmed). Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_rightnow.html

No mock-exam question of 5.1.3, 5.1.4 or 5.2.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
