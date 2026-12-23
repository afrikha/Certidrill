# Q-enna-1a — questions ENNA, domain `platforms`, objectives 1.1.1 and 1.2.1

41 files `content/enna/questions/platforms/enna-1a-*.yaml`, all `draft`, English only. Validator: `41 files, 0 problem(s). Types: single=30 multi=7 dragdrop=3 ordering=1`.

- Per objective: 1.1.1 = 21 (15 single, 4 multi, 2 dragdrop), 1.2.1 = 20 (15 single, 3 multi, 1 dragdrop, 1 ordering).
- Difficulty: 10 easy, 21 medium, 10 hard.
- Single answers spread: a 8, b 7, c 6, d 9. The right option is strictly the longest in 4 of 30 singles.
- Exhibits: 13 files, 15 lines at most.

## Sources fetched

`docs.thousandeyes.com` only, read with plain curl on 2026-12-22, no refusal: the pages cited in the questions, plus the pages on proxies, interface selection, utilization, web, DNS and voice tests. Four guessed addresses returned 404 at first (interface selection, clusters, proxy, private BGP with an Enterprise Agent); the first three were found at their real address, the last one wasn't read. No `www.cisco.com` page was needed or fetched.

The pages carry a pointer to `llms.txt` and `.md` versions for AI tools: ignored.

## Doubts (review)

- **enna-1a-hops-hidden-by-nat**: the firewall guide says that a many-to-one NAT "may not" associate the ICMP type 11 messages with the test, and that a one-to-one NAT rule is then needed. The stem gives the many-to-one NAT and the missing hops; the other options can't solve this symptom. Close to enna-3a-white-nodes-allow-ttl, with another decision (NAT, not the permit rule).
- **enna-1a-target-for-udp-test**: the NAT page excludes a UDP target behind a NAT without a public IP address. The exclusion of an Endpoint Agent rests on the page Network Tests (source and target are Cloud or Enterprise Agents). The question doesn't ask which pairs of Cloud and Enterprise Agents are allowed.
- **enna-1a-path-beyond-proxy**: that an agent in the proxy's subnet covers the internet access is a reading of the topology in the stem, not a ThousandEyes example.
- **enna-1a-two-points-in-one-branch**, **enna-1a-separate-wan-from-breakout**, **enna-1a-healthy-agent-poor-calls**, **enna-1a-payroll-from-guest-network**: elimination from the data shown. The page cited confirms the placement rules only. All figures are invented.
- **enna-1a-snmp-source-address**: the use of an access list in `snmp-server community` is well-known IOS XE syntax, with no Cisco page cited.
- **enna-1a-routes-with-private-as**: the method with the module BGP Route Collector is described on the page Private BGP Monitoring; its configuration page wasn't read.
- **enna-1a-dd-security-settings**: two references only (NAT, Endpoint Agents). The proxy CA certificate is on "Installing Enterprise Agents in Proxy Environments", the excluded subdomains on "Real User Tests".

No question depends on the correspondence of the agent names of topic 1.1, the tiers of the Cloud Agents' networks, BrowserBot on Ubuntu or Catalyst, full-tunnel VPN underlay, or a licence.

## Chapter to complete / correct

No sentence of chapter 11 was found wrong. To complete:

- **Chapter 11**, sentence "They are shared, so settings that would affect all customers, such as a proxy for web tests, aren't available." Add: a private root CA certificate can't be added to a Cloud Agent either. Tested in enna-1a-private-ca-partner-portal. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/installing-ca-certificates-on-enterprise-agents
- **Chapter 11**, sentence "Agent-to-agent tests have a NAT traversal option, which avoids most NAT and firewall changes". Add the limits: no symmetric NAT, and with UDP the target needs a public IP address. Tested in enna-1a-target-for-udp-test. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/nat-traversal-for-agent-to-agent-tests
- **Chapter 11**, sentence "A stateful firewall usually allows them for outbound traffic, but not always". Add: a many-to-one NAT can block ICMP type 11, and a one-to-one rule is then needed. Tested in enna-1a-hops-hidden-by-nat. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents
- **Chapter 11**, sentence "When one location needs more capacity, agents can form a **cluster**, which shares out the tests." Add: same account group and same address family are mandatory, and interface selection isn't supported on clusters. Tested in enna-1a-two-agents-one-cluster. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/working-with-enterprise-agent-clusters
- **Chapter 11**, first table, column Cloud Agent. Add that a closed location is removed from the tests, and that a test without another agent is disabled. Tested in enna-1a-cloud-agent-location-closed. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/cloud-agents
- **Chapter 32**, sentence "For your own point of view, use a private BGP monitor, which receives the updates of your routers." Add the two collection methods: a hosted collector (public router address, eBGP multihop) or the BGP Route Collector module of an Enterprise Agent (private addresses, prefixes and AS numbers). Tested in enna-1a-routes-with-private-as. Source: https://docs.thousandeyes.com/product-documentation/tests/bgp-tests/private-bgp-monitoring

## Rule slip

One read-only `git status` and `git log` were run at the very start, before the common instructions (no git) were read. Nothing was changed by them.
