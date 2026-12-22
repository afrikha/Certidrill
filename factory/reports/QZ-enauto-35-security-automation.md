# QZ-enauto-35-security-automation — report (2026-12-22)

10 questions, objective 3.5.1, English only, all `draft`. Positions 1–5: `single`. Positions 6–10: dragdrop, ordering, single, multi (three), multi (three). `check-quiz.ts enauto 35-security-automation`: 0 problem(s), 0 warning(s).

## Checks

- Sources read with WebFetch (extracts and summaries, not the full text): TrustSec guide 17.18.x (overview, SGACL), TrustSec guide for C9350 (SGACL), ISE 3.5 guide (Maintain and Monitor), Catalyst Center 3.3.x compliance chapter, DevNet pages "Add port assignments" and "Update Device Switch Port", Meraki adaptive policy pages, `cisco.ise` and `cisco.dnac` module pages. Paths and fields were also compared with catalystcentersdk 3.2.3.0.5, ciscoisesdk 2.4.7 and meraki 4.7.0.
- Question 9: the function was run with each of the six mistakes; it accepts a, c and f only. The code of question 8 compiles, the JSON of question 3 parses.
- Nothing was run on ISE, a controller or a switch. The `show` outputs were written by hand from the format of the guide.

## Doubts and unverified facts

- **ISE 3.5 guide, Segmentation**: WebFetch never returned the part on the egress matrix. The behavior used in question 10 comes from the C9350 page (monitor mode turns a deny into a permit; the default policy applies when no explicit policy exists) and from a search extract of the ISE 3.4 guide (an empty cell is the default policy alone). The guide is not cited for it.
- **Question 10**: the delivered packets are deduced from these rules; no Cisco page shows this example.
- **Question 6**: the guide excludes images, advisories and workflow issues from the remediation. That it restores a missing NTP server follows from the network settings category; no page gives this exact example (`enauto-3e-multi-remediation-limits` makes the same deduction). The handling of the unapproved command is good practice, not a Cisco statement.
- **Question 7**: the ISE guide gives the steps in the order policy, rule, assignment. The verification and release steps are ours. The stem requires that an object refers only to existing objects, which makes the order unique.
- **Question 8**: enforcement on egress is documented; the pipeline and its symptom are deduced from it.
- **Question 4**: the guide says that the tag is not propagated on a link without Peer SGT Capable. It does not say that both ends must be set; the question sets both, and no option sets only one.

## Closest mock-exam questions, with a different decision

- Question 4: `enauto-3e-multi-meraki-missing-calls`, where `peerSgtCapable` is a wrong option.
- Question 6: `enauto-3e-dd-compliance-types` (meaning of the types) and `enauto-3e-multi-remediation-limits`; here the correction depends on the content of the finding.
- Question 7: `enauto-3e-anc-no-exception-rule` (one missing element); here the complete cycle with the release.
- Question 8: `enauto-3e-policy-not-pushed` (no push at all); here the wrong switch is refreshed.
- Question 10: `enauto-3e-cell-in-monitor` and `enauto-3e-cell-then-default-policy`, combined with a change of group.

## Left out on purpose

State of a cell created without `matrixCellStatus`, default state of OpenAPI, error returned for a duplicate name, API for access contracts, writes on a secondary ISE node.

## Chapter 35 (not modified)

- ISE prerequisites: OpenAPI is enabled by default from release 3.4 according to `Q-enauto-3e.md`; only ERS is disabled. The chapter says that both are disabled.
- `matrixCellStatus`: the resource definition in ciscoisesdk gives `DISABLED` as the default, but also marks the field as required. "The documented default" can mislead; the advice to state it remains right.
- `compliance_report`: the SDK also lists `WARNING` (compliant, end of support is near) and `REMEDIATION_IN_PROGRESS`. The function reports them as failed; a sentence would help.
- Containment: add that a quarantine group needs cells in both directions. With a default policy of permit, moving an endpoint to a new group can open paths that its previous group closed (question 10).
- `peerSgtCapable`: add that it applies to trunk ports only, and that enabling it toward a device without support can cut this device off.

No mock-exam question of 3.5.1 was found wrong.
