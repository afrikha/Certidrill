# QZ-clcor-310-ldap-users-rbac — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/310-ldap-users-rbac.yaml`: 10 questions. Objectives: 3.7.1 (5), 3.7.2 (5). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning.

## Sources read (WebFetch, which returns extracts)

- Unified CM 15: system configuration guide, chapter 011011 (LDAP synchronization); administration guide, chapter 010 (user access).
- Technical note 215437 (secure LDAP).

The exhibits are constructed examples, not captures.

## Doubts and choices

- **Order of the tasks for access rights** (05): the order is that of the administration guide, and the stem says so. A rank hierarchy could technically be defined later.
- **Certificate stores** (09): the technical note loads the certificates into tomcat-trust and CallManager-trust. The configuration guide names tomcat-trust only, like the chapter. The option names tomcat-trust, and no option mentions the other store.
- **Name check with TLS** (04, 09): it is the default behavior. The note gives a command to accept an address, so the two stems or explanations say "default".
- **Synchronized fields** (06): the stem says that the names and the telephone number are synchronized fields.
- Not tested, because the pages don't settle it: sign-in when the directory is unreachable, password of a local user while LDAP authentication is on, search base of the authentication page, template changed before a later import.
- Closest mock-exam questions: `clcor-3f-ldap-status-which-page` (09 adds the certificate authority and has two corrections), `clcor-3f-rbac-groups-for-rank-five` (08 chooses the rank under constraints), `clcor-3f-rbac-sign-in-role` (10 combines rank, membership and role).

## Access

- One `www.cisco.com` WebFetch per message for this chapter. No curl on that site. No refusal. No instruction addressed to an AI in the extracts. No git, no sub-agent.

## Chapter to complete / correct

No error found. Optional addition:

- **310-ldap-users-rbac**, section `secure-ldap`, "Load the certificate chain of the LDAP server into the **tomcat-trust** store.": the technical note also loads it into CallManager-trust. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
