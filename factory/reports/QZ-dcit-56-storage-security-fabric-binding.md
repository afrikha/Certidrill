# QZ-dcit-56-storage-security-fabric-binding — end-of-chapter quiz, DCIT chapter 56 (2026-12-23)

`content/dcit/quizzes/56-storage-security-fabric-binding.yaml`: 10 questions, 5.3.1 (2), 5.6.1 (3), 5.6.2 (3), 5.6.3 (2). `npx tsx factory/check-quiz.ts dcit 56-storage-security-fabric-binding`: 0 problem, 0 warning. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 0 of 5 `single` questions.

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

MDS 9000 Security Configuration Guide 9.x: user accounts and RBAC, external AAA server (both parts), port security, fabric binding.

## Doubts

- Exhibits are summary tables written for the questions, except question 5, which uses the layout of `show fabric-binding violations` of the guide with other values.
- Question 3: the guide says that `force` can log out devices that violate the active database, and that missing or conflicting entries cause the rejection. The sentence on the rejection is badly worded in the guide (already noted by Q-dcit-5c); the question depends only on the result of `force`.
- Question 4: the guide says that a merge doesn't change the role databases and that an alert is generated. The text of the message comes from the chapter.
- Question 6: "not readable" on the server is a finding given in the exhibit. The guide only says that keys and server groups aren't distributed.
- Questions 8 and 10: that the refused login shut down the port is a fact of the stem, because no page prints the state of the interface.
- `clear port-security session` (question 10, wrong option) comes from the mock-exam questions of the same chapter; the extract read today doesn't print it.
- Not used, because unsettled: order of the role rules, reason `Database mismatch`, domain ID required or optional in the list, interface text after a refusal.

## Chapter to complete / correct

- `56-storage-security-fabric-binding`, section `mds-aaa-symptoms`. Row "TACACS+ works on MDS-1, not on MDS-2, after `tacacs+ commit`". To complete with the merge case: the merge of the AAA configuration fails when the same server has different ports in the two fabrics; `show tacacs+ distribution status` shows it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/configuring_security_features_on_external_aaa_server.html
- `56-storage-security-fabric-binding`, section `port-security-symptoms`. Row "Activation is rejected | Auto-learning is on, or the entries conflict with the active database". To complete: the activation is also rejected when the configuration database is empty and the active one isn't. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/security/cisco-mds-9000-nx-os-security-configuration-guide-9x/configuring_port_security.html
- Same chapter, section `port-security-or-fabric-binding`. To complete: on a TE port, port security is checked in each VSAN of the allowed list. Same source.

## Overlaps to know

- Question 3 (`force`, port security) and `dcit-5c-fb-force-outage` (`force`, fabric binding): same option, other feature and other question.
- Question 8 and `dcit-5c-fb-copy-overwrite`: both use the effect of the copy on the configuration database.
- Question 10 and `dcit-5a-fp-replaced-chassis-both-features`: both features on one ISL, other cause.

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.
