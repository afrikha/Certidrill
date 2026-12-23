# FIX-clcor-course-3 — correction pass, CLCOR, chapters 31 to 39 and 310 and their quizzes (2026-12-23)

Scope: 10 chapters, 10 quizzes (100 questions, all read). All 10 chapters changed, 4 quizzes changed (5 questions). No quiz key changed, no bank question changed.

Checks: `check-cert.ts clcor`, 0 problem; `check-quiz.ts clcor`, 0 problem, 0 warning; `content:validate -- --cert clcor`, 0 problem, 0 warning.

Short forms: `UC` = https://www.cisco.com/c/en/us/td/docs/voice_ip_comm ; `SG` = `UC`/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_ ; `FG` = `UC`/cucm/admin/cucm_b_feature-configuration-guide-for-15/ ; `RTMT` = `UC`/cucm/service/15/rtmt/cucm_b_cisco-unified-rtmt-administration-15/cucm_b_cisco-unified-rtmt-administration-1251su2_ ; `CA` = `UC`/connection/15/administration/guide/b_15cucsag/ ; `OLD` = https://www.cisco.com/en/US/docs/voice_ip_comm ; `CVD12` = https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/control.html ; `DEV` = https://developer.cisco.com

## Changed files

Words are counted with `wc -w`, tables and code included.

- `31-digit-analysis.en.md` (2,157 → 2,212): **unconfirmed sentence on an urgent `\+!` removed**, replaced by the documented rule (only the check box of the best match counts). Added: hunt pilot (partitions of the member lines not checked), urgent national +E.164 pattern, Significant Digits then Prefix DN. Sources: `OLD`/cucm/srnd/5x/50dialpl.html ; `OLD`/cucm/admin/4_1_3/ccmcfg/b06trunk.html ; `CVD12`
- `32-partitions-css-time-of-day.en.md` (2,149 → 2,251): only the schedule of the hunt pilot counts; forwarding to a closed partition; pickup group; Extension Mobility and the device CSS. Sources: `OLD`/cucm/admin/4_2_1/ccmsys/a03tod.html ; `UC`/cucm/trouble/12_5_1/cucm_b_troubleshooting-guide-1251/cucm_b_troubleshooting-guide-1251_chapter_0101.html ; `CVD12`
- `33-route-patterns-lists-groups.en.md` (2,146 → 2,251): a change of a pattern resets the device to which it points; Run On All Active Unified CM Nodes; local route group left at None. Source: `CVD12`
- `34-translation-transformation.en.md` (2,148 → 2,165): order discard, mask, prefix; the rows of the table now follow this order. Source: `OLD`/cucm/srnd/4x/42dialpl.html
- `35-authorization-codes-toll-fraud.en.md` (2,153 → 2,291): the exam trap no longer says that Block OffNet to OffNet Transfer lets a forwarding pass, only that it is a setting for transfers. Added: default Never of Drop Ad Hoc Conference and the guide's recommendation, inside and outside ring, Forward All fields filled in at each activation, own partition, CSS and device pool for autoregistration, reorder tone after a refused code, name and level in the call record, blind transfer by an application. Sources: `FG`cucm_mp_a61d542b_00_ad-hoc-conferencing-12-0.html ; `FG`cucm_mp_e7a4c89c_00_external-call-transfer-restrictions-12-0.html ; `FG`cucm_mp_c9779fc8_00_call-forwarding-12-0.html ; `SG`chapter_0100001.html ; `OLD`/cucm/admin/4_1_3/ccmfeat/fsfaccmc.html ; `UC`/cucm/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01010.html
- `36-dial-plan-monitoring-tools.en.md` (2,165 → 2,257): database synchronization of Dialed Number Analyzer, Monitor User Event, Any Status, unassigned directory numbers, original called number. Sources: https://www.cisco.com/c/en/us/support/docs/troubleshooting/222342-troubleshoot-call-routing-issue-via-cucm.html ; `RTMT`chapter_01000.html ; `RTMT`chapter_011.html ; `UC`/cucm/admin/14SU2/adminGd/cucm_b_administration-guide-14su2/cucm_b_test-adminguide_chapter_01001.html ; CDR page above
- `37-unified-cm-apis.en.md` (2,159 → 2,340): read-only AXL access needs two roles; queue ID of `listChange`; `500` for the user rank; search of the home cluster without sign-in; UDS cookie valid for one node; 2,000 devices per RisPort70 answer and one phone on several nodes; CDR Repository Manager; WebDialer (authorization code, new WSDL address from 15SU6). Sources: `DEV`/docs/axl/authentication/ ; `DEV`/docs/axl/axl-developer-guide/ ; `DEV`/docs/user-data-services/system-resources/ ; `DEV`/site/user-data-services/overview/authentication/ ; `DEV`/docs/sxml/risport70-api/ ; `DEV`/site/sxml/help/faq/ ; `DEV`/docs/webdialer/
- `38-unity-connection-integration.en.md` (2,158 → 2,244): **the "fast busy tone" for an unreachable pilot is removed in both places** (the call fails). Added: name of the setting for the first or last redirecting number, X.509 Subject Name and its name in the security guide, settings of digest authentication, PIN and password not synchronized, class of service, fields managed in Unified CM. Sources: `UC`/connection/15/integration/cucm_sip/b_15cucintcucmsip/b_15cucintcucmsip_chapter_010.html ; `UC`/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_trunk-and-gateway-sip-security_reog.html ; `UC`/connection/15/design/guide/b_15cucdg/b_15cucdg_chapter_01010.html ; `CA`b_12xcucsag_appendix_010011.html ; `CA`b_15cucsag_chapter_010.html ; `CA`b_15cucsag_chapter_011.html
- `39-call-handlers-routing-rules.en.md` (2,171 → 2,231): prepended digits; choices for a busy extension, not available with a release. Source: `OLD`/connection/10x/gui_reference/guide/10xcucgrg060.html
- `310-ldap-users-rbac.en.md` (2,167 → 2,416): **the credential table now separates synchronized and local end users** (a local password is always checked in Unified CM). Added: one authentication configuration per cluster, filters without overlap, mail and directory URI, LDAP Search, sign-in role Standard CCM Admin Users (attributed to the administration guide), one application per role, advanced role configuration, ranks first, unused accounts, second CTI group, CallManager-trust. Sources: `CVD12` ; `SG`chapter_011011.html ; `UC`/cucm/admin/15/adminGd/cucm_b_administration-guide-15/cucm_b_test-adminguide_chapter_010.html ; https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
- `quizzes/34-translation-transformation.yaml`: question 02 now asks about the **calling** party (the guide describes None for this number only); question 04 states what None does. Source: `SG`chapter_010110.html
- `quizzes/35-authorization-codes-toll-fraud.yaml`: question 10, the exhibit says that the transfer parameter acts on transfers only, because no page says it about forwarding.
- `quizzes/36-dial-plan-monitoring-tools.yaml`: question 01, new reference, which describes the CSV file of the Route Plan Report. Same page as for chapter 36.
- `quizzes/38-unity-connection-integration.yaml`: question 04, second reference added: the voice mail profile is selected in the directory number configuration. Source: `UC`/jabber/11_5/CJAB_BK_D00D8CBD_00_deployment-installation-guide-cisco-jabber115/CJAB_BK_D00D8CBD_00_deployment-installation-guide-cisco-jabber115_chapter_0101.pdf

