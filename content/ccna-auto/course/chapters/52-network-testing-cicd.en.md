Code that changes a network must be tested before it reaches production, like any other code. Cisco Modeling Labs (CML) gives you a virtual network to test against, pyATS gives you a framework to check what the network is doing before and after a change, and a CI/CD pipeline runs these checks automatically on every commit. The exam asks you to describe the role of each tool, recognize what a pyATS or CML snippet does, and name the components and benefits of a CI/CD pipeline for infrastructure.

<!-- section: simulation-test-roles | objectives: 5.3.1 -->
## Simulation and test tools: who does what

Two kinds of tools work together:

| Kind | Question it answers | Cisco tool |
| --- | --- | --- |
| Network simulation | Where can I try a change without touching production? | Cisco Modeling Labs (CML) |
| Network test framework | Is the network in the state I expect, before and after the change? | pyATS and its library (Genie) |

A simulation tool provides the **network under test**; a test framework provides the **tests**. pyATS can run against a CML lab or against production devices; CML can be used by hand, by scripts, or by a pipeline. Neither replaces the other.

| Requirement | Tool |
| --- | --- |
| Build a copy of the branch topology with virtual IOS XE routers to try a new routing design | CML |
| Check that every OSPF neighbor is still FULL after a maintenance window | pyATS |
| Turn the output of `show ip interface brief` into a Python dictionary | pyATS library (Genie parser) |
| Spin up a fresh lab for each pipeline run, then delete it | CML, driven by its API |
| Compare the routing state captured before and after a change | pyATS library (learn, then diff) |

> **Exam trap.** CML does not test anything by itself, and pyATS does not simulate devices. A stem that asks which tool "validates operational state" wants pyATS; one that asks which tool "provides virtual devices to try a configuration" wants CML.

<!-- section: cisco-modeling-labs | objectives: 5.3.1 -->
## Cisco Modeling Labs

Cisco Modeling Labs is Cisco's network simulation platform. It runs on premises, on a workstation or a server (bare metal or as a virtual machine), and runs real network operating system images as virtual machines or containers, so the configuration and the CLI behave as on hardware.

| Element | Role |
| --- | --- |
| Lab | A topology: nodes, interfaces and links, with optional startup configurations |
| Node | One virtual device created from a node definition and an image |
| Reference platforms | The images that come with CML, such as IOSv, IOS XE (Catalyst 8000V), IOS XR, NX-OS, Ubuntu and other Linux hosts |
| External connector | Bridges a lab to an outside network, for example to reach a pipeline runner or the Internet |
| Topology file | A lab exported or imported as a YAML file, so the lab itself can be kept in Git |
| Web UI and Breakout Tool | Build and run labs in a browser; the Breakout Tool opens node consoles in a local terminal emulator |
| REST API | Everything the UI does is available through the API; the UI itself uses it |

Uses of CML in automation:

- **Pre-change validation**: apply the new configuration or the playbook to a lab that mirrors production, then test.
- **Digital twin**: a lab that reproduces production closely enough to work out problems before deploying.
- **Disposable test networks**: a pipeline creates a lab from a topology file, starts it, runs tests and deletes it.
- **Developer sandbox**: develop scripts against virtual devices instead of shared lab hardware.

The Python client library `virl2_client` (installed with `pip3 install virl2_client`) wraps the REST API. The library version must be compatible with the controller version. A short script that creates and starts a lab:

```python
from virl2_client import ClientLibrary

client = ClientLibrary("https://cml.example.com", "developer", "example-password", ssl_verify=False)
lab = client.create_lab("ci-ospf-test")
r1 = lab.create_node("R1", "iosv", 50, 100)
r2 = lab.create_node("R2", "iosv", 250, 100)
lab.connect_two_nodes(r1, r2)
lab.start()
```

CML is also automated from other tools: there is a Terraform provider (`CiscoDevNet/cml2`) and an Ansible plugin for CML.

> **Exam tip.** CML answers "where do I test?". Keywords in a stem: virtual topology, images, nodes, lab, sandbox, digital twin, try before production.

<!-- section: pyats | objectives: 5.3.1 -->
## pyATS and the pyATS library

pyATS is Cisco's Python test framework for networks. It is free to use, runs on Linux and macOS, and is installed with pip (`pip install pyats[library]` installs the framework and its standard network automation library, Genie). Its parts:

| Component | Role |
| --- | --- |
| Testbed file | YAML file that describes the devices (OS, type, connections, credentials) and optionally the topology |
| Unicon | Connection library: logs in over SSH or Telnet, handles prompts, runs commands |
| pyATS library (Genie) | Parsers that turn `show` output into Python dictionaries, `learn` models of whole features (OSPF, BGP, interfaces), and `diff` |
| AEtest | Test script structure: `CommonSetup`, `Testcase` classes with `setup`, `test` and `cleanup` sections, `CommonCleanup` |
| Easypy | Runtime that runs test scripts as jobs, collects logs and builds the report and archive |

A testbed file:

```yaml
devices:
  R1:
    os: iosxe
    type: router
    credentials:
      default:
        username: netops
        password: example-password
    connections:
      cli:
        protocol: ssh
        ip: 192.0.2.11
```

The device name must match the hostname in the device prompt. Loading the testbed, connecting and parsing a command:

```python
from pyats.topology import loader

testbed = loader.load("testbed.yaml")
r1 = testbed.devices["R1"]
r1.connect()
version = r1.parse("show version")
ospf = r1.learn("ospf")
r1.disconnect()
```

`parse` returns a dictionary for one command; `learn` runs every command needed to build a structured model of a feature, the same structure on every supported OS. The command line does the same without writing code:

