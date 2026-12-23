# QZ-clcor-43-codecs-dtmf-redundancy — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/43-codecs-dtmf-redundancy.yaml`: 10 questions. Objectives: 4.1.1 (3), 4.1.3 (3), 4.1.5 (4). Types: 6 single, 2 multi, 1 dragdrop (an item can be reused), 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 6 `single` questions (03 has four options of equal length).

## Sources read

www.cisco.com pages, through WebFetch, which returns extracts: CUBE guide chapters "Codec Preference Lists", "DTMF Relay", "Server Groups", "SIP Trunk Monitoring", "Configure and Troubleshoot DNS Resolution"; tech notes 200412 and 211306.

## Doubts and choices

- **Order of preference in a server group** (06, 09): the extract of the page speaks of the "highest preference value"; chapter 43 and the mock-exam questions use the lowest number first. The stem of 09 states that preference 1 comes before 2, and the stem of 06 names the first server.
- **Filter of the inbound list** (04): the page says that CUBE sends only the common codecs. That the inbound list also counts comes from the chapter ("common to the offer received and to its lists"). To read again if the chapter changes.
- **Move from one SRV host to the next** (09): the page gives the order of the records; the mock-exam question `clcor-4a-srv-order-of-hosts` uses the same rule.
- **Port used by the OPTIONS requests of a server group** (10): the port of the group member, as in the exam trap of the chapter. The extract of the page has no sentence on it.
- **Dial peer 0 without DTMF relay** (08): note 211306, already used by `clcor-4b-dp-zero-consequences`.
- No question on: order between KPML and `rtp-nte`, answers to OPTIONS that count as a failure, detection time, cause 188.
- Closest mock-exam questions: `clcor-4a-codec-force-g729` (07 asks for two independent repairs, one of them in Unified CM), `clcor-4a-dtmf-inband-tones-to-events` (05: `digit-drop` is the fault), `clcor-4a-sg-huntstop-next-dial-peer` (06 compares four answers).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **43-codecs-dtmf-redundancy**: nothing wrong found. Optional, section `dtmf-config`, table row "None needed | In SIP: INFO": the CUBE guide adds that the conversion of tones in G.711 audio to SIP INFO is supported from IOS XE 16.6.1 for calls that use no DSP. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/dtmf-relay.html
- Same chapter, section `redundancy-choice`, "With preferences, the lowest value is tried first": the page says "highest preference value"; check the wording on the page during the correction pass. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/multiple-server-groups.html
