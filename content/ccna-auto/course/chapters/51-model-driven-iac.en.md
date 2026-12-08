Automating a network used to mean sending CLI commands over SSH and parsing the text that came back. Model-driven programmability replaces that text with structured data described by YANG models and carried by NETCONF, RESTCONF or gNMI. On top of it, you choose where to automate (each device, or a controller that manages many devices), and how to keep the intended network in files: infrastructure as code. The exam asks you to describe the value of each idea, compare controller-level and device-level management, and recognize the principles of infrastructure as code (IaC) in a situation.

<!-- section: model-driven-value | objectives: 5.1.1 -->
## Why model-driven programmability

With the CLI, a script sends `show ip interface brief`, receives text formatted for a human, and extracts values with regular expressions. That breaks when the output changes between releases or platforms, and configuration is applied line by line with no rollback.

A **data model** describes the configuration and the operational state of a device as a tree of typed nodes: containers, lists with keys, leaves with a type (string, integer, enumeration, IP address) and constraints. YANG (RFC 7950) is the modeling language. The device exposes the model through a programmatic interface, and every request and response follows it.

| Aspect | CLI and screen scraping | Model-driven programmability |
| --- | --- | --- |
| Data | Text formatted for people | Structured data (XML, JSON, protobuf) that follows a YANG model |
| Parsing | Regular expressions, per platform and release | The encoding is parsed by a standard library (`json`, XML parser) |
| Validation | The device rejects a line after it is sent | The request is checked against the model: types, ranges, mandatory leaves |
| Transactions | Line by line; a failure halfway leaves a partial change | A change is applied as a whole or not at all (NETCONF commit, RESTCONF request) |
| Errors | Text messages such as `% Invalid input` | Structured error replies and HTTP status codes |
| State collection | Poll with `show` commands or SNMP | Same models for configuration and state; model-driven telemetry streams data |
| Portability | Commands differ per vendor and OS | Standard models (IETF, OpenConfig) are shared across vendors |

The value for infrastructure automation comes down to five words the exam likes: **structured**, **validated**, **transactional**, **consistent** across devices, and **scalable**, because tools and libraries can be written once against the model instead of against each CLI.

> **Exam trap.** Model-driven programmability does not mean "a GUI" or "a controller". A Python script that sends a RESTCONF request to a single switch is model-driven; a script that parses `show` output over SSH is not, even if it runs from a controller.

<!-- section: models-protocols | objectives: 5.1.1 -->
## Models, protocols and encodings

Three families of YANG models appear on Cisco devices:

| Model family | Written by | Example | When to use it |
| --- | --- | --- | --- |
| IETF (standard) | IETF working groups | `ietf-interfaces`, `ietf-ip` | Common features, multivendor scripts |
| OpenConfig | Group of network operators | `openconfig-interfaces` | Operator-driven, vendor-neutral automation and telemetry |
| Native (vendor) | Cisco | `Cisco-IOS-XE-native` | Every feature of the platform, including those no standard model covers |

Standard models cover fewer features; native models cover the whole platform but are specific to it. A script can mix them on the same device.

The models are carried by a protocol:

| Protocol | Transport and port | Encoding | Operations |
| --- | --- | --- | --- |
| NETCONF (RFC 6241) | SSH, port 830 by default | XML | RPCs: `get`, `get-config`, `edit-config`, `lock`, `unlock`, `commit` |
| RESTCONF (RFC 8040) | HTTPS (443) | JSON or XML: `application/yang-data+json`, `application/yang-data+xml` | HTTP methods: GET, POST, PUT, PATCH, DELETE |
| gNMI | gRPC over HTTP/2 | Protobuf or JSON | Get, Set, Subscribe (streaming telemetry) |

On Cisco IOS XE, NETCONF is enabled with `netconf-yang`, and RESTCONF with `restconf` plus the HTTPS server; both authenticate users through AAA, and RADIUS or TACACS+ users need privilege level 15:

```text
R1(config)# netconf-yang
R1(config)# restconf
R1(config)# ip http secure-server
```

Read with RESTCONF, the data comes back as JSON whose keys are the model's node names:

```bash
curl -k -u netops:example-password \
  -H "Accept: application/yang-data+json" \
  https://198.51.100.10/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1
```

