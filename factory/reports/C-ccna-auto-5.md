# C-ccna-auto-5 — report (2026-12-08)

Chapters written, English only (`content/ccna-auto/course/chapters/`):

- `51-model-driven-iac.en.md` — 5.1.1, 5.2.1, 5.5.1 (2,223 words by `wc`, code and tables included)
- `52-network-testing-cicd.en.md` — 5.3.1, 5.4.1 (1,937)
- `53-automation-tools-ansible.en.md` — 5.6.1, 5.8.1 (2,068)
- `54-python-bash-workflows.en.md` — 5.7.1, 5.9.1 (2,004)

Checks: `npx tsx factory/check-cert.ts ccna-auto 51-model-driven-iac 52-network-testing-cicd 53-automation-tools-ansible 54-python-bash-workflows` → 0 problems for these chapters; `npm run -s content:validate -- --cert ccna-auto --course --chapters ...` → 0 problem(s). Chapter 51 is slightly over 2,200 by `wc` because of its tables; its prose is well under.

## Sources read (2026-12-08)

- cisco.com tech note "Use Catalyst Center APIs with Python" (token POST `/dna/system/api/v1/auth/token`, `Token`, `X-Auth-Token`, `/dna/intent/api/v1/network-device`); search snippets of developer.cisco.com Catalyst Center authentication pages (token valid 60 minutes, 401 on expiry).
- documentation.meraki.com "How to Use the Cisco Meraki Dashboard API" (base URL, `Authorization: Bearer`, organizations then networks, ten calls per second per organization); developer.cisco.com Meraki rate-limit page via search snippet (429 + `Retry-After`).
- Cisco APIC REST API Configuration Guide 4.2(x) and later, "Using the REST API" (aaaLogin, mo vs class URLs, .json/.xml suffix, 600-s default session timeout, aaaRefresh).
- IOS XE 17.17 Programmability guide, RESTCONF and NETCONF chapters (via search snippets: media types, AAA privilege 15, port 830, `netconf-yang feature candidate-datastore`).
- pyATS docs on pubhub.devnetcloud.com: Getting Started (install extras, testbed YAML, `loader.load`, AEtest, `pyats run job ... --testbed-file ... --html-logs`), Genie cookbook (`parse`, `learn`, hostname must match prompt), `genie parse` / `genie learn` / `genie diff` CLI pages.
- CML: cisco.com CML training page (simulation, digital twin, API), search snippets (CML-Free limits), `virl2_client` PyPI description and source on GitHub (`ClientLibrary(url, username, password, ssl_verify=...)`, `create_lab`, `create_node(label, node_definition, x, y)`, `connect_two_nodes`, `start`); Terraform registry for `CiscoDevNet/cml2`, `CiscoDevNet/aci`, `CiscoDevNet/iosxe`, `CiscoDevNet/catalystcenter`, `cisco-open/meraki`.
- nso-docs.cisco.com "NSO at a Glance" and search snippets (CDB, NEDs, YANG service models, FASTMAP, atomic transactions, dry run, rollback, northbound APIs).
- developer.hashicorp.com Terraform "State" (`terraform.tfstate`, `.backup`, refresh, remote state).
- docs.ansible.com `ansible.builtin` modules: service, user, group, apt, dnf, package, template, systemd_service (states, defaults, `append`, hashed `password`, `remove`).
- man7.org `useradd(8)` and `usermod(8)` (`-m`, `-s`, `-G`, `-a`, `-L`).

## Facts from memory (not confirmed on a fetched page)

- RFC numbers and protocol basics: YANG RFC 7950, NETCONF RFC 6241, RESTCONF RFC 8040 status codes (PUT 201/204, POST 201, PATCH 204), gNMI over gRPC; IETF/OpenConfig/native model families.
- Catalyst Center response fields `hostname`, `managementIpAddress`, `softwareVersion`, `reachabilityStatus` and the `family` query parameter; task polling at `/dna/intent/api/v1/task/{taskId}`.
- Meraki device fields (`model`, `serial`, `lanIp`), SDK method names (`getOrganizations`, `getOrganizationNetworks`, `getNetworkDevices`), and `PUT /devices/{serial}/switch/ports/{portId}`.
- ACI class-query response shape (`imdata`, `fvTenant.attributes.name`), `descr` attribute, cookie kept by `requests.Session`.
- Terraform commands (`init`, `validate`, `plan`, `apply`, `destroy`), `aci_tenant` resource arguments, provider block arguments.
- NSO CLI action names `check-sync`, `sync-from`, `commit dry-run` (the fetched page describes the functions, not these names).
- GitLab CI keywords (`stages`, `rules`/`when: manual`, `after_script` runs after a failed `script`), `ansible-lint`, `yamllint`, `ansible-playbook --syntax-check`, `--check --diff`, `--limit`.
- Bash builtins and options (`set -euo pipefail`, `$EUID`, tests, `cd -`, `tar -czf`, `find -mtime -delete`, `systemctl enable --now`).

## Doubts

- **developer.cisco.com is not readable by the fetch tools** (404 for every docs page, Catalyst Center, Meraki, pyATS, CML): facts from it come from search snippets, and from pubhub.devnetcloud.com (pyATS) and nso-docs.cisco.com (NSO), two hosts that are **not** in `lib/vendors.ts`. No link to them was put in the chapters (the chapters contain no links). If question writers need references for pyATS/NSO, these hosts should be added or developer.cisco.com pages checked in a browser.
- **`pyats learn` / `pyats parse` / `pyats diff`**: the docs read show the `genie learn|parse|diff` commands; the chapter uses those names only. Many study materials use the `pyats ...` spelling; not verified, left out.
- **CML editions and node limits** (CML-Free 5 network nodes + 5 auxiliary nodes from 2.11; Personal 20, Personal Plus 40 from older collateral) left out of the chapter: they change between releases.
- **Ansible `user` module**: the current docs say "From Ansible 2.21, this option [`append`] is required when `groups` is specified". The chapter always pairs `groups` with `append: true`, which is right in every version.
- **Licensing row** in the tool comparison (Terraform "source-available", NSO "commercial"): from general knowledge, not from a fetched page.
- Chapter 52 shows a GitLab CI file; GitLab docs were not fetched (not an accepted reference host). The keywords used are standard.
