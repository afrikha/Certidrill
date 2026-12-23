# QZ-sdsi-111-distributed-ebpf-host-firewalls: end-of-chapter quiz

Quiz `content/sdsi/quizzes/111-distributed-ebpf-host-firewalls.yaml`: 10 questions (1.5.3 = 10); 7 single, 1 multi, 1 ordering, 1 dragdrop. `npx tsx factory/check-quiz.ts sdsi 111-distributed-ebpf-host-firewalls`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions.

## Sources (read 2026-12-23)

- With `curl`, searched for the points used: SP 800-41 Rev. 1, SP 800-94, SP 800-125B, SP 800-53 Rev. 5 (CM-8), eBPF.io, Cilium system requirements and threat model.
- With WebFetch, one page per message, extracts chosen by a tool: Manage Policy Lifecycle in Secure Workload (first 100,000 characters of 267,585), Enforce Policies with Agents.
- No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 6: the behavior without the manager is given in the exhibit and isn't that of a named product. The page "Enforce Policies with Agents" describes neither the loss of the controller nor new workloads; it is cited for the link between controller and agents only.
- Question 5: the comparison of the inventory with the list of agents is the chapter's design advice. SP 800-53 asks for a complete inventory of the components.
- Question 7: the Secure Workload page gives the order flow data, discovery, review and approval, analysis, enforcement. It doesn't name the application owners, and doesn't say to start with the least critical application: the stem gives the effect of an interruption for both applications.
- Question 8: "recent enough Linux kernel" is stated for one tool (Cilium). The question doesn't say that eBPF exists only on Linux. That switches don't see the traffic inside one computer is given in the target.
- Question 10: the traffic that stays inside the host and the rights of the external administrators are given in the stem and the exhibit. SP 800-125B says that a virtual machine can't alter a firewall that runs in the hypervisor kernel.
- The exhibits are written for the questions.

## Not repeated from the mock exam

The 13 `sdsi-1d-` stems on 1.5.3 were read first. Close subjects with another decision: question 9 and `sdsi-1d-source-server-controlled` (here, find the server without protection and move it); question 7 and `sdsi-1d-before-enforcing-900-servers` (the whole order); question 8 and `sdsi-1d-match-place-of-enforcement` (limits, not needs); question 10 and `sdsi-1d-rules-that-follow-the-vm` (administrators of the virtual machines and exploits).

## Chapter to complete / correct

No error found. Points tested that the chapter could add:

- Chapter 111, "**An answer about the manager.** When it is unreachable, do the points keep the last policy? New workloads may get none.": add that a quarantine decided in the manager doesn't arrive either, so another way to isolate a server is needed (question 6). No page found that describes it for a product.
- Chapter 111, row "Agent absent or stopped | No enforcement, sometimes no alert | Inventory compared with the list of agents": add that the manager alone can't show the missing servers (question 5). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
