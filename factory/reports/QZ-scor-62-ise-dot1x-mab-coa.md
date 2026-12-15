# QZ-scor-62-ise-dot1x-mab-coa — end-of-chapter quiz, SCOR chapter 62 (2026-12-15)

## Output

`content/scor/quizzes/62-ise-dot1x-mab-coa.yaml`: 10 questions, `scor-qz-62-01` to `-10`, English only, `status: draft`.

- Objectives: 6.3.1 × 5 (Q1, Q3, Q4, Q6, Q7), 6.4.1 × 5 (Q2, Q5, Q8, Q9, Q10).
- Types: single 6 (Q1–Q5, Q7), multi 2 (Q8 Choose two, Q10 Choose three), dragdrop 1 (Q6), ordering 1 (Q9). Positions 6–10: dragdrop, single, multi, ordering, multi.
- Difficulty: 1, 1, 1, 2, 2, then 3 × 5. Correct options of the singles: c, a, d, b, d, c.
- Check: `npx tsx factory/check-quiz.ts scor 62-ise-dot1x-mab-coa` gives 0 problems and 0 warnings, before and after the reread. `npm run content:validate -- --cert scor` reports one problem that is not in this file: chapter 64 has no quiz yet, which is another agent's task.

## Sources fetched (2026-12-15)

- Catalyst 9300 IOS XE 17.15 guide, Configuring IEEE 802.1x Port-Based Authentication (port-control keywords, Open1x, Tunnel Group Private ID, MAB).
- Catalyst 9300 IOS XE 17.16 guides: Configuring RADIUS (CoA configuration steps, `port`, `ignore server-key`, `authentication command bounce-port|disable-port ignore`, VSA command) and Change of Authorization Support (session identification, NAK causes, `reauthenticate-type` default).
- ISE 3.4 Administrator Guide: Segmentation (policy sets, allowed protocols at policy-set level, authorization profile common tasks and web redirection types, exception order), Threat Containment (NAD profile CoA port 1700/3799, override per device, Send Message-Authenticator on by default), Maintain and Monitor (ANC), Guest and Secure WiFi (Hotspot portal), BYOD (native supplicant provisioning).
- Tech note 214975, Configure EAP-TLS Authentication with ISE: top-down evaluation, and a session that matches a rule above the one wanted.
- RFC 5176: silent discard of requests from untrusted sources and of requests whose Message-Authenticator does not match; UDP 3799.

## How the mock-exam questions were avoided

All 42 bank questions on 6.3.1 and 6.4.1 were read. The quiz tests decisions that they do not test:

- `force-unauthorized`;
- the non-Cisco default CoA port;
- the VLAN common task and its attribute;
- authorization rule order;
- `disable-port ignore`;
- web redirection types;
- policy set order combined with allowed protocols being set per policy set;
- which CoA failures get no answer at all (silent discard), as opposed to a NAK;
- the order of ANC configuration and runtime events;
- a listener port mismatch combined with a missing client and `bounce-port ignore`.

Q8 and Q10 reuse facts from the bank (a missing `client` entry, `bounce-port ignore`), but each one is only one element of a different decision.

## Doubts and points for review

- **CoA type of an ANC Quarantine (Q9).** The ISE 3.4 page only says that assigning a Quarantine policy "triggers a CoA". It does not say which type. Q9 therefore says only that SW1 "authenticates the session again and sends a new Access-Request". This is true for a reauthenticate and also for a port bounce. No step depends on the CoA type, and no step puts the CoA-ACK in the sequence, because the ACK comes at a different point for reauthenticate and for bounce. Q9 also places the exception rule before the assignment. ISE's "Before you begin" asks for this, and if the rule did not exist yet, the CoA would apply the old Employees result. The stem says the ANC policy already exists, because the ISE procedure orders "create ANC policy" and "create exception rules" in two different ways.
- **Silent discard on IOS XE (Q8).** The fetched IOS XE pages do not say how the switch handles an unknown CoA client or a wrong key. Q8 relies on RFC 5176: requests from untrusted sources and requests with a Message-Authenticator that does not match MUST be silently discarded. Cisco states that IOS XE supports the RFC 5176 extensions. The ISE side comes from the ISE 3.4 page: Message-Authenticator is sent by default.
- **Authorization rule order (Q4).** The ISE 3.4 guide says first match for authentication rules and for policy sets. For authorization rules it does not say so in those words. Q4 cites tech note 214975, which says that ISE evaluates policies top-down and that a rule placed above the one wanted can match instead. The chapter's exam tip says the same thing.
- **Switch default CoA listener port.** It is not documented on the 17.16 pages, so Q10 never relies on it. The exhibit sets `port 3799` explicitly, and the correct answer sets `port 1700` explicitly. The exhibit includes `radius-server vsa send authentication`, the chapter's CoA configuration, so that no missing line can be blamed.
- **Contradictions from the pipeline notes** are not used by any correct answer: the RADIUS switch default ports, the identity source of the default Dot1X rule, the two descriptions of multi-auth, the 802.1X retransmission timer, and SNMP CoA. Multi-auth VLAN assignment is not used either: the 17.15 guide requires matching VLANs, but also describes a per-user VLAN feature.
- **Chapter gaps (for FIX-scor-course, chapter 62).** All of these are on the fetched Cisco pages and are useful for the exam:
  - the `force-unauthorized` behaviour (the chapter's table has it);
  - the `port` and `ignore server-key` subcommands of dynamic-author;
  - Open1x taking precedence over `authentication port-control`;
  - ISE's "Send Message-Authenticator" default;
  - the possible per-device override of the CoA port;
  - Termination-Action: `RADIUS-Request` keeps connectivity during a reauthentication, `DEFAULT` ends the session; on ISE, this is the Reauthentication common task. This one is not used by the quiz because the chapter does not teach it.
- **Odd ISE wording (not used).** The Reauthentication common task says "the default RADIUS-Request (0) disconnects the existing session". The ACL (Filter-ID) common task needs the `.in` suffix for Cisco devices. A "Not equal to" condition evaluates to true when the attribute is absent.
- **Chapter statements found inaccurate:** none. The chapter's IBNS, host-mode and CoA tables match the fetched pages for everything the quiz uses.
