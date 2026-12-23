# Q-enna-3b — questions ENNA, domain `analysis`, objectives 3.2.1, 3.2.2

46 files `content/enna/questions/analysis/enna-3b-*.yaml`, all `draft`, English only. Validator: `46 files, 0 problem(s). Types: single=33 dragdrop=3 multi=8 ordering=2`.

- Per objective: 3.2.1 = 23 (17 single, 4 multi, 1 dragdrop, 1 ordering), 3.2.2 = 23 (16 single, 4 multi, 2 dragdrop, 1 ordering).
- Difficulty: 12 easy (26 %), 23 medium (50 %), 11 hard (24 %).
- Single answers spread: a 8, b 9, c 8, d 8. The right option is strictly the longest in 10 of 33 singles.
- Exhibits: 27 files, 15 lines at most per exhibit.

## Sources fetched

- ThousandEyes documentation (local networks view, data collected by the Endpoint Agent, how it works, Endpoint Agents, scheduled tests view, views reference, VPN support, both proxy pages, proxy metrics, DNS tests, metrics, Event Detection), Meraki documentation (four wireless pages), RFC 1035, 2131, 3927 and 9110: read with plain curl.
- `www.cisco.com`, WebFetch, one page alone per message: 12027-53, 116016, 27470-100, 10561-3. WebFetch returns extracts, and the first 100,000 characters only of 12027-53 and 27470-100.
- `www.thousandeyes.com/blog/measuring-performance-with-http-proxies` answered 403. Not worked around, not used.
- The ThousandEyes pages carry a pointer to `llms.txt` and `.md` versions for AI tools. Ignored.

## Doubts (review)

- **Diagnoses from tables** (`ap-uplink-saturated`, `floor-switch-scope`, `proxy-path-one-site`, `vpn-one-isp`, `vpn-one-gateway`, `vpn-pool-overlay`, `five-agents-conclusions`, `dd-segment-from-data`): the metrics are documented, the reasoning "first bad segment, shared component" is ours. All the deciding values are in the stem or the exhibit.
- **Subtraction of round-trip averages** (`latency-two-segments`, `vpn-pool-overlay`, `full-tunnel-saas`): valid as an estimate, because the stem gives comparable averages without loss.
- **`full-tunnel-saas`**: the VPN page says that the underlay may be invisible with a full-tunnel VPN. The stem gives the VPN latency and only says that this application goes through the tunnel; the question doesn't test the visibility.
- **`first-dns-server-down`**: the two-second wait of the clients is given in the stem. It isn't a documented default.
- **`proxy-504-one-partner`**: "a route, or a filter that blocks the address of P1" is our example of a cause. The answer rests on the four requests.
- **`second-dhcp-server`**: RFC 2131 confirms several offers. The home router is an example.
- **`dhcp-lease-visitors`**: Meraki documents the shorter lease as a remedy. The value of 8 hours is ours, and the figures are in the stem.
- **`show` outputs**: invented examples. The columns of `show interfaces status` follow page 10561-3; the other lines follow the usual IOS XE layout, not checked line by line.

## Overlap with other batches

Compared with the files of 3a and 3c present at the end of the batch (3d wasn't there yet). Close neighbors with a different decision: `duplex-fixed-nic` (which correction) and `enna-3a-duplex-mismatch` (which cause); `crc-old-counter` (a counter that no longer grows) and `enna-3a-crc-physical-fault` (a counter that grows).

## Deviation

One `git status --short` was run at the start, in the same message as the reading of the rules that forbid git. It is read-only and changed nothing. No other git command.

## Chapter to complete / correct

No sentence was found wrong. To complete:

- **Chapter 33**, section `gateway-lan`, row "Joined, no address or a self-assigned one": add that the helper address belongs on the Layer 3 interface of the client VLAN, and that a shorter lease helps an exhausted pool. Tested in `dhcp-helper-vlan30` and `dhcp-lease-visitors`. Sources: https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/27470-100.html and https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Wireless_Issue_Resolution_Guide
- **Chapter 33**, section `wifi-metrics`, row "Channel swap events": add automatic channel selection and radar detection (DFS) as causes. Tested in `channel-swaps-one-ap`. Source: https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues
- **Chapter 34**, section `proxy`, sentence "An entry missing from the **bypass list** sends an internal application to the Internet proxy, which can't reach it.": add that an Enterprise Agent doesn't resolve the name to compare it with the list, so a network entry matches only requests made by IP address. Tested in `bypass-list-name`. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server
- **Chapter 34**, section `proxy`: add the TLS-decrypting proxy, whose CA certificate each client needs, and the option **Perform network measurements to the proxy**. Tested in `tls-inspection-ca` and `proxy-network-measurements`. Sources: the same page, and https://docs.thousandeyes.com/product-documentation/tests/http-server-tests/proxy-metrics
