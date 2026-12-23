# Q-clhct-5b — 5.2.1, interworking dial plans (2026-12-23)

27 questions in `content/clhct/questions/migration/`, prefix `clhct-5b-`: 19 single, 5 multi, 2 dragdrop, 1 ordering; 7 easy, 13 medium, 7 hard; 18 with an exhibit. Correct positions of the `single` questions: a 4, b 5, c 5, d 5. The correct option is the longest one in 5 of 19, ties included.

Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-5b-` → 0 problem(s).

## Pages read

- help.webex.com (`curl`, 200, no refusal): `n0xb944`, `x3f0tm`, `pxtu15`, `nqijxlv`, `jr1i3r`, `nib9o6h`; `frj1efb` downloaded but not used.
- Preferred Architecture for Webex Calling, August 2025 (PDF): one WebFetch, alone in its message. The tool returned no text but saved the file, read with `pdftotext`; the text is identical to the copy of C-clcor-8.

## Doubts

- **Most answers rest on the Preferred Architecture alone** (class of a caller, privacy and P-Asserted-Identity, extension searched in the location of the trunk, caller ID by format, status 604). The help pages say less.
- **`withheld-number-to-extension`** (to review first): the choice of the P-Asserted-Identity header when privacy is requested is one paragraph of the Architecture. The request is built from this rule, not copied from a page.
- **`route-list-user-can-call-inside-only`**: the Architecture reserves route lists to a dedicated offer, `x3f0tm` describes them for any on-premises system. The stem says that a route list is used.
- **`translation-hides-the-route`**: the guide says that the route pattern takes effect when the translation pattern is removed. That the order of partitions decides between two equal patterns is the rule already settled for CLCOR (C-clcor-5); the exhibit shows the order.
- **`outside-calls-to-moved-users-fail`**: the Architecture speaks of inbound called party transformations for calls from the PSTN. The option gives the result (+E.164) without naming a field of Unified CM.
- **`ten-digit-callers-become-internal`**: the page describes the effect of a longer maximum with callers who aren't in +E.164 format. The table before/after is built from this rule. The stem says that the value must remain 10.
- **`webex-between-two-clusters`**: that a dial plan is needed for the calling cluster is the documented class of the caller applied to two trunks; no page shows this configuration as an example.
- `nqijxlv` loses product names when its HTML is converted to text ("calling from to"). The sentences used were read with the Preferred Architecture beside them.

## Proximities to compare

CLCOR 5.2.1 and 5.4.6 ask some neighbouring decisions (604 because of the caller's format, two patterns for a site, unknown extensions, ESN for return calls). The questions here use other causes: trunk missing in the route group, withheld number, user without an extension, duplicate extension in the location of the trunk. In CLHCT, `clhct-1c-unified-cm-port-decides` asks for the port of the second trunk; `one-router-two-kinds-of-calls` asks why two trunks. `clhct-5a-`, `clhct-3b-` were not written yet: compare `ranges-ready-before-first-move` and `route-list-user-can-call-inside-only` with 5.1.2, `test-a-call-from-premises` and `room-addresses-on-premises` with 3.2.6.

## Chapter to complete / correct

Nothing wrong found in chapter 53 (`53-interworking-dial-plans.en.md`). To add, tested here and absent from the chapter:

- section `class-of-call`, after "If the call was forwarded, the `Diversion` header is used before the caller ID.": when the call asks for privacy, the `P-Asserted-Identity` header identifies the caller, if it is present. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- section `ucm-to-webex`, after "The ESN patterns send the number unchanged.": an older translation pattern with the same ESN must be removed when the last line of the site has left Unified CM, otherwise it hides the route pattern. Source: https://help.webex.com/en-us/article/nqijxlv
- section `ucm-to-webex`: two numbering formats during the migration (seven digits on Unified CM, eight in Webex Calling), converted by Unified CM before the Local Gateway. Source: https://help.webex.com/en-us/article/nqijxlv
- section `ucm-to-webex`: called numbers from the PSTN normalized to +E.164 on entry, so that one set of route patterns is enough. Source: the Preferred Architecture above.
- section `unknown-extensions`, after "A second value, **Maximum Unknown Extension Length**, limits the length of the numbers concerned.": with a long maximum, PSTN callers without +E.164 format become internal. Source: https://help.webex.com/en-us/article/n0xb944
- section `webex-to-ucm`: domain patterns for SIP addresses, and dial plans used by the transfers of an auto attendant (not by single number reach). Source: the Preferred Architecture above.
- section `class-of-call`: selective services need the caller's +E.164 number, not the ESN. Source: the Preferred Architecture above.

## Rules

No git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI noticed. The scratch folder is `Q-clhct-5b`, with the scripts in its subfolder `w`.
