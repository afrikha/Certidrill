# QZ-sise-33-sponsor-guest-portals

File: `content/sise/quizzes/33-sponsor-guest-portals.yaml`. 10 questions, objective 3.3.1, English only, all draft. Formats: single 7, multi 1 (Q6), dragdrop 1 (Q7), ordering 1 (Q9). Difficulty: 1, 1, 2, 2, 2, then 3 for Q6-Q10. Check: `npx tsx factory/check-quiz.ts sise 33-sponsor-guest-portals` gives 0 problems and 0 warnings (run after writing and again after the candidate reread).

## What each question tests (not in the mock exam)

The 34 sise-3b questions (3.3.1) were read first, along with the related sise-3a questions (3.2.1: session services, temporal agent for guests, guest flow at policy set level, maximum devices with automatic registration). The quiz avoids those decisions.

1. The default Sponsor portal is the only default portal that cannot be deleted.
2. Sponsor group Other Conditions cannot use RADIUS Token or RSA SecurID attributes.
3. Skip AUP for Employees versus Use Different AUP for Employees (the two options exclude each other).
4. The Portal test URL has no RADIUS session, so the BYOD flow cannot be tested with it.
5. A portal on a secondary interface: map the interface IP address to the certificate FQDN with `ip host` (the FQDN field is for the Sponsor and My Devices portals only).
6. A sponsor group is enabled only with at least one guest type and one location (exhibit).
7. Sponsor Can Create options and related permissions: Random, Import, Limit to batch of, start-date limit, create on behalf of other sponsors, automatic email notification; the Guest REST API permission is the unused item.
8. Kerberos SSO on the Sponsor portal redirects to the PSN FQDN, so the PSN FQDN (or a wildcard) must be in the certificate SAN.
9. Order for replacing a portal: create the portal, then the CWA profile, then change the rule, then delete the old profile, then delete the old portal.
10. Sponsor is matched to a Sponsor Portal list: add the portal whose identity source sequence finds the approver after the first portal, because the first portal sets the look of the approval pages.

## Sources (fetched 2026-12-15)

- ISE 3.5 Administrator Guide, Guest and Secure WiFi chapter (`b_ISE_admin_guest.html`). WebFetch stops at about 261,600 characters, in the "Manage and Approve" section, so it never reaches the Sponsor Group Settings reference near the end of the page. curl gets 403. The facts in that part were checked on the full page downloaded from www.cisco.com (canonical URL of this chapter, page date 2026-12-14) in a scratch copy. This follows the precedent in the pipeline notes for the OCSP section. Two facts are affected:
  - "For a sponsor group to be enabled, it must have at least one guest type" and "... at least one location" (Q6);
  - "Start date can be no more than __ days into the future" (Q7).

  Every other fact used is also in the part that WebFetch renders.
- ISE 3.5 Administrator Guide, Segmentation chapter: the authorization profile Web Redirection types (Centralized Web Auth, Hot Spot and others), the redirect ACL field and the Value (portal) field (Q9).

## Doubts and unverified points

- **Q6, chapter correction.** The Q-sise-3b report says the 3.5 guide does not state the guest type and location requirement. It does, in the Sponsor Group Settings reference, which WebFetch cannot reach. Chapter 33 is correct on this point. The guide does not name the symptom a sponsor sees when a group is not enabled. The stem only says that members cannot log in. This rests on "a sponsor who is not a member of any sponsor group is not permitted to log in" and on reading "not enabled" as "not counted as a sponsor group".
- **Q5, `ip host`.** The guide says to "configure ip host x.x.x.x yyy.domain.com in Cisco ISE CLI to map the secondary interface IP address to FQDN". No ISE 3.5 CLI reference page was fetched (the URL tried returned 404), so the option gives no syntax. "On PSN1" is inferred, because the host mapping is local to a node. A competing fix, the Static IP/Host Name/FQDN option of the authorization profile (Segmentation chapter), is deliberately not offered as an option.
- **Q9, step order.** Changing the rule before deleting the old profile follows from the stem's "without interruption" requirement. The guide does not say that ISE refuses to delete a profile that a rule still uses. The order "portal before profile" (the profile must name an existing portal) and "profiles and rules before portal deletion" are stated in the guide.
- **Q10, approval email.** The guide also says "if the email address for the sponsor is not for a valid sponsor, the approval email is not sent". It is not clear whether ISE checks validity against the matched portal list before it sends. The stem therefore describes only failed approvals from the email links, without saying how far the flow gets.
- **Contradiction in the guide (not used in an answer).** The Approve and view requests option "Only pending accounts assigned to this sponsor" is described two ways: as requests that name the sponsor as the person being visited, and as accounts the sponsor created. No question depends on it. Chapter 33 follows the first description.
- **Contradiction in the guide (not used).** The CWA flow says the portal performs "IP release/renew and then CoA". The VLAN DHCP Release settings describe release, then CoA, then renew. They also limit the feature to Internet Explorer, which is retired. An ordering question on VLAN DHCP release was dropped for both reasons. This matters for FIX-sise-bank-guest (`sise-3b-vlan-dhcp-release-mobile`) and for chapter 33's VLAN DHCP Release row, which does not mention the Internet Explorer limit.
- **Kerberos example in the guide.** The example names the PSN `psn.example.com` and then shows a redirect to `ise.example.com`. Q8 relies only on the rule (redirect to the node FQDN, PSN FQDN or wildcard in the SAN), not on the example.
- **GUI exhibits.** Q6 and Q10 show simplified text excerpts of ISE pages. The field labels come from the guide; the layout is not a pixel copy of the GUI. "Events (AD1)" is a neutral rendering of an AD member group, not the exact GUI display.
