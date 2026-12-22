# QZ-sncf-24-identity-policy — report

`content/sncf/quizzes/24-identity-policy.yaml`: 10 questions, all objective 2.2.3, all `status: draft`. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Difficulty | Type | Topic |
| --- | --- | --- | --- |
| 01 | 1 | single | The access control policy blocks, not the identity policy |
| 02 | 1 | single | Source that accepts an LDAP realm |
| 03 | 2 | single | Passive identity agent: logoff not processed |
| 04 | 2 | single | Kerberos on the captive portal: host name length |
| 05 | 2 | multi (2) | ISE attributes that need an identity policy |
| 06 | 3 | ordering | From an HTTPS request to the group rule through the portal |
| 07 | 3 | single | Group left out by the included groups of the realm |
| 08 | 3 | multi (3) | Review of a captive portal design |
| 09 | 3 | single | Choice of a plan: two domains, laptops, printers, guests |
| 10 | 3 | dragdrop | Result of six connections against an identity policy |

## Sources

Read with WebFetch on 2026-12-22, one call per message, no refusal. 10.x Device Configuration Guide: `identity-overview`, `identity-policies`, `identity-realms`, `identity-captive-portal`, `identity-ise`, `identity-passive-identity-agent`, `identity-ts-agent`, `access-rules`; and the ISE-PIC end-of-life notice. WebFetch returns summaries with short quotes, not raw pages. The last 871 characters of `identity-policies` and the last 172 of `identity-realms` were not read.

## Choices

- Unsettled points of `factory/cisco8-pipeline.md`: no answer depends on the authoritative status of the passive identity agent. 06 places decryption before the redirect to the portal, which the guide states ("HTTPS traffic must be decrypted before captive portal can perform authentication"). It does not place the identity rule or network analysis relative to decryption.
- ISE-PIC and Microsoft Entra ID appear in no question (see below).
- Closest mock-exam questions: `sncf-2b-id-everyone-unknown-checks` (07 has a successful download that leaves out one group), `sncf-2b-id-portal-method-for-sequence` (one of the four plans of 09, one distractor of 04), `sncf-2b-id-special-identities-match` (10 evaluates a policy instead of definitions), `sncf-2b-id-portal-no-login-on-https` (06). A question on tag priority was dropped because `sncf-4b-px-tag-priority-session` already tests it.

## Doubts

1. 03: the guide says that logoffs are not processed and that the session lasts until the timeout or a deletion. That a local Windows account creates no domain login is general Windows behavior, not a statement of the guide.
2. 06: the sequence is assembled from several statements of the guide. No Cisco page read shows it as one list.
3. 08: "RSA" comes from the chapter. The pages read say only that DSA and ECDSA are not supported.
4. 09: that a failed user gets Failed Authentication when the guest option is off is deduced from the definitions of the two identities in `access-rules`.
5. 10: the exhibit is written for the question. Each row applies one documented rule; no Cisco page shows the whole case.

## Mock-exam question to correct

- `content/sncf/questions/integration/sncf-4b-px-pic-possible-rule.yaml`: "A company has no Cisco ISE. It deploys ISE-PIC (Passive Identity Connector) and connects FMC1 to it." ISE-PIC has not been sold since 2025-11-03 (support ends on 2027-11-30), so a new deployment is out of date. Suggested: an existing ISE-PIC server. Source: https://www.cisco.com/c/en/us/products/collateral/security/ise-passive-identity-connector/ise-pic-eol.html

## Chapter to complete / correct

Chapter `24-identity-policy`. G = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/

1. Sentence: "| **ISE-PIC** | User sessions only: no SXP mappings, no ISE attributes | You need Active Directory logins, without full ISE |". To correct: end of sale 2025-11-03, last day of support 2027-11-30; Cisco recommends ISE with the Advantage license. "Choose it when" should say "already installed". The comparison of ISE and ISE-PIC in chapter `43-pxgrid-rapid-threat-containment` needs the same note. Source: https://www.cisco.com/c/en/us/products/collateral/security/ise-passive-identity-connector/ise-pic-eol.html
2. Sentence: "| **Microsoft Entra ID** (formerly Azure AD) | Passive authentication with ISE, and captive portal |". The guide contradicts itself: `identity-realms.html` describes active authentication with Entra ID through SAML, while `identity-captive-portal.html` also contains "Microsoft Azure Active Directory cannot be used with captive portal" (in its History table, according to the summary). The chapter probably describes the current state, but no question should depend on it. If it is kept, add that it uses SAML. Source: G`identity-realms.html`, G`identity-captive-portal.html`
3. Sentence: "**HTTP Basic** | Any realm or a sequence". Because of point 2, limit it to LDAP and AD realms or a sequence. Source: G`identity-policies.html`
4. Sentence: "After a timeout the user is Unknown until a new login is seen." Add the exception of the guide: failed captive portal users. Source: G`identity-realms.html`
5. Sentence: "Rules on a group match only users that the Management Center has downloaded." Add: included and excluded groups limit the download; a user who belongs to no group is not downloaded ("Every user must be a member of a group"). FIX-sncf-bank-configuration had not found this last point: it is in the troubleshooting section, in the second half of the page. Used by 07 (included groups only). Source: G`identity-realms.html`
6. Sentence: "An access control rule that **allows TCP port 885**, the default, to the device address". Add: the portal accepts port 885 or a port from 1025 to 65535, so not 443. Used by the explanation of 08. Source: G`identity-captive-portal.html`
7. Sentence: "The passive identity agent does not process logoffs". Confirmed. Could add: managed devices need version 7.1 or later and Snort 3. Source: G`identity-passive-identity-agent.html`
