# QZ-clcor-22-activation-codes-webex-app — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/22-activation-codes-webex-app.yaml`: 10 questions, 2.1.4 (6), 2.1.5 (4). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 `single` questions.

## Sources read

- www.cisco.com, through WebFetch, which returns extracts: System Configuration Guide 15, chapter 0100000 (activation codes); MRA Deployment Guide X15.0, "Onboarding MRA Devices".
- help.webex.com, with curl: nj8v6wg, r75fdv, xbxgb3 (cited); ndb7w0db, nw5p67g, pir9ch, b2exve (read in part, not cited).

## Doubts and choices

- **Choice of service at home** (03): the article for the 9800 Series and 8875 says to choose "Cisco cloud service" for MRA. The stem gives the two choices of the screen and names no phone model.
- **Order through MRA** (06): the guide gives code, MRA target from the cloud, Expressway, authentication, registration. The DNS lookup is placed where the phone "learns the location of Expressway", with the `_collab-edge` record that the same guide requires.
- **Error messages** (07): the article gives the text of the messages, but often no cause. The link between message and setting is a reading of the text ("hasn't set up your phone service yet" = `NoDeviceConfigured`; "CTI server isn't configured" = `NoCtiServersConfigured`). To check in the human review.
- **Call without voicemail** (09): the guide says that a call to a user without a directory number on the contact card stays between the apps, and that calls outside Unified CM don't roll over to voicemail. The exhibit shows that Unified CM has no record of the call.
- **Activation domain** (10): the symptom is deduced from the documented sequence. The guide doesn't describe the message of the phone. The point on `_cisco-uds` in option d comes from chapter 18 and its sources, not from the two pages cited here.
- Not asked: lifetime of the codes, message for a wrong code, option 66 against 150, number limits.
- Closest mock-exam questions: `clcor-2a-code-mra-service-domain`, `clcor-2a-code-mra-corrections` and `clcor-2a-code-onsite-sequence`.

## Access

- **Rule slip**: the WebFetch of the MRA page was sent in the same message as a local shell command (reading files already saved, no network). The rule asks for the fetch alone in its message. The fetch of chapter 0100000 was alone. No curl on www.cisco.com, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **22-activation-codes-webex-app**, part on MRA: optional. On a phone that asks for the call service, the user selects "Cisco cloud service" for MRA, even if the phone registers to Unified CM. Source: https://help.webex.com/en-us/article/xbxgb3
- See also `Q-clcor-2a.md`, same section, for the earlier complements.
