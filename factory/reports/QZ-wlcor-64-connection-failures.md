# QZ-wlcor-64-connection-failures — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/64-connection-failures.yaml`, all for 6.3.1 (shared with chapter 63: this quiz stays on the causes by stage).
- Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. The correct answer is the only longest option in 1 of 5 singles (05, by one character). Right answers of the singles: c, a, b, d, c.
- `npx tsx factory/check-quiz.ts wlcor 64-connection-failures` → 0 problem(s), 0 warning(s).
- Calculations of 09: 40 × 5 h = 200 addresses at 15:00; with 8 hours, 320 needed until 18:00; with 2 hours, 40 × 3 h = 120.

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): notes 213970 (common failures and delete reasons), 213920 (CWA, order of the rules), 221973 (DHCP), 213919 (802.1X, AAA override), 213945 (FlexConnect).
- `documentation.meraki.com` with `curl`: troubleshooting of client connections (case-sensitive tags), DHCP and DNS issues (`no_offers_received`, empty pool).

## Doubts and choices

- **06**: the extract of note 213970 describes the VLAN from RADIUS that doesn't exist on the controller. It mentions names that are case-sensitive for the VLAN of the policy profile, and the exclusion for the unknown ACL. The exclusion for an unknown VLAN and the exact match of the name from RADIUS follow the chapter. To confirm at the human review.
- **05**: note 213970 names the trust in the RADIUS certificate as a cause of the EAP timeout. The expiry as the common cause for all clients comes from the chapter. The stem removes the other causes.
- **04**: the text "session started, never finished" is the wording of the chapter, not a literal log line of ISE.
- **09**: the occupation of the pool is general DHCP reasoning. The Meraki page gives the empty pool as a cause of the event, and the enlargement of the pool as its fix, which the stem excludes.
- **08**: the delete reasons are written without the prefix `CO_CLIENT_DELETE_REASON_`, which 01 shows in full.
- Not tested: end of the 120 seconds in IP Learn, wrong RADIUS secret as a right answer, VLAN 1 in the policy profile, text of the EPM lines.

## Access

- The five calls to www.cisco.com were made with WebFetch, each one alone in its message. No `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `64-connection-failures`, row "`CO_CLIENT_DELETE_REASON_BSSID_DOWN` | The WLAN or its policy profile was changed": incomplete, the same reason also appears after a radio reset, for example for a channel change (the bank question `wlcor-6c-bssid-down-two-events` tests it). Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html
- Same chapter, a short DHCP pool with long leases (question 09) could be added after "no free address left in the scope". Source: https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/DHCP_Option_issue
