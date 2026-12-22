# Q-sdsi-1a: QUESTIONS, SDSI (300-745 v1.0), domain `infrastructure` (1.1.1 to 1.1.3), 2026-12-22

47 questions in `content/sdsi/questions/infrastructure/sdsi-1a-*.yaml`: 1.1.1 = 14, 1.1.2 = 17, 1.1.3 = 16. Types: 34 single, 8 multi (one "Choose three"), 3 dragdrop, 2 ordering. Difficulty: 12 easy, 24 medium, 11 hard. 20 questions have an exhibit (more than the third asked for: requirement lists, timelines, mail records). `factory/validate.ts`: 0 problems. In the `single` questions, the right answer is the longest option (ties included) in 5 of 34; positions a 8, b 9, c 9, d 8.

## Sources (read 2026-12-22)

- With `curl` and its own User-Agent, searched for the point and not read in full: NIST SP 800-46r2, 800-63B-4, 800-83r1, 800-111, 800-124r2, 800-160v1r1, 800-167, 800-177r1, 800-207, IR 8374r1; RFC 9989 and RFC 5321 (text versions; the references give the HTML address of the same RFC); MITRE ATT&CK technique pages; Duo guides; Secure Endpoint user guide (PDF); Microsoft Learn pages on Entra ID.
- With WebFetch, each alone in its message: the `www.cisco.com` pages in the references (user trust level, DNS protection status, email gateway data sheet, file analysis chapter of the email gateway guide, Secure Email Threat Defense data sheet). The tool returns extracts. Three other pages were read and not used, and one guessed address returned 404.
- No access was refused. No instruction addressed to an AI was seen in the parts read.

## Doubts and choices

1. **Trust levels** (`id-trust-level-unknown`): Cisco's page says that Neutral means evaluated without positive or negative behavior; Duo's page says "Insufficient data to assess trust in either direction". The stem quotes Cisco's meaning, so the answer doesn't depend on the difference.
2. **Duo Push** (`id-duo-push-variant`): the stem asks for a method "that Duo lists as phishing-resistant". NIST isn't mentioned.
3. **DNS agent** (`ep-roaming-malicious-domains`): the Cisco page describes the protection states of the client. That protection covers every application follows from the use of DNS by applications; an application that connects to an IP address directly isn't covered, and the stem speaks of domain names only.
4. **DMARC reject** is the answer only where the stem settles it: domains that never send mail (`em-parked-domains`) and automatic notices on their own subdomain (`em-lists-and-notices`).
5. **Relayed mail** (`em-relayed-statements`): adding known relays to SPF would work for these relays; the stem says that the bank doesn't know them.
6. **Similar domains** (`em-similar-domain`): no accepted page read today documents this detection as a product function (the Threat Defense data sheet names brand and user impersonation only). RFC 9989 confirms that DMARC doesn't cover it; the answer follows by elimination.
7. **Gateway failure, EDR isolation at night, allow list, internal mail by API**: design reasoning, with the deciding facts in the stem.
8. **Ordering items**: the order of `id-or-passkey-rollout` rests on the dependencies given in the stem, not on a published procedure. `ep-or-allowlisting` follows the phases and the monitoring mode of SP 800-167.
9. The words on-network, off-network, remote and continuous trust are not used as labels; each stem describes the connection or the need.
10. Overlap: compared with the `sdsi-1b-` and `sdsi-1c-` stems present and with the worked examples of chapters 11 to 13; no `sdsi-1d-` question existed yet. One draft on a posture service that doesn't answer was replaced, because `sdsi-1b-service-unreachable-behavior` tests the same decision. Neighbors with another decision: `ep-roaming-malicious-domains` (DNS, every application) and `sdsi-1b-controls-outside-the-tunnel` (web gateway and EDR); `ep-supplier-no-local-copy` (virtual desktop) and `sdsi-1b-read-but-not-keep` (SaaS policy).

## Chapter to complete / correct

- **12-identity-continuous-trust**, "NIST SP 800-63B accepts synced passkeys at assurance level AAL2 but **not at AAL3**, the highest level, which requires a private key that can't be exported.": add that a service can recognize such passkeys at registration by the Backup Eligible flag, and that Backup State only says whether the copy already exists. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf (appendix B.3)
- **12**, "Lost phone or key" row, "Two authenticators per user; recovery with proof of identity": add the notification of the user at each recovery. Same source, sections 4.2.3 and 4.6
- **12**, "Decide per application; keep a tested emergency access, monitored": add that this access must not depend on the same MFA service. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- **11**, "Disk encryption answers "stolen", not "infected".": add that it protects a computer that isn't started or that is in encrypted hibernation, not a stolen laptop with an open session. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf (section 3.2)
- **13**, "Give each of them an aligned signature, then move to `quarantine`, then `reject` if it suits the domain.": add the separate policy of a subdomain for automatic mail, and the statement for domains that never send mail (SPF without any server, policy `reject`). https://www.rfc-editor.org/rfc/rfc9989.html and https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-177r1.pdf
- **13**, "The design states which file types wait, for how long, and what happens at the end of the time.": add an example: Cisco Secure Email Gateway can quarantine a message during the analysis, with a retention period and a default action at its end. https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010001.html
