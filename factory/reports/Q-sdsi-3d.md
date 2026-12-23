# Report Q-sdsi-3d

34 questions in `content/sdsi/questions/risk/`, prefix `sdsi-3d-`: 3.4.2 (18), 3.4.3 (16). Types: 25 single, 6 multi, 2 dragdrop, 1 ordering. Difficulty: 9 easy, 17 medium, 8 hard. 10 questions have an exhibit. The correct answer is the longest option (ties included) in 3 of the 25 `single` questions.
Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3d-` → `0 problem(s)`.

## Sources read on 2026-12-22

- With `curl`: SP 800-37 Rev. 2 (sections 2.2, 2.5, 2.8, most tasks of chapter 3, parts of Appendix F), SP 800-53B (compensating controls, searched), SP 800-88 Rev. 2 (searched).
- With WebFetch, which returns extracts: SAFE overview guide (two readings), SAFE Secure Data Center Architecture Guide. Each `www.cisco.com` page was fetched alone in its message.
- No access was refused. No instruction addressed to an AI was noticed.

## Doubts

1. **`servers-that-talk-at-night`**: the data center guide says that systems communicate east/west and gives this traffic its own business flow. The incident is invented. The capabilities quoted in the explanation (segmentation, flow analytics) are examples.
2. **`eighty-shops-one-shelf`**: the guides show one product under several capabilities, but state no rule on combining them. The stem gives the deciding fact (several products provide all the functions in one device).
3. **`tested-design-one-flow-missing`**: the guide presents its products as one example among many designs. Reusing a design for the flows that correspond is design advice; the stem says that threats and policy are the same.
4. **`service-of-another-agency`**: the authorization to use is written for US federal agencies, hence two public agencies in the stem.
5. **`phase-to-return-to`**: the match follows the content of the three phases. The guide doesn't describe going back to a phase; the stem states this rule.
6. **`control-room-screen-lock`**: NIST gives the principle of compensating controls, not this example. The facts of the room are in the stem.
7. **`log-server-is-retired`**: that a normal delete leaves recoverable data is general knowledge, consistent with SP 800-88 but not quoted from it.

No question opposes the RMF to SAFE, asks for the SAFE group of a capability, or asks for the number of places in the network. The `ordering` item says first use and the order of SP 800-37.

Priority for the review: `servers-that-talk-at-night`, `eighty-shops-one-shelf`, `tested-design-one-flow-missing`.

## Overlaps checked

The SAFE questions of `content/scor/` (`scor-1d-safe-*`) were read: they ask for definitions and lists. Nearest neighbors: `scor-1d-safe-attack-surface` with `dose-on-a-tablet`, `scor-1d-safe-cloud-sla` with `shop-at-a-provider`, `scor-1d-safe-domain-match` with `findings-by-secure-domain`. The decision differs each time. Of the other batches of the domain, only `sdsi-3a-` had files at the end of the task; its file names were compared, not its texts. `sdsi-2d-rmf-*` concern the AI RMF, another framework: the 3.4.2 stems therefore spell out "NIST Risk Management Framework (RMF)". `sdsi-1b-scanner-that-cannot-be-patched` also uses compensating measures, for a different decision. To compare in the fix pass: `sdsi-3b-` with `control-room-screen-lock` (compensating control).

## Chapter to complete / correct

No error found. Points tested and absent from chapter 35 (source for the RMF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf):

- Section `rmf-design-decisions`, after "a weakness in a common control reaches every system that inherits it.": a system can supplement an insufficient common control with its own control (tasks P-5, I-1).
- Same section, after "the reason is written down.": the organization can also generate its own set of controls for a specialized or limited system (S-1).
- Same section, before "**The decision (Authorize).**": the plan is updated with the controls as built (I-2); the assessor reassesses a correction and keeps the original result (A-5).
- Same section, after "yes with conditions, or no.": short authorization with restrictions for a test, and authorization to use for a shared service (Appendix F).
- Section `rmf-steps`, after "for example in agile development.": controls can be assessed as soon as they are implemented (introduction of chapter 3).
- Section `rmf-lifecycle`, after "lets the official review the risk continuously.": the two conditions, an initial authorization after a complete review and a monitoring program at defined frequencies (Appendix F). In the disposal row: sanitize the media, update the inventory, examine inherited controls (M-7).
- Section `safe-model`, after "vendors, partners, guests) and **customers**.": flows between systems inside a data center (https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-secure-dc-architecture-guide.html).
- Section `safe-phases`, after the table: one logical architecture can have several physical designs (same page). For a flow operated by a provider, the service level agreement is the main tool to control the capabilities (https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-overview-guide.html).
