# QZ-ssca-14-private-cloud-kubernetes-ebpf: end-of-chapter quiz

Quiz `content/ssca/quizzes/14-private-cloud-kubernetes-ebpf.yaml`: 10 questions (1.5.1 = 5, 1.6.1 = 5); 6 single, 3 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts ssca 14-private-cloud-kubernetes-ebpf`: 0 problems, 0 warnings. The right answer is the longest option in 2 of the 6 single questions.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- NIST SP 800-145 (PDF text).
- kubernetes.io concepts: network policies, Pod Security Standards and admission, Secrets and good practices, RBAC good practices, components.
- docs.cilium.io stable: enforcement modes, layer 3, layer 7, deny policies, identity, Hubble, WireGuard.
- tetragon.io: overview, events, tracing policies, selectors, hook points, enforcement, and the enforcement guide.
- techdocs.broadcom.com, vSphere 8.0 security: standard switches, forged transmits, MAC address changes, promiscuous mode, lockdown mode.
- One guessed address of tetragon.io and one of techdocs.broadcom.com returned 404. No access was refused.

## Doubts

- Question 9: the output follows the compact format of the Tetragon guide, without its icons and with other names, reduced to the useful lines. It isn't a capture. The guide shows the same events (`connect`, then `exit … SIGKILL`; exit code 0 for a normal end).
- Question 8: the pages are those of version 8.0; the settings are given in the exhibit, so no default value matters.
- Question 3: the answer rests on the Kubernetes sentence that anyone authorized to create a pod in a namespace can read any Secret of that namespace. The explanation of option a (a pod receives the Secret in clear) is the usual behavior, not a quoted sentence.
- No question uses the keyword of the Tetragon monitoring mode or the default values of the virtual switch, which the pipeline notes exclude.

## Not repeated from the mock exam

The `ssca-1b-` questions on 1.5.1 and 1.6.1 were read first. Close subjects with another decision: `ssca-1b-cilium-fqdn-without-dns-rule` (missing DNS section in a Cilium rule; here, question 6 is about the two directions of standard policies), `ssca-1b-k8s-netpol-selectors` (reading selectors), `ssca-1b-tetragon-write-completed` (add Override; here, question 9 asks what the events prove), `ssca-1b-ebpf-tool-match` (choice of the tool; here, question 7 is about functions of Cilium only).

## Chapter to complete / correct

- Chapter 14: no error found in the parts used.
- Chapter 14, section "Kubernetes network policies and their limits", list "Rules to know": add that the replies of an allowed connection are allowed implicitly (question 6, option b). Source: https://kubernetes.io/docs/concepts/services-networking/network-policies/
- Chapter 14, section "Securing the hypervisor layer", sentence "With **Reject**, the host drops the forged frames.": add that the host compares the source address of the frame with the effective MAC address of the adapter, which separates forged transmits from MAC address changes (question 8). Source: https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/securing-vsphere-networking/securing-vsphere-standard-switches/forged-transmissions.html
