# QZ-spcor-53-nso-ansible-terraform-ztp — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/53-nso-ansible-terraform-ztp.yaml`: 10 questions, all `draft`. Objectives: 5.3.1 (1, 5, 6, 10), 5.5.1 (3, 4, 8), 5.6.1 (2, 7, 9). Types: single 5, multi 3, dragdrop 1, ordering 1. Right answers of the `single` questions: a 2, b 1, c 1, d 1; the right answer is never the longest option. `check-quiz.ts`: 0 problem, 0 warning.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, alone in its message: Secure ZTP chapter of the NCS 540 24.x guide (extracts).
- Read with `curl`: nso-docs.cisco.com (NSO at a Glance, Device Manager, Manage Network Services, NED Administration, Services, Services Deep Dive), docs.ansible.com (playbooks, network resource modules, network differences, `iosxr_interfaces`), developer.hashicorp.com (resources overview, destroy, `plan`, state).
- RFC 8572 (text from www.rfc-editor.org).

## Doubts and choices

1. Question 4: the stem and the options describe the effect; the words `merged`, `replaced`, `overridden`, `deleted` are only in the explanations. The effect on the MTU follows the definitions of the Ansible page; the case wasn't run on a router.
2. Question 6: the new routers have a command line only, so the built-in NETCONF client is excluded by the stem. That the mapping covers one vendor only is given.
3. Question 7: RFC 8572 lets a router follow unsigned redirect information from a server that it can't verify, but then asks for signed onboarding information (section 5.3). The required image already runs, which avoids the restart and the second pass of the sequence.
4. Question 8: general rules of the resources overview and of `plan`, for a provider that reads the VRFs. No provider is named.
5. Question 9: the names EAST-CA and WEST-CA are ours. The rule is in RFC 8572, section 5.4 (path from the owner certificate to the domain certificate of the voucher).
6. Question 10: the count of references with XML templates is in Services Deep Dive; the stem says that it is used, as in `spcor-5a-nso-shared-policy`. The quiz question adds the effect of `sync-from` and `sync-to` on lines that no service owns.

## Chapter to complete / correct

Nothing wrong was found. Optional additions:

- `53-nso-ansible-terraform-ztp`, section `terraform`, after "A change made by hand on a managed resource appears in the next plan, as a difference to correct.": an object that is deleted by hand is created again, and an object that is neither in the files nor in the state is ignored. https://developer.hashicorp.com/terraform/language/resources
- Same chapter, section `secure-ztp-flow`: a server that the router can't verify may still give redirect information, but the next server must then give signed data. https://www.rfc-editor.org/rfc/rfc8572.txt (section 5.3)
- Reference to update in the bank: https://developer.hashicorp.com/terraform/language/resources/behavior now redirects to https://developer.hashicorp.com/terraform/language/resources (title "Create and manage resources overview").

## Access

No refusal. The nso-docs.cisco.com pages offer an assistant to readers; nothing in them was followed as an instruction.
