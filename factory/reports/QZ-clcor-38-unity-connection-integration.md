# QZ-clcor-38-unity-connection-integration — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/38-unity-connection-integration.yaml`: 10 questions. Objectives: 3.6.1 (3), 3.6.2 (7). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option in the 6 `single` questions.

## Sources read (WebFetch, which returns extracts)

- Unity Connection 15: SIP integration guide, chapter 010; administration guide, chapters 011 (users), 0110 (telephony integration), 01000 (message storage) and appendix 010011 (user settings); troubleshooting guide, chapters 0100 and 01110; design guide, chapter 01010.
- Technical note 119337 (toll fraud through Unity Connection, 2015). Unified CM 12.5 system configuration guide, chapter 0110011, and 4.2 administration guide, voice mail profile: read, not cited.

The exhibits are constructed examples, not captures.

## Doubts and choices

- **Voice mail profile on a line** (04): the integration guide 15 describes the pilot, the profile and the default. "A profile is assigned to a directory number" was read only in the administration guide 4.2 (2006), and in chapter 38. To confirm on a recent page if one is found.
- **First or last redirecting number** (08): the design guide 15 describes the option and its check box. The default value isn't on the page read, so the exhibit shows the present value. The extract of release 15 cuts the name of the check box; the full label comes from a search extract of the design guide 14.
- **Rerouting calling search space** (10): the technical note 119337 names it for transfers with a SIP integration. The two trunks are shown side by side, and the other trunk works, so the answer doesn't need more.
- **Lamp of a message deleted in Web Inbox** (02): the troubleshooting page lists the deletion of a new message without naming the tool. The chapter says that the lamp follows the mailbox.
- Closest mock-exam questions: `clcor-3e-sip-diversion-missing` (10 has two trunks and two faults), `clcor-3e-sip-order-cluster-objects` (07 orders the events of a call), `clcor-3e-mbx-import-missing-user` (03 chooses the method).

## Access

- **One slip**: two `www.cisco.com` WebFetch calls (administration guide, chapters 0110 and 011) left in the same message. The others were alone. No curl on that site.
- Two addresses answered 404 (interface reference guide 10.x, page 120; Unified CM 15, chapter 0110011). No refusal. No instruction addressed to an AI in the extracts. No git, no sub-agent.

## Chapter to complete / correct

No error found. Optional additions:

- **38-unity-connection-integration**, section `path`, "an advanced setting decides": name it, **Use Last (Rather than First) Redirecting Number for Routing Incoming Call**. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/15/design/guide/b_15cucdg/b_15cucdg_chapter_01010.html
- **38-unity-connection-integration**, section `mailbox`, "PIN for the phone, password for the web": the two aren't synchronized. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/15/administration/guide/b_15cucsag/b_12xcucsag_appendix_010011.html
- **38-unity-connection-integration**, section `mailbox`, import from Unified CM: the alias, the extension and the names stay managed in Unified CM, and a manual synchronization refreshes them. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/15/administration/guide/b_15cucsag/b_15cucsag_chapter_011.html
