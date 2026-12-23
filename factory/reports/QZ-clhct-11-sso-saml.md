# QZ-clhct-11-sso-saml — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/11-sso-saml.yaml`: 10 questions, all 1.1.1 (single 6, multi 2, dragdrop 1, ordering 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: b, c, d, a, c, b. The correct option is never the longest one.

Decisions tested: role of `uid`, site managed in Site Administration, type of the Webex certificate, false positive of a test, alternative address, two missing just-in-time conditions, what to check for each symptom, interrupted renewal of the Webex certificate, retirement of one provider among two, sign-in of five people through routing rules. Compared with the 23 questions `clhct-1a-sso-*`: none has the same decision and answer.

## Pages read

`https://help.webex.com/en-us/article/`: `lfu88u`, `nstvmyo`, `mfu88u`, `ngp4sr8`, `nsjpi6h`, `cd6d84`, `zqvufbb`, with `curl` (200). `nj34yk2` answered 503 once; it wasn't requested again and isn't used.

## Doubts

- Question 5: the page says that `uid` must match "one of the user's email addresses" and quotes the user principal name and alternative addresses as valid values. It doesn't describe the manual entry of an alternative address in Control Hub. The need for a verified domain is documented for Directory Connector; the stem says that both domains are verified.
- Question 6: self-registration is shown as allowed, so the pair "claimed domain and self-registration" (doubt of C-clhct-1) isn't tested.
- Question 8: "until the certificate or metadata is uploaded on the IdP" comes from the page; the times and notes of the exhibit are invented.
- Question 9: the page recommends deactivating or deleting the rules of a provider before deleting it. Here the rule is edited, which the same page also allows.
- The order of priority between several routing rules isn't used: the page only says that it can be changed.

## Chapter to complete / correct

Nothing wrong found in `11-sso-saml`. Optional addition, section `agreement`: with a public certificate, frequent updates of the metadata are needed "unless your IdP vendor supports trust anchors" (`https://help.webex.com/en-us/article/mfu88u`).