```bash
genie parse "show interfaces" --testbed-file testbed.yaml --devices R1
genie learn ospf interface --testbed-file testbed.yaml --output before/
genie learn ospf interface --testbed-file testbed.yaml --output after/
genie diff before/ after/
```

`genie diff` compares two snapshots and shows what changed, excluding by default the keys that change on their own (counters, timestamps, uptime). This "learn, change, learn, diff" sequence is the classic pre- and post-change check.

Test scripts are AEtest files; a job file runs them through Easypy:

```bash
pyats run job ospf_job.py --testbed-file testbed.yaml --html-logs
```

Each test section ends with a result such as passed, failed, errored, skipped or blocked, and the job produces a summary and an archive of the logs.

> **Exam trap.** pyATS is not a configuration management tool like Ansible, and it does not need an agent on the device: it logs in like an engineer and reads the output. Its library can also configure devices (`device.configure(...)`), but its role on the exam is testing and validation.

<!-- section: cicd-components | objectives: 5.4.1 -->
## Components of a CI/CD pipeline for infrastructure

Continuous integration (CI) merges every change into a shared repository often and checks it automatically. Continuous delivery (CD) keeps the result ready to deploy, with a manual approval for production; continuous deployment pushes every change that passes the pipeline to production without a manual step. For infrastructure, the "code" is the playbooks, Terraform files, templates, variables and test scripts.

| Component | Role in network automation | Examples |
| --- | --- | --- |
| Source control | Holds the definitions; every change is a commit, reviewed through a pull or merge request | Git, on GitHub or GitLab |
| Pipeline definition | File in the repository that lists the stages and jobs | `.gitlab-ci.yml`, `.github/workflows/*.yml`, `Jenkinsfile` |
| CI/CD server and runners | Watch the repository, start the pipeline on each push, run the jobs | GitLab CI/CD, GitHub Actions, Jenkins |
| Static checks (lint, validate) | Syntax and style of YAML, playbooks, Terraform | `yamllint`, `ansible-lint`, `ansible-playbook --syntax-check`, `terraform validate` |
| Test environment | A network where the change is applied first | CML lab, staging network |
| Automated tests | Check the state after the change | pyATS jobs, `genie diff`, Python `unittest` for scripts |
| Approval gate | A person approves the production stage (continuous delivery) | Manual job, protected environment |
| Deployment | Apply the change to production | `ansible-playbook`, `terraform apply`, controller API calls |
| Post-deployment verification and rollback | Check production, revert to the previous commit on failure | pyATS checks, reapply the last good commit |
| Artifacts and notifications | Keep logs, plans and reports; inform the team | Test reports, chat or e-mail messages |

Benefits for infrastructure automation:

- **Fewer outages**: errors are caught in the lab, not in production.
- **Consistency**: every change follows the same checks, whoever wrote it.
- **Speed**: small changes go out often instead of large risky maintenance windows.
- **Traceability**: each deployment is tied to a commit, a reviewer and test results.
- **Fast recovery**: rolling back means reapplying a known good commit.

> **Exam trap.** Continuous delivery stops before production and waits for an approval; continuous deployment has no manual step. Continuous integration alone does not deploy anything.

<!-- section: pipeline-example | objectives: 5.4.1, 5.3.1 -->
## Reading an infrastructure pipeline

A GitLab CI/CD pipeline for an Ansible repository:

```yaml
# .gitlab-ci.yml
stages:
  - validate
  - test
  - deploy

lint:
  stage: validate
  script:
    - yamllint .
    - ansible-lint playbooks/

lab-test:
  stage: test
  script:
    - python3 ci/create_cml_lab.py
    - ansible-playbook -i inventories/lab.yml playbooks/ospf.yml
    - pyats run job tests/ospf_job.py --testbed-file inventories/lab-testbed.yaml
  after_script:
    - python3 ci/delete_cml_lab.py

deploy-production:
  stage: deploy
  script:
    - ansible-playbook -i inventories/production.yml playbooks/ospf.yml
  rules:
    - if: $CI_COMMIT_BRANCH == "main"
      when: manual
```

How it runs:

1. A push to any branch starts the pipeline. Stages run in the listed order; a failed job stops the later stages.
2. `validate` checks YAML syntax and playbook best practices without touching any device.
3. `test` builds a CML lab, applies the playbook to it and runs the pyATS job against it; `after_script` deletes the lab even when a test fails.
4. `deploy-production` is added only for commits on `main`, and it waits for someone to start it (`when: manual`): this pipeline is continuous delivery. Without the manual step it would be continuous deployment.

Ansible can also preview a change in a pipeline: `ansible-playbook --check --diff` reports what would change without changing it, and `terraform plan` does the same for Terraform.

> **Exam tip.** In a pipeline question, map each stage to its purpose: lint or validate (syntax), test (simulated network plus pyATS), deploy (production), verify (post-checks). If a stem asks what catches a broken playbook "before any device is touched", the answer is the validate stage.

<!-- section: key-points -->
## Key points

- CML provides virtual networks (labs of nodes running real images, reference platforms, external connectors, YAML topology files, REST API, `virl2_client`, Terraform provider). It is where changes are tried.
- pyATS tests networks: testbed YAML, Unicon connections, Genie parsers (`parse`), feature models (`learn`), snapshot comparison (`diff`), AEtest scripts, Easypy jobs (`pyats run job ... --testbed-file ...`).
- Learn before, change, learn after, diff: the pre- and post-change validation pattern.
- CI integrates and tests every change; continuous delivery waits for approval before production; continuous deployment deploys automatically.
- Pipeline components: Git repository and reviews, pipeline file, CI server and runners, lint and validate, test lab, automated tests, approval gate, deployment, post-checks and rollback, artifacts.
- Benefits: fewer outages, consistency, speed, traceability, quick rollback.
