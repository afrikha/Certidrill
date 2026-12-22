An automation change is only as safe as the network it was tested on. Cisco Modeling Labs (CML) runs real Cisco network operating system images as virtual nodes, so a playbook, a Terraform plan or a RESTCONF script can be tried against routers that behave like production before production sees it. Topic 2.4 asks you to **construct** such a simulation to test an automation solution: describe the topology as a file, give the nodes a starting configuration, connect the lab to the automation tools, start it, test, and tear it down, by hand or from a pipeline. This chapter is written for CML 2.11 (released November 2026) and its Python client `virl2_client` 2.11.

<!-- section: cml-building-blocks | objectives: 2.4.1 -->
## CML building blocks

| Element | What it is |
| --- | --- |
| Controller | The CML server: web UI (Workbench), REST API, licensing, and (in a cluster) compute hosts that run the nodes |
| Lab | A topology: nodes, interfaces, links, annotations; can be exported and imported as a YAML file |
| Node definition | The type of a node (`cat8000v`, `iosv`, `iosvl2`, `alpine`, `external_connector`, `unmanaged_switch`…): resources, interfaces, how to provision a day-0 configuration |
| Image definition | The disk image a node definition boots; reference platforms are the Cisco images shipped with CML (IOL, IOSv, Catalyst 8000V, Catalyst 9000v, IOS XRv 9000, NX-OS 9000, Catalyst SD-WAN, Catalyst 9800-CL, Linux hosts…) |
| Interface and link | Interfaces belong to nodes (loopback or physical, identified by slot); a link joins two interfaces |
| External connector | Node that connects the lab to the outside: **NAT** (default, bridge `virbr0`) or **System Bridge** (`bridge0`, the CML server's own network) |
| Unmanaged switch | Simple layer 2 switch node, to connect several nodes to one segment (for example to one external connector) |

Lab and node states matter when you automate: a lab is `DEFINED_ON_CORE` (defined, never started or wiped), `STARTED` or `STOPPED`; a node goes through `DEFINED_ON_CORE`, `STARTED` and `BOOTED` (CML detected the end of the boot) and back to `STOPPED`; CML 2.11 adds `STARTING` while a node's image is still loading. **Stop** keeps the node's disk: the next start resumes the saved state. **Wipe** erases it: the next start boots from the image again and applies the day-0 configuration again, with new MAC addresses. **Extract Config** copies the running configuration of a started node into the lab, as its new day-0 configuration. On the node itself, save the running configuration before a stop. A lab must be stopped and wiped before it can be deleted.

Licensing limits shape test topologies. CML-Free 2.11 runs at most 5 network devices (routers, switches, firewalls, APs) **and** 5 auxiliary nodes (Linux hosts, desktops, lab helpers) at once; external connectors and unmanaged switches do not count. The paid offerings are sized by their licence.

> **Exam trap.** CML provides the network under test; it does not test anything. Validation still comes from pyATS, Ansible check mode, RESTCONF reads or a Terraform plan run against the lab.

<!-- section: topology-file | objectives: 2.4.1 -->
## Describing the lab as a YAML topology

A lab exported from CML (Workbench download, `Lab.download()` in Python, `cml save` in cmlutils) is a YAML file with three top-level keys: `lab`, `nodes` and `links`. Keeping it in Git next to the automation code makes the test network itself versioned and reviewable. CML 2.11 writes topology schema version `0.3.2` and converts older files on import.

```yaml
lab:
  title: ci-ospf-change
  description: Two IOS XE routers for the OSPF pipeline
  notes: ''
  version: 0.3.2
links:
  - id: l0
    n1: n0
    n2: n1
    i1: i2
    i2: i2
    label: R1-GigabitEthernet2<->R2-GigabitEthernet2
nodes:
  - id: n0
    label: R1
    node_definition: cat8000v
    x: 0
    y: 0
    tags:
      - core
    configuration: |-
      hostname R1
      interface GigabitEthernet2
       ip address 10.0.12.1 255.255.255.252
       no shutdown
    interfaces:
      - id: i0
        label: Loopback0
        type: loopback
      - id: i1
        label: GigabitEthernet1
        slot: 0
        type: physical
      - id: i2
        label: GigabitEthernet2
        slot: 1
        type: physical
  - id: n1
    label: R2
    node_definition: cat8000v
    x: 200
    y: 0
    tags:
      - core
    configuration: |-
      hostname R2
      interface GigabitEthernet2
       ip address 10.0.12.2 255.255.255.252
       no shutdown
    interfaces:
      - id: i0
        label: Loopback0
        type: loopback
      - id: i1
        label: GigabitEthernet1
        slot: 0
        type: physical
      - id: i2
        label: GigabitEthernet2
        slot: 1
        type: physical
```

How to read it:

| Key | Meaning |
| --- | --- |
| `nodes[].id` (`n0`) | Identifier inside the file, used by links; `label` (`R1`) is the name shown and used by tools |
| `node_definition` | Node type; must exist on the controller (`cat8000v` is the Catalyst 8000V reference platform) |
| `configuration` | Day-0 configuration, provisioned the **first time** the node starts (or after a wipe) |
| `interfaces[].id` (`i2`), `slot`, `label` | Interface identifier inside the node, its position and its name; on `cat8000v`, slot 0 is `GigabitEthernet1` |
| `links[]` | `n1`/`i1` and `n2`/`i2` give the two endpoints as node and interface identifiers |
| `tags` | Free labels, used for grouping and staged start (node staging, the Terraform `staging` attribute) |

Here link `l0` joins interface `i2` of `n0` and interface `i2` of `n1`: `GigabitEthernet2` of R1 to `GigabitEthernet2` of R2. Interface identifiers are local to each node, so `i2` appears on both ends.

The day-0 configuration should contain the **baseline** that the automation expects to find (hostname, addressing, management access, credentials for the test), not the change under test: the pipeline applies the change, exactly as it will in production. When a node already has a configuration, the Workbench's Bootstrap Lab action does not overwrite it; it only fills empty or default configurations of clean or wiped nodes with hostname, interfaces and default users.

> **Exam tip.** Interface identifiers (`i0`, `i1`) and node identifiers (`n0`, `n1`) are file-local keys; labels are names. A link that references `i3` on a node that only declares `i0` to `i2` is a broken topology.

<!-- section: connecting-the-lab | objectives: 2.4.1 -->
## Connecting the lab to the automation tools

Ansible, Terraform, RESTCONF clients and pyATS must reach the lab nodes. CML offers several paths:

| Option | How it works | Use when |
| --- | --- | --- |
| External connector, **NAT** | Nodes get a DHCP address from `192.168.255.0/24` (gateway `.1`, pool `.2`–`.254` by default) and reach outside networks through the CML server; outbound only | Nodes must download something or call an external service; not for reaching nodes from outside |
| External connector, **System Bridge** | Nodes are on the same layer 2 segment as the CML server's main interface (`bridge0`) | The runner must reach the nodes' management addresses (SSH, NETCONF, RESTCONF); the segment needs addressing (DHCP or static) |
| PATty | Maps TCP/UDP ports of the CML server (range 2000–7999) to node consoles or node ports, for example `2201` to R1's SSH port 22 (tag `pat:2201:22`). A node port needs a **NAT** external connector, not a bridged one; consoles do not. Disabled by default | Bridging is not possible (security policy, virtual switch restrictions) |
| Console through the controller | CML 2.11 runs CLI commands on a node's serial console server-side (`POST /labs/{lab_id}/nodes/{node_id}/cli`, `Node.run_cli_command()` in Python), without IP reachability | Checks and simple configuration on isolated labs |

With System Bridge, connect several nodes to one external connector through an unmanaged switch, and keep layer 2 devices from leaking spanning tree into the real network: CML's documentation warns that bridged IOSv-L2 ports can trigger err-disable or spanning-tree events upstream.

> **Exam trap.** NAT mode does not let the pipeline runner connect **to** the nodes: it translates traffic initiated by the nodes. A stem in which Ansible on the runner cannot reach the lab routers over SSH points to a bridged connector (or PATty), not to NAT.

<!-- section: driving-cml | objectives: 2.4.1 -->
## Driving CML with code

Everything the Workbench does goes through the CML REST API, documented on the controller (Tools > API Documentation). Authentication returns a token (default lifetime 24 hours); CML 2.11 adds long-lived **API tokens** (personal access tokens) for scripts and pipelines, with an expiry and the same permissions as the user who created them. Three tools wrap the API.

**Python, `virl2_client`** (`pip3 install virl2_client`; the client must be compatible with the controller: client 2.11 supports the last three minor versions, 2.9 to 2.11):

```python
import os
from virl2_client import ClientLibrary

client = ClientLibrary(
    os.environ["VIRL2_URL"],
    os.environ["VIRL2_USER"],
    os.environ["VIRL2_PASS"],
    ssl_verify=os.environ["CA_BUNDLE"],
)
lab = client.import_lab_from_path("cml/topology.yaml", title=f"ci-{os.environ['CI_PIPELINE_ID']}")
lab.start()
r1 = lab.get_node_by_label("R1")
print(r1.run_cli_command("show ip interface brief"))
```

`import_lab_from_path()` uploads the topology and returns a `Lab`; `start()` starts every node and, by default, waits until the lab has converged (all nodes booted); `wait_until_lab_converged()` does the same wait explicitly and raises `RuntimeError` on timeout. `run_cli_command()` needs a CML 2.11 controller; the older `Lab.get_pyats_testbed()` and pyATS helpers still exist but are deprecated. A teardown script runs in another process, so it first finds the lab again from its ID: `client.join_existing_lab(lab_id)`. Teardown is `lab.stop()`, `lab.wipe()`, `lab.remove()`, in that order. `ClientLibrary()` can also read `VIRL2_URL`, `VIRL2_USER`, `VIRL2_PASS` and `CA_BUNDLE` from the environment by itself. Pass `ssl_verify` a CA bundle rather than `False`.

**Command line, cmlutils** (`pip install cmlutils`, command `cml`, credentials in `VIRL_HOST`, `VIRL_USERNAME`, `VIRL_PASSWORD` or a `.virlrc` file):

```bash
cml up -f cml/topology.yaml --provision
cml generate pyats -o testbed.yaml
cml generate ansible -o inventory.yml
cml down
cml rm --force --no-confirm
```

`cml up` imports and starts the lab (`--provision` blocks until all nodes are reachable); `cml generate` writes a pyATS testbed or an Ansible inventory from the running lab (nodes need a known management address; Ansible groups come from `ansible_group=<name>` node tags); `cml rm --force --no-confirm` stops, wipes and removes it without prompting.

**Terraform, provider `CiscoDevNet/cml2`** (credentials from `CML2_ADDRESS`, `CML2_USERNAME` and `CML2_PASSWORD`, or `CML2_TOKEN`):

```text
terraform {
  required_providers {
    cml2 = {
      source = "CiscoDevNet/cml2"
    }
  }
}

provider "cml2" {}

resource "cml2_lifecycle" "test_lab" {
  topology = file("${path.module}/topology.yaml")
  state    = "STARTED"
  wait     = true
}
```

`cml2_lifecycle` imports the topology, starts it (`state` is `DEFINED_ON_CORE`, `STARTED` or `STOPPED`), waits until every node has booted (`wait = true`) and exposes the IP addresses of nodes with external connectivity in its `nodes` attribute. The provider also has `cml2_lab`, `cml2_node` and `cml2_link` resources to build a topology element by element.

| Requirement | Tool |
| --- | --- |
| Python test harness that builds the lab and runs show commands without IP reachability | `virl2_client`, `run_cli_command()` |
| Shell-only pipeline job that starts a committed topology and generates a pyATS testbed | cmlutils: `cml up`, `cml generate pyats` |
| Lab lifecycle declared as code next to other Terraform resources, with node IPs as outputs | `cml2_lifecycle` |

<!-- section: cml-in-a-pipeline | objectives: 2.4.1 -->
## A CML test stage in a pipeline

In the pipeline of chapter 22, the lab test belongs to **prevalidation**: the change is applied to a disposable copy of the network, validated, and only then allowed to reach the deploy stage.

```yaml
lab-test:
  stage: prevalidation
  needs: [build]
  timeout: 1h
  script:
    - python3 ci/lab_up.py
    - ansible-playbook site.yml -i inventory/lab.yml
    - pyats run job tests/ospf_job.py --testbed-file testbed/lab.yaml
  after_script:
    - python3 ci/lab_down.py
  artifacts:
    when: always
    paths:
      - reports/
```

Design choices the exam expects you to recognise:

- **One lab per pipeline.** The title includes `CI_PIPELINE_ID`, so concurrent pipelines do not share or delete each other's lab; or serialise lab jobs with `resource_group` when licences or capacity allow only one lab.
- **Same code, other inventory.** The job runs the same playbook and the same pyATS job as production, with a lab inventory and testbed (generated or committed).
- **Teardown even on failure.** `after_script` runs when `script` fails, so the lab is stopped, wiped and removed; by default a failed teardown does not change the job result (`AFTER_SCRIPT_IGNORE_ERRORS`), and `after_script` does not run when the job reaches its timeout, so watch for orphaned labs.
- **Boot time is part of the job.** Virtual IOS XE nodes take minutes to boot: set the job `timeout` accordingly and wait for convergence before testing.
- **Credentials as CI/CD variables.** CML URL, user and password (or API token) are masked variables, ideally protected.
- **Versions pinned.** The `virl2_client` version in the image matches the controller version.

> **Exam trap.** Testing against a lab that does not resemble production proves little. Use the same platform family and software train (Catalyst 8000V for IOS XE routers), the same addressing plan and the same baseline configuration; a test on IOSv validates IOS, not IOS XE behaviour or YANG models.

<!-- section: key-points -->
## Key points

- CML runs real images as nodes; labs are nodes, interfaces and links; external connectors (NAT default, System Bridge) and unmanaged switches connect them.
- Topology YAML: `lab` (title, version `0.3.2` in CML 2.11), `nodes` (`id`, `label`, `node_definition`, `configuration`, `interfaces` with `id`/`slot`/`label`/`type`, `tags`), `links` (`n1`/`i1`, `n2`/`i2`).
- Day-0 configuration applies on first start or after a wipe; stop keeps state, wipe erases it; stop and wipe before delete.
- Reaching nodes: System Bridge or PATty for inbound access, NAT for outbound only, `run_cli_command()` (CML 2.11) through the console.
- `virl2_client`: `import_lab_from_path`, `start` (waits by default), `get_node_by_label`, `run_cli_command`, `stop`/`wipe`/`remove`; client compatible with the last three controller minor versions.
- cmlutils: `cml up -f`, `cml generate pyats|ansible`, `cml down`, `cml rm`. Terraform: `CiscoDevNet/cml2`, `cml2_lifecycle` with `topology`, `state`, `wait`.
- In CI: lab test in prevalidation, one lab per pipeline, teardown in `after_script`, long timeout, masked credentials, CML-Free limit of 5 network plus 5 auxiliary nodes.
