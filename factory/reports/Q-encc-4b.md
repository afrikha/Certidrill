# Q-encc-4b — questions ENCC, domain `sdwan`, objectives 4.1.2 and 4.2.1

61 files `content/encc/questions/sdwan/encc-4b-*.yaml`, all `draft`, English only. Validator: `61 files, 0 problem(s). Types: dragdrop=4 single=45 multi=10 ordering=2`.

- Per objective: 4.1.2 = 27 (19 single, 5 multi, 2 dragdrop, 1 ordering), 4.2.1 = 34 (26 single, 5 multi, 2 dragdrop, 1 ordering).
- Difficulty: 15 easy, 31 medium, 15 hard.
- Single answers spread: a 11, b 10, c 14, d 10. The right option is strictly the longest in 6 of 45 singles.
- Exhibits: 19 files, 15 lines at most.

## Sources fetched

- `www.cisco.com`, read with WebFetch: SSE policy page (policy groups guide 26.x), Secure Access integration page (security guide 17.x), SIG chapter (security guide 26.x, two parts), policy sequence page (policy groups guide 26.x), tech note 225416, Cloud OnRamp for SaaS `cloud-onramp-saas.html` and `cor-saas.html` (several parts), Application Lists. WebFetch returns extracts and summaries, not the full pages: reread before quoting.
- `securitydocs.cisco.com`, read with plain curl: topics 121340, 160642, 160644, 160645, 160647, 160650, 160700, 160701, 161358, 119200, 121873, 121877. Five guessed topic numbers returned 404.
- **Rule slip:** one `www.cisco.com` WebFetch (`cor-saas.html`, command lines) was sent in the same message as a shell command that read local files. All the other Cisco fetches were alone, and none was refused.
- No instruction addressed to an AI was seen on these pages.

## Assembled exhibits

Nothing was run on a router. The outputs use the layouts of `cor-saas.html` (`local-exits`, `applications`) with other values. The configurations of encc-4b-saas-dia-interface-config and encc-4b-saas-gateway-sig-nbar are short fragments. The other exhibits are tables written for the questions.

## Doubts (review)

- **encc-4b-sig-throughput-design**, **encc-4b-sig-two-circuits-two-dcs**: the designs follow from the documented roles of active and backup tunnels. Cisco has no such example. The 1 Gbps per tunnel is given in the stem.
- **encc-4b-sig-fallback-inspection**: the need for inspection at the data center follows from the stem (requirement and default route). The Secure Access page says that the fallback uses "the regular routing table", the policy page says "the overlay": the stem makes both the same.
- **encc-4b-sig-policy-subnet-match**: that Accept without another action follows the routing table is the normal behavior of a data policy, not a sentence of the cited pages.
- **encc-4b-sig-prerequisite-check**: NAT, DNS in VPN 0 and domain lookup are on the Secure Access page. The read-only access to the regions is in the tech note.
- **encc-4b-saas-inspection-required**, **encc-4b-saas-sig-exit-rules**: "SIG or direct access, not both" is documented for one application list, not for a whole site.
- **encc-4b-saas-local-exits-choice**: the losses are equal, so the latency decides. Cisco doesn't publish how loss and latency are weighted.
- **encc-4b-saas-hybrid-exits**: `cor-saas.html` describes the hybrid scenario with DIA sites and gateway sites, without naming the client role. The question asks for the exits only.
- **encc-4b-saas-exchange-service-area**: the service areas are described for releases up to 20.14, so the stem gives the release.
- The 26.x pages contradict each other on configuration groups for Cloud OnRamp for SaaS. No question depends on it.

## Overlap with other batches

Two drafts (DNS and HTTPS on the self zone; tunnel group left in Secure Access) asked the same decision as questions of batch 5c, and were replaced. Batch 5c later removed its own versions, so no question of either batch covers these two points now: a later batch or quiz can take them. Close neighbors that remain: encc-4b-sig-manual-secure-access-values and encc-3b-sig-dd-setup-data (identity and key); encc-4b-sig-throughput-design and encc-1b-csp-tunnel-count, encc-2a-secure-access-tunnel-count (number of tunnels). Batch 5c was still being written at the time of the check.

## Chapter to complete / correct

No sentence was found wrong. To complete:

- **Chapter 42**, "Trackers": the tracker source address can't be in 169.254.0.0/16 (https://securitydocs.cisco.com/docs/csa/olh/121340.dita).
- **Chapter 42**, "SIG, SSE and the two kinds of tunnels": manual tunnels to Secure Access use the tunnel ID as the local IKE identity, the passphrase as the key, and static routing only (same page).
- **Chapter 42**, "Active and backup tunnels": at a site with two routers, one tunnel group per router and NAT on the Secure Access side (tech note 225416). Source-only load sharing isn't sticky after a failure (SIG chapter, `secure-internet-gateway.html`).
- **Chapter 42**, "Prerequisites": remove the tunnels with the credentials that created them (`m-cisco-secure-access-integration.html`).
- **Chapter 42**, sentence "The profile defaults given for the command line are 10 % loss, 300 ms latency and 20 ms jitter.": the SIG chapter seems to give other jitter values elsewhere (80 ms, 30 ms). To reread; no question uses them.
- **Chapter 43**, "Prerequisites and limits": no PPP interface at a gateway site; NBAR protocol discovery on the SIG tunnels of a gateway site (`cor-saas.html`, `application-lists.html`); detach the site before changing the service VPN of its gateway interfaces.
- **Chapter 43**, "Leaving through a SIG or SSE tunnel": the telemetry restriction covers only the sites with SIG tunnels from Manager 20.14.1, but the whole network from 20.6.1 to 20.13.x (`cor-saas.html`).
