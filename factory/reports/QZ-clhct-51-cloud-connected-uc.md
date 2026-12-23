# QZ-clhct-51-cloud-connected-uc — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/51-cloud-connected-uc.yaml`: 10 questions, all 5.1.1 (single 6, multi 2, ordering 1, dragdrop 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: c, b, a, d, b, a. The correct option is the longest in 1 of 6 (a tie of four equal lengths).

Decisions tested: role of a cluster group, meaning of **Ungraded**, expected restart of two services, agent install file that can't be edited, effect of the deletion of a cluster, replacement of a signed certificate, parameters set on one server only, correction for each observation, smallest set of services for three needs, result of a dry run for a given mapping. Compared with the 16 questions of 5.1.1, with `clcor-5f-ccuc-*` and with the CLCOR quiz 59: none has the same decision and answer.

## Pages read

`https://help.webex.com/en-us/article/`: `jv0u1db`, `nzt6c0b`, `55mug2`, `fg3qim`, `x8s8vs`, `oh49ck`, `np48a3j`, `n8xe443`, `ntm7wvk`, `14611x`, `eg4iz8`, `nk5whej`, with `curl` (200). `ty4jte` (proxy) answered 503 once; it wasn't requested again and isn't used.

## Doubts

- Question 7: the page asks for the three parameters on all the nodes. That each server lacks only its own data comes from the scope of these parameters; the stem therefore says that one server handles each call from beginning to end.
- Question 8: the page says that a clock different from UTC *can* cause the data to be discarded. The stem gives the wrong clock and no other fault.
- Question 10: the page defines the three numbers and the mapping. The user tables are invented; the comparison is a plain equality, with no difference of case.
- The exhibits are simplified tables, not screens of the products.

## Chapter to complete / correct

Nothing wrong found in `51-cloud-connected-uc`. Optional additions:

- section `directory-direction`, after "Choose carefully which field becomes the **User ID**": a third mapping compares the **Mail ID** of Unified CM with the Webex address and keeps the existing User ID (`https://help.webex.com/en-us/article/14611x`).
- same section: nested groups aren't included with their parent group and must be selected (same page).
