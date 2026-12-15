# QZ-sise-27-policy-sets-authorization — end-of-chapter quiz, SISE chapter 27-policy-sets-authorization

Date: 2026-12-15. File: `content/sise/quizzes/27-policy-sets-authorization.yaml`, 10 questions `sise-qz-27-01` to `sise-qz-27-10`, all on objective 2.7.1, English only, all `status: draft`.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Per-request rule and profile: RADIUS Live Logs, viewable only on the Primary PAN |
| 2 | 1 | single | Default Network Access does not allow CHAP (VPN gateway CHAP logins fail; MAB, PEAP, EAP-TTLS pass) |
| 3 | 2 | single | Reject lab switches with no identity store lookup: an authentication rule with the DenyAccess result |
| 4 | 2 | single | Kiosk ports with changing MACs: Device Port Network Condition |
| 5 | 2 | single | Time and Date condition: the exception date range overrides the standard settings, so the request falls to Default |
| 6 | 3 | dragdrop | Live Log symptom matched to what to check first (set conditions and order, authentication rules, authorization rules, device VLAN and ACL names) |
| 7 | 3 | single | NetworkAccess.AuthenticationIdentityStore is a text value: after the LDAP source is renamed, the condition must be updated (with a sequence it holds the last source accessed, not the sequence name) |
| 8 | 3 | ordering | Authorization rules ordered from specific to generic (Lab-Engineering, Engineering, Employees, Authenticated); distractors: a Location-only rule and a Wired_MAB rule that would also catch unknown endpoints after Continue |
| 9 | 3 | multi (2 of 5) | Session never authorized on the switch: the VLAN name STAFF does not exist on SW1, and Filter-ID ACL 150 is missing from SW1 |
| 10 | 3 | dragdrop (reuse) | Local exception before global exception, Monitor Only not enforced, Disabled rule skipped, MAB printer falls to Default |

Formats in positions 6–10: dragdrop ×2, ordering, multi, single. No scoring NOTE (all or nothing).

Check: `npx tsx factory/check-quiz.ts sise 27-policy-sets-authorization` gives `1 quiz file(s), 0 problem(s), 0 warning(s)`, before and after the candidate reread.

## Overlap with the mock exam

I read all 24 mock questions on 2.7.1 (`sise-2c-pol-*`) and checked the topics against the rest of the bank. The quiz leaves out the decisions those questions already test:
- set first match and one set only;
- authentication and authorization rule shadowing;
- CHAP with AD;
- the Continue protocols;
- DACL `any` source, missing DACL, DACL IP versions and predefined DACLs;
- the Default set edits, the evaluation-order ordering and the exception statements;
- the Filter-ID `.in` suffix;
- the Monitor Only rule;
- Not Equals on a missing attribute;
- operators, smart conditions and the Tunnel-Private-Group-ID tag;
- proxy sets and duplicate LDAP users.

It also leaves out decisions owned by other objectives:
- Process Host Lookup (sise-2c-mab-process-host-lookup), voice domain, Airespace ACL;
- Called-Station-ID, guest flow, CWA, static FQDN and local web auth (sise-3a);
- unreachable stores in a sequence (sise-2a).

Q10 uses exception order and Monitor Only again, but as part of a worked result for four requests, not as statements. Q9 and Q6 rely on the chapter's "authorization succeeded but the port stays unauthorized" tip, which no mock question tests.

## Sources (fetched 2026-12-15, WebFetch and full-page download from www.cisco.com)

- ISE 3.5 Administrator Guide, Segmentation. Sections used:
  - policy set evaluation flow and exceptions order;
  - default allowed protocols for Network Access and Device Admin;
  - authentication identity methods (Deny access) and first matching rule;
  - default authentication rules and their options (All_User_ID_Stores with no LDAP; MAB "pushed to authorization");
  - Monitor Only and Disabled status;
  - network conditions (Device, Device Port, Endstation);
  - the AuthenticationIdentityStore attribute and the rename note;
  - Time and Date conditions (exceptions override standard settings, and exceptions operate independently);
  - authorization profile common tasks (VLAN accepts an integer or a string, Filter-ID `.in`);
  - authorization exceptions.
- ISE 3.5 Administrator Guide, Maintain and Monitor: the RADIUS Live Logs path, Primary-PAN-only viewing, and the policy and profile columns.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide, 802.1X chapter:
  - Tunnel-Private-Group-ID carries a VLAN name or ID;
  - invalid VLAN information fails the authorization;
  - an unconfigured Filter-Id ACL marks the user unauthorized.

## Doubts and points for review

- **Monitor Only, then the next rule (Q10).** The guide says a Monitor Only rule is "evaluated, but the result will not be enforced". It does not say in words that evaluation then continues to the next rule. Q10 assumes it does (the contractor gets STAFF_FULL), because otherwise no result would be enforced. The policy-set-level Monitor Only contradiction already in the pipeline notes is not used: Q10 sets Monitor Only on a rule only.
- **Filter-Id numbering (Q9).** The 17.15 switch guide still says the Filter-Id attribute supports only numbered IP ACLs (1–199 and 1300–2699). Chapter 27 and the mock question `sise-2c-pol-filter-id-suffix` use a named ACL (`GUEST-WIRED.in`). Q9 uses the numbered ACL 150, so it holds under both readings. FIX-sise-course or FIX-sise-bank-policy may want to check whether named Filter-Id ACLs are supported on current IOS XE.
- **Nonexistent VLAN name (Q9).** The switch guide lists "a nonexistent ... VLAN ID" among the invalid VLAN cases and says that invalid VLAN information fails authorization. It does not name a nonexistent VLAN *name* explicitly. Q9 treats a name that does not exist on SW1 as invalid.
- **Continue after an authentication failure.** The Segmentation guide says Continue is not possible for PEAP, LEAP, EAP-FAST, EAP-TLS or RADIUS MSCHAP. Elsewhere it says only PAP/ASCII and MAB can continue after a failed authentication. Chapter 27 says EAP-TLS can continue when the certificate or user check fails, and that CHAP and EAP-MD5 can continue. No quiz answer depends on these points. Q8 relies only on the default MAB rule pushing "user not found" to authorization, which the guide states.
- **Live Log layout.** I saw no Cisco page showing a Live Log line layout, so Live Log contents are described in prose (Q6, Q7, Q9).
- **Simplified exhibits.** The exhibits are plain-text summaries of ISE tables: the Time and Date condition, the authorization policies with exceptions, and the profile common tasks. They are not screenshot copies. Field names follow the guide: Standard Settings, Specific Days, Specific Hours, Exceptions, Date Range, Access Type, ACL (Filter-ID). Network device group conditions are written in prose ("Location is Lab").
- **Attribute notation.** Q7 writes the condition as `NetworkAccess.AuthenticationStatus ... NetworkAccess.AuthenticationIdentityStore`, as in the guide's example. Chapter 27 writes `NetworkAccess:AuthenticationIdentityStore`.
- **Defensive content only.** The questions cover quarantine exceptions, deny rules and access restrictions. They contain no attack content.
