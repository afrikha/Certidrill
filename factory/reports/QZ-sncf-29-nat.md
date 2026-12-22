# QZ-sncf-29-nat — end-of-chapter quiz, SNCF, chapter `29-nat`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/29-nat.yaml`, objective 2.5.2, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | The system sorts auto NAT rules by type and real addresses |
| 2 | single | 1 | `show xlate` for the current translation of a host |
| 3 | single | 2 | Dynamic NAT pool full: fall through to interface PAT |
| 4 | multi | 2 | Requirements that need manual NAT (destination port, object group) |
| 5 | single | 2 | Existing connection keeps its translation: `clear conn`, not `clear xlate` |
| 6 | ordering | 3 | NAT table with ties: lowest address, then object name |
| 7 | dragdrop | 3 | Symptom to rule option: proxy ARP, route lookup, round robin, extended PAT |
| 8 | single | 3 | Four plans to publish a server: section, port translation, DNS replies, proxy ARP |
| 9 | multi | 3 | Translation of VTI traffic: `any` as interface, manual rule with a destination |
| 10 | multi | 3 | Reading a complete NAT table for six flows |

Check: `npx tsx factory/check-quiz.ts sncf 29-nat`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one call per message, no refusal)

- 10.x Management Center device guide: `network-policies-nat` (read in parts), `secure-connections-remote-access` and `secure-connections-s2s` (first 100,000 characters).
- 10.x Device Manager guide: `fptd-fdm-nat` (proxy ARP, route on the upstream router, DNS replies). One guessed address of this page returned 404 first.
- Tech notes 116388 (counters, proxy ARP, route lookup; written for the ASA) and 212702 (NAT on Threat Defense).
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Exhibits**: the tables of Q6, Q8 and Q10 are summaries written for the quiz. The output of Q9 uses the layout of the chapter, with invented names and counters; it is not a real capture.
2. **Q9**: the symptoms (internet traffic matching the static rule, branch still seeing the real addresses) are deduced from the documented rule order and from the VTI guideline. No Cisco page shows this case.
3. **Q8**: the ARP failure of plan 4 and the PAT address of plan 3 for outgoing connections are deduced from the documented mechanisms.
4. **Q7, t2**: Cisco describes the option (routing table instead of the interface of the rule), not this exact symptom. The ASA tech note says that a rule with this option is skipped if the two interfaces differ; the answer is the same.
5. No question uses the place of the automatic VPN exemptions in the NAT order (unsettled). Q10 shows its exemption as a manual rule in section 1.

## Mock-exam questions

No error found in the 12 questions of objective 2.5.2. Two doubts of `Q-sncf-2d` can be closed:

- `translate_hits` and `untranslate_hits`: tech note 116388 defines them as the new connections that match the rule in the forward and in the reverse direction.
- Real address in access control rules (`sncf-2d-nat-access-rule-address`): tech note 212702, already in its references, says that the policy uses the real IP addresses and shows it in a trace.

## Chapter to complete / correct

Chapter `29-nat`. G = `https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/network-policies-nat.html`

1. Section `verification`, exhibit, sentence "Source - Origin: 10.1.3.10/32, Translated: 203.0.113.10/32": the rest of the chapter gives DMZ-WEB the address 10.10.3.10, and INSIDE-NET is 10.10.0.0/16 in the section on the order but 10.1.1.0/24 here. Use the same addresses everywhere, or other object names. Internal inconsistency, no source needed.
2. Section `verification`, sentence "New rule ignored by a current connection | Existing connections keep their translation: end them, or clear the translations". Correct, but add that `clear conn` is the method that Cisco gives for one connection. Used by Q5. Source: G
3. Section `mapped-addresses`, sentence "The option is not available if the static rule also translates a port." Add: DNS rewrite isn't available either in a manual rule that specifies a destination. Not used by the quiz. Sources: G and `https://www.cisco.com/c/en/us/td/docs/security/firepower/10-0/fdm/fptd-fdm-config-guide-10-0/fptd-fdm-nat.html`
4. Section `nat-types`, sentence "The option to **fall through to interface PAT** gives a way out." Add: it needs a destination interface that is not a member of a bridge group. Not used by the quiz. Source: G
