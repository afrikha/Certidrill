# C-scor-4 — course chapters 26, 31, 32, 33 (SCOR, English only), 2026-12-15

## Files

- `content/scor/course/chapters/26-ftd-vpn.en.md` (2.9.1, 2.10.1), 2,088 words (wc, code and tables included)
- `content/scor/course/chapters/31-cloud-models-frameworks.en.md` (3.1.1, 3.2.1, 3.3.1), 2,080 words
- `content/scor/course/chapters/32-cloud-workload-security.en.md` (3.4.1, 3.6.1), 1,951 words
- `content/scor/course/chapters/33-splunk-cloud-logging.en.md` (3.5.1), 2,058 words

Checks: `npx tsx factory/check-cert.ts scor 26-ftd-vpn 31-cloud-models-frameworks 32-cloud-workload-security 33-splunk-cloud-logging` → 0 problems for these chapters; `npm run content:validate -- --cert scor --course --chapters ...` → 0 problem(s).

## Main sources (fetched 2026-12-15)

- FMC 7.6 device configuration guide, chapters secure-connections-s2s.html and secure-connections-remote-access.html; FTD command reference (s_3: show crypto ikev2/ipsec sa example outputs; s_8: show vpn-sessiondb; dr: packet-tracer); Security Cloud Control FTD CLI pages (debug crypto ikev2, debug crypto ipsec, default level 1); tech notes 220647 (platform settings logging for VPN, `debug webvpn anyconnect 255`) and 212972 (Secure Client troubleshooting, DART); RFC 7296 (notify names).
- NIST SP 800-145 (PDF text), NIST CSWP 29 (CSF 2.0), CSA CCM page, CIS benchmarks page, AWS shared responsibility page, Microsoft Learn shared responsibility and Defender for Cloud overview (CSPM/CWPP/CNAPP definitions), Cisco "What is a CASB?", Secure Access docs via search (Cloud Malware, Real-Time vs SaaS API DLP rules).
- Multicloud Defense white paper and terminology guide, docs.manage.security.cisco.com "About Multicloud Defense"; Secure Workload quick start guide 3.7 and platform datasheet; ebpf.io (what-is-ebpf, applications).
- help.splunk.com (HEC in Splunk Web, TCP/UDP network inputs, Data Manager, receivers, forwarder types via search), splunk.github.io (AWS add-on: SQS-based S3, accounts, IAM roles; Microsoft Cloud Services add-on: Event Hub input; GCP add-on: Pub/Sub, account, permissions), Cisco Security Cloud App for Splunk user guide (overview, configure products), developer.cisco.com Cisco Secure Access Add-On for Splunk.

## Exhibits

- Two FTD outputs in chapter 26 follow the layouts of the FTD command reference examples (`show crypto ikev2 sa detail` first lines; `show crypto ipsec sa` lines: interface, local/remote ident, current_peer, #pkts encaps/decaps, local/remote crypto endpt.), with documentation addresses. Only lines seen on the Cisco page are used; the IKEv2 Child sa lines were left out.
- Chapter 33: HEC curl command copied from the Splunk page; `inputs.conf` stanza built from the documented `[tcp://<remote server>:<port>]` form with `sourcetype` and `index` only; SPL uses only `index`, `sourcetype` and `stats count by`.

## Doubts and choices

- **FTD menu paths**: written for management center 7.6 (Devices > VPN > Site To Site / Remote Access); newer releases (7.7, 10.x) and Security Cloud Control may reorganize menus. The chapter says so in its lead.
- **FTD debug levels**: the FTD command reference HTML does not contain `debug crypto` / `debug webvpn` entries; syntax and "default level 1" come from the Security Cloud Control FTD CLI pages, `debug webvpn anyconnect 255` from tech note 220647. No range (1-255) is stated for `debug crypto ikev2`.
- **Pre-shared automatic key**: the 7.6 page does not state in the visible text that it is impossible with extranet peers; the chapter only says FMC generates it for the devices it manages and that a manual key is entered on both sides for a peer FMC does not configure. Questions should not hinge on a stated restriction.
- **IKE policy lifetime default** not found in the fetched text; only the IPsec SA lifetime defaults (28,800 s, 4,608,000 KB) are given.
- **Split tunneling option labels** (FMC group policy) not seen verbatim; the chapter describes the three behaviours without UI labels.
- **IKEv2 notify names** (NO_PROPOSAL_CHOSEN, AUTHENTICATION_FAILED, TS_UNACCEPTABLE) are from RFC 7296; their exact appearance in FTD debug output was not checked (community posts show them in captures/debugs).
- **CASB inline vs API modes**: no Cisco page states the two-mode taxonomy in one place; the chapter builds it from Cisco Secure Access facts (Real-Time DLP rules on proxied requests vs SaaS API rules on tenants; Cloud Malware via platform APIs). securitydocs.cisco.com answered 503 for the Cloud Malware page; facts taken from the search summaries of docs.sse.cisco.com pages.
- **Cisco Cloud Application Security (Panoptica)** appears on Cisco's "Retired Products" page: not named. Cisco Hypershield's current solution overview no longer mentions eBPF: not named. eBPF section cites ebpf.io projects (Cilium, Tetragon, Falco, Tracee) and "Cisco Isovalent Runtime Security" only as a product listed by the Cisco Security Cloud app for Splunk.
- **Secure Workload enforcement**: the datasheet says "Linux use IP Filters" (no iptables/nftables named); the chapter says "IP filters on Linux".
- **GCP add-on**: the permissions page writes the Pub/Sub Subscriber role ID as `roles/pubsub.subscribe` (Google's ID is `roles/pubsub.subscriber`); the chapter names roles by display name only (Pub/Sub Viewer, Pub/Sub Subscriber).
- **Cisco Security Cloud app**: the user guide gives Secure Endpoint's default index as "cisco:se" (looks like a source type); no default index is stated in the chapter. Multicloud Defense HEC setup on the Multicloud Defense side is described only generically.
- **Microsoft shared-responsibility matrix**: rows "customer data", "configurations and settings", "identities and users" merged into one row; "Physical hosts/network/datacenter" merged into one.
- Word counts are `wc -w` totals including tables and code; all four chapters are under 2,200.
