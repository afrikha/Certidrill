# QZ-clcor-11-telephony-deployment-offerings — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/11-telephony-deployment-offerings.yaml`: 10 questions, all on 1.1.1. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read

- PDF files saved by WebFetch and searched as text: Preferred Architecture 15 (on-premises, complete), Preferred Architecture for Webex Calling (August 2025, relevant sections).
- CUBE overview (IOS XE 17.6 onwards), read through WebFetch, which returns extracts.
- help.webex.com: dk3o5r, jv0u1db. RFC 3261, 3550 and 5853 (relevant passages).

## Doubts and choices

- **"Hybrid"**: the Preferred Architectures call hybrid any deployment with cloud and on-premises services. Question 07 defines hybrid *call control* in its stem, so the wider meaning can't change the answer.
- **Path of the voice** (03 and 08): the stem says whether a device stays in the media path. Unified CM can insert a media resource in other cases.
- **Local Gateway for Dedicated Instance** (10): documented in the Preferred Architecture for Webex Calling, section "Dedicated Instance PSTN Options".
- **Path of an outside call through Unified CM** (09): Figure 53 of the same document.
- The CUBE overview has no sentence on back-to-back user agents in the extract. The new Call-ID comes from RFC 5853, section 2.1 (some SBCs generate a new Call-ID and new tags); the exhibit shows it.
- Closest mock-exam questions: `clcor-1a-pstn-option-per-site`, `clcor-1a-ccuc-keep-onprem` and `clcor-1a-hunt-group-two-platforms`. Question 06 uses Cloud-Connected UC again, as one item of a matching question.

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **11-telephony-deployment-offerings**, section `cloud`: optional. The chapter gives three PSTN options for a Webex Calling location, and none for Dedicated Instance: Local Gateway on the customer's premises, Local Gateway hosted by a partner, or Cloud Connected PSTN. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf .
