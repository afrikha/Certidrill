# QZ-ssca-41-dns-security — 10 questions, objective 4.1.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 41-dns-security` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 3. The correct option is the longest in none of the 6 `single`; positions b, c, a, d, b, c.
- `shuffle: false` on question 10 (designs 1 to 4).

## Sources

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. Pages read with WebFetch (answers are extracts, not raw pages): `CSA`threat-categories-intro/manage_threat_categories.html, basic-network-setup-intro/manage-registered-networks.html, virtual-appliances-intro/local_dns_forwarding.html, internet-saas-resource-intro/manage_destination_lists.html, notification-pages-intro/manage_notification_pages.html, certificates-intro/certificates_for_internet_decryption.html, internet-access-rules-intro/get_started_with_internet_access_rules.html, access-policies-intro/manage-access-policy.html, internet-security-secure-client-intro/dns_protection_status.html (read, not cited).

**Rule not respected once:** the message that fetched manage_notification_pages.html also held a local shell command. Every other www.cisco.com fetch was alone in its message. No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 4 speaks only of the Secure Access root certificate. No option mentions a certificate signed by the corporate CA, because the Cisco pages disagree on it.
- Question 7: the page gives the steps, but the order "clear the caches, then check the status" is the order of the chapter.

## Close pairs to compare

- Question 8 with `ssca-4a-localdns-acquired-domain`: opposite decision (a server without a domain instead of a server reserved for a domain).
- Question 6 with `ssca-4a-domain-entry-scope`: question 6 combines the scope with the rule order and the default threat categories.
- Question 10 with `ssca-4a-stricter-threat-list`: here an exception to a threat category, there the order of creation.

## Chapter to complete / correct

- Chapter 41, "Roaming devices", table of statuses, "The resolvers are reached on UDP 443; queries are encrypted": the page also gives TCP 443 (and 53) for the status Encrypted. No question depends on it. `CSA`internet-security-secure-client-intro/dns_protection_status.html
- Chapter 41, same table: the row "Disabled while on a trusted network" concerns the trusted network of the VPN; the statuses Agent Unavailable, Reserved and Not Required are missing (same page).
- The other additions are in `factory/reports/Q-ssca-4a.md`.
