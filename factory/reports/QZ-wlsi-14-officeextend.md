# QZ-wlsi-14-officeextend — end-of-chapter quiz (2026-12-23)

`content/wlsi/quizzes/14-officeextend.yaml`: 10 questions on 1.3.1 (single 7, multi 1, dragdrop 1, ordering 1). `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 singles (question 1, one-word options).

## Sources (www.cisco.com, WebFetch, extracts and not full pages)

- 17.18 guide, `m-sniffer-cg.html` (third part): defaults, `oeap` settings of the AP join profile, what local access contains, *Office Extend Mode*.
- 17.9 guide, `m_cisco-oeap-split-tunnel.html`: URL list, action for the whole list, limits.
- Note 215967: AP Mode FlexConnect, translation to the access point's address, meaning of `permit` and `deny`.
- Remote Workforce Solution, 17.3 deployment guide (PDF): discovery response with the public address, ports, preparation of the access point, personal SSID. The tool couldn't read the PDF and saved it outside the repository; text extracted with `pdftotext` in the scratch folder.

## Doubts

- Question 3 rests on the chapter for "the data channel isn't encrypted by default on an ordinary access point"; the pages read today say only that link encryption is on by default for OfficeExtend.
- Question 4: the public address on the wireless management interface comes from the 17.3 guide (2020). The command `public-ip` of the chapter wasn't seen again today, so no question asks for it.
- Question 6: a URL list with the action `deny` beside an IP ACL. The page says that `deny` directs the traffic to the company and that the IP ACL gives the default action when no URL matches. No page read shows this exact pair of lists.
- Question 10: one flex profile with several `acl-policy` entries follows chapter 15 and the 17.18 guide; no page shows it for two split ACLs. The count of tags follows the configuration model.
- Not used, because pages disagree: default personal SSID (named and broadcast in the 17.3 guide, not in the 17.18 page), disabling link encryption, number of entries in a split ACL.

## Rules and access

- **Rule slip, once**: the fetch of the Remote Workforce PDF on www.cisco.com went in the same message as a local shell command. Every other www.cisco.com fetch of the chapter was alone.
- No refusal, no instruction addressed to an AI, no git, no sub-agent.

## Chapter to complete / correct

- `14-officeextend`, "Split tunneling at home: addresses and URLs", table line "URLs with a wildcard | 10": the 17.9 page, in the extract read today, says that if the list contains wildcard URLs, **only ten URLs are supported**. The chapter reads as ten wildcard URLs among 512. Reread the sentence on the page, then check the mock-exam question `wlsi-1b-requirements-out-of-limits` (15 wildcard URLs are out of the limits in both readings). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html
- Same section: the 17.18 FlexConnect chapter also says, for split tunneling, "Do not configure URL filters with wildcard URLs such as" followed by examples (an asterisk, a dot). Add which wildcards are refused after rereading. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-sniffer-cg.html
- Same section, table: the 17.9 page also says that split tunneling isn't supported on an EWC (already in the chapter) and that IPv6 addressing is supported from 17.8.1, while URL split tunneling is IPv4 only. No contradiction.
- The additions requested in `Q-wlsi-1b.md` for this chapter still apply.
