# Q-sise-2a — questions, SISE domain `policy` (2.1.1, 2.2.1–2.2.5)

Date: 2026-12-15. 50 standalone questions in `content/sise/questions/policy/`, prefix `sise-2a-`, English only, all `status: draft`.

## Counts

| Objective | Questions |
|---|---|
| 2.1.1 Configure native AD and LDAP | 25 |
| 2.2.1 LDAP | 5 |
| 2.2.2 AD | 5 |
| 2.2.3 PKI | 5 |
| 2.2.4 Multifactor authentication | 5 |
| 2.2.5 Local | 5 |

- Types: single 37, multi 8 (6 "Choose two.", 2 "Choose three."), dragdrop 3, ordering 2 (the task asked for about 36 single).
- Difficulty: 12 easy, 26 medium, 12 hard.
- Correct option of single questions: a 10, b 10, c 9, d 8.
- Exhibits: 16 of 50. They are ISE settings written as field/value lists with the field names of the 3.5 guide, LDIF directory entries, identity rewrite rules, an identity source sequence and a certificate chain. There is no CLI or `show` output, and no Live Logs layout.
- Checks: `CERT=sise npx tsx factory/validate.ts --prefix sise-2a-` gives `50 files, 0 problem(s)`. `npm run -s content:validate -- --cert sise --prefix sise-2a-` gives `0 problem(s), 0 warning(s)`.

## Sources (fetched on 2026-12-15)

- ISE 3.5 Administrator Guide, Asset Visibility chapter: AD join, ports, DNS, authentication domains, identity rewrite and resolution, MAR, scopes, Test User, lockout prevention, preferred DCs; LDAP; RADIUS token; RSA; identity source sequences; internal users. Used by 40 questions.
- Same guide, Segmentation chapter: Duo MFA integration and default authentication rules.
- Same guide, Basic Setup chapter: trusted certificate usages, OCSP and CRL.
- RFC 4513, on the simple bind.

## Choices and points for review

- **Duo direct integration (2.2.4)**: the 3.5 guide says "From Cisco ISE release 3.3 patch 1". I treated it as a base 3.5 feature, not a patch-only one. Patch-only 3.5 features are left out: the default of Enable Password Change (3.5 patch 3), SSH-key passwordless login (3.5 patch 5) and Join Point Prioritization (3.3 patch 4 / 3.4 patch 1).
- **`sise-2a-mfa-token-reject-sequence`**: the guide says ISE can report a RADIUS token Access-Reject as "Authentication Failed or User Not Found", but I could not see the exact GUI label. The option describes the setting rather than naming it.
  - The guide has two different wordings for identity source sequences. The identity source sequence section says the sequence stops once the user is found ("first match"). The segmentation section says ISE "will access these databases in sequence until the authentication succeeds".
  - The stem states the observed behaviour (ISE never checks Internal Users) so that the answer does not depend on either wording. A FIX agent should confirm it.
- **`sise-2a-ldap-failback-delay`**: the LDAP "Failback to Primary Server After" field has no unit on the fetched page. The option says "a 15-minute delay" without giving a unit field.
- **`sise-2a-ad-firewall-ports`**: Cisco's table gives "LDAP (GC) 3268" without naming the transport. The option says TCP 3268.
  - LDAPS 636 is a distractor because the AD port table does not list it. It is only needed for LDAP identity sources with Secure Authentication.
- **`sise-2a-ad-identity-rewrite-first-match`**: rule 1 (`E=[IDENTITY]`) is the guide's certificate example, used as a distractor. One example in the guide has an inconsistent result (`[ACME]\jdoe.USA` gives `jdoe\ACME.com`), so I did not use it.
- **Active Directory Identity Search Attributes**: the guide's two sample filter strings look swapped (the "SAM" string contains cn). Nothing in this batch uses them.
- **Defensive content**: lockout prevention, LDAPS and certificate revocation are taught as protections. There is no attack content.

## Chapter notes (for the course writers of chapters 21 and 22, which do not exist yet)

These facts are tested here and should appear in the chapters:
- 50 AD joins, the 200 DC limit, and scope behaviour (Initial_Scope; no use in authorization).
- Identity resolution options (default: the joined forest's authentication domains), and the identity rewrite first-match rule.
- MAR cache distribution needs a node group.
- Lockout prevention needs a specific join point, and the ISE value must be lower than the AD threshold.
- The LDAP schema reference direction, the MAC address format, the strip options and the failover settings.
- With AD used as an LDAP store, only direct (non-primary) group membership works; domain local groups outside the account domain are not supported.
- EAP-TLS checks only whether the AD account is disabled or locked out; MS-CHAP and PAP also check expiry and logon hours.
- Trust for client authentication and Syslog; intermediate CA import; OCSP is checked before the CRL; Bypass CRL Verification.
- Duo direct-integration prerequisites and the location of the MFA Policy page; the RSA files (sdconf.rec, sdopts.rec, securid, sdstatus.12).
- An internal user identity group is usable in authorization only when authentication uses the Internal Users store; Never Expires password lifetime; the 3–20 lockout range.
