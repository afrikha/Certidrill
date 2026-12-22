# QZ-dcaci-54-aaa-rbac — end-of-chapter quiz, DCACI chapter 54

File: `content/dcaci/quizzes/54-aaa-rbac.yaml`, 10 questions `dcaci-qz-54-01` to `-10`, objective 5.4.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 54-aaa-rbac` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | The security domain decides where a role applies |
| 2 | 1 | single | `aaaSessionLR` for logins and logouts |
| 3 | 2 | single | AV pair for read access to the whole fabric |
| 4 | 2 | single | X.509 certificate for a script without password or token |
| 5 | 2 | single | Read access to tenant common only |
| 6 | 3 | multi (2 of 5) | Which failed logins cause a lockout |
| 7 | 3 | dragdrop (5 targets, 7 items) | Requirement to delegation or authentication tool |
| 8 | 3 | ordering (5 of 7) | Recovery after an untested change of the default authentication |
| 9 | 3 | multi (2 of 5) | Missing tag on a tenant and RBAC rule for a VMM domain |
| 10 | 3 | multi (3 of 6) | Review of six AV pair values |

## Mock-exam overlap

The 25 bank questions of 5.4.1 were read. The closest ones, with the difference:

- 6 and `aaa-lockout-scope`: which failures count, against where the lockout applies.
- 7 and `aaa-dd-predefined-roles`, `aaa-dd-symptom-setting`: the elements are matched to requirements, not to tasks or symptoms. The RBAC rule and the node rule are also the subject of two bank questions, with other decisions.
- 8 and `aaa-order-tacacs-rollout`: recovery through `fallback`, against a first rollout. The last two steps (test, then default) are the same.
- 9 and `aaa-rbac-rule-two-domains`: this is the closest pair. The RBAC rule is one half of the answer here.
- 10 and `aaa-avpair-effective-write`, `aaa-avpair-case-sensitive`: the errors are others (role in the write field, separator, swapped fields).

## Sources

Security Configuration Guide 6.2(x), updated April 17, 2026. The pages were downloaded with curl on 2026-12-22 (HTTP 200) and read as full text, not with WebFetch, which returns extracts. The reference titles were compared by script with the `<title>` of the pages.

## Doubtful points avoided

No answer depends on: the last slash of the AV pair (all the values have both slashes); the default UNIX user ID; the visibility between a restricted and an unrestricted domain (in question 7, both teams must be separated, so both domains are restricted); SSH logins without a domain (the guide does not name SSH separately, so question 7 speaks of the GUI); the reachability EPG and the APIC connectivity preference; the exact limits of the predefined roles, which overlap; the RADIUS encryption.

## Not confirmed

- Nothing was tested on a fabric. The exhibits are tables written for the quiz, not device output.
- Question 8: that a wrong shared key makes the RADIUS logins fail is general knowledge of the protocol. The guide does not give the recovery as one procedure: the order follows from the requirements in the stem and from the pages on login domains and `fallback`.
- Question 9: the symptoms are deduced from the documented rules.
- Question 10: the effect of a wrong separator is deduced from the format and the regular expression of the guide.

## Chapter 54, points to check (not edited)

- The correction listed in `FIX-dcaci-bank-management.md` (APIC connectivity preference and reachability EPG) is still not applied.
- "Local users", signature-based calls: the guide adds limits that the chapter does not give (local users only, self-signed certificate only, no GUI, HTTPS needed against replay).
- "Local users", lockout: the guide also excludes failures caused by a bad SSH key.
- "Remote authentication", table: TACACS+ over TLS (from 6.1(4), default port 6049) is not mentioned.
- "AV pair": when no UNIX user ID is given, the chapter says that the APIC allocates one. The same page of the guide also says that the user gets 23999 or a similar number.
- No error found in the bank questions of 5.4.1.
