# QZ-wlcor-53-local-eap-web-authentication — end-of-chapter quiz (2026-12-23)

File: `content/wlcor/quizzes/53-local-eap-web-authentication.yaml`, 10 questions, objective 5.2.1.

- Types: single 5, multi 3, ordering 1, dragdrop 1 (results that can be used more than once). Correct positions of the `single` questions: d, b, c, a, b. The correct answer is never the only longest option (question 01: equal to another one).
- Check: `npx tsx factory/check-quiz.ts wlcor 53-local-eap-web-authentication` → 0 problem(s), 0 warning(s).

| # | Decision tested |
|---|---|
| 01 | Meaning of "local" in local web authentication |
| 02 | Moment of the MAC address check |
| 03 | Lifetime of a guest account, not of a session |
| 04 | Trustpoint in the global parameter map |
| 05 | Move a MAC address list to ISE, with a VLAN |
| 06 | Result of four attempts: format of the entry, random address, `on-macfilter-failure` |
| 07 | Order of a connection with a passphrase, then a page |
| 08 | Local EAP: the two AAA lines that are missing |
| 09 | Meraki Local Auth: a revoked certificate needs OCSP |
| 10 | Review of five WLANs: `webconsent` needs accounts, MAC filtering doesn't encrypt |

## Sources read

- `www.cisco.com` (WebFetch, extracts): 17.18 guide `local-extensible-auth-protocol.html`, `m_mab_auth_bypass.html`, `m_vewlc_sec_webauth_cg.html` (two parts); web authentication guide, `m-local-web-authentication-configuration.html`; notes 222209, 224922, 221912, 213919
- `documentation.meraki.com`: Meraki Local Authentication

## Doubts

1. Question 06: the guide says that a local entry "must be in the following format: abcdabcdabcd". No page describes what the controller does with an entry typed with colons; the question follows the chapter ("doesn't match").
2. Question 08 asks for "Cisco's procedure": the guide lists both lines. No page describes the symptom when one is missing, so the question doesn't give one.
3. Question 09 doesn't ask what happens to a revoked certificate that is still in the cache while the responder is down: the page doesn't treat this case.
4. Question 10: the ACL for all users of W1 is placed in the policy profile, as chapter 45 teaches. The local EAP guide only excludes attributes **per user**.

## Access

- **Rule slip, once in this chapter.** The WebFetch of note 221912 went out in the same message as a local search. With the one noted in `QZ-wlcor-51-external-authentication.md`, that makes two for this group of tasks. Every other `www.cisco.com` page was fetched alone, and there was no `curl` on that site.
- No page refused access, and none that I read addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`53-local-eap-web-authentication`:

- Section `lwa-config`, "**Don't intercept HTTPS** (`intercept-https-enable`) unless you have to. It loads the processor and causes certificate warnings.": the processor load is confirmed (https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/224922-configure-local-web-with-local.html). The extracts that I read of four Cisco pages on local web authentication don't mention the certificate warnings: find a page or remove these words. No question depends on it.
- Section `mac-filtering`, to add: an attribute list on the entry can limit a MAC address to one SSID (`username ... mac aaa attribute list ...`), and the policy profile then needs `aaa-override` (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mab_auth_bypass.html).
- Section `meraki-local`, to add: Local Auth can't detect an account that is locked or disabled in Active Directory, and without OCSP a revoked certificate is still accepted (https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/Meraki_Local_Authentication_-_MR_802.1X).
- Section `combinations`, to add: with 802.1X and a consent page together, `consent activation-mode merge` keeps the policies of both; by default the page's policy replaces the first one (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_sec_webauth_cg.html, extract to reread).
- The parameter map type `authbypass` exists in the command but isn't supported in wireless web authentication (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/web-authentication/b-configuring-web-based-authentication-on-cisco-catalyst-9800-series-controllers/m-local-web-authentication-configuration.html). The bank uses it as a distractor in `wlcor-5b-lwa-accept-conditions-only`, which is correct.