## Points of earlier reports settled

- **Significant Digits, then Prefix DN**: the 4.1(3) page states the order ("adds prefix digits after first truncating the number"). FIX-clcor-bank-callcontrol-1 had not seen this sentence.
- **Mixed mode for the secure trunk to Unity Connection**: the security guide 15 has it as the first step of its procedure for secure gateways and trunks. Sentence kept.
- **Local end users**: the validated design 12.x says that they "are always authenticated against the local database".
- Deductions listed in the QZ reports for 31, 32, 33, 36 and 39: the rule is documented and taught, or the stem or exhibit gives it. No change.

## Not confirmed / left as is

- **Local route group at None**: `CVD12` speaks of a fallback to the Standard Local Route Group and asks for a value in every name "to avoid call failures". It doesn't say that the route list goes on to its next entry, so the chapter doesn't either; the bank stems give this rule.
- **Default value of the CFA CSS Activation Policy**: the proposal of QZ-clcor-35 (With Configured CSS) isn't added. The words "This is the default setting" on the page can be read in two ways.
- **RouteListExhausted**: the page of system error messages 15 wasn't opened again; the sentence of chapter 36 is unchanged.
- Rules found only in old guides (4.x, 5.x, Unity Connection 10.x) are taught without a release, as before.
- Optional additions left out, because no question of my scope needs them: ILS patterns count as OnNet, transformation CSS of a roaming phone.
- `factory/profiles/clcor.md`: nothing out of date for these chapters.

## Priority for the human review

1. Chapter 310, sign-in role: the administration guide 15 and a DevNet FAQ disagree (see FIX-clcor-bank-callcontrol-2). The chapter follows the guide and names it. Quiz 310 question 10 and `clcor-3f-rbac-sign-in-role` depend on it.
2. Chapter 33, local route group at None: check it once on a release 15 system.
3. Chapter 39, prepended digits and busy extension: the only page is for release 10.x.
4. Length: chapters 31 to 33, 35 to 39 and 310 are above the guideline of 2,200 words, 37 and 310 the most. The additions are used by bank or quiz questions, or are classic exam points.

## Access

- **Two slips**: the WebFetch of the 4.2 time-of-day page and that of the Jabber for iPhone 9.5 voicemail page each left with a local Bash command in the same message. Every other www.cisco.com WebFetch was alone. No curl on that site; curl only on developer.cisco.com.
- WebFetch returns extracts: check the wording before quoting.
- No refusal, no instruction addressed to an AI seen, no git, no sub-agent, no page saved in the repository.
