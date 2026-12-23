# QZ-enna-42-alerts-bgp-internet-insights — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/42-alerts-bgp-internet-insights.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 4.1.2. Check: 0 problem, 0 warning. Single answers: b d a c d b; the right option is the longest in 1 of 6.

## Sources

Read with curl on docs.thousandeyes.com: Configuring BGP Alerts, Monitoring RPKI Status, Creating and Editing Alert Rules, Global and Location Alert Conditions, Alert Metrics Reference, Internet Insights Terminology, My Affected Tests, Setting Up Alert Rules for Internet Insights. No refusal. No `www.cisco.com` page was needed.

## Doubts

- 06, 09, 10: the condition is written "next to the origin" or "next to the monitor", as the page does ("adjacent to the monitor"). No position number is asked, because the pages don't say whether the origin itself is hop 1.
- 03: a distractor gives position 2 from the origin. Whatever the counting, it checks one position only.
- **No BGP Hop** is never offered: its description in the reference and its operators (in, not in) can be read in two ways.
- 09 and 10 quote the sentence on covered prefixes in the stem. The source is Creating and Editing Alert Rules, section Prefix Length.
- 07: Location filters of a Network Outage are in the metrics reference, but not in the list of the page Setting Up Alert Rules for Internet Insights, which lists Server Locations only.
- No question on the persistence of routing rules, nor on the value of Reachability for one monitor.

## Chapter to complete / correct

- Chapter 42, sentence "**No BGP Hop** | An AS that must be absent from the whole path | Policy: never through this AS": to complete with the operator, since the page gives only "ASN ≠ AS11223 (ensure absent from entire path)". **Any BGP Hop** in the AS is the clearer rule for this policy. Source: https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/bgp-alerts
- No sentence found wrong.
