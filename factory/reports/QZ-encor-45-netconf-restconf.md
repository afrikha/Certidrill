# QZ-encor-45-netconf-restconf — report

Quiz `content/encor/quizzes/45-netconf-restconf.yaml`: 10 questions, all on 4.6.1 (6 single, 2 multi, 1 dragdrop, 1 ordering; difficulties 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 45-netconf-restconf`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources fetched (2026-12-08)
- Programmability Configuration Guide, Cisco IOS XE 17.15.x: NETCONF Protocol and RESTCONF Protocol pages.
- RFC 6241, RFC 6242, RFC 8040 (rfc-editor.org).

## Overlap with the mock exam
All 18 bank questions on 4.6.1 (encor-4b-*) and the related RESTCONF items of 5.3.1 (encor-5c-*) and 6.5.1 (encor-6c-*) were read first. The quiz tests other decisions: RFC 6241 layers, `format restconf-json`, NETCONF without any web server, restart when the candidate datastore is toggled, OPTIONS, the session sequence over SSH, the verification commands, named method lists (`yang-interfaces aaa`), `default-operation replace`, and a candidate lock refused because of another session's uncommitted changes. The RESTCONF PUT/PATCH/POST target question I first planned was dropped because encor-6c-rc-patch-missing already tests that decision.

## Doubts and inferences
- Q8: the guide says only the default lists were used before 17.9.1 and that named lists are set with `yang-interfaces aaa ...`. It does not say in so many words that a list applied under `line vty` is ignored by NETCONF. The distractor explanation infers this.
- Q9 relies on the RFC 6241 meaning of `default-operation replace` (the `config` content completely replaces the target datastore). The exact IOS XE result of such an RPC that holds only the hostname (whole-configuration replace or error) is not shown on any fetched Cisco page. The question asks only which changes keep the hostname-only behaviour, so it does not depend on that result.
- Q7: `in-bad-hellos` is described as "invalid hello messages received" from its field name and the Cisco sample output. No fetched page defines it.
- Q6 distractor x2: the IOS XE guide says a kill-session that names the current session returns invalid-value.

## Chapter remarks (for FIX-course, chapter 45)
- The chapter does not say that a NETCONF lock on the candidate is refused while the candidate holds another session's uncommitted changes, nor that the second session must send discard-changes first. The IOS XE 17.15 NETCONF guide and RFC 6241 §7.5 both state it. Q10 gives the symptom in its stem, but the chapter should teach it.
- The chapter presents `aaa new-model` as a NETCONF prerequisite. The 17.15 guide marks it "(Optional)" and adds "If the aaa new-model command is configured, AAA authentication and authorization is required". No quiz question depends on this point.
