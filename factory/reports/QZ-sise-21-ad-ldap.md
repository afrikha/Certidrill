# QZ-sise-21-ad-ldap — end-of-chapter quiz, SISE chapter 21-ad-ldap

Date: 2026-12-15. File: `content/sise/quizzes/21-ad-ldap.yaml`, 10 questions `sise-qz-21-01` to `sise-qz-21-10`, English only, all `status: draft`.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.1.1 | 1 | single | Group deleted and recreated with the same name: Update SID Values |
| 2 | 2.2.2 | 1 | single | EAP-MD5 is not supported by AD (or LDAP), only internal users |
| 3 | 2.1.1 | 2 | single | New PSN never joined: the join is per node |
| 4 | 2.2.2 | 2 | single | Authenticated Users removed from Pre-Windows 2000 Compatible Access: grant Read Remote Access Information |
| 5 | 2.1.1 | 2 | single | LDAP Specify server for each ISE node (per-PSN primary/secondary) |
| 6 | 2.2.2 | 3 | single | Machine account password update alarm: the "Restrict clients allowed to make remote calls to SAM" policy |
| 7 | 2.2.1 | 3 | multi (2 of 5) | LDAP + password change on expiry + no client certificates: PEAP-GTC and EAP-FAST-GTC |
| 8 | 2.1.1 | 3 | dragdrop | Drop the request, Search in all forests, dial-in check, identity rewrite, Failed Authentication Protection |
| 9 | 2.2.2 | 3 | ordering | AD processing order: rewrite, lookup, badPwdCount check, credential validation, group retrieval (LDAP strip/bind as distractors) |
| 10 | 2.1.1 | 3 | multi (3 of 6) | Pre-join checklist exhibit: NAT, no GC in the joined domain, change password at next logon (harmless: UPN join account from a child domain, pre-created computer account) |

Check: `npx tsx factory/check-quiz.ts sise 21-ad-ldap` gives `1 quiz file(s), 0 problem(s), 0 warning(s)` (run before and after the candidate reread).

## Sources

The only source is the ISE 3.5 Administrator Guide, Asset Visibility chapter (www.cisco.com). I read it with WebFetch at two offsets. Because WebFetch truncates the page, I also downloaded the full HTML and read the parts WebFetch did not return. Sections used: the protocol and identity source table, AD prerequisites, permissions and ports, join and leave, groups (Update SID Values), Advanced Settings (dial-in check, Kerberos), lockout prevention, identity rewrite and resolution, and LDAP connection, directory and advanced settings.

## Doubts and points for review

- **Q9 ordering.** The guide states three of the steps directly. Rewrite comes before searches and authentication. badPwdCount is compared "before authenticating a user". Groups and attributes are retrieved "after successful authentication". That the account lookup happens before the badPwdCount check is my inference: the attribute must be read from the account. The guide does not list the steps as one sequence.
- **Q6 alarm name.** The guide gives the alarm two ways, "AD: ISE password update failed" and "AD: ISE account password update failed". The stem describes the alarm in prose and does not quote either name. The guide also says the password is changed every 15 days. The chapter says "regularly", and so does the quiz.
- **Q6 fix.** The guide's procedure is to set the `restrictremotesam` registry value to blank ("give access to all"). The correct option says only that the policy must allow ISE. The quiz does not give a registry path.
- **Q7.** The trap (MS-CHAP is never supported against LDAP) also appears in the mock question `sise-2a-ad-vs-ldap-protocols`. The decision is different: that question asks which methods work with AD but not LDAP, and its answers are PEAP-MSCHAPv2 and LEAP. Q7 asks which methods meet an LDAP password-change requirement, and its answers are PEAP-GTC and EAP-FAST-GTC.
  - The guide's LDAP password change text says "EAP-GTC protocol for network access" without naming the outer tunnel. I treated PEAP and EAP-FAST with inner EAP-GTC as equivalent.
- **Q10, global catalog.** The answer relies on the guide's wording: "at least one global catalog server operational and accessible ... in the domain to which you are joining". A global catalog in another domain of the forest therefore does not meet the prerequisite.
- **Q2 and Q8, Kerberos option.** The guide describes "Use Kerberos for Plain Text Authentications" only as Kerberos instead of MS-RPC for plain-text authentications, needed for "AD-protected accounts". The explanations restrict it to PAP and EAP-GTC, which is my reading of "plain text".
- **Chapter versus guide on stored credentials.** The chapter says the join credentials are not stored. The same guide recommends a **Store credentials** option in the join dialog, used for passive identity DC monitoring, and its protocol section says join credentials are not saved "but not for Passive ID". No quiz answer depends on this. FIX-sise-course could add the nuance to chapter 21.
- **Patch-only and other features left out.** I did not use these:
  - Join Point Prioritization (3.3 patch 4 / 3.4 patch 1).
  - The Windows Server 2025 changes (3.5 patch 3: Enable Password Change disabled by default; hotpatch KB5068861).
  - SSH-key passwordless login (3.5 patch 5).
  - The guide's list of group-name special characters. It includes `_`, which looks doubtful.
- **Defensive content only.** Lockout prevention, LDAPS and the hardening baselines are presented as protections. There is no attack content.
