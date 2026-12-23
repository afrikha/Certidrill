# Report Q-sdsi-1d

61 questions in `content/sdsi/questions/infrastructure/sdsi-1d-*.yaml`: 1.4.1 = 22, 1.5.1 = 16, 1.5.2 = 10, 1.5.3 = 13. Types: single 45, multi 10, dragdrop 4, ordering 2 (the task's approximate mix adds up to 60). Difficulty: 15 easy, 32 medium, 14 hard. 21 questions have an exhibit.
`CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-1d-`: 61 files, 0 problem(s). The correct answer is the longest option in 10 of 45 `single`; positions a12 b11 c11 d11. All reference URLs pass `isDocsUrl` for the cisco vendor. `shuffle: false` on the two questions whose options are labels of an exhibit (F1 to F5, W1 to W5).

## Sources
- Read with `curl`, in part (the points used): RFC 3414, 3871, 4778, 5082, 5425, 5925, 6192, 6811, 7454, 8341, 8907, 8915, 9887; NIST SP 800-41r1, 800-94, 800-125B; OWASP (WAF, virtual patching, API1); AWS (WAF, load balancer, connection tracking, prefix lists, IAM); Microsoft (WAF on Application Gateway, exclusions, Windows Firewall rules); Kubernetes (API server bypass); Cilium, Tetragon, eBPF.
- Read with WebFetch, one page per message (extracts chosen by a tool): NGFW topic page, inline sets and passive interfaces (10.x), Hypershield overview, Secure Workload data sheet and policy lifecycle, IOS hardening guide (two parts). One guessed address returned 404. No refusal.
- The title "Harden IOS Devices" comes from questions already in the repository; the extracts didn't show the page title.

## Doubts
- `power-cut-of-appliance`: that tap mode doesn't help without power is not written on the page. The option is also wrong for a stated reason (it no longer blocks).
- `source-server-controlled`: the Hypershield page gives stateful layer 3 and 4 enforcement in the fabric, not the case of a compromised server. The stem states that both servers are separate machines on the same switches.
- `tacacs-over-untrusted-carrier`: the support of TLS by the routers and servers is a fact of the stem, not checked for a product.
- `rogue-ospf-router`: the hardening guide was read in extracts for passive interfaces and authentication. That a passive network is still announced is general OSPF behavior, not quoted from the page.
- `aaa-during-outage`, `contractors-jump-host`, `evidence-after-intrusion`: design practice; the requirement in the stem decides.
- `local-rules-on-servers`: Microsoft notes that rules set by local Group Policy still apply when merging is disabled. The stem limits the case to rules created in the firewall console.
- `body-larger-than-inspected`: the limits are those of AWS WAF today; they are given in the stem.
- `protect-the-nodes`: the Cilium page doesn't recommend audit mode in production; the stem says a pilot node.
- Logs, measurements and policies in the exhibits are invented.

## Overlap with the other batches
- Two drafts were replaced: a laptop firewall by location (`sdsi-1a-ep-firewall-profiles`) and a sensor behind the VPN gateway (`sdsi-1b-inspect-after-decryption`).
- Close, kept: `cloud-api-stolen-key` and `sdsi-1b-static-key-on-servers` (both lead to temporary credentials; this one opposes the provider's API to network controls); `outbound-any` and `sdsi-1b-servers-that-call-out`.
- Batches 1a to 1c could still be in progress at the last comparison.

## Priority for the review
`sdsi-1d-source-server-controlled`, `sdsi-1d-session-survives-rule`, `sdsi-1d-fail-behavior-by-segment`, `sdsi-1d-valid-origin-wrong-path`.

## Chapter to complete / correct
No error found. Points tested that the chapters could add:
- Chapter 19 (`19-management-control-planes`), table of "Protecting the control plane", row "Forged neighbor, or a session reset by injected packets": add passive interfaces on user networks. Source: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- Chapter 19, row "Automation | NETCONF over SSH or RESTCONF over HTTPS, with one limited account per tool": name the access control model that limits it. Source: https://www.rfc-editor.org/rfc/rfc8341.html
- Chapter 19, row "Time | Authenticated time sources": name Network Time Security. Source: https://www.rfc-editor.org/rfc/rfc8915.html
- Chapter 19, sentence "Its data store, for example, isn't covered by the audit log or the admission rules": add the kubelet API. Source: https://kubernetes.io/docs/concepts/security/api-server-bypass-risks/
- Chapter 110, row "A **copy**, from a tap or a mirror port": a mirror port can lose packets under load, a tap copies the whole link. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- Chapter 110, "Fail open or fail closed?": separate an engine that is down, an engine that is too busy and a loss of power (hardware bypass); and, after "**Asymmetric paths.** A sensor that sees half of a conversation analyzes it badly.", add several pairs in one inline set. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-ifcs-ips.html
- Chapter 111, row "Local administrator opens a port "for a test"": add the option not to merge local rules. Source: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
