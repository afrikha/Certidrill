# QZ-clcor-42-translation-rules-sip-profiles-tenants — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/42-translation-rules-sip-profiles-tenants.yaml`: 10 questions. Objectives: 4.1.2 (3), 4.2.2 (2), 4.2.3 (3), 4.2.4 (2). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions. The translations of 06, 09 and 10 were replayed with a short script (regular expressions converted to Python), not on a router.

## Sources read

www.cisco.com pages, through WebFetch, which returns extracts: tech notes 61083, 64020 and 211306 (first 100,000 of 139,218 characters), CUBE guide chapters "SIP Profiles" and "Configure Multiple Trunks Using Tenants".

## Doubts and choices

- **Order of the events** (08): note 211306 gives the order of the translation profiles and the place of the SIP profiles before and after the routing; the SIP profile chapter says that an outbound profile is the last step. The question joins the two pages.
- **Number that matches no rule** (06): the stem says that it isn't changed.
- **Bind of the media** (07): the order dial peer, tenant, global is documented for all the settings of a tenant; `bind control` and `bind media` are two commands. No page has an example where the levels mix them.
- **`400 Bad Request`** (03): only an example of a refusal. The page says that there is no syntax check, not which answer comes back.
- No question on the precedence between SIP profiles of several levels, nor on the default of `direct-inward-dial`.
- Closest mock-exam questions: `clcor-4a-tr-incoming-changes-outbound-match` (05 has the opposite fault: an outgoing profile that comes too late), `clcor-4b-ten-registered-not-applied` (10: the tenant is applied, and the dial peer wins), `clcor-4b-ten-order-bind` (07 applies the order to five dial peers).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **42-translation-rules-sip-profiles-tenants**: nothing wrong found. The additions already listed in Q-clcor-4a and Q-clcor-4b remain useful, above all: `request ANY` doesn't cover responses (section `sip-profiles`, "Each rule says: request or response, which method"; question 10 rests on this point, the stem's exhibit shows it). Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-sip-param-mod.html
