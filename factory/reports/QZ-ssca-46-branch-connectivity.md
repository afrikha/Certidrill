# QZ-ssca-46-branch-connectivity — 10 questions, objective 4.5.2, English only

Check: `npx tsx factory/check-quiz.ts ssca 46-branch-connectivity` → 0 problem(s), 0 warning(s).

- Types: single 5, multi 3, dragdrop 1, ordering 1. Exhibits: 6 questions. The correct option is the longest (tied) in 1 of the 5 `single`; positions c, a, d, b, a.
- `shuffle: false` on question 10 (elements 1 to 6 of the exhibit).

## Sources (read 2026-12-22)

- Secure Access help, full text read with curl, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 160642, 160644, 160645, 160646, 160647, 160700, 160701, 161358 (Catalyst SD-WAN); 121341 (ISR); 121370, 121311, 121380, 121385, 160590, 160561 (Meraki); 121325, 121335 (Threat Defense); 119969, 119981, 119997 (branch sources and destinations); 119753, 130468 (IP surrogates); 120226 (internal networks).
- Meraki documentation, full text read with curl: "Cisco SASE: Sites Connectivity".
- www.cisco.com: one WebFetch, alone in its message (tech note 225610, an extract and not the raw page).
- No access refused. No instruction addressed to an AI seen.

## Doubts

- Question 6: the page gives tracker, tunnels, pairs, deployment, then redirection. The stem adds that the tunnels refer to a custom tracker, so that the first two steps have one order.
- Question 7: the copied configuration is ours. The two deciding facts are in Cisco's guide (remote address of the data center of each tunnel, no NAT command on the tunnel interface). The effect of `ip nat outside` is given in the stem.
- Question 8: the tech note speaks of the "CGNAT range" of zero trust access, without the prefix; the question doesn't give it either.
- Question 9: "the first user who signed in" is the symptom given in the stem. The pages only say that IP surrogates don't suit an address shared by several users.

## Close pairs to compare

- Question 9 (configure the bypass list) and question 5 (prerequisites) with `ssca-4c-surrogate-by-branch` (choice of the surrogate by network).
- Question 8, target t4, with `ssca-4c-sdwan-one-subnet-web`; question 10, element 3, with `ssca-4c-spoke-uses-headquarters-exit` (other setting).

## Chapter to complete / correct

- Chapter 46, "Identity and rules for branch traffic", "IP surrogates require HTTPS inspection.": add that browsers must keep their cookies, and that the internal network object must exist before it can be added to the bypass list. https://securitydocs.cisco.com/docs/csa/olh/130468.dita
- Chapter 46, table of sources, row "**Internal network**": for private access rules, the page lists users, groups, network tunnel groups and IP or CIDR addresses, not internal networks. Say it. https://securitydocs.cisco.com/docs/csa/olh/119997.dita
- Chapter 46, "Catalyst SD-WAN", step 1: a default tracker exists (it checks only the connectivity to the secure service edge); add it. https://securitydocs.cisco.com/docs/csa/olh/160644.dita
- Chapter 46, "**IPsec VPN peer.**", "The peer can **fail over directly to the internet** when both tunnels are down.": the Secure Access help pages on Meraki disagree with each other on the secondary tunnel (Warning status for ever, or secondary tunnel with health checks from firmware 19.1.6). No question depends on it. https://securitydocs.cisco.com/docs/csa/olh/121311.dita , https://securitydocs.cisco.com/docs/csa/olh/121362.dita