```json
{
  "ietf-interfaces:interface": [
    {
      "name": "GigabitEthernet1",
      "description": "Uplink to core",
      "type": "iana-if-type:ethernetCsmacd",
      "enabled": true
    }
  ]
}
```

**Datastores.** NETCONF works on named configuration datastores: `running` (the active configuration), `candidate` (a scratch copy that is checked, then committed to running in one step) and `startup`. On IOS XE the candidate datastore is optional: `netconf-yang feature candidate-datastore` enables it, and then configuration over NETCONF goes through the candidate and a `commit`. Locking the datastore before editing prevents two clients from changing it at the same time.

**Model-driven telemetry.** Instead of being polled, the device pushes the values of YANG paths to a collector, periodically or when they change.

> **Exam tip.** Associate NETCONF with SSH, port 830, XML and RPC operations; RESTCONF with HTTPS, JSON or XML and HTTP methods; gNMI with gRPC and streaming telemetry. All three carry YANG-modeled data.

<!-- section: controller-vs-device | objectives: 5.2.1 -->
## Controller-level versus device-level management

**Device-level management** talks to each device on its own: CLI over SSH, SNMP, or the device's NETCONF and RESTCONF interfaces. The automation tool must know every device's address, credentials, platform and model, and it must apply the change to each device and handle partial failures itself.

**Controller-level management** talks to a controller that manages many devices. The controller keeps an inventory and a network-wide view, translates a policy or intent into device configuration, and pushes it through its southbound interfaces (CLI, NETCONF, SNMP, its own agents). Scripts use the controller's **northbound** REST API, one API for the whole network.

| Criterion | Device-level | Controller-level |
| --- | --- | --- |
| What the script calls | Each device's interface (SSH, NETCONF, RESTCONF, SNMP) | One northbound REST API |
| Abstraction | Device configuration (interfaces, VLANs, routes) | Network intent and policy (sites, templates, segments, SSIDs) |
| Scale | One connection per device; the script loops over the inventory | One call can change many devices |
| Visibility | Per device | Network-wide inventory, topology, health, assurance |
| Consistency | The script must enforce it | The controller applies the same policy everywhere |
| Granularity | Any feature the device supports | Only what the controller exposes |
| Dependencies | None beyond the device | Controller availability, licensing, supported device list |

Cisco controllers and their APIs:

| Controller | Domain | Northbound API |
| --- | --- | --- |
| Cisco Catalyst Center (formerly DNA Center) | Campus and branch: Catalyst switches, routers, wireless | Intent API under `/dna/intent/api/v1/`, token from `/dna/system/api/v1/auth/token`, sent in `X-Auth-Token` |
| Cisco APIC | Data center fabric (ACI) | REST API under `/api/`, login with `aaaLogin` |
| Cisco Meraki dashboard | Cloud-managed devices | Dashboard API `https://api.meraki.com/api/v1`, API key as a bearer token |
| Cisco Catalyst SD-WAN Manager (formerly vManage) | SD-WAN edge routers | REST API |

| Requirement | Better choice |
| --- | --- |
| Change the QoS policy on 400 branch switches already managed by Catalyst Center | Controller-level |
| Read one native YANG leaf that the controller does not expose | Device-level |
| Small lab with three routers and no controller | Device-level |
| Network-wide health and inventory report for a fabric | Controller-level (APIC or Catalyst Center) |

> **Exam trap.** A controller centralizes management and policy; it does not forward user traffic. And controller-level management is not automatically "model-driven": the exam compares where the automation talks (one controller or each device), not which encoding it uses.

<!-- section: iac-principles | objectives: 5.5.1 -->
## Principles of infrastructure as code

Infrastructure as code manages network and compute infrastructure through machine-readable definition files kept in version control, applied by tools rather than typed by hand. The principles the exam names:

| Principle | Meaning | Benefit |
| --- | --- | --- |
| Declarative definition | The file describes the desired end state, not the steps | The tool works out the steps; the file is easy to read and review |
| Idempotency | Applying the same definition twice gives the same result; the second run changes nothing | Safe to rerun; a run is also a compliance check |
| Version control as source of truth | Definitions live in Git; every change is a commit | History, authorship, diff, rollback to an earlier commit |
| Repeatability and consistency | The same files build the same infrastructure in lab, staging and production | No snowflake devices, fewer configuration errors |
| Testing and review | Changes go through pull requests, peer review and automated tests in a pipeline | Errors are caught before production |
| Drift detection | The tool compares the declared state with the real state | Manual changes made outside the process are found and reverted |
| Self-documentation | The files are the documentation of the current design | Documentation never falls out of date |

