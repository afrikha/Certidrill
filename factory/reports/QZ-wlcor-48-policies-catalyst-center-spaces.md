# QZ-wlcor-48-policies-catalyst-center-spaces — quiz report (2026-12-23)

`content/wlcor/quizzes/48-policies-catalyst-center-spaces.yaml`: 10 questions, 5 on 4.5.3 (Catalyst Center) and 5 on 4.5.5 (Cisco Spaces). Types: 7 single, 2 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 7 `single` questions (09 has one-digit options); positions c, a, d, b, d, b, c.

## Sources

www.cisco.com with WebFetch, which returns extracts and paraphrases:

- Catalyst Center 3.1.x user guide: network settings (characters 30,000 to 170,000), wireless provisioning (0 to 100,000), group-based policies, IP-based and URL-based policies.
- Cisco Spaces: captive portal rule, Engagements app, note 215423 (portal with the Catalyst 9800).

## Doubts

1. 03: no extract read says in one sentence that an SSID reaches a controller only through a network profile assigned to its site. The pages show the association of the SSID with a profile and the assignment of a profile to a site; the chapter gives the four steps. To confirm on the network profile page.
2. 09: the guide says that a WLAN profile is created "for each set of overridden AAA settings", and one per floor when floors are overridden. The case of a building whose floors inherit follows from this sentence, which the stem quotes in its own words. All the servers are different, because the pages don't say what happens when two floors have the same servers.
3. 04: the rule replaces "the session expiry configuration in your wireless network". The page doesn't name the timer of the controller; the question takes the session timeout.
4. 07: the statement that addresses don't matter for a URL-based policy follows from the definition of the policy (a URL and an action).
5. 10: the refusal with CHAP follows from "only supports PAP". The page describes no log or symptom.
6. Release: 3.1.x, as in the chapter. No answer depends on a default value (the 1,800 seconds in 04 is only a distractor).
7. Not tested: priority between several Spaces rules, client rate limit in Catalyst Center (`Q-wlcor-4f.md`), number of primary controllers per site.

## Rule slips and access

- Every www.cisco.com WebFetch of this chapter was alone in its message. No refusal, no instruction addressed to an AI, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- Chapter `48-policies-catalyst-center-spaces`, section "site-overrides", sentence "Each set of overridden AAA settings gives one more WLAN profile on the controller, with the same SSID.": it could add that an override on several floors gives as many WLAN profiles as floors. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/m_configure-network-settings.html
- Same chapter, section "spaces-9800": it could add the 503 error during the redirection, when the controller isn't in the location hierarchy of Spaces. Source: https://www.cisco.com/c/en/us/support/docs/wireless/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html
- The line "Client rate limit" stays to be checked, as `Q-wlcor-4f.md` says.
