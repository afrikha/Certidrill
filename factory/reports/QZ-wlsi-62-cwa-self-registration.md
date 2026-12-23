# QZ-wlsi-62-cwa-self-registration — report (2026-12-23)

`content/wlsi/quizzes/62-cwa-self-registration.yaml`: 10 questions on 6.2.1 (single 6, multi 2, dragdrop 1, ordering 1). Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 1 of the 6 `single` questions (four options of equal length). Check: 0 problem, 0 warning.

## Sources read

- Notes 213920 and 220852; 17.18 guide, Central Web Authentication; ISE 3.5 guide, Guest and Secure WiFi (three readings, whole page). WebFetch gives extracts and paraphrases: compare a quote with the page before copying it.

## Doubts

- **Question 8**: note 213920 asks for the lines of both directions in FlexConnect. No page describes the symptom "the page never loads" for a missing return line: it follows from the implicit deny at the end of the ACL.
- **Question 7**, second finding: note 220852 gives AAA override or NAC disabled as the cause of a client that isn't in Web Auth Pending. The words "the trace shows no error" are added to separate it from the first finding.
- **Question 10**: applies the first-match logic and the "contains" operator to values in the exhibit. That a new random address is unknown to the group GuestEndpoints comes from the chapter.
- Not tested: final VLAN change, missing DNS line in the redirect ACL, HTTPS access before the login, default of the init-state timer.

## Chapter to complete / correct

- `62-cwa-self-registration.en.md`, section "The self-registration portal": to add, the list of allowed or blocked email domains, the approval request to "the person being visited" or to fixed addresses, the validity period of the account and the direct login from the success page. Questions 5 and 9 use them. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_guest.html
- Same chapter, section "The redirect ACL", sentence "To limit a client before login, assign a restrictive ACL, then let ISE replace it with a per-user ACL after login.": to add, note 213920 says "Do not configure an ACL in the policy profile.", so say where this ACL is assigned. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
- Same chapter, section "The controller side", if the sentence on a missing VLAN is added as asked by Q-wlsi-6a: the 17.18 page gives two statements ("the default native vlan one is applied" and "Management VLAN is applied if no VLAN is configured on the policy profile"). The question `wlsi-6a-guests-in-the-management-subnet` follows the second. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git.
