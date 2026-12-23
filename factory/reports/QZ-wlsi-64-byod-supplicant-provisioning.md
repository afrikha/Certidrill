# QZ-wlsi-64-byod-supplicant-provisioning — report (2026-12-23)

`content/wlsi/quizzes/64-byod-supplicant-provisioning.yaml`: 10 questions on 6.2.3 (single 6, multi 2, dragdrop 1, ordering 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 1 of the 6 `single` questions (tied). Check: 0 problem, 0 warning.

## Rule slip

- **www.cisco.com, once**: the WebFetch of the 17.18 chapter on DNS-based ACLs went in the same message as a shell command (a no-op, `true`). Every other www.cisco.com WebFetch was alone in its message.

## Sources read

- Note 222841; ISE 3.5 guide, BYOD chapter, and Guest and Secure WiFi chapter; 17.18 guide, DNS-Based Access Control Lists and Downloadable ACL; FlexConnect Branch Deployment Guide (first 100,000 characters: the section on the pre-authentication ACL and URL filtering wasn't read); note 213920. WebFetch gives extracts and paraphrases: compare a quote with the page before copying it.

## Doubts

- **Question 8**: the exclusion for a missing ACL, the push by the flex profile and the lack of support for downloadable ACLs are in the branch guide. That `central-webauth` must be left out for an ACL that isn't a redirect ACL follows from the inversion described in note 213920. No page read gives this case.
- **Question 10**: combines the CWA note, the URL filter chapter and `nac`. Note 222841 doesn't cover FlexConnect.
- **Questions 6 and 7**: note 222841 doesn't mention the CoA in its steps. Its place (after the profile, before EAP-TLS) comes from the chapter, as in the mock-exam question `wlsi-6b-order-byod-two-ssids`.
- **Question 9**: applies the first-match logic to the rules in the exhibit. The simplified tables aren't screens of ISE.
- Not tested: port of the assistant, list of Google Play names, place of `captive-bypass-portal`.

## Chapter to complete / correct

- `64-byod-supplicant-provisioning.en.md`, section "What the device needs before it is registered", sentence "A filter holds up to 20 names.": to add, at most 16 names with a wildcard per ACL, up to 40 addresses learned per client, and no tracking when the DNS answer is a CNAME alias. The last point matters for a store. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dns_based_acls.html
- Same chapter, section "In a FlexConnect branch", sentence "Return the **name** of an ACL that the flex profile contains, or a VLAN that the access point knows (chapter 66).": to add, this ACL is a policy ACL without `central-webauth`, and a client whose ACL is missing on the access point is excluded. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html

## Access

- No refusal, no instruction addressed to an AI, no `curl` on www.cisco.com, no page saved, no git, no sub-agent.
