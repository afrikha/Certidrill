# FIX-ccna-cyber-bank-policies: correction pass, question bank, domain `policies`

I reviewed all 165 files in `content/ccna-cyber/questions/policies/` (batches 5a, 5b and 5c) and read the three Q reports. I changed 24 files. Ids, objectives, types, difficulty and `status: draft` are unchanged, and no file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert ccna-cyber`: 1104 files, 0 problem(s), 0 warning(s). Course and quizzes also show 0 problems.
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-5`: 165 files, 0 problem(s).

Fetches: I fetched only one page this session (Talos). Every other source named below was fetched by the batch authors and is recorded in their reports. I relied on those reports and changed no fact that those sources do not support.

## Changed files

**Fixed-order options were being ignored.** In 6 files, `shuffle: false` sat under `body`. The single-choice body schema is not strict, so it silently dropped the key and the options were shuffled. I moved `shuffle: false` to the root, where the schema reads it (`lib/questions/schema.ts`, envelope). This restores the intended order (None/Low/Medium/High, Regular to Not Recoverable, quarterly to every three years, log entries in time order, and so on). Files:
- ccnacyber-5a-cer-disable-accounts.yaml
- ccnacyber-5a-ih-functional-impact.yaml
- ccnacyber-5a-ih-log-facts-only.yaml
- ccnacyber-5a-ih-recoverability.yaml
- ccnacyber-5a-irp-plan-review.yaml
- ccnacyber-5a-patch-restart-pending.yaml

**Reference title.**
- ccnacyber-5a-vm-prioritize-kev.yaml: the CVSS title is now "Common Vulnerability Scoring System v3.1: Specification Document", the full title that the other 21 ccna-cyber references to this URL use. Source: https://www.first.org/cvss/v3.1/specification-document

**Near-duplicate across batches.**
- ccnacyber-5b-sh-da-incident-lead.yaml (5.5.2) asked the same thing as ccnacyber-5a-irp-incident-lead.yaml (5.2.1): which role is the primary point of contact for one incident (answer: incident lead). I rewrote the 5b question so that it asks for the technical lead instead: the role with oversight of, and final responsibility for, the quality of the team's technical work. It uses the same four roles, now with a different answer, and both questions are right for their stems. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf (§2.4.3, quoted in both batches).

**Facts not confirmed by an accepted source.** The Talos page is the only accepted Diamond Model source. I fetched it this session: it covers the four core features and centered pivoting, but not meta-features, axes or infrastructure types.
- ccnacyber-5c-dm-relay-partner-server.yaml: removed "Type 2" from the correct option and from the explanation. The answer now rests on classifying each event separately: in the November events, the server is infrastructure. Source: https://blog.talosintelligence.com/compartmentalized-threat-modeling/
- ccnacyber-5c-dm-sociopolitical-axis.yaml (same id): rewritten so that nothing depends on the socio-political or technology axes, or on the result meta-feature. It now asks how to link three intrusions before attributing them: pivot on shared capability and infrastructure, as the Talos page describes. Source: same URL.
- ccnacyber-5c-kc-defensive-logic.yaml: one wrong-option explanation said the Lockheed paper calls the focus on zero-day exploits "myopic". I could not check that wording, so I replaced it with a point that follows from the model itself (controls spread across all phases). Source: https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html
- ccnacyber-5c-psi-card-codes.yaml: removed "even encrypted". That wording comes from PCI DSS v4.0 requirement 3.3.1, which nobody fetched. The answer still rests on the fetched glossary: sensitive authentication data is not stored after authorization. Source: https://www.pcisecuritystandards.org/glossary/

