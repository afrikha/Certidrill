# Q-ccna-auto-4a — CCNA Automation questions, domain `deployment` (4.1.1, 4.2.1, 4.3.1–4.3.3, 4.4.1)

54 standalone questions in `content/ccna-auto/questions/deployment/`, prefix `ccnaauto-4a-`, English only, `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
|---|---|---|---|---|---|---|
| 4.1.1 | 14 | 10 | 3 | 1 | 0 | 4 / 7 / 3 |
| 4.2.1 | 14 | 10 | 2 | 2 | 0 | 4 / 7 / 3 |
| 4.3.1 | 4 | 3 | 1 | 0 | 0 | 1 / 2 / 1 |
| 4.3.2 | 4 | 3 | 1 | 0 | 0 | 1 / 2 / 1 |
| 4.3.3 | 4 | 4 | 0 | 0 | 0 | 2 / 2 / 0 |
| 4.4.1 | 14 | 9 | 2 | 1 | 2 | 4 / 7 / 3 |
| Total | 54 | 39 | 9 | 4 | 2 | 16 / 27 / 11 |

Exhibits (`text` blocks: measurements, telemetry figures, assistant answers, audit tables, demand tables, service catalog, `uname -r` output, `.gitlab-ci.yml` extracts, runner tags, pipeline rules, guide extract, link log, load tests) in 18 questions. Correct single positions: a 8, b 10, c 11, d 10. No NOTE sentence (all or nothing).

Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-4a-` gives `54 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-4a-` gives 0 problems, 0 warnings.

## Sources fetched (2026-12-08)

- www.cisco.com "What is Edge Computing – Distributed architecture - Cisco": definition (processing close to the source with local compute, storage, networking, security), benefits (latency, bandwidth and storage savings, less reliance on constant connectivity, reduced exposure in transit), challenges (power, cooling, space, configuration drift, limited on-site expertise, more locations to secure), inference shifting to the edge while training stays mostly in data centers.
- nvlpubs.nist.gov SP 800-145 "The NIST Definition of Cloud Computing" (PDF converted to text): five essential characteristics, resource pooling and location independence, private (exclusive to one organization comprising multiple consumers such as business units, on or off premises, possibly third-party operated), community, public (open use, on provider premises), hybrid (distinct infrastructures bound by technology enabling data and application portability, cloud bursting).
- www.cisco.com "What is Hybrid Cloud? - Cisco": two or more clouds centrally managed, cloud bursting, availability through provider zones, PaaS access, lower on-premises CapEx, consistent management as the main challenge.
- www.cisco.com "What is Cloud Computing? - Cloud Computing Definition - Cisco": private on site or hosted by a provider, public provider-owned and pay as you go.
- docs.docker.com "What is a container?": containers share the host kernel, no OS to boot, VMs boot their own kernel and are isolated by the hypervisor boundary, containers often run inside VMs, Docker Desktop runs Linux containers in a managed Linux VM on macOS and Windows.
- www.cisco.com IOS XRv 9000 installation guide appendix: hypervisor definition, Type 1 (native, bare metal) supported, Type 2 (VMware Fusion, VMware Player, VirtualBox) not supported, ESXi and KVM, VM moved between servers without moving hardware.
- www.cisco.com UCS Director Bare Metal Agent overview (6.9): PXE installation of operating systems on bare metal servers, DHCP, HTTP and TFTP services, servers must reach the DHCP network.
- www.cisco.com "What is CI/CD? - Continuous Integration and Continuous Delivery - Cisco": CI definition, CD as interim step with preproduction functional and performance tests, deployment to production as the last stage.
- www.cisco.com PDF "Introduction to Continuous Development (CICD) with GitLab" (Cisco Learning and Certifications, 2023): `.gitlab-ci.yml`, stages and jobs, `when` values (`on_success` default, `on_failure`, `manual`), artifacts vs cache, masked and protected CI/CD variables for secrets, runner tags (all job tags must be on the runner, extra runner tags allowed).

## Doubts and choices

- **Continuous delivery vs deployment.** Questions use the usual distinction (delivery: release to production is a human decision; deployment: automatic). The Cisco CI/CD page does not mention a manual gate, and a DevNet search snippet of the "Network Automation Delivery Model" guide says continuous deployment pushes to production "usually with a manual trigger"; that page returned 404 on fetch and is not used. `ccnaauto-4a-cd-continuous-deployment`, `ccnaauto-4a-cd-manual-job` and `ccnaauto-4a-cd-delivery-multi` depend on the usual distinction.
- **GitLab detail level.** Four 4.4.1 questions rely on GitLab CI keywords (`when: manual`, `when: on_failure`, `tags`, CI/CD variables), sourced from the Cisco GitLab PDF only (docs.gitlab.com is not an accepted host). The reviewer may judge them deeper than the exam's "describe components" wording.
- **Community cloud** appears only as a distractor item in the two 4.2.1 drag-and-drop questions (NIST model, not in the exam topic list).
- **Bare metal sources.** No Cisco page defining "bare metal" as a deployment type was found; the definition rests on the UCS Director and IOS XRv pages ("Type 1 (native, bare metal)", OS installed on bare metal servers). `ccnaauto-4a-bm-pxe-provisioning` names Cisco UCS Director Bare Metal Agent; UCS Director's current support status was not checked.
- **Invented illustration values**: latency and processing times, camera bitrates, telemetry sizes, demand figures, link log, load-test results, audit table, `uname -r` release `6.8.0-45-generic`, password value in the secrets exhibit (an obviously fake example).
- `yamllint inventory/` in the `on_failure` exhibit and `docker run --rm alpine uname -r` were not executed here; both are standard invocations.
