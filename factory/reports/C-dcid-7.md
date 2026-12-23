# C-dcid-7: course chapters 35, 41, 42, 43 (2026-12-23)

English only. Check: `npx tsx factory/check-cert.ts dcid 35-storage-deployment-options 41-intersight-rest-api 42-model-driven-programmability 43-ansible-python-terraform` → 0 problem.

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| 35-storage-deployment-options | 3.4.1 | 2128 |
| 41-intersight-rest-api | 4.1.1, 4.1.2 | 2080 |
| 42-model-driven-programmability | 4.1.3 | 2032 |
| 43-ansible-python-terraform | 4.1.4, 4.1.5, 4.1.6 | 2006 |

## Sources read today

`www.cisco.com` pages, by WebFetch, each alone in its message. WebFetch returns extracts: check the wording before quoting.
- NVMe over Fabrics paper (c11-743772); UCS and MDS paper (November 2021); RoCE storage over VXLAN; FlexPod M7 IMM design; Intersight data sheet.
- NX-OS 10.6(x) Programmability Guide: contents, NX-API CLI, NX-API REST, YANG, NETCONF, RESTCONF, gNMI, telemetry. The end of the NX-API CLI page and the second half of the telemetry page were not read.

Other sites: Intersight Help Center and API documentation (Playwright, they need JavaScript); NVM Express (NVMe/TCP questions and answers); RFC 8040; docs.ansible.com (network modules, strategies, error handling, check mode, resource modules, `nxos_vlans`, `cisco.intersight`); developer.hashicorp.com (state, locking, backend, plan, apply, sensitive data, import); Terraform Registry (versions) and the README files of `terraform-provider-nxos` and `intersight-python`.

Taken from earlier reports or chapters, not reopened: the one-day default gRPC certificate, the gNMI commit-confirmed extension and `cli_show` behavior (DCNAUTO chapters 14 and 37).

## Settled

- **SCSI and NVMe on one Fibre Channel fabric** (Review / FIX notes): the UCS and MDS paper says that UCS, MDS 9000 and Nexus 9000 "support NVMe and SCSI simultaneously over Fibre Channel or FCoE fabrics", with new devices added in phases on the same SAN. Conditions: 32G-capable MDS, NX-OS 8.1(1), UCS fourth generation, release 4.0(2). Questions may use it, if the stem gives the conditions.

## Doubts (no question should depend on these)

1. **Workloads during a loss of Intersight**: no official page found, only a forum answer. Chapter 41 says nothing about traffic.
2. **License for the Intersight API, Ansible and Terraform**: the FAQ asks for Essentials for the API; the license page lists "REST APIs" among functions without extra license, and "Automation (Ansible, Terraform)" under Advantage; the data sheet puts Ansible and Terraform in Essentials. No license in the chapter.
3. **Nexus and MDS in Intersight**: two ways to claim them, directly or through Intersight Assist. The Network view exists only with Assist. What the direct claim shows was not checked.
4. **NX-API default state, and encoding of chunked output**: the guide contradicts itself. The chapter only says `feature nxapi`.
5. **PUT in NX-API REST**: the guide names the N9K-92348GC-X for the DME configuration replace. No question on the platform.
6. **Order of operations in a gNMI `Set`**: Cisco's page and the specification differ (C-dcnauto-2). Not in the chapter.
7. **OpenConfig activation**: the text of the guide says `feature openconfig`, its example shows `feature netconf`. The chapter follows the text.
8. **Latency of the NVMe transports**: Cisco's 2020 paper gives a figure and test results; not used. The chapter quotes NVM Express ("can have", "depending on the workload").
9. **RESTCONF, several changes in one request**: the chapter says "at most what one request contains". I found no explicit statement of atomicity.
10. Figures of the examples (2 s per request, 40 kB per path, 3 minutes per switch, port loads) are invented. A question that reuses one must state it.

## For the neighbouring chapters

- 31: chapter 35 says that iSCSI paths often cross the same leaf-spine fabric, and refers to 31 for the paths.
- 46: chapter 41 only names the workflow designer.
- 47: chapter 41 sends whole-fabric deployment to Nexus Dashboard.

## Access

No page refused access, and none addressed an instruction to an AI. Two guessed addresses on GitHub and one page of the Intersight API documentation (error handling) gave no content. No git command, no sub-agent, nothing downloaded into the repository.
