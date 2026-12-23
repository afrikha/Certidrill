# QZ-clcor-26-endpoint-registration — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/26-endpoint-registration.yaml`: 10 questions, all on 2.3.1. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read

- RFC 3261 (section 10), text file of www.rfc-editor.org.
- www.cisco.com with WebFetch, which returns extracts: tech notes 116232 (ITL, TVS) and 220670 (phone registration), SIP Registration (CUBE guide, IOS XE 17.6 onwards), system error messages for Unified CM 14 (the two EndPoint alarms, characters 400,000 to 500,000).

## Doubts and choices

- **Alarms**: read in release 14, like the chapter. Names only, no number.
- **DBAccessError** (10): this reason isn't in the chapter. The exhibit gives its meaning, taken from Cisco's page, which sends the reader to the database replication.
- **Phones without a file** (05): the stem says that the new phones have never received a configuration file, because no page read says what a phone does with an old file when TFTP doesn't answer.
- **Order of the events after a new CallManager certificate** (09): the note describes these events in this order. Newer releases reset the phones automatically, so the stem says that the phones are reset.
- **Changed MAC address, then DeviceTypeMismatch** (07): follows the concrete case of the chapter and Cisco's definition of the two reasons. No page shows the two steps one after the other.
- Closest mock-exam questions: `clcor-2b-reg-dd-reason-action` (07 is a case in two steps), `clcor-2b-reg-both-certificates-renewed` (09 is the opposite case, in which TVS can answer), `clcor-2b-reg-server-name-no-dns` (one line of the matching in 06), `clcor-2b-reg-ctl-404-then-silence` (05 stops at the TFTP server).

## Access

- **One slip**: two www.cisco.com WebFetches (system error messages, tech note 220670) went out in the same message. Every other one was alone. No curl on that site.
- No refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

- **26-endpoint-registration**, section `unified-cm-reasons`: "If a server can't read a correct configuration from its database, several of these reasons can appear for good phones." To complete: add the row DBAccessError (error while building the registration profile, usually a database synchronization problem) to the table, with the check `utils dbreplication runtimestate`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/err_msgs/14_x/ccmalarms14.html
