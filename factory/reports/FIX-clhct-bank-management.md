# FIX-clhct-bank-management — correction pass, question bank CLHCT, domain management (2026-12-23)

171 questions read (`clhct-3a` 59, `clhct-3b` 62, `clhct-3c` 50). 7 files changed. No answer key was wrong; two questions were rewritten.

Checks: `CERT=clhct factory/validate.ts --prefix clhct-3` → 171 files, 0 problem. `content:validate -- --cert clhct` → questions: 0 problem, 0 warning. The same command reports one problem outside this task: `quizzes/71-portals-macros.yaml` is missing. Among the 126 single questions, the correct option is the longest in 23. Correct positions: a 29, b 31, c 33, d 33.

`H/` = `https://help.webex.com/en-us/article/`; `PA` = `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf`; `TW` = `https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf`

## Changed files

- `clhct-3a-om-red-dot-remains.yaml`: **rewritten**, near-duplicate of `clhct-3a-om-dots-need-action` (red means switch back by hand). It now asks why four queues stay in a mode after a batch edit on a desk phone. H/n5dkowx, H/fozeml
- `clhct-3b-pm-location-code-refused.yaml`: **rewritten**, same decision as `clhct-3b-pm-workspace-ignores-block` (choose "Location and custom settings"). It now asks where to add a code reserved for one user while the common code stays valid. The id is kept, although nothing is refused any longer. H/q94e8c, H/nt2lz3d
- `clhct-3b-rg-silence-before-ringing.yaml`: the stem says that both trunks are **Online**. A certificate-based trunk known as unavailable is skipped at once, without the 12-second wait. PA
- `clhct-3b-tk-revoked-certificate.yaml`: certificate dates of six months instead of one year. The reason is the maximum life of public certificates issued since March 2026 (CA/Browser Forum rule, from general knowledge, no page opened). The answer doesn't depend on it.
- `clhct-3c-dv-ord-zero-touch.yaml`: the stem fixes the order (Control Hub first, network only after the reset). Without it, several orders were possible. H/nujzhkab
- `clhct-3c-mt-phone-audio-mos.yaml`: incomplete phone number replaced by `+1 312 555 0142`. Form only; the rest agrees with TW.
- `clhct-3a-num-last-one-refused.yaml`: reference added for the explanation of option b (Control Hub can't deactivate a number). H/pou6mk

## Not confirmed / left as is

- Reference titles: all those of the help.webex.com pages equal the current page titles. No correction.
- Doubts of the Q- reports settled without a change: `clhct-3a-om-reception-open-keys` is right, since H/fozeml still says that mode management keys aren't supported on workspace devices and become open keys in a template.
- `clhct-3b-tk-online-but-no-pstn` and `clhct-3b-ts-route-good-calls-fail`: different evidence and different answers, both kept.
- `clhct-3c-dv-certificate-of-company-proxy` and `clhct-3c-ms-health-checker-certificate`: same cause, but the remedy differs (service request to Cisco TAC for devices, operating system for the app). Both kept. H/b2exve, H/WBX000028782
- `clhct-3c-dv-certificate-of-company-proxy`: the one-year certificate comes from a private authority of the company, so the public limit doesn't concern it.
- H/pou6mk says that numbers can't be deactivated in Control Hub, then lists "Deactivate number" among the operations that a provider can block. No answer depends on it.
- Access: no refusal, and no instruction addressed to an AI was seen in the pages.

## Priority for the human review

- `clhct-3a-om-red-dot-remains` and `clhct-3b-pm-location-code-refused`: new text, never reviewed.
- `clhct-3b-rg-*`, `clhct-3b-dp-order-nine-plus-national`, `clhct-3b-dp-pattern-without-plus`, `clhct-3b-tk-location-without-users`, `clhct-3b-tp-plus-pattern-national-call`: failover rules and routing order are documented only in the Preferred Architecture of August 2025, and the behavior of the service can change.
- `clhct-3b-dp-order-nine-plus-national` also: the same document says on one page that no normalization is applied for a dial plan and on another that it is applied before the match. The final result is the same, but the detail of the steps deserves a second reading.
- `clhct-3c-ms-upload-by-space-owner`: H/pesuw counts direct messages with an outside person as externally owned, and H/baztm6 describes the ownership of direct spaces differently.
- `clhct-3a-om-both-ends-early`: Webex pages disagree on where the time zone of a service is edited. Only the cause is asked.
- `clhct-3a-num-two-different-values`: it rests on H/nvjt3ce, an older page.
- `clhct-3c-mt-who-waits-in-lobby`: pages define a guest differently, so the exhibit gives the definition.

## Chapter to complete / correct

- **32**, section on the wrong mode, table of the colors, "Red | A mode was activated by hand": too general. A mode that is started early or extended by hand with an automatic switch back is amber. Write "A mode was activated or extended by hand, **with a manual switch back**". H/n5dkowx, H/fozeml
- **34**, section `route-group`, "A certificate-based trunk that the OPTIONS show as unavailable is skipped at once.": add that a gateway that answers OPTIONS but not INVITE leaves the trunk **Online**, and each call waits for the timeout. PA
- The points already listed by the Q- and QZ- reports (key point of chapter 33 on **Dialed digits** included) are not repeated.
