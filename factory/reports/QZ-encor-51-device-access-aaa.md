# QZ-encor-51-device-access-aaa — report

File: `content/encor/quizzes/51-device-access-aaa.yaml`, 10 questions (5.1.1: 4, 5.1.2: 6; 6 single, 2 multi, 1 dragdrop, 1 ordering; difficulty 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 51-device-access-aaa`: 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Logged doubts avoided
- Named ACLs on VTY lines: no question applies one; the only `access-class` (Q6) uses numbered ACL 10.
- RADIUS default ports: no question uses a RADIUS port or a RADIUS server configuration.

## Overlap with the mock exam
The 56 mock questions of 5.1.1/5.1.2 cover most of the chapter's single facts. The quiz tests other decisions: server order inside a group (Q1), `disable <level>` (Q2), auditing stored credential types (Q3), `login block-for` before `login delay` (Q4), a server denial during command authorization (Q5), symptom-to-cause matching (Q6), `if-authenticated` placed first (Q7), the AAA event sequence with `stop-only` accounting (Q8), default/named/enable lists during an outage (Q9), a named login list without `local` next to an authorization list with `local` (Q10). Q9 and Q10 reuse known traps (fallback on error only, named list overrides default) in new combinations.

## Facts resting on inference or thin sources
- Q8: the order "exec authorization, then command authorization, then accounting stop" is not written as a sequence on one page. It combines the IOS XE 17 TACACS+ page (authorization starts after ACCEPT), the authorization page (command authorization of EXEC commands) and the 9300 accounting page (`stop-only` sends only a stop record at the end). The start record is used only as a distractor, so the uncertain start-record timing is not needed.
- Q1: "tried in the order in which they are configured" and "the second host entry acts as fail-over backup" come from the IOS XE 17 TACACS+ guide. The guide does not explicitly say that a timeout on the first host moves the request to the second host of the same group. The question needs only the order.
- Q4: `login delay` and the rule that `login block-for` comes first come from the IOS XE 16 login enhancements page (CSR 1000V), which the bank also cites. No IOS XE 17 page was fetched for it. Chapter 51 states the rule but does not name `login delay`.
- Q4 distractor `ip ssh authentication-retries 3`: a real IOS XE command, but it was not checked on a page fetched in this task.
- Q2: `disable <level>` ("Exits to a specified privilege level") is on the 9300 17.15 privilege page. `show privilege` is only described there as "Displays the privilege level configuration".

## Chapter remarks (for FIX-course)
- Chapter 51 writes the line command `privilege level 15`. The 9300 17.15 privilege page shows `privilege exec level level` under `line vty` ("Changes the default privilege level for the line"), which looks like a documentation error. No question uses it.
- The 9300 17.15 TACACS+ page says authorization "is bypassed for authenticated users who log in through the CLI even if authorization has been configured". This contradicts exec and command authorization on VTY lines as the IOS XE 17.x authorization guide, the chapter and the bank describe them. Q5, Q7, Q8 and Q10 follow the IOS XE 17.x guide.
- The 9300 17.15 privilege page says type 0 and 7 passwords used for administrator logins must be migrated to type 6. The chapter only says that type 7 hides passwords from casual view. It could add the migration.
