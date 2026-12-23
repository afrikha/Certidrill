# C-sdsi-3 — course report (2026-12-22)

Chapters written, English only: `18-public-cloud-tunnels` (1.3.3), `19-management-control-planes` (1.4.1), `110-network-web-application-firewalls` (1.5.1, 1.5.2), `111-distributed-ebpf-host-firewalls` (1.5.3).

## Sources and rule notes

- Read with `curl`: AWS, Microsoft Learn, Google Cloud, RFC Editor, NIST (SP 800-41r1, 800-94, 800-125B, 800-207), OWASP, eBPF.io, Cilium, Tetragon, Kubernetes. The long documents were searched for the points used, not read in full.
- Read with WebFetch (extracts chosen by a tool): the `www.cisco.com` pages. The IOS hardening guide and the threat defense IPS interface guide were read for 19 and 110 but are not cited. The hardening guide's second half came back as one-sentence extracts.
- **Rule slip, once:** the WebFetch of the Secure Workload page "enforce-policies-with-agents" was sent in the same message as a shell command. The other `www.cisco.com` fetches were alone in their message.
- No access was refused; two guessed addresses were wrong (404 or redirected to a contents page). No instruction addressed to an AI was seen in the parts read.

## Doubts (no question may depend on them)

- **18, traffic on a VPN between virtual networks or a peering:** providers describe the encryption of peering differently (Microsoft mentions link encryption between data centers). The chapter doesn't say whether peering is encrypted. A stem must state "IPsec required by policy".
- **18, tunnel limits:** figures change (AWS now has a 5 Gbit/s tunnel type). Give the limit in the stem, never ask for it from memory.
- **18, one flow stays in one tunnel:** documented by Microsoft for Azure ("attempts to use the same tunnel"); general ECMP behavior elsewhere. State it in the stem if it decides.
- **18, "filter that drops sensitive prefixes outside the tunnel":** general design advice, not found as a provider's recommendation.
- **19, TACACS+:** Cisco's hardening guide says it "encrypts the entire TCP payload"; RFC 8907 says obfuscation, and RFC 9887 calls the mechanism extremely weak. The chapter follows the RFCs. No question on "TACACS+ encrypts". Support of RFC 9887 by Cisco devices was not checked.
- **19, controller unreachable:** "devices often keep forwarding with their last policy" is general; it depends on the product. The stem must state the behavior.
- **19, jump host, separation of duties, emergency account per device with an alert, monthly test:** established practice, written as design advice. RFC 4778 describes jump hosts and terminal servers at operators, but it dates from 2007.
- **110, integrated or dedicated IPS:** Cisco's marketing page ("In most cases, no"). Not a rule to test alone.
- **110, a WAF doesn't cover mail, DNS or administration:** deduced from the definitions (HTTP only); no page says it in these words. Already noted in A-sdsi.
- **110, behavior of user rules when the identity source fails:** general; depends on the product.
- **111, distributed points when the manager is unreachable:** not described on the Secure Workload page read. The chapter asks the question and doesn't answer it. Same for Cilium when its agent is stopped.
- **111, Secure Workload restores the host firewall:** documented for Linux and for the Windows Firewall mode. In WFP mode the extract says that the agent doesn't monitor firewall states. SSCA chapter 35 says "the agent watches the local firewall" without this exception: to check there.
- **111, Hypershield:** the overview gives stateful layer 3 and 4 on smart switches. That such a switch doesn't see traffic between two virtual machines of one host is deduced from SP 800-41; a stem must state that the traffic stays inside the host.
- **111, eBPF:** the chapter speaks of the Linux kernel only. Don't write that eBPF exists only on Linux.

## Chapter to complete / correct

None known.
