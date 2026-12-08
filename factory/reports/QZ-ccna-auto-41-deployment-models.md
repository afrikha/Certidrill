# QZ-ccna-auto-41-deployment-models — report

File: `content/ccna-auto/quizzes/41-deployment-models.yaml`. It has 10 questions (`ccnaauto-qz-41-01` to `-10`), English only, all `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 41-deployment-models` gives 0 problem(s) and 0 warning(s). I ran it before and after the reread.

## Plan

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.3.3 | 1 | single | cgroups limit container resources; namespaces only isolate |
| 2 | 4.2.1 | 1 | single | Several organizations with shared compliance needs share one cloud, so NIST community cloud |
| 3 | 4.3.1 | 2 | single | CML on a Windows laptop runs in VMware Workstation, a type 2 hypervisor; ESXi is type 1 |
| 4 | 4.9.1 | 2 | single | Split DNS: one name, internal and external answers |
| 5 | 4.3.2 | 2 | single | Run the container worker nodes on bare metal to remove the hypervisor overhead |
| 6 | 4.1.1 | 3 | dragdrop | Place six workloads at the edge or in the central cloud (latency, bandwidth, privacy vs storage, cross-site analytics, central management) |
| 7 | 4.2.1 | 3 | dragdrop | Public cloud IaaS: customer vs provider responsibilities (NIST IaaS definition) |
| 8 | 4.9.1 | 3 | multi | Three-tier firewall policy review: DB rule from the wrong tier, SSH from anywhere; stateful return traffic, port 80 redirect and TLS termination as traps |
| 9 | 4.9.1 | 3 | single | Round-robin DNS keeps returning a dead server; LB health probes fix it; a lower TTL does not |
| 10 | 4.3.3 | 3 | multi | Which workloads run on a vulnerable kernel: containers use the kernel of their host or VM, never the kernel of their image |

Every objective is covered: 4.1.1 once, 4.2.1 twice, 4.3.1 once, 4.3.2 once, 4.3.3 twice, 4.9.1 three times. Positions 6–10 use dragdrop, multi and single. I read the 54 mock-exam questions of these objectives (`questions/deployment/ccnaauto-4a-*`, `ccnaauto-4c-*`) and avoided their decisions. Community cloud, split DNS, cgroups, round-robin DNS without health checks, IaaS responsibilities and the type 2 hypervisor as the right answer appear in none of them.

## Sources fetched (2026-12-08)

- NIST SP 800-145 (PDF text extracted): definitions of IaaS (the consumer controls the OS, storage and applications, and possibly host firewalls) and of the private, community, public and hybrid models.
- Docker docs "Docker Engine security": namespaces isolate, cgroups "implement resource accounting and limiting". Docker docs "What is a container?": "every container on a machine shares that machine's kernel"; a VM boots its own kernel.
- developer.cisco.com "System Requirements - Cisco Modeling Labs v2.11": Windows with VMware Workstation/Player, Mac with Fusion, ESXi 7.0 or later, bare metal fully supported only on listed servers.
- RFC 9499 (DNS Terminology): split DNS / split-horizon, TTL as the caching interval.
- Cisco IOS SLB configuration guide: probes, failed real servers removed from the active list, weighted round robin and least connections.
- Cisco IOS XE 17 zone-based firewall guide: with inspect, no policy is needed for return traffic. Cisco "What Is a Firewall?" page.
- Cisco "What is Edge Computing" page: latency, data volume and cost, privacy in transit; storage, complex analysis and training stay central; centralized management.
- Cisco "What is Hybrid Cloud?" page (read for the multicloud question, which I dropped; see below).

## Doubts

- **Q3:** the CML page does not use the words "type 2". The classification of VMware Workstation as a type 2 hypervisor (runs on a host OS) comes from the chapter's definition, not from a Cisco page. The chapter only names VirtualBox as an example. The CML page version is v2.11; I did not check whether a later CML release exists.
- **Q5:** no fetched page says in so many words that running containers on bare metal removes the hypervisor overhead. The Docker page shows that containers need only a host kernel and that cloud servers are usually VMs running containers. The overhead figure (15 %) is part of the scenario.
- **Q6:** I left out "keeps working when the WAN is down". The Cisco edge page does not say it explicitly, though the chapter does.
- **Q9:** the exhibit uses `dig +noall +answer` and `curl --resolve … -w "%{http_code}"`. A timed-out request prints `000`. That is standard curl behaviour, but I did not fetch the curl documentation, because curl.se is not an accepted host.
- **Q10:** the advisory and kernel versions are fictional (an internal advisory). They are deliberately different from the 6.8.0-45 of the mock question `ccnaauto-4a-ct-uname-kernel`.

## Chapter / mock exam notes (not edited)

- **Hybrid cloud and multicloud.** The chapter says "Multicloud (several public providers) is not hybrid (private plus public)". NIST SP 800-145 defines hybrid as a composition of two or more distinct cloud infrastructures (private, community *or public*) bound together for data and application portability. Under that definition, two public clouds bound together can be hybrid. Cisco's hybrid cloud page also lists "on-premises private, hosted private, or public" clouds as possible parts of a hybrid, and it treats multicloud as part of hybrid IT. I suggest the chapter say: "usually private plus public; several unconnected public providers is multicloud". For that reason I did not write a multicloud question.
- **Community cloud.** The chapter states that the exam topic lists only private, public, hybrid and edge. Q2 tests community cloud because the chapter teaches it as a NIST model. If the owner prefers to stay strictly within the four topic models, Q2 can be replaced.
- I found no errors in the mock-exam questions I read.
