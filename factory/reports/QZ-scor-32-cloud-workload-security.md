# QZ-scor-32-cloud-workload-security — end-of-chapter quiz, SCOR chapter 32 (2026-12-15)

File: `content/scor/quizzes/32-cloud-workload-security.yaml`, 10 questions, English only.
Check: `npx tsx factory/check-quiz.ts scor 32-cloud-workload-security` → 0 problem(s), 0 warning(s) (run again after rereading).

## Layout

| Pos | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.6.1 | 1 | single | eBPF project for security observability and runtime enforcement (Tetragon) |
| 2 | 3.4.1 | 1 | single | Outbound restriction to a name: NSG vs Multicloud Defense egress FQDN filtering |
| 3 | 3.6.1 | 2 | single | Least privilege for a workload identity (RoleBinding to a read-only Role vs hardening, microsegmentation) |
| 4 | 3.4.1 | 2 | single | Secure Workload scope tree: where to create a policy so that it applies to descendant scopes (exhibit) |
| 5 | 3.4.1 | 2 | single | Data security with residency: MCD egress proxy + DLP inside the customer's accounts vs Secure Access tunnels |
| 6 | 3.6.1 | 3 | ordering | eBPF program path: compile to bytecode, bpf() load, verifier, JIT, attach (kernel-module and kernel-rebuild distractors) |
| 7 | 3.4.1 | 3 | dragdrop (reuse) | Requirement → ingress gateway / egress proxy (used twice) / Secure Workload; egress forwarding and security groups as traps |
| 8 | 3.4.1 | 3 | multi (2 of 5) | Secure Workload agentless enforcement (NSGs, Cisco firewall integration) vs agentless telemetry (ERSPAN, flow logs, ISE connector) |
| 9 | 3.6.1 | 3 | multi (2 of 5) | Who may load eBPF programs: unprivileged eBPF disabled + one privileged node sensor; verifier and hardening are not access control |
| 10 | 3.4.1 | 3 | multi (3 of 6) | Incident exhibit (SQL injection, lateral movement, exfiltration): WAF ingress, enforced Secure Workload allow list, egress FQDN allow list |

Mix: 5 single, 3 multi, 1 dragdrop, 1 ordering. 3.4.1 ×6, 3.6.1 ×4. Questions 6 and 7 were swapped after rereading so that the ordering question (moderate) comes before the dragdrop.

## Sources fetched (2026-12-15)

- Cisco Multicloud Defense White Paper (components, PaaS gateways in the customer's accounts, "Customers' traffic also stays within their cloud account boundaries", forwarding vs proxy mode, egress = outbound and east/west, centralized/distributed models).
- docs.manage.security.cisco.com: Multicloud Defense Egress Gateways (proxy mode default: transparent forward proxy, IPS, antimalware, DLP, full-path URL filtering; forwarding mode: no proxy/decryption, malicious IP blocking and FQDN filtering); Multicloud Defense Ingress Gateways (reverse proxy, full decryption, IPS, antimalware, WAF, URL filtering); The Multicloud Defense Gateway and Service VPCs or VNets.
- Cisco Secure Workload Platform Datasheet (agentless enforcement: security groups/NSGs, Cisco firewall integration on premises, F5/NetScaler; telemetry sources; process-based policies).
- Cisco Secure Workload Quick Start Guide for Release 3.7 ("Policies created once in a single scope can automatically be applied to all workloads in descendant scopes"; agents do not enforce until told).
- Cisco Secure Access Data Sheet (cloud-delivered SSE; IPsec tunnels forward traffic; DLP of internet traffic).
- ebpf.io What is eBPF (bytecode via LLVM, bpf system call, "passes through two steps before being attached to the requested hook": verification then JIT; root or CAP_BPF unless unprivileged eBPF is enabled; hardening) and eBPF Applications Landscape (Tetragon, Katran, bpftrace, Pixie descriptions).
- kubernetes.io Role Based Access Control Good Practices; man7.org capabilities(7) (CAP_BPF since 5.8; CAP_SYS_MODULE loads kernel modules).

## Doubts and choices

- Q2 and Q7/Q10 touch the same area as mock questions `scor-3b-mcd-egress-forwarding` and `scor-3b-mcd-proxy-required` (FQDN filtering without decryption, DLP needing proxy mode). The decisions differ (NSG vs gateway; mapping with reuse and east-west IPS; one control per attack stage), but a reviewer may judge the overlap too close.
- Q7: "intrusion prevention on east-west HTTPS needs proxy mode" is inferred from the two Cisco statements (forwarding mode does not proxy or decrypt / does not inspect contents; IPS is listed under proxy mode). No Cisco page says it in one sentence. The white paper says forwarding mode is typically used for east-west flows; the explanation says so.
- Q4: the quick start guide says a scope's policies "can" apply automatically to descendant scopes; the question relies on that inheritance only (no absolute/default policy detail). The scope tree is invented.
- Q5: Secure Access is the distractor because inspection happens in Cisco's cloud; no Cisco page was found describing network tunnels from Google Cloud VPCs specifically. The option only claims tunnels to Secure Access, which the data sheet documents generally.
- Q8: Secure Workload enforcement through "Cisco firewall integration" is from the datasheet; the exact firewall models and release requirements were not checked, so the option names no model.
- Q9 option d: CAP_SYS_MODULE is from capabilities(7); the chapter does not mention it, only the explanation does.
- The Cisco Secure Workload FAQ calls the product a "hybrid-cloud workload protection platform" (search summary); no Cisco page defining CWPP/CNAPP was found, so the chapter's CWPP/CNAPP sentence (sourced from Microsoft Learn, a path not accepted by lib/vendors.ts) is not tested.

## Chapter remarks (no change made)

- The white paper describes a third Multicloud Defense model, "combined" (some flows through a central hub, others through gateways in application VPCs); the chapter lists only centralized and distributed. FIX-course could add it.
- The white paper says forwarding mode is typically used for east-west flows and for egress filtering by IP, Layer 4, tags or FQDN; the chapter's gateway table lists IPS among egress engines without saying that IPS and DLP need proxy mode. A sentence would help learners on this frequent trap.
- The Secure Workload datasheet adds a policy decommissioning stage (hit counts, last-used data) and DPU-based telemetry/enforcement, absent from the chapter; no question depends on them.
