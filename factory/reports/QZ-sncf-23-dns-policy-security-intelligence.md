# QZ-sncf-23-dns-policy-security-intelligence — end-of-chapter quiz, SNCF, chapter `23-dns-policy-security-intelligence`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/23-dns-policy-security-intelligence.yaml`, objective 2.2.2, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | A list of domain names is used in a DNS rule |
| 2 | single | 1 | Global Block List: a block without a deployment |
| 3 | single | 2 | Monitor-only for one feed, other feeds still blocking |
| 4 | single | 2 | DNS over HTTPS hides the query (nslookup fails, browser works) |
| 5 | multi | 2 | Why a listed address still passes: fastpath, Do Not Block |
| 6 | ordering | 3 | Phased rollout of a partner feed: Monitor, exemptions, Sinkhole |
| 7 | single | 3 | Choice of the sinkhole address from a routing table |
| 8 | dragdrop | 3 | Result of five queries through a DNS policy of six rules |
| 9 | multi | 3 | Do Not Block limited to one zone, plus an Allow rule with inspection |
| 10 | multi | 3 | Reading sinkhole traffic: cached answer, direct IP connection, actions without a deployment |

Check: `npx tsx factory/check-quiz.ts sncf 23-dns-policy-security-intelligence`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, no refusal)

- 10.x device guide: `advanced-access-dns`, `access-security-intelligence`, `access-url-filtering` (first 100,000 characters), `objects-object-mgmt` (no Security Intelligence section in the text read from character 200,000 to the end, 223,767).
- Security Cloud Control documentation (`docs.manage.security.cisco.com/cdfmc/`): the pages on Security Intelligence lists and feeds, Global lists, modification of the objects, updates, custom lists, sinkhole objects.
- WebFetch returns the answer of a small model with short quotes, not the raw page.
- **Deviation from the wave 8 rule**: `www.cisco.com` had one WebFetch call per message, but four of these messages also contained calls to `docs.manage.security.cisco.com`, and two others a local command.

## Doubts

1. **Q6, Q7, Q10**: a sinkhole behind an internal DNS server is deduced from the documented behavior, as in the chapter. The DNS policies page doesn't describe this topology. The order of the steps in Q6 is also a deduction; no Cisco page gives it as a list.
2. **Q10**: the cached sinkhole answer for the second client is presented as probable. The lifetime of the injected answer was not found.
3. **Q9**: the guide gives the example of a Do Not Block object restricted to a zone for a URL. The question applies it to addresses, which use the same procedure.
4. **Q8 and Q10** use the fact that the Global Block List comes before a Sinkhole rule, which `sncf-2a-dns-global-list-first` also tests. Here it is one result of five and one distractor.
5. **Q2**: based on the documentation of the cloud-delivered Management Center ("a few minutes", no redeploy); the 10.x guide agrees.
6. The tables of Q7 to Q10 are summaries written for the quiz, not CLI output or screens.
7. No question depends on the redeployment of custom lists (listed as unsettled), nor on the place of decryption after Security Intelligence, which the Security Intelligence page doesn't state.

## Mock-exam questions

No factual error found in the 11 questions of objective 2.2.2. `sncf-2a-dns-fail-fast` now tests a zone condition, so its id no longer describes its content.

## Chapter to complete / correct

Chapter `23-dns-policy-security-intelligence` (`content/sncf/course/chapters/23-dns-policy-security-intelligence.en.md`).

DNS = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-dns.html
SI = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html

1. **To correct**, section `security-intelligence`, table row "| Redeploy after a content change | Yes for a custom list, no for the Global lists | No |": no deployment is needed for a custom list that is already in use. A deployment is needed when the list is first added to a policy. Sources: https://docs.manage.security.cisco.com/cdfmc/r_how_to_modify_security_intelligence_objects.html (table: custom lists, Global lists, Cisco feeds and custom feeds "No"; sinkhole objects "Yes") and https://docs.manage.security.cisco.com/cdfmc/t_updating_security_intelligence_lists.html. These pages describe the cloud-delivered Management Center; the matching section of the 10.x guide could not be read. This can settle the point of the "Review / FIX notes".
2. **To complete**, section `sinkhole`, sentence "The sinkhole object holds an IPv4 address, an IPv6 address, and one of two behaviors:": both addresses are mandatory, and a change to the object needs a deployment. Sources: https://docs.manage.security.cisco.com/cdfmc/c_sinkhole_objects.html and the first page of point 1.
3. **To complete**, section `security-intelligence`, sentence "If a block must apply to one zone only, use your own object and add it for that zone.": the same is possible for a Do Not Block object (tested in Q9), and an object must be added separately for each zone. Source: SI.
4. **To complete**, section `security-intelligence`, table row "| Network lists and feeds | Source or destination IP address | …": network objects can be used too, but not range or group objects. Source: SI.
5. **To complete**, section `dns-policy`, sentence "A rule can also have zone, network and VLAN conditions, and since 10.0 dynamic attributes such as security group tags.": the network condition concerns the source address, and VLAN conditions apply only to inline sets. Source: DNS.
6. **To complete**, section `security-intelligence`, sentence "By default a feed updates every two hours; you can change the frequency.": this is the download by the Management Center; the devices look for updates every 30 minutes (24 hours on the Secure Firewall 200 series). Source: https://docs.manage.security.cisco.com/cdfmc/c_list-and-feed-updates-for-security-intelligence.html
