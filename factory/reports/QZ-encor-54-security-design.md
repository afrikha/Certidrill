# QZ-encor-54-security-design — report

Quiz `content/encor/quizzes/54-security-design.yaml`: 10 questions (5.4.1: 1, 5.4.2: 2, 5.4.3: 3, 5.4.4: 4; 6 single, 3 multi, 1 dragdrop; difficulties 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 54-security-design`: 0 problem(s), 0 warning(s).

## Decisions kept away from the mock exam (encor-5d-*)

- Q1 MACsec hop by hop through a middle switch; Q2 Device Manager as the local manager; Q3 TLS decryption so the IPS can read an exploit (the mock bank only has the opposite case, no decryption allowed); Q4 Default Posture Status for devices without an agent; Q5 the `trusted` keyword of `policy static sgt`; Q6 two-phase pilot, inline set in tap mode and then without tap mode; Q7 Mandatory / Optional / Audit posture requirements; Q8 network as sensor and enforcer plus DNS layer, with no agent and no inline appliance; Q9 MACsec plan review (no MACsec on the EtherChannel interface, fallback CKN must differ from the primary); Q10 a missing SXP connection diagnosed from the egress switch.
- Q8 partly overlaps with encor-5d-td-lateral-multi (Secure Network Analytics for traffic inside a VLAN) and encor-5d-td-umbrella-branch (DNS layer for devices that cannot run an agent). The decision is different: three requirements, with no agent and no device in the path, and SGACL enforcement against monitor mode.

## Points not stated word for word on a fetched page

- Q5: the inline tagging page says that an SGT received on a `trusted` interface is used for enforcement and egress tagging. It does not describe what happens without `trusted`, so the question asks which change meets the requirement, not why the current setup fails.
- Q6: the 7.4 page describes tap mode as a setting of the inline set, with drop events marked "would have dropped". That turning tap mode off on the same inline set is enough for phase 2 is an inference from that page, not quoted. Routed mode also supports bridge groups (IRB), so no distractor relies on "bridge group = transparent mode only".
- Q10: the default SGACL policy is set in the stem ("permits all traffic") and not taken from a factory default. Traffic whose source group cannot be determined matches a `from unknown` cell if one exists, otherwise the default policy (SGACL page). The exhibit is a configuration, not `show` output.
- Q2: the Device Manager guide used is version 7.6, the newest I fetched. The claim that Catalyst Center does not manage Firewall Threat Defense devices was not checked on a page. It appears only in a distractor explanation.

## Chapter 54 (for FIX-course)

- Still names "Cisco Umbrella" for the DNS layer (table, exam tip, key points). The data sheet title is now "Cisco Secure Access - DNS Defense (Formerly Cisco Umbrella DNS)". The quiz uses DNS Defense only.
- The MACsec section does not say that MACsec cannot be configured on EtherChannel ports. The 17.16 Catalyst 9300 guide says it goes on the member ports instead. It also omits the fallback key (`mka pre-shared-key key-chain X fallback key-chain Y`, CKN different from the primary). Q9 needs both facts, which come from that guide. The chapter could add one line on each.
- The chapter calls `should-secure` and `must-secure` policies but does not give the default. The 17.16 guide says "Must-secure mode is enabled by default". No question depends on this.
- The ISE posture requirement types (Mandatory, Optional, Audit) and Default Posture Status are not in the chapter. They are part of the posture topic the chapter covers (Q4, Q7). One sentence each would help.
- The MACsec guide's `show mka session(s)` example comes from an Et0/0 interface (lab output). No quiz exhibit uses it.
