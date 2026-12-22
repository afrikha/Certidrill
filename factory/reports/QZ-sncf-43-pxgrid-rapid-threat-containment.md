# QZ-sncf-43-pxgrid-rapid-threat-containment — report (2026-12-22)

`content/sncf/quizzes/43-pxgrid-rapid-threat-containment.yaml`: 10 questions, all `status: draft`, English only. `check-quiz.ts`: 0 problems, 0 warnings (run again after the reread).

| Position | Objective | Difficulty | Type | Topic |
| --- | --- | --- | --- | --- |
| 01 | 4.5.1 | 1 | single | Content of the Session Directory Topic |
| 02 | 4.6.1 | 1 | single | The access switch enforces the quarantine inside the VLAN |
| 03 | 4.5.1 | 2 | single | LDAP users of ISE: visible, but no rule by user |
| 04 | 4.6.1 | 2 | single | Trial period: alert as response, active policy |
| 05 | 4.5.1 | 2 | multi (2) | What ISE adds when it replaces ISE-PIC |
| 06 | 4.6.1 | 3 | ordering (5 of 7) | Building and testing the response on the Management Center |
| 07 | 4.5.1 | 3 | single | MNT Server CA: only older sessions are missing |
| 08 | 4.6.1 | 3 | dragdrop | Reaction for five incidents |
| 09 | 4.5.1 | 3 | dragdrop | Tag of the packet, session and SXP against a rule table |
| 10 | 4.6.1 | 3 | multi (3) | Four incidents: allow list too wide, wrong target, CoA not processed |

## Sources

WebFetch on 2026-12-22, one www.cisco.com call per message, no refusal: `identity-ise`, `identity-pxgrid` (10.x device guide), `correlation-remediations`, `correlation-policies` (10.x administration guide), ISE 3.5 "Maintain and Monitor" (first 100,000 of 204,689 characters), tech note 218064 (Secure Endpoint isolation). WebFetch returns summaries with short quotes, not raw pages.

## Doubts

1. **07**: the guide says that the MNT Server CA is for bulk downloads. The symptom (new sessions arrive, older ones stay Unknown) is deduced; no page describes it. The connection test might also report the error, so the stem doesn't mention the test.
2. **06**: the order is assembled from the two administration guide pages. The policy page has no sentence "no deployment needed"; it says that an activated policy processes events immediately.
3. **08**: tech note 218064 says that isolation blocks the network activity of the computer and doesn't mention its location. "Even at home" comes from the chapter and is deduced from the connector's link to the cloud.
4. **09**: the priority order is documented. That a tag in the packet is never a destination tag comes from the chapter and from "The source SGT tag defined in the packet". No destination has a session tag, so the disputed case noted in C-sncf-7 is avoided.
5. **10**: the exhibit is written for the question. "No active session found" is the ISE message; its use for an external address is deduced.
6. **05** has an ISE-PIC server that is already in use and is being replaced. ISE-PIC is no longer sold, and it is not the answer.

## Close to mock-exam questions

- 09 and `sncf-4b-px-tag-priority-session`: one of the six connections uses the same rule (session before SXP). The others test the packet tag, the destination tag and the default action.
- 10 and `sncf-4b-rtc-target-is-destination`, `sncf-4b-rtc-never-isolate-dc`: the same mechanisms, but combined, with a subnet calculation and one response shared by two rules.
- 05 is the reverse of `sncf-4b-px-pic-possible-rule`.

No factual error found in the 26 mock-exam questions of 4.5.1 and 4.6.1, except the new ISE-PIC deployment of `sncf-4b-px-pic-possible-rule`, already noted in `factory/cisco8-pipeline.md`.

## Chapter to complete / correct

Chapter `43-pxgrid-rapid-threat-containment` (`content/sncf/course/chapters/43-pxgrid-rapid-threat-containment.en.md`).

ISE = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/identity-ise.html
ANC = https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_maintain_monitor.html

1. **To correct**: "| Requirement | pxGrid persona | ISE-PIC server | ISE 3.4 or later with the Advantage licence, dynamic attributes connector enabled in the Management Center |". Add that ISE-PIC has not been sold since 2025-11-03 (support ends 2027-11-30). Source: https://www.cisco.com/c/en/us/products/collateral/security/ise-passive-identity-connector/ise-pic-eol.html (read by QZ-sncf-24, not fetched again here).
2. **To complete**: "With two ISE hosts, the Management Center tries them in turn until one accepts the connection." Add: the certificates of both nodes must be signed by the same authority, and each Management Center needs a unique host name. Source: ISE.
3. **To complete**: "Optionally set an **ISE Network Filter** so that only some networks are reported." Add: no IPv6 filter. Source: ISE.
4. **To complete**: "For rules on a **destination** SGT, the guide requires the subscription to the SXP Topic, and ISE must publish its SXP bindings on pxGrid." Add: QoS rules match the source SGT only. Source: ISE.
5. **To complete**: "| **MNT Server CA** | The CA that signed the certificate of the monitoring (MnT) nodes, used for the bulk download of sessions | Trusted CA |". Say that the bulk download concerns the sessions that already exist, which 07 relies on (deduction, see Doubts). Source: ISE.
6. **To complete**: "**The host stays blocked after cleaning.** Remove the quarantine with an unquarantine action, by clearing the ANC policy, or in ISE." Add: ISE sets no time limit on a quarantine, and removing an ANC policy with the shutdown action sends no CoA. Source: ANC.
