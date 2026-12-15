# QZ-sise-22-pki-mfa-local-stores — report

File: `content/sise/quizzes/22-pki-mfa-local-stores.yaml`, 10 questions (`sise-qz-22-01` to `-10`), English only, all draft.
`npx tsx factory/check-quiz.ts sise 22-pki-mfa-local-stores`: 0 problem(s), 0 warning(s) (run after the first write and again after the candidate reread).

| Pos | Objective | Type | Diff | Decision tested |
|---|---|---|---|---|
| 1 | 2.2.5 | single | 1 | Contents of All_User_ID_Stores |
| 2 | 2.2.3 | single | 1 | PSN presents the EAP Authentication system certificate in PEAP |
| 3 | 2.2.4 | single | 2 | PEAP inner method for a RADIUS token source (EAP-GTC) |
| 4 | 2.2.5 | single | 2 | Account Disable Policy: disable after n days of inactivity |
| 5 | 2.2.3 | single | 2 | OCSP responder down: uncheck "Reject the request if OCSP Responder is unreachable" so the CRL is used |
| 6 | 2.2.3 | dragdrop (reuse) | 3 | Trusted-certificate usages and the EAP Authentication system usage |
| 7 | 2.2.4 | ordering | 3 | Native Duo integration, first connection, through to the MFA policy |
| 8 | 2.2.3 | single + exhibit | 3 | CAP "Any Subject or Alternative Name Attributes in the Certificate" (UPN lookup in AD) |
| 9 | 2.2.4 | multi (2 of 5) + exhibit | 3 | RADIUS Token settings: passcode caching, fallback to primary, protocol limits, MAB, no lookup without authentication |
| 10 | 2.2.5 | single + exhibit | 3 | Internal user with an LDAP password type: MS-CHAPv2 fails, PEAP with EAP-GTC keeps the identity-group rule |

I read the 15 mock questions for 2.2.3–2.2.5 and the related 2.5/2.7/3.1/5.2 ones (CHAP with AD, Continue protocols, CAP with CN, sequence with no CAP, LWA sequence, token rejects as "user not found", CRL bypass, intermediate chain, binary comparison, Duo prerequisites/policy/passcodes). None of their decisions is reused with the same answer.

## Sources
All facts come from the ISE 3.5 Administrator Guide chapters Asset Visibility, Basic Setup and Segmentation. Each page was fetched with WebFetch. WebFetch does not render the RADIUS Token section (Asset Visibility) or the Duo MFA section (Segmentation): their text sits past what it returns. I checked those two sections, word for word, on the full pages downloaded from www.cisco.com, as the earlier SISE writer did for the CA section.

## Doubts and inferences (no correct answer rests on a fact logged as contradictory)
- **Identity source sequence stop rule** (logged as worded two ways): Q9 option a first relied on it ("reject treated as authentication failed stops the sequence"). I replaced it with "a RADIUS token source cannot be queried without authentication", which the guide states directly. No question now depends on the stop rule.
- **Q5**: the guide says OCSP is used first and the CRL "only if a status determination cannot be made". It also says that with "Reject the request if OCSP Responder is unreachable" checked, ISE rejects the request. That the CRL is used once that box is unchecked and the responder is down is an inference from those two sentences, not a sentence of the guide.
- **Q10**: the guide does not say outright that an internal user whose Password Type is an LDAP source cannot use MS-CHAPv2. I derived it from the protocol table (LDAP: no MS-CHAP; EAP-GTC/PAP: yes) and from the rule that the external store checks the password.
- **Q8**: the guide's "Active Directory Identity Search Attributes" says ISE looks users up by sAMAccountName by default. Its example search strings seem swapped: the "SAM" string also contains `cn=`. To stay safe, the exhibit makes the CN (an employee number) match neither the sAMAccountName nor the AD cn.
- **Continue on failure**: one passage of the Segmentation guide says ISE cannot continue for EAP-TLS. The next passage lists EAP-TLS among the cases where it does continue. Not used. Q10 uses only PEAP (EAP-MS-CHAPv2), which both passages treat as always rejected.

## Chapter remarks (for FIX-sise-course; chapter not edited)
- Chapter 22 says CHAP and EAP-MD5 need a password "which only the internal store has", and its protocol table has no ODBC column. The ISE 3.5 table (Asset Visibility, "Authentication Protocols and Supported External Identity Sources") gives ODBC Yes for MS-CHAP, LEAP, EAP-MD5 and CHAP. "Only Internal Users handles CHAP and EAP-MD5" (key points) holds only among Internal, AD, LDAP and RADIUS token. Q3's explanation names ODBC correctly.
- The pipeline note says the RADIUS token label "reject as User Not Found" was not seen. The 3.5 guide (Add a RADIUS Token Server, step 3) has the radio buttons **Treat Rejects as 'authentication failed'** and **Treat Rejects as 'user not found'** on the Authentication tab.
- Chapter 22 does not say that "Disable account after n days of inactivity" applies only to internal users with internal passwords. It also does not give the guide's warning that a collection filter can disable active accounts, because successful-authentication syslogs never reach MnT. Both are worth adding. Q4's stem says the passwords are stored in ISE.
- RADIUS token step 6 of the 3.5 guide adds **Message Authenticator Required On Response** (not enabled by default after an upgrade, Blast RADIUS). The chapter's settings table does not have it.
