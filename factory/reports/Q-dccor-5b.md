# Q-dccor-5b — questions DCCOR, domain `security`, objective 5.2.1 (compute AAA and RBAC)

55 files `content/dccor/questions/security/dccor-5b-*.yaml`, all `draft`, English only, objective `"5.2.1"`. Validator: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-5b-` → `55 files, 0 problem(s). Types: single=40 dragdrop=4 multi=9 ordering=2`. `npm run -s content:validate -- --cert dccor --prefix dccor-5b-` → 0 problem(s), 0 warning(s).

- Types: single 40, multi 9 (all "Choose two.", 5 options), dragdrop 4 (UCS Manager default roles, privilege → default role, CLI mode → AAA setting, Intersight system-defined roles), ordering 2 (CLI locale creation, TACACS+ enablement steps).
- Difficulty: 14 easy, 27 medium, 14 hard. Single answers: a 10, b 10, c 10, d 10.
- Exhibits: 18 questions. CLI exhibits follow the command sequences of the UCS Manager 6.0 CLI guide (`set privilege`, `web-session-limits`, `default-auth`, `console-auth`, `create ldap-group`) and two output layouts seen on that page (`show user-session local`, login-profile `show detail`). The others are GUI field tables (password profile, authentication domain, RADIUS properties, default authentication, Intersight role and password policy settings, Cisco IMC TACACS+ properties) or data tables (accounts, LDAP group maps); field names come from the guides, values are fictitious.
- Split of the batch: UCS Manager roles, privileges, locales, local accounts, password profile and login profile (26); UCS Manager remote authentication: LDAP, RADIUS, TACACS+, provider groups, authentication domains, role policy, two-factor, console realm (16); IPMI access profile and CIMC sessions in UCS Manager (2); Cisco Intersight RBAC (9, of which 3 rest on the Intersight Virtual Appliance guide); Cisco IMC TACACS+ (2). CIMC user management was already covered by dccor-2a (lockout, password expiry, SSH keys, LDAP group authorization, TACACS+ fallback, user role): only two new CIMC decisions were added.
- No scoring NOTE sentence; 1–2 cisco.com references per question, all fetched for this batch.

## Sources fetched (2026-12-15)

UCS Manager Administration Management Guide 6.0 (GUI): Role-Based Access Configuration, Remote Authentication, Password Management, Security Management, Organizations, CIMC Sessions Management, Communication Services. UCS Manager Administration Management Using the CLI 6.0: Role-Based Access Configuration, Remote Authentication, Password Management. UCS Manager Server Management Guide 4.3: Server-Related Policies (IPMI access profile). Cisco IMC GUI Configuration Guide for M7 and later, 6.0: Managing User Accounts. Intersight Virtual Appliance and Intersight Assist Getting Started Guide: Dashboard Settings (users, groups, roles, organizations, local password policy, LDAP). Cisco Compute Intersight Hardening Guide White Paper. The Intersight Managed Mode guide chapters for server policies (Local User, LDAP) now hold only a disclaimer pointing to the Intersight Help Center: no IMM Local User or LDAP policy question was written.

## Cisco self-contradictions avoided (no correct answer depends on them)

- UCS Manager password profile, No Change Interval: the procedure enables Change During Interval to set it and says it is ignored when that property is disabled, while the table example sets Change During Interval to disable with No Change Interval 48; the default (24 hours) is only in the table. Not asked.
- UCS Manager LDAP Enable SSL: "LDAP uses STARTTLS on 389, leave the port at 389" and "Cisco UCS negotiates a TLS session on port 636" in the same field description. Not asked.
- UCS Manager privilege table: service-profile-compute is assigned to "Server Compute Administrator" (the role list says Server Compute) and org-management to Operations. Neither privilege is a correct answer (org-management appears only as a wrong option or a distractor command).
- UCS Manager organizations chapter: "policies created in other organizations are only available to organizations that are above it" (reads inverted). Not used.
- UCS Manager CLI authentication domain example uses `set user-2-factor yes` while the procedure uses `set use-2-factor yes`: neither keyword appears in an exhibit.
- UCS Manager LDAP nested groups: the note says user rights are inherited by default when groups are nested, while the group rule says Non Recursive searches only the mapped groups. No recursion answer was written (recursion appears only as a wrong option).
- Hardening guide password rules (8 to 64 characters) vs UCS Manager 6.0 (8 to 127): the strength question does not depend on the maximum.
- Cisco IMC LDAP order: "LDAP for user accounts not found in the local database" vs "first by the LDAP server, followed by user accounts not found in the local user database". Not asked.

## Doubts for review

- dccor-5b-ucsm-login-profile-per-user: the `show detail` layout is the one of the CLI guide example, which shows `User blocking level: Per User`; the value `All Users` is taken from the GUI option name "All Users (Default)", not seen in a CLI output. The odd label "Within failed login attempts" is copied as Cisco prints it.
- dccor-5b-ucsm-web-session-peruser: the exhibit keeps the guide's prompt with an asterisk before the first change (`web-session-limits* # set peruser`), as in the Cisco example.
- dccor-5b-ucsm-read-only-not-privilege: option b says the fault privilege grants write access to alarms; the guide only names the privilege "Alarms and alarm policies" and every privilege is a write privilege by definition (read access is in every role).
- dccor-5b-ucsm-radius-secure-transport: the correct option pairs Secure Transport with a key ring and a RADIUS server trustpoint on each provider; the guide describes these provider fields for secure communication but does not state that both are mandatory.
- dccor-5b-ucsm-ssh-dsa-fips: the fact (FIPS mode by default, DSA not supported) is a note of the CLI guide; the GUI guide only lists the OpenSSH and SECSH formats.
- dccor-5b-isight-uaa-create-org, dccor-5b-isight-remote-user-one-role, dccor-5b-isight-idle-timeout, dccor-5b-isight-iva-lockout-unlock: the stems say Intersight Virtual Appliance because the source is the appliance guide; the SaaS Help Center (JavaScript) could not be read to confirm the same behavior on intersight.com.
- dccor-5b-isight-device-tech-org rests on the hardening guide sentence "Only an Account Administrator can do that" (placing a claimed target in an organization).
