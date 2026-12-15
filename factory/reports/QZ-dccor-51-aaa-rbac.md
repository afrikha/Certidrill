# QZ-dccor-51-aaa-rbac — end-of-chapter quiz, chapter 51 (DCCOR)

Date: 2026-12-15. File: `content/dccor/quizzes/51-aaa-rbac.yaml`, 10 questions, English only, all `status: draft`.

- Types: single 6 (Q1–Q5, Q9), multi 3 (Q7, Q8, Q10), dragdrop 1 (Q6). Positions 6–10 use dragdrop and multi.
- Difficulty: 1, 1, 2, 2, 2, then 3 × 5.
- Objectives: 5.1.1 (Q1, Q2, Q4, Q6, Q9, Q10), 5.2.1 (Q3, Q7), 5.3.1 (Q5, Q8).
- Check: `npx tsx factory/check-quiz.ts dccor 51-aaa-rbac` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources (fetched 2026-12-15)

The pages were downloaded with curl and converted to text locally; the facts that decide answers were also checked with WebFetch (login domains, UCS remote authentication limits, UCS role and locale rules, MDS role distribution, NX-OS TACACS+ REJECT/ERROR handling, NX-OS AAA `local` keyword note, NX-OS RBAC defaults, APIC AV pair format, APIC security domains).

- Nexus 9000 NX-OS Security Configuration Guide 10.6(x): Configuring AAA; Configuring TACACS+; Configuring User Accounts and RBAC (Configuring RADIUS read, not cited).
- APIC Security Configuration Guide 6.2(x): User access, authorization, and accounting; Login domains; AV pairs on external authentication servers (overview, TACACS+, provider, lockout and security-domain pages read, not cited).
- UCS Manager Administration Management Guide 6.0: Role-Based Access Configuration; Remote Authentication.
- MDS 9000 Security Configuration Guide 9.x: Configuring User Accounts and RBAC (Configuring Security Features on an External AAA Server read, not cited).

Exhibit layouts: Q8 uses `show role status` exactly as on the MDS RBAC page and one role block of `show role pending` in the layout of the `sangroup` block of the same page (with `Permitted vsans:`); the stem says the second exhibit shows only the ZONE-B part. Q4 is a configuration (not output) built from commands of the chapter and the TACACS+ page. Q7 is a table of settings, Q10 an AV pair string in the documented format.

## How the quiz avoids the mock-exam questions

The 85 bank questions of 5.1.1, 5.2.1 and 5.3.1 were read first. The quiz tests other decisions: what `network-operator` gives on Nexus (Q1); the `all` security domain (Q2; the bank tests the missing SALES domain); the UCS limit of eight providers per provider group (Q3, not in the bank); REJECT vs unreachable server on NX-OS (Q4; the bank tests `group ... none` and the disabled fallback); user accounts not carried by MDS role distribution (Q5); the choice of the narrowest delegation mechanism across NX-OS and APIC (Q6); role + locale + organization hierarchy + empty locale combined (Q7; the bank tests each rule alone); the state of the fabric while a role session is pending (Q8; the bank asks which command commits); no automatic local fallback on APIC and the fallback login domain (Q9); reading the effective rights of a three-domain AV pair (Q10; the bank asks to build an AV pair).

## Doubts and points for review

1. **Fallback string case (Q9).** The APIC 6.2 login-domain page writes `APIC#fallback\\username` (REST, GUI and CLI) and `apic:fallback\\username` (REST and GUI only, not the CLI). Chapter 51 writes `apic#fallback\\admin`. Whether the prefix is case-sensitive is not documented, so Q9's options describe the method in words and no answer depends on the exact string; the explanation quotes both. FIX-dccor-course could align the chapter on Cisco's spelling and add that `apic:fallback\\` is not for the CLI.
2. **APIC lockout claim in chapter 51.** The chapter says that failed logins caused by unreachable servers do not count toward the APIC lockout. The 6.2 pages fetched (user access page, lockout GUI page) do not say this; they say the counter covers local and remote users and that a remote user locked out on one server type is locked out on all types. Not used in the quiz; FIX-dccor-course should confirm or remove the parenthesis.
3. **UCS Storage Administrator.** The UCS Manager 6.0 "Default User Roles" list on the Role-Based Access Configuration page has no Storage Administrator, while the privilege table of the same page assigns the ext-san-* and service-profile-storage privileges to "Storage Administrator", and chapter 51 lists the role. Not used in the quiz.
4. **Server Compute vs Server Profile Administrator.** The 6.0 privilege table gives service-profile-network (vNICs) to Network Administrator and service-profile-storage to Storage Administrator, not to Server Profile Administrator. A question "which role edits service profiles but not vNICs" would therefore be ambiguous; it was dropped. Q7 relies only on "logical server-related operations" for Server Profile Administrator.
5. **MDS rule order.** As logged by C-dccor-7, the MDS 9.x page says rule 1 is applied before rule 2, the Nexus 10.6 page the opposite. The MDS page also says that "a deny-all statement is assumed as rule 0" and that a default role overrides a conflicting rule of a configured role (not in the chapter). No quiz answer depends on rule order.
6. **NX-OS reject (Q4).** The REJECT behaviour comes from the TACACS+ page ("User authentication failed... denies further access... or prompts the user to retry"; ERROR → "tries to use an alternative method") and the AAA page (local only when the servers fail to respond). Option c rests on the AAA page note that `local` is "not supported (and is not required)" after a server group.
7. **NX-OS evaluation detail not in the chapter.** The 10.6 RBAC page adds that a partial match does not stop evaluation and that, without an exact match, "the most precise rule" is chosen. Chapter 51 states only the descending order; FIX-dccor-course could add the sentence. No quiz answer depends on it.
8. **NX-OS feature names.** The 10.6 RBAC page uses both `feature router-bgp` (procedure) and `feature bgp` (configuration examples). The quiz uses no feature name.
9. **Q8 local enforcement.** That MDS1 itself keeps enforcing the committed role while changes are pending follows from "Changes to the pending database are not reflected in the configuration database until you commit" and "Configuration database—The database currently enforced by the fabric"; no page states it for the local switch in so many words.
10. **Role distribution default.** The MDS page marks `no role distribute` as the default; chapter 51 does not state the default. Q5 and Q8 state that distribution is enabled.
