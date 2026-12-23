# QZ-encc-51-diagnose-ipsec-aws

10 questions, `content/encc/quizzes/51-diagnose-ipsec-aws.yaml`, all on 5.1.1. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 1 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

AWS Site-to-Site VPN pages and RFC 7296 read with curl on 2026-12-22. On www.cisco.com, with WebFetch, one page at a time: notes 115934 and 81824, and the 17.x IKEv2 guide. One slip against the access rule: the WebFetch of note 81824 was sent in the same message as a local Bash call. WebFetch returns extracts of the two long pages (81824 and the guide), up to character 100,000.

## Doubts

- 51-06: the places to look first follow from the meaning of the counters. Note 81824 describes in words only the case "decrypted but not encrypted"; `TunnelDataIn` is from the AWS page. The table of chapter 51 gives the same reading.
- 51-08: the group of the phase 2 comparison at the first renewal rests on note 115934 (the group of the crypto map is used only at the rekey) and on RFC 7296. The exact moment is in the stem.
- 51-10: that AWS identifies itself with its outside address is given in the stem.
- Outputs are shortened illustrations in the documented layout.
- Not used: `IN-NEG`, `UP-IDLE`, the default DPD timeout, the default DH groups of IOS XE.

## Chapter to complete / correct

- Chapter 51, table "Static routing | Tunnel up | Tunnel down": add that, for a whole connection, a value between 0 and 1 means that at least one tunnel isn't up. Used in 51-04. https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
- Chapter 51, sentence "Site-to-Site VPN can publish tunnel activity logs to CloudWatch Logs.": the same page now also describes a BGP log (BGPStatus and RouteStatus, with messages such as "remote AS is …, expected …" or "DENIED due to: as-path contains our own AS"). Worth a line here or in chapter 54. https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html
- Chapter 51, sentence "**Prefix known to the gateway**: the on-premises prefix is a static route of the VPN connection, or received by BGP.": correct; the AWS sentence behind it is on https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
