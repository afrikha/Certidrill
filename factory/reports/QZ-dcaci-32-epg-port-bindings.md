# QZ-dcaci-32-epg-port-bindings — end-of-chapter quiz, DCACI chapter 32

File: `content/dcaci/quizzes/32-epg-port-bindings.yaml`, 10 questions `dcaci-qz-32-01` to `-10`, objective 3.1.2, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 32-epg-port-bindings` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | The physical domain is common to the EPG and the AAEP |
| 2 | 1 | single | One EPG with two VLANs on two leafs: no contract needed |
| 3 | 2 | single | `fvIfConn` to find where a VLAN is deployed |
| 4 | 2 | multi (2 of 5) | What an AAEP attachment still needs: domain association, VLAN in the pool |
| 5 | 2 | single | One vPC policy group applied to two servers |
| 6 | 3 | multi (2 of 5) | Associations rejected by Enforce EPG VLAN Validation (range arithmetic) |
| 7 | 3 | multi (3 of 6) | Three corrections in an `fvRsPathAtt` payload |
| 8 | 3 | ordering (5 of 7) | Change the VLAN of a static port, pool included |
| 9 | 3 | dragdrop (reuse) | Result of five planned bindings from the access policies |
| 10 | 3 | single | VLAN conflict between an AAEP attachment and an untagged static port |

## Mock-exam overlap

The 34 bank questions of 3.1.2 were read. The closest ones, with the difference:

- 1 and `dcaci-3b-same-pool-other-domain`: recall of the object, against a diagnosis.
- 5 and `dcaci-3b-second-vpc-server`: consequence of the reuse, against the list of objects to add.
- 7 and `dcaci-3b-vpc-tdn`, `-contracts-before-first-packet`, `-server-without-vlan`: the three facts are combined in one payload to correct.
- 9 and `dcaci-3b-accepted-bindings`, `-dd-fault-cause`: the quiz traces domain, pool and AAEP for each binding; the bank tests VLAN reuse with a single domain, or the meaning of the texts.
- 10 and `dcaci-3b-port-local-fault`: here Port Local Scope is a wrong answer.

## Sources

Read with WebFetch on 2026-12-22, which returns extracts, not the raw page: ACI Design Guide (characters 0 to 400000 of 494636), Layer 2 guide 6.2(x) (endpoint groups, overlapping VLAN validation, EPG through an AEP, EPG on a port), Fundamentals 6.2(x) policy model, tech notes 220876, 218029 and 225402, REST API guide 4.0(x) (tenant policies, Layer 2 networks; first 100000 characters of each), Ansible `aci_static_binding_to_epg`.

A first attempt with curl was refused by www.cisco.com (HTTP 403, "Access Denied" from the site, not from the session proxy). The reference titles of the Cisco pages could therefore not be compared with the raw `<title>`: where WebFetch gave only the short title, the full form used by the bank was kept.

## Doubtful points avoided

No answer depends on: the F0467 text for an EPG without any domain; whether the VLAN is deployed despite F0467 when Enforce Domain Validation is off; static leaf and L3Out; Access (802.1P); one untagged EPG per port; the bridge domain row of `show vlan encap-id`; two domains that share one pool under Enforce EPG VLAN Validation.

In question 9, VLAN 530 is in no pool of the fabric on purpose. If the VLAN were in the pool of another domain, `invalid-vlan` and `invalid-path` could both be argued from the Cisco texts.

## Not confirmed

- Question 2: the answer combines two documented rules (an EPG can use several VLANs, Design Guide; communication inside an EPG is always permitted, Fundamentals 6.2(x)). No page read shows this exact case.
- Question 5: the Design Guide says that interfaces with the same policy group are members of the same PC or vPC. The behavior with two LACP partners is not described, so the question speaks of the configuration only.
- Question 8: the order is deduced from documented rules. No Cisco page gives this procedure.
- Question 10: the conflict between an AAEP attachment and a static port of another EPG is deduced from the rule of one EPG per VLAN and per leaf. No page read shows this case, or how fast the fault clears after the correction.
- Exhibits: the fault text follows notes 220876 and 218029 with other names; the payload was not posted to an APIC; the tables are written for the quiz.

## Chapter 32, points to check (not edited)

- The three corrections listed in `FIX-dcaci-bank-external.md` for this chapter (BD row of `show vlan encap-id`, F0467 for an EPG without a domain, static leaf and L3Out) are still not applied.
- "VLAN rules on a leaf", VLAN 420 for `EPG-Web` on Leaf101 and `EPG-DB` on Leaf103: allowed, but the Design Guide recommends unique VLANs for the EPGs of one bridge domain, because they would share the flooding of BPDUs. The chapter could say it.
- "Enforce EPG VLAN Validation": the Design Guide says that it also rejects several VMM domains that share one pool (as of 5.1(2e)). The chapter does not mention it.
- No error found in the bank questions of 3.1.2.
