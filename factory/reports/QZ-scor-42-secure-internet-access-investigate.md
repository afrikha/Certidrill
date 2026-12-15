# QZ-scor-42-secure-internet-access-investigate — end-of-chapter quiz, SCOR chapter 42

Date: 2026-12-15. File: `content/scor/quizzes/42-secure-internet-access-investigate.yaml`, 10 questions, English only.
Check: `npx tsx factory/check-quiz.ts scor 42-secure-internet-access-investigate` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Contents

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.2.1 | 1 | single | Content category (Gambling) goes in a Block rule's destination, not in the security profile; default rule action fixed |
| 2 | 4.5.1 | 1 | single | File hash in Smart Search opens the Sample view |
| 3 | 4.2.1 | 2 | single | File inspection + Secure Malware Analytics vs file type blocking / IPS / threat categories |
| 4 | 4.2.1 | 2 | single | Changing a rule default changes default-linked rules only, not custom ones |
| 5 | 4.5.1 | 2 | single | Meaning of the Related Domains Score (client IPs within 60 s) |
| 6 | 4.2.1 | 3 | dragdrop | Tenant controls, AI supply chain blocking, AI semantic inspection, file type blocking (distractors: file inspection, advanced application controls) |
| 7 | 4.5.1 | 3 | multi (2 of 5) | Reading a /security/name excerpt: securerank2, prefix/rip vs asn score, empty attack fields, ks_test |
| 8 | 4.2.1 | 3 | single | Isolate rule fails because the profile's Do Not Decrypt list holds the portal's content category |
| 9 | 4.5.1 | 3 | multi (3 of 6) | Risk-score + categorization responses: Lexical (DGA), zero popularity, status 0 undetermined |
| 10 | 4.2.1 | 3 | dragdrop (reuse) | Four HTTPS requests against four rules: URL rule needs a lower decrypting rule, an earlier non-decrypting rule wins, Warn on a domain list |

Totals: 6 single, 2 multi, 2 dragdrop; 4.2.1 ×6, 4.5.1 ×4. Positions 6–10 use dragdrop and multi. None of the 44 mock-exam questions of 4.2.1/4.5.1 is reused (their decisions were listed first; Q10 tests rule outcomes rather than the bank's "enable decryption in rule 2" fix; Q9 tests the Lexical/popularity/status reading rather than the bank's Keyword exhibit).

Avoided on purpose (pipeline notes): IPS signature-list order, the `dga_score` range, the risk-score band boundaries (40, 90) and the DLP classification count. Exhibits: JSON layouts follow the Cisco DevNet examples (risk-score indicator array in Cisco's order; flat security-information object; categorization object keyed by domain); the rule table in Q10 is a policy summary, not device output.

## Sources fetched (2026-12-15)

securitydocs.cisco.com/docs/csa/olh/: 120280, 118819, 118822, 121180, 121181, 121155, 121163, 121150, 169914, 120282, 118803, 120318, 119814, 119816, 119853, 119856, 119805, 118770, 120276, 144263, 118911, 121184, 121183, 120269, 120111, 119707, 119716, 119689, 119690, 119694, 119708, 118877, 120957, 118896, 118812, 118739, 120246, 120333, 120278, 120296, 120240, 118890, 120194, 118854, 118893, 118902, 120604, 120605, 118895, 121276, 118868, 118872, 119016, 160424–160455. developer.cisco.com/docs/cloud-security/: Get Risk Score for Domain, Get Security Score Information for Domain, Get Domain Status and Categorization.

## Chapter 42 points for FIX-scor-course (not edited)

1. **Global Decryption setting.** The chapter's trap says that disabling decryption in global settings "effectively disables IPS, file inspection and file type blocking for every rule". The "Decryption" global-setting page (119690) says the setting enables or disables the firewall-based IPS and does not affect the SWG or inspection of web message bodies; file inspection and file type blocking are mentioned only for private destinations; and "disabling decryption does not disable the affected features, but decreases their effectiveness". Reword. No quiz answer depends on it.
2. **Disable Decryption for Specific Sources.** Page 119694 says this setting disables decryption for the IPS for those sources and "does not affect the Secure Access Secure Web Gateway (SWG)", while page 118822 and the chapter present it as the way to stop decrypting printer/IoT traffic in general. Contradictory; the bank question `scor-4a-sia-iot-decryption-sources` (printer firmware downloads) relies on the broad reading: FIX-bank sse should recheck it. Page 121155 instead recommends a security profile with decryption disabled for rules whose sources are IoT devices or printers.
3. **Certificates for notification pages.** Pages 119816 and 119856 say a corporate-CA-signed Secure Access certificate "cannot be used to display notifications": block and warning pages need the self-signed Secure Access certificate (Option 1). Pages 119805 and 120240 say either certificate works. The chapter says either works without this nuance; add it as a documented contradiction. No quiz answer depends on it.
4. **Samples of safe domains.** "A few safe domains have samples because malware uses them to test connectivity" was not found on any fetched page (the Domain Summary Details page, 160436, is truncated on the site). Source it or remove it.
5. **Do Not Decrypt lists (possible additions).** IPS uses only the system-provided Do Not Decrypt list; security profiles can use any list; the IPS list cannot hold applications; excluding by content category can miss or over-include sites (120111). An Isolate rule's profile must not exclude the destinations it isolates (120240), which Q8 tests by combining two chapter facts (Isolate needs decryption; the Do Not Decrypt list excludes destinations).
6. Minor: the Rule Defaults page (119716) gives "Maximum Security" as an example IPS profile, which is not one of the four Cisco list names; "Microsoft 365 Compatibility" applies to web security features, not IPS (119708).

## Doubts

- Q10 assumes that a destination list holding a domain (social.example.net) matches before decryption, as the chapter's model says (only URL paths need decryption), and that the Warn rule's own decrypting profile presents the page (Rule Action page: decryption must be enabled to present the notification). Cisco's rule-matching page gives only the URL example.
- Q9 reads popularity indicators at 0 as "hardly queried" from the chapter definition and Cisco's example (cisco.com at 100); Cisco does not state the scale of each indicator separately.
- Q7 reads asn_score -3.2 as close to neutral (range -100 to 0, 0 best), as documented.