**Ambiguous stems.**
- ccnacyber-5b-np-throughput-source.yaml: the stem now states that no address translation takes place inside the network. Otherwise NAT could hide internal addresses from the edge router's NetFlow and make option a arguable. The "Choose two." marker is also normalized here (see the last group). Source: https://www.rfc-editor.org/rfc/rfc3954.txt
- ccnacyber-5c-users-svc-logon-types.yaml: the stem now names the eight file servers (FS01 to FS08). Before, the answer depended on FS03 and FS07 being in scope without the stem saying so. Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624
- ccnacyber-5a-ih-strategic-queue.yaml: the wrong option no longer contains "always", which gave it away (Q-5a doubt 3). It now reads "the guide ranks information impact above functional impact", which is wrong per SP 800-61 Rev. 2 §3.2.6. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- ccnacyber-5a-da-clock-sync.yaml: the explanation said "clock drift". The offsets are minutes to an hour, so it now says "clocks that are not synchronized" (the guide's own point). Source: same SP 800-61 Rev. 2 URL.

**Stem style.** I changed "? Choose two." / "? Choose three." to "? (Choose two.)" / "? (Choose three.)", matching the rest of the domain and 128 of the bank's 176 multi stems. Source: none needed (format only). Files:
- ccnacyber-5b-di-digest-storage.yaml
- ccnacyber-5b-dp-scene.yaml
- ccnacyber-5b-np-cas-detection.yaml
- ccnacyber-5b-np-ports-flows.yaml
- ccnacyber-5b-pi-followup-report.yaml
- ccnacyber-5b-sh-da-notify-ticket.yaml
- ccnacyber-5b-sh-prep-info-sharing.yaml
- ccnacyber-5b-vd-toolkit.yaml
- ccnacyber-5b-np-throughput-source.yaml (also listed above)

## Arithmetic and exhibits rechecked (no change needed)
- np-cas-detection: 10.40.2.0/28 is .0–.15, so flows [1] and [3] violate the rule.
- np-throughput-calc: 900,000,000 B / 600 s × 8 = 12 Mbps. The distractors (1.5, 120 and 720) are also right for the mistakes they describe.
- np-duration-split: 20:00:04 to 21:41:52 is about 1 h 42 min.
- np-throughput-spike: about 270 GB per hour at 610 Mbps.
- met-contain-last-host: 19 h 20 min.
- met-ttd-calc: 2 d 9 h 25 min.
- met-retro-hunt-timeline: 14 d 19 h 20 min.
- The `ss` header matches iproute2 6.1 output.

## Not confirmed / left as is
- **am-discovery-limits:** the limits of agents, scans, passive monitoring and cloud APIs are general knowledge. The CSF 2.0 reference supports the inventory outcomes, not the limits themselves. The answers are clear-cut, so I left the question.
- **kc-internal-scan:** internal reconnaissance counts as "actions on objectives" according to Lockheed's "Gaining the Advantage" guide (fetched by 5c). The cited web page does not say it.
- **irp-outside-sharing (5.2.1) and sh-prep-info-sharing (5.5.1)** share one fact: discuss information sharing with public affairs, legal and management. The decisions differ (plan practices vs stakeholders), so I kept both.
- **ih-delayed-containment and sh-cer-sandbox-legal** both mention the sandbox and legal. Their decisions differ (delayed containment vs which group to consult), so I kept both.
- **met-shorten-detect, met-dwell-scope and met-match-improvements** are close on "improve time to detect" but test a control, a metric and a mapping respectively. I kept all three.
- **sh-prep-user-training** cites NIST SP 800-171 Rev. 2, which is withdrawn (replaced by Rev. 3). The stem names Rev. 2. I did not fetch the Rev. 3 wording.
- **Course chapter 56** (not in my scope) still teaches Type 1/Type 2 infrastructure, the meta-features and the socio-political/technology axes without an accepted source (→ FIX-ccna-cyber-course).
- **Out of scope:** `content/ccna-cyber/questions/monitoring/ccnacyber-2b-stat-three-sigma.yaml` has the same misplaced `body: shuffle: false` (→ FIX bank monitoring). The single-choice body schema accepts unknown keys without warning, so this can happen in any certification.
- No question in this domain depends on PSI's expansion, ATT&CK, a CVSS or SP 800-61 version difference, or a password minimum length.
