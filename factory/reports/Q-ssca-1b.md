# Q-ssca-1b: QUESTIONS, SSCA domain `concepts` (1.3.3, 1.3.4, 1.4.1 to 1.4.3, 1.5.1, 1.6.1)

35 questions in `content/ssca/questions/concepts/ssca-1b-*.yaml`: 1.3.3 = 4, 1.3.4 = 5, 1.4.1 = 5, 1.4.2 = 3, 1.4.3 = 4, 1.5.1 = 6, 1.6.1 = 8. Types: 26 single, 6 multi, 2 dragdrop, 1 ordering. Difficulty: 8 easy, 18 medium, 9 hard. 12 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems, no warning on the references. In the `single` questions, the right answer is the longest option (ties included) in 7 of 26; positions a 6, b 7, c 7, d 6.

## Doubts

1. The outputs in the exhibits are illustrative. The flow log, Hubble and audit log exhibits use documented fields and values, but reduced columns, line breaks and other names. The Defender for Cloud and ESX exhibits are summaries in text, not screens.
2. `infra-gcp-subnet-scope` and `model-gcp-classification` rest on Google's documents. Other providers classify comparable services differently, so the stem names Google.
3. `cilium-l4-cancels-l7` rests on the sentence of the Layer 7 page about "a similar layer 4 rule". The exhibit uses the same source, port and protocol in both rules.
4. `esx-strict-lockdown` was checked on the vSphere 8.0 pages. The same pages of version 9.0 were not opened.
5. Reference titles: the Cilium version number and the long suffixes of Tetragon, Microsoft and Google titles were removed. The Broadcom titles "Lockdown Mode Behavior", "Specifying Accounts with Access Privileges in Lockdown Mode" and "Adopting Network Isolation Practices in vSphere" are the headings of the pages; the HTML titles are cut.
6. Overlap: compared with the stems of `ssca-1a-` present on 2026-12-22 and with the SCOR questions on shared responsibility, eBPF and Kubernetes. No question tests the same decision as far as the stems show.

## Chapter to complete / correct

- Chapter 13, section "Visibility and monitoring", sentence "At Google Cloud, they are also **sampled**, and inbound packets denied by a firewall rule don't appear in them: use firewall rules logging for those.": to correct. Denied inbound packets are not sampled in the standard records, but VPC Flow Logs now generates separate records for dropped traffic, with a drop reason, reported by the destination. No question depends on it. https://docs.cloud.google.com/vpc/docs/flow-logs and https://docs.cloud.google.com/vpc/docs/about-flow-logs-records
- Chapter 13, section "Visibility and monitoring", table "What is recorded by default", row "Google Cloud": add the System Event logs (always written) and the Policy Denied logs (written by default). https://docs.cloud.google.com/logging/docs/audit
- Chapter 13, section "Visibility and monitoring", sentence "Flow logs contain metadata (addresses, ports, protocol, volume), never the content of the packets.": add the status codes NODATA and SKIPDATA of AWS. https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html
- Chapter 13, section "Infrastructure: regions, zones and virtual networks", sentence "At Google Cloud, a VPC network is a **global** resource and its subnets are regional.": add that an AWS subnet stays in one Availability Zone. https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
- Chapter 14, section "Securing the hypervisor layer", row "**Lockdown mode** (normal or strict)": add the difference between the two modes (the DCUI service is stopped in strict mode) and the `DCUI.Access` setting. https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/securing-esxi-hosts/customizing-hosts-with-the-security-profile/lockdown-mode/lockdown-mode-behavior.html
- Chapter 14, section "Kubernetes network policies and their limits", list "Rules to know": add the difference between one `from` element with two selectors and two elements. https://kubernetes.io/docs/concepts/services-networking/network-policies/
- Chapter 14, section "Kubernetes: components and what to protect": add sandboxed pods for untrusted code, and direct access to etcd, which bypasses RBAC, admission control and audit. https://kubernetes.io/docs/concepts/security/multi-tenancy/ and https://kubernetes.io/docs/concepts/security/api-server-bypass-risks/
- Chapter 14, section "Cilium: identity-based network policy": add Policy Audit Mode, and the fact that a Layer 4 rule without a Layer 7 section cancels a similar rule with one. https://docs.cilium.io/en/stable/security/policy-creation/ and https://docs.cilium.io/en/stable/security/policy/layer7/

## Access notes

- No `www.cisco.com` page was needed: these objectives rest on the providers, NIST, Kubernetes, Cilium, Tetragon and Broadcom. Pages were read with `curl` and its own User-Agent, one request per page. No access was refused; three guessed addresses returned 404 (two Broadcom, one Microsoft), and one guessed Tetragon address.
- Microsoft Learn pages carry a pointer meant for AI tools (`llms.txt`). Ignored.
