# QZ-autocor-27-yang-data-representation

Date: 2026-12-22. 10 questions, objective 2.7.1, all `status: draft`. Positions 6-10: multi, single, dragdrop, multi, single. `npx tsx factory/check-quiz.ts autocor 27-yang-data-representation`: 0 problem(s), 0 warning(s).

## How the facts were checked

- RFC 7950, 7951, 8340, 8344, 8349 and 8519, and the PyYAML documentation, fetched today.
- YAML exhibits loaded with PyYAML 6.0.3 (question 5: the shown output is the reproduced output; `yaml.full_load` also gives 1350).
- Payloads of questions 3, 4, 6, 7, 8, 9 and 10 validated with yangson against the IETF modules (ACL, IP, interfaces, routing) and against the fictional modules of the stems. The keyed answers are valid and the other options fail for the reason given, with these exceptions:
  - question 3, options b and c are valid values, but name a policy instead of giving its ID (option c was rewritten after the run; it is a plain string);
  - question 7, option d is a valid object for the opposite direction;
  - question 8, `ietf-ipv4-unicast-routing:next-hop-address`: yangson accepts the redundant module name. RFC 7951 section 4 says that the simple form MUST be used there, and the answer rests on that text;
  - question 9, quoting `fec` changes nothing (it is a string either way); the stem asks to quote only the values that need it.

## Doubts

- Question 5: no accepted host found that states the base 60 rule of YAML 1.1. The loader output is in the exhibit, so the answer does not depend on that rule.
- Question 7: the description of the typedef `operator` in RFC 8519 speaks of an operator that qualifies `lower-port` alone, but the module puts `operator` with `port` in one case and `lower-port` with a mandatory `upper-port` in the other. The question shows the tree and follows the module.
- Question 8 uses `ietf-routing` (RFC 8349), which the chapter does not present; the tree is in the exhibit and only the rules of the chapter are needed. The stem does not claim support on a given IOS XE release.
- No IOS XE device was available: no answer depends on a device message.

## Close to mock-exam questions of other objectives

- Question 3 (union) is near `autocor-1c-ospf-area-union` (1.3.1). There the string matches no member type; here both forms are valid and mean different things.
- Question 10 is near `autocor-2g-grouping-namespace` (2.7.1), which only names a leaf. Here the decision is the qualified identity value of a leaf that comes from `uses`.

## Chapter 27

- No error found. Possible addition in the values table: for an identityref leaf that comes from a grouping, "the leaf's module" is the module that contains `uses` (RFC 7950 section 7.13, RFC 7951 section 6.8).
