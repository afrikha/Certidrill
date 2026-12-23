# QZ-clcor-41-dial-peers — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/41-dial-peers.yaml`: 10 questions. Objectives: 4.1.4 (6), 4.2.1 (4). Types: 6 single, 3 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read (WebFetch, which returns extracts)

- Technical note 211306 (call routing of IOS and IOS XE): first 100,000 characters of about 139,000.
- CUBE configuration guide, "Configure Dial Peers" (`m_cube-dp.html`).
- Technical note 220380 (hardening of CUBE).

The exhibits are constructed examples, not captures. The trace extracts follow the shortened format of the chapter.

## Doubts and choices

- **Brackets in a pattern** (02) and **`allow-connections`** (06): taught by the chapter. The extracts that I received don't quote the syntax of the brackets.
- **Hunting to a shorter pattern after a failure** (07): the note says that the router tries the next eligible dial peer, and gives the default order. The answer combines the two, as the chapter does. The stem says that no server completes the call.
- **Trusted list and a dial peer that is shut down** (10): the hardening guide says that the entry of a dial peer leaves the list at `shutdown`. The way back, `no shutdown`, follows from the rule that active session targets are trusted.
- **`direct-inward-dial`** appears only in a wrong option about a VoIP dial peer (06). Its default value isn't used.
- Closest mock-exam questions: `clcor-4b-dp-order-sip-inbound` and `clcor-4b-dp-forwarded-call-dial-peer-200` (09 applies the whole order to four calls), `clcor-4b-dp-shutdown-stops-inbound` and `clcor-4b-dp-group-ignores-new-peer` (10 joins two faults, and the corrections are different), `clcor-4a-dp-digits-sent-default` (08 compares three dial peers).

## Access

- One `www.cisco.com` WebFetch per message for this chapter. No curl on that site. No refusal. No instruction addressed to an AI in the extracts. No git, no sub-agent.

## Chapter to complete / correct

Nothing wrong was found. Optional additions:

- **41-dial-peers**, section `patterns`, "The router removes the digits written explicitly in the pattern and sends only the ones matched by wildcards.": add the consequence for a pattern without wildcards. An emergency dial peer with `destination-pattern 911` sends no digit without `no digit-strip` or `forward-digits`. Source: https://www.cisco.com/c/en/us/support/docs/voice/ip-telephony-voice-over-ip-voip/211306-In-Depth-Explanation-of-Cisco-IOS-and-IO.html
- **41-dial-peers**, section `trusted-list`, "By default, a call from another address is dropped **silently**": name the command that changes it, `no silent-discard untrusted`, and say that Cisco prefers the default. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/220380-cisco-guide-to-harden-cisco-unified-bord.html
