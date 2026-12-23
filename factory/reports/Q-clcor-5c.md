# Q-clcor-5c — 46 questions, CLCOR domain `cloud` (2026-12-23)

Files: `content/clcor/questions/cloud/clcor-5c-*.yaml`. English only, all draft. World: Webex Calling, managed in Control Hub.

| Objective | Questions | Prefix of the subjects |
|---|---|---|
| 5.4.4 | 13 | `tp-` |
| 5.4.5 | 19 | `tk-` (trunks, 11), `rg-` (route groups, 8) |
| 5.4.6 | 14 | `dp-` |

- Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: easy 12, medium 23, hard 11. Exhibits: 14, all of 15 lines or fewer.
- Positions of the right answer (single): a 8, b 9, c 8, d 8. The right answer is the longest option in 6 of 33.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5c-` → `46 files, 0 problem(s)`.
- Pattern counts, matches and replacements were recomputed with a short script (patterns converted to regular expressions), not in Control Hub.
- Compared with the `clcor-5a-` and `clcor-5b-` files present at the end. No file of `clcor-5d-`, `5e-` or `5f-` was present: compare `dp-national-range-added` and `tp-limit-to-one-location` with 5.4.7 in the review.

## Sources read (2026-12-23)

- `https://help.webex.com/en-us/article/n0xb944` (trunks, route groups, dial plans), `nib9o6h` (translation patterns), `t9xctu` (Get started with Local Gateway), `jr1i3r` (Local Gateway on IOS XE), `nt2lz3d` (permissions, background only). Read with `curl`, whole pages, all answered 200.
- Cisco Preferred Architecture for Webex Calling, August 2025 (PDF on `www.cisco.com`), one WebFetch, alone in its message. The tool couldn't read the PDF; its text was extracted from the copy that the tool saved outside the repository.

## Doubts

1. **Only in the Preferred Architecture (August 2025)**: responses that cause a new attempt on another trunk, trunk skipped after a failed OPTIONS check, `X` preferred to `!`, uniqueness of a pattern, dial plan lookup by call forwarding but not by single number reach and caller ID by format (table 6). The help pages don't contradict it.
2. **`dp-range-over-prefix`**: the source says that the most specific pattern wins and that `X` is preferred to `!`. It gives no rule for a longer prefix with `!` against a shorter one with `X`. The two best patterns of the question have the same prefix, so nothing depends on it.
3. **`tp-equal-counts`**: rule and example of the page (first position exact against wildcard), with other digits.
4. **`tk-usable-certificate`**: the need for the Client Authentication usage differs between the Preferred Architecture and the help pages. The question doesn't mention it. The trunk uses an FQDN: for an SRV address, the page is less clear about the names that the certificate must contain.
5. **`tk-no-inbound-rule`**: the Preferred Architecture says that a registration-based trunk needs only outgoing traffic. `t9xctu` says that the firewall opens pinholes for the inbound traffic, from the outgoing registration. The question speaks of an inbound rule, which neither page requires.
6. **`tk-replace-gateway`**: the order comes from the stem's conditions and two documented facts (address not editable, trunk not deletable while in use), not from a published procedure.
7. **Main number of a location that has only trunks**: tested by `clcor-5b-num-location-only-for-trunk`, so not repeated here.
8. Left out: a specific organization pattern against a wider location pattern, extensions alone as dial plan patterns, limits (calls per trunk, trunks per group, number of patterns), Legacy Behavior as a right answer (done in 5a).
9. Exhibits are configurations and summaries written for the questions, not copies of Control Hub screens.

## Access

No refusal, no instruction addressed to an AI on the pages read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found in `53-trunks-dial-plans-translation`. These tested points are missing from it:

- Section `translation-patterns`, after "**Which pattern wins?** […] Count 1 for a fixed digit, the size of the range for `[ ]`, 10 for `X`, and 10 for each digit covered by `!`.": add that, for equal counts, an exact digit comes before a range, a range before `X`, and `X` before `!`. Source: https://help.webex.com/en-us/article/nib9o6h
- Same section, "It doesn't apply to emergency calls.": add the callbacks of a call center. Add that the level of a pattern can't be changed after its creation. Same source.
- Section `trunks`, "a certificate signed by an authority that Webex accepts, not expired, with this name in its common name or subject alternative name": add that wildcard certificates aren't supported (https://help.webex.com/en-us/article/t9xctu), and that an FQDN must resolve to an A record, not to a CNAME (https://help.webex.com/en-us/article/n0xb944).
- Same section, "To change the address of a certificate-based trunk, create a new trunk and delete the old one.": add that a trunk in use can't be deleted. Same source.
- Same section: one sentence on **Dual Identity Support** (From and PAI different or identical). Same source. Optional: the OTG/DTG value goes in the From header, and the password in `credentials` and `authentication` (https://help.webex.com/en-us/article/jr1i3r).
- Section `dial-plans`: add the caller ID format for on-premises calls (ESN or +E.164), and that call forwarding examines the dial plans but single number reach doesn't. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
