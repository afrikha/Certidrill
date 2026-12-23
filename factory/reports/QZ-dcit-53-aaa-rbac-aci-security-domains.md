# QZ-dcit-53-aaa-rbac-aci-security-domains — end-of-chapter quiz, DCIT chapter 53 (2026-12-23)

`content/dcit/quizzes/53-aaa-rbac-aci-security-domains.yaml`: 10 questions, objectives 5.3.2 (5) and 5.4.1 (5). `npx tsx factory/check-quiz.ts dcit 53-aaa-rbac-aci-security-domains`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 1 of 7 `single` questions.

## Pages read (WebFetch extracts, not full pages; each www.cisco.com fetch alone in its message)

- NX-OS 10.6(x) Security Configuration Guide: AAA, TACACS+, user accounts and RBAC.
- APIC 6.2(x) Security Configuration Guide: user access; access rights workflow dependencies; AV pairs; remote users.
- Tech note 225717, remote access problems in an ACI fabric.

No refusal, no page instruction addressed to an AI in the extracts, no git command, no sub-agent.

## Doubts

1. Questions 1 and 7: the extract of the AAA guide says that the next server is tried until one sends a response, and that the local fallback is for servers that can't be reached. It has no separate sentence on a reject. That a reject ends the search is the rule of the chapter and of DCCOR chapter 51.
2. Question 4: the guide gives the error "DN/Class Not Found" for a read that isn't allowed. The two tenants and the script are mine.
3. Question 8: the page doesn't name the VRF that a group without `use-vrf` uses. The stem gives the facts (management network, no `use-vrf`, no request at the server), and the repair is the one of the chapter.
4. Question 9: the page says that the APIC picks up the first matching AV pair from all the AV pairs. The question applies it to two attributes with different domains.
5. No question depends on the codes 401 and 403, on an AV pair with a security domain that doesn't exist, or on the output of `test aaa group`.

## Chapter to complete / correct

AAA = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-aaa.html

- Section `apic-authentication`. Sentence: "The local `admin` enters `apic#fallback\\admin`". The tech note also gives `apic:fallback\\admin`, and says that the form depends on the version. Check which one is valid for 6.2(x), then give one or both. Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225717-troubleshoot-remote-access-problems-in.html
- Section `av-pair-case`. Not in the chapter: when the server returns several matching AV pairs, the APIC uses only the first one (question 9 explains it). Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/tacacs-radius-ldap-62x/av-pair-on-external-authentication-server.html
- Section `aaa-evidence`. Not in the chapter: with `group … none`, nobody is authenticated when the group can't answer; without `none`, the local accounts are tried. Source: AAA.
- Section `apic-rbac-symptoms`. Row "Can't attach an EPG to a physical domain | This domain isn't tagged | Tag the physical or VMM domain too". Add the other repair, when the tag must not change: an RBAC rule with the DN of the domain and the security domain of the user. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/access-authentication-and-accounting-62x/access-rights-workflow-dependencies.html

No error was found in the mock-exam questions of these objectives.