**Declarative versus imperative.** An imperative (procedural) approach lists commands in order: "create VLAN 20, name it, add it to the trunk". A declarative approach states the result: "VLAN 20 named USERS exists and is allowed on the uplink". Terraform and Cisco NSO are declarative; Ansible playbooks are procedural lists of tasks, but most modules are idempotent and declare a state (`state: present`).

```yaml
# intent/vlans.yml: declared state, stored in Git
vlans:
  - id: 10
    name: SERVERS
  - id: 20
    name: USERS
uplink_allowed_vlans: [10, 20]
```

**Mutable versus immutable infrastructure.** Mutable infrastructure is changed in place (a configuration change on a running router). Immutable infrastructure is replaced, not modified: a new server or container is built from the definition and the old one is removed. Network devices are mostly managed as mutable infrastructure; servers and containers often as immutable.

**Push versus pull.** In a push model a central tool connects to the targets and applies the change (Ansible over SSH, NSO, a controller). In a pull model an agent on each target periodically fetches its definition and applies it.

> **Exam trap.** Writing a script is not IaC by itself. If the definitions are not in version control and the tool is not idempotent, rerunning it can duplicate changes and nobody can tell what the intended state is. Conversely, IaC does not require a controller: Ansible or Terraform files in Git that target devices directly are IaC.

<!-- section: iac-workflow | objectives: 5.5.1 -->
## An infrastructure-as-code change, end to end

1. The engineer creates a branch and edits the definition file (for example, adds VLAN 30 to `intent/vlans.yml`).
2. The engineer commits and opens a pull request; a colleague reviews the diff.
3. A CI/CD pipeline checks the syntax, then applies the change to a test network and runs tests.
4. After approval, the branch is merged; the pipeline applies the change to production, through a controller API or directly to each device.
5. The pipeline runs post-change checks. If something fails, the previous commit is applied again.
6. Later, a scheduled run compares the declared state with the network and reports or fixes drift.

| Situation | Principle at work |
| --- | --- |
| A run on an unchanged network reports zero changes | Idempotency |
| An engineer reverts last week's change by reapplying the previous commit | Version control as source of truth |
| A VLAN added by hand on one switch is reported by the nightly run | Drift detection |
| The staging and production fabrics are built from the same files with different variables | Repeatability |
| Every change needs an approved pull request | Review and testing |

> **Exam tip.** When a stem lists benefits such as "consistent", "repeatable", "versioned", "auditable" or "easy rollback" for configuration kept in Git and applied by a tool, the answer is infrastructure as code. When it lists "structured data", "YANG", "validation against a schema" or "transactions", the answer is model-driven programmability.

<!-- section: key-points -->
## Key points

- Model-driven programmability: YANG models define configuration and state as typed trees; data is structured, validated, transactional and consistent, unlike CLI screen scraping.
- Model families: IETF and OpenConfig (vendor-neutral, fewer features), native `Cisco-IOS-XE-native` (every feature, platform-specific).
- NETCONF: SSH, port 830, XML, RPCs, datastores `running`, `candidate`, `startup`. RESTCONF: HTTPS, `application/yang-data+json` or `+xml`, HTTP methods. gNMI: gRPC, streaming telemetry.
- IOS XE: `netconf-yang`; `restconf` with `ip http secure-server`; AAA authentication, privilege 15.
- Device-level: each device's interface, any feature, no dependency, the script handles scale. Controller-level: one northbound API (Catalyst Center, APIC, Meraki dashboard, SD-WAN Manager), network-wide policy and visibility, limited to what the controller exposes.
- IaC: declarative definitions in version control, idempotent tools, review and tests in a pipeline, repeatable environments, drift detection, rollback by reapplying a commit.
- Declarative (Terraform, NSO) states the end result; imperative lists the steps; Ansible tasks run in order but its modules are mostly idempotent.
