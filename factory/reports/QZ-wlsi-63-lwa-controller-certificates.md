# QZ-wlsi-63-lwa-controller-certificates — report (2026-12-23)

`content/wlsi/quizzes/63-lwa-controller-certificates.yaml`: 10 questions, 6.2.2 = 5 (1, 3, 7, 9, 10), 6.2.4 = 5 (2, 4, 5, 6, 8). Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3. The right answer is the longest option in 1 of the 6 `single` questions (tied). Check: 0 problem, 0 warning.

## Sources read

- 17.18 guide: Web-Based Authentication (two readings, whole page), PKI Management; notes 213917, 217457, 220405, 221047. WebFetch gives extracts and paraphrases: compare a quote with the page before copying it.

## Doubts

- **Question 5**: notes 221047 and the PKI chapter give the self-signed certificate of the 9800-CL for the join, and how it is generated. No page read describes the symptom "no access point can join" without it; the stem gives the symptom and the missing certificate.
- **Question 6**: the stem says that the authority sends its certificates after the request, because the order of `authenticate` and `enroll` differs between the chapter and note 213917 (see below).
- **Question 9**: the flows follow from the documented exchange (page on the web server, form to the virtual IP address, RADIUS from the controller). No page gives this firewall table. Note 217457 describes local accounts and refers to a `login` list for RADIUS.
- **Question 3**: another solution, a URL filter for the second server, isn't among the options.
- Not tested: meaning of `permit` in a pre-authentication ACL, exact restart command, chain sent to the browser, SCEP (the PKI chapter read today doesn't cover it).

## Chapter to complete / correct

- `63-lwa-controller-certificates.en.md`, section "Getting a certificate on the controller", the example runs `crypto pki authenticate WEB-CERT` before `crypto pki enroll WEB-CERT`. Note 213917 generates the request first, then authenticates the root and the intermediate certificate, then imports. To add: the authority often sends its certificates with the answer, so the request can come first. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213917-generate-csr-for-third-party-certificate.html
- Same section, table line "**SCEP** or EST | On the controller | An internal authority offers automatic enrollment": note 221047 mentions SCEP and EST only for the automatic renewal, and the PKI chapter doesn't cover them in the extract. Find a source for the enrollment of the controller. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221047-understand-certificate-and-trustpoint-ty.html
- Same chapter, section "HTTP, HTTPS and the page": to add, the table of the guide with the combinations of HTTP and HTTPS for the administration and the web authentication (for example: administration in HTTPS only and login page in HTTP only needs `webauth-http-enable` **and** `secure-webauth-disable`). The present line gives only the second command. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_sec_webauth_cg.html

## Access

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git.
