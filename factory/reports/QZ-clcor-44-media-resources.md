# QZ-clcor-44-media-resources — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/44-media-resources.yaml`: 10 questions, all on 4.3.1. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 7 `single` questions.

## Sources read

www.cisco.com pages, through WebFetch, which returns extracts: System Configuration Guide 15, chapters 01011 (media resources) and 01100 (conference bridges); CUBE guide, "Transcoding Configuration"; ISR 4000 guide (IOS XE 17), software MTP; "Configuring Conferencing and Transcoding for Voice Gateway Routers" (IOS 15M&T, first 100,000 of 216,703 characters).

## Doubts and choices

- **Old guide**: the definition of the DSP farm (01), the hardware MTP (07) and the mixed codecs (07) come from the IOS 15M&T guide. The Unified CM 15 page on conference bridges confirms the mixed codecs.
- **Name after `register`**: in 09 the names are the same on both sides, so the answer doesn't depend on this rule.
- **Transcoder or MTP**: the Unified CM 15 page says that, when only an MTP is needed, the system can allocate a transcoder or an MTP. Question 07 says that the company uses DSPs only when they are needed, and 10 shows no transcoder.
- **Streams of a conference** (04): the stem says that each participant has one stream in each direction.
- **Number of calls** (08): the stem says that a transcoded call uses one session and that the dial peers accept both codecs.
- No question on resources that are in no media resource group.
- Closest mock-exam questions: `clcor-4b-mr-dd-need-resource` (07 adds packetization and combined needs), `clcor-4b-mr-cube-needs-lti` (08 counts the calls), `clcor-4b-mr-mtp-none-free` (10 asks for the repair).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **44-media-resources**, section `three-resources`, "If a call needs a codec conversion **and** the functions of an MTP, Unified CM allocates one transcoder, because it can do both.": right. Optional addition: when only an MTP is needed, Unified CM can also take a transcoder of the pool. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01011.html
- Nothing wrong found.
