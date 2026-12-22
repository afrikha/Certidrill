# QZ-dcai-35-ucs-domain-profile-qos-ntp — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/35-ucs-domain-profile-qos-ntp.yaml`: 7 single, 1 dragdrop, 2 multi. Objectives: 3.2.1 (2), 3.2.5 (6), 3.2.6 (2). The correct option is the longest in none of the 7 singles, except one question where all four options have the same length. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Intersight Help Center, read in full text with Chromium (Playwright): Fabric Interconnects, Configuring UCS Domain Policies, Configuring UCS Server Policies.
- Cisco UCS Manager Network Management Guide 4.3, chapter Quality of Service, with WebFetch (extracts). No site refused access.

## Doubts

1. All exhibits are invented from documented fields. Nothing was tested in Intersight.
2. Question 3: that a growing difference shows a clock without synchronization is general practice, taught in the chapter. No Cisco page read says it.
3. Question 7: the clone keeps its own values because a clone is a separate policy. The stem says that it was not edited.
4. Question 8: the Help Center says only "proportional bandwidth" and calculates the percentage. The exhibit gives the formula. Shares recomputed by script.
5. Question 9: the stem gives the rule that a fabric interconnect sends the CoS of the class to the uplinks.
6. Questions 6 and 10: the effect of a class MTU smaller than the vNIC MTU rests on the UCS Manager guide ("does not surpass the QoS system class MTU to prevent packet drops"), a sentence about overlay networks.
7. Question 4: the Help Center note on the *On* mode ("You cannot enable Send and Receive direction at the same time") is unclear. The question uses the clearer note: with Auto or On, link-level flow control cannot be enabled and its options are not listed.

## Chapter to complete / correct

`35-ucs-domain-profile-qos-ntp`: no error found. Optional additions:

- Section `deploy-and-templates`, after "A profile attached to a template cannot be edited. Change the template, or **detach** the profile.": attaching an existing profile overrides its settings with those of the template. https://intersight.com/help/saas/configure/fabric_interconnects
- Same section, after "A change in the template is inherited by its profiles, which then show *Not Deployed Changes*.": this status is shown only for deployed profiles whose status is OK. Same page.
- Section `end-to-end`, after "The two are exclusive on a port.": with Auto or On, the Send and Receive options are not listed in the policy. https://intersight.com/help/saas/resources/domain_policies
- Section `system-qos`, "**Watchdog arithmetic.**": the Help Center describes the product as the time during which the queue stays shut down, while the NX-OS guide uses it for the time before the shutdown. State the difference or keep only the limit of 1000. Same page.

No mock-exam question found wrong. No git command, no sub-agent.
