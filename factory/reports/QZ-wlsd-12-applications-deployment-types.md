# QZ-wlsd-12-applications-deployment-types — quiz report (2026-12-23)

`content/wlsd/quizzes/12-applications-deployment-types.yaml`: 10 questions: 1.1.2 = 4 (01, 03, 07, 10), 1.1.4 = 6 (02, 04, 05, 06, 08, 09). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option of a `single`; positions b, c, a, d, c, b. Every calculation was done again (SNR of 03, 24 dBm in 80 MHz of 06, radios of 07).

## Sources read

- www.cisco.com with WebFetch (extracts): survey guidelines 116057, video QoS tutorial 212134, AFC FAQ, 9800 best practices (characters 0 to 300,000). Phone 9821 guide: WebFetch can't read this PDF; it stored a copy outside the repository, and the text was extracted in the scratch folder.
- documentation.meraki.com, full text with curl: location guidelines, voice (VoIP QoS), AFC, high density.

## Doubts

1. 06: the garden in Greece follows Cisco's sentence "today 6 GHz can only be used indoors, except in the US/Canada" (best practices). Read it again before publishing. The European limit of 23 dBm comes from the chapter and isn't needed for the answer.
2. 06 and 10: the very low power class isn't mentioned, because no Cisco access point service with it is documented.
3. 07: the limits of utilization (40 and 80 %) and the throughput per radio are values of the stem, not published rules.
4. 08: the order "survey, then walk" is written in Meraki's guide. The place of "agree on the accuracy" and "record the places" is the logic of the method; no two steps can be exchanged without contradiction.
5. 09: the case of three access points on one side of the tools applies the guide's sentence on clients outside the perimeter. No figure of accuracy is given.
6. 10: the utilization values are in the stem. The change of band at the door between ward and courtyard isn't discussed.

## Neighbors in the bank

- 10 and `wlsd-1a-headsets-near-a-radar` (same rules of the phone guide): here the band is chosen for each area, with AFC refused.
- 06 and `wlsd-1b-terrace-copied-to-europe`, `wlsd-1a-amusement-park-class`: here the limit per MHz decides one case.
- 09 and `wlsd-1b-ready-for-voice-not-location`: here the position of the access points decides, not a third level.
- 07 and `wlsd-1a-conference-floor-radios`: here two rooms have different limits.

## Chapter to complete / correct

No error found. Optional: chapter `12-applications-deployment-types`, section `six-ghz-constraint`, after "**The grant can end.**": the grant must be refreshed every 24 hours. https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Automatic_Frequency_Coordination

## Access and rules

Each www.cisco.com WebFetch was alone in its message; no curl on that site. No refusal, no git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI on these pages.
