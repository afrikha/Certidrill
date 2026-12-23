# FIX-clcor-bank-callcontrol-2 — correction pass, CLCOR, domain callcontrol, part 2 (2026-12-23)

Scope: the 170 questions `clcor-3d-*` (62), `clcor-3e-*` (53) and `clcor-3f-*` (55). All were reread. The figures, masks, pattern matches, ranks, quotas, filters and dates that decide an answer were recomputed by hand: no error. No answer changed. 12 files changed.

Checks: `factory/validate.ts` with the three prefixes, 0 problem; `content:validate -- --cert clcor`, 0 problem, 0 warning.

Short forms: `UC` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm, `CA` = `UC`/connection/15/administration/guide/b_15cucsag.

## Changed files

- `clcor-3d-mon-trace-list-of-the-line`: the stem says that the two lists have no partition in common. Without this, a partition present in both lists wasn't excluded. The rule (line before device) is in https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/5x/50dialpl.html
- `clcor-3e-auth-dd-rights-per-interface`: explanation, read-only AXL access also needs the role Standard AXL API Users. https://developer.cisco.com/docs/axl/authentication/
- `clcor-3e-sip-dd-secure-settings`: label of the field as in the security guide 15 (Secure Certificate Subject or Subject Alternate Name), with the name of the integration guide in parentheses. `UC`/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_trunk-and-gateway-sip-security_reog.html
- `clcor-3e-sip-pilot-unreachable`: the fast busy tone (found in no Cisco page) is removed; the call fails and doesn't arrive on Unity Connection. The rule on the calling search space of the pilot is in `UC`/connection/15/integration/cucm_sip/b_15cucintcucmsip/b_15cucintcucmsip_chapter_010.html
- `clcor-3f-ldap-slow-sign-in-domains`: explanation, port 3269 removed (not in the cited page); 3268 is confirmed. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html
- `clcor-3f-uc-dd-object-for-need`: reference to the 1.x guide removed; the release 15 page already cited covers restriction tables. `CA`/b_15cucsag_chapter_0111.html
- `clcor-3f-uc-dial-outside-from-greeting`: the release 15 page replaces the 2015 note (option of the greeting, Default System Transfer blocks everything at first). Same page.
- `clcor-3f-uc-forwarded-table-trace`: the exhibit gives the meaning of `*`, known only from a 10.x page. https://www.cisco.com/en/US/docs/voice_ip_comm/connection/10x/gui_reference/guide/10xcucgrg060.html
- `clcor-3f-uc-keys-safe-to-lock`, `clcor-3f-uc-prepend-digits`: "15" removed from the stem, because the newest page found for these fields is the 10.x reference (same page).
- `clcor-3f-uc-restriction-table-order`: reference 1.x replaced by the release 15 page, which gives the order and the wildcards. `CA`/b_15cucsag_chapter_0111.html
- `clcor-3f-uc-supervise-ask-to-hold`: the release 15 page (hold offered with supervised transfers) replaces the CUPI page. `CA`/b_12xcucsag_appendix_010011.html

## Doubts of the Q- reports settled without a change

- **Reorder tone after a refused code, T302 after a code**: read again in the 4.1(3) guide; the 15 guide confirms the level rule, the failed forwarding, the blind transfer and overlap sending.
- **Urgent priority**: "as soon as the configured pattern is the best match", and `12!` against `1XX`, are in the 5.x design guide. The validated design 12.x gives the reason for the urgent national pattern.
- **Dialed Number Analyzer**: the wrong choice of the calling party transformation is documented for release 15. The synchronization and the two services are confirmed.
- **AXL**: schema 12.0 for version 1.0 on release 15, `401` for a write with read-only access, `503`, user rank and `listChange` texts are all in the current developer guide and authentication page.
- **UDS and WebDialer**: open resources, cookie by node, `401` with a right password, XML only, success returned without the code: confirmed.
- **Digest authentication**: the security guide 15 says that Unified CM challenges the requests from the trunk; the integration guide 15 gives the port group setting.
- **MWI, quotas for outside callers, greeting order, holiday rule, rings, search scope, LDAP**: confirmed on the pages for release 15 (one authentication agreement, separate filters and global catalog: validated design 12.x).
- **Titles**: the titles of the security guide and of the DevNet pages opened are right.

## Close pairs

Compared with the stems and answers of `clcor-3a-*`, `3b-*` and `3c-*`, and between the three batches. No pair has the same decision with the same facts, and no opposite answers were found. Nearest pairs, all kept: `3d-up-second-search` and `3a-remove-wait` (second search or first one); `3d-mon-invite-access-code` and `3b-rp-predot-digits-sent` (diagnosis from an INVITE or calculation); `3d-mon-trunk-significant-digits` and `3a-significant-digits`; `3d-fac-calls-that-fail` and `3a-code-stops-forwarding`.

## Not confirmed / left as is

- `clcor-3e-sip-tls-unknown-ca`: the meaning of the alert rests on note 200504, not opened again; the store is confirmed for release 15.
- `clcor-3f-uc-direct-rule-too-wide`: wildcards in a condition come from the 10.x page; the exhibit and the symptom agree with it.
- `clcor-3d-mon-route-list-exhausted`: the page of system error messages 15 wasn't opened again.
- The page https://developer.cisco.com/site/webdialer/webdialer/authentication/ returned only the home page of the site today: its title and its text weren't checked again (`clcor-3e-auth-webdialer-no-password-in-page`). The developer guide confirms the HTML form.
- Pages not opened again: note 81541, RTMT traces, CDR fields, troubleshooting guide 12.5, usage records 14, Unity Connection users, user attributes, message storage, telephony integration, ports and test chapters, credential policies, note 119337, RFC pages.

## Priority for the human review

- `clcor-3f-rbac-sign-in-role`: the administration guide 15 says that the role Standard CCM Admin Users "Grants log-in rights" to Unified CM Administration, which is the answer. The FAQ of the serviceability APIs on DevNet says that this role gives access to the domain "but not to the CCMAdmin web UI". The question follows the administration guide.
- `clcor-3f-uc-prepend-digits` and `clcor-3f-uc-keys-safe-to-lock`: only a 10.x page describes these fields.

## Chapter to complete / correct

- **38-unity-connection-integration**, "the messages key gives a fast busy tone, although the trunk is in service" and the table row "Fast busy tone when a user presses the messages key": no Cisco page read gives this tone. Write that the call fails. Source for the rule: `UC`/connection/15/integration/cucm_sip/b_15cucintcucmsip/b_15cucintcucmsip_chapter_010.html
- **310-ldap-users-rbac**: `rbac-model`, name the source of the sign-in role (administration guide 15, chapter 010) because of the difference above.

## Access

- **Two slips**: the WebFetch of note 200477 and the one of the RTMT counters each left with a local Bash command in the same message. Every other www.cisco.com WebFetch was alone. No curl on that site; curl only on developer.cisco.com.
- No refusal, no instruction addressed to an AI, no git, no sub-agent, no page saved in the repository.
