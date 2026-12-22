Topic 1.5 is a design objective: given technical and business requirements, select the network automation approach, an infrastructure as code (IaC) framework, a low code/no code platform or a custom application. The exam describes an organization (team skills, number and type of devices, change-control rules, deadlines, budget, integrations) and asks which approach, or which combination, fits best, or which requirement rules an approach out. There is rarely a "best tool" in absolute terms: the right answer is the one that satisfies every stated constraint. CCNA Automation basics on IaC principles and controller-level versus device-level management are assumed.

<!-- section: three-approaches | objectives: 1.5.1 -->
## The three approaches

| Approach | What it is | Cisco-relevant examples | Who builds and runs it |
| --- | --- | --- | --- |
| Infrastructure as code framework | The desired configuration is written as text files (YAML, HCL), stored in Git, reviewed, tested and applied by a tool, usually from a CI/CD pipeline | Ansible with the `cisco.ios`, `cisco.dnac`, `cisco.meraki` collections; Terraform with the `CiscoDevNet/iosxe` or `CiscoDevNet/catalystcenter` providers | Network engineers with automation skills, working like a software team |
| Low code/no code | A graphical designer: drag and drop activities, prebuilt adapters, forms; little or no code | Cisco Agentic Workflows ("Workflows" in its documentation): a cloud-hosted low-code/no-code designer in Cisco Cloud Control and the Meraki dashboard | Operators and engineers who are not developers |
| Custom application | Code written for the need, typically Python with `requests`, `ncclient` and Cisco SDKs, sometimes with its own API or user interface | A Python service that reads a source of truth, calls Catalyst Center and Meraki APIs and posts results to Webex | Developers; the team owns the code, its tests and its lifecycle |

**IaC frameworks.** Terraform describes itself as "an infrastructure as code tool that lets you build, change, and version cloud and on-prem resources"; its configuration files "are declarative, meaning that they describe the end state of your infrastructure", it shows a plan before applying, and it "keeps track of your real infrastructure in a state file". Ansible is agentless, uses YAML playbooks in which "you declare the desired state", and "when the system is in the state your playbook describes, Ansible does not change anything". Both make every change a reviewable commit and a repeatable run.

**Low code/no code.** Cisco documents Workflows as "a cloud-hosted low-code/no-code network automation tool" with a drag-and-drop editor; "you do not need to be a programmer to get started", although Python or YAML help for complex automations. It offers adapters for Cisco platforms (Catalyst Center, Catalyst SD-WAN, ISE, Meraki) and third-party systems (ServiceNow, NetBox, Jira, Infoblox, AWS), native integrations with Ansible and Terraform, generic HTTP request and SSH activities, JSON import and export, and GitHub integration for change tracking. Access is included with an active license for any Cisco network management console.

**Custom applications.** Full freedom: any logic, any API, any data store, your own user interface or API. The price is the software lifecycle: design, tests, dependency updates, security reviews, packaging, documentation and on-call support stay with your team.

> **Exam trap.** "Low code" does not mean "no governance": a low-code platform still needs access control, approvals and change records. And an IaC framework is not chosen because it is free: it is chosen when versioning, review, repeatability and drift control are required, and when the team can maintain the code.

<!-- section: comparison | objectives: 1.5.1 -->
## Comparing the approaches

| Criterion | IaC framework | Low code/no code | Custom application |
| --- | --- | --- | --- |
| Skills needed | YAML/HCL, Git, the tool's model, CI/CD | Platform knowledge; little or no coding | Software development (Python, APIs, testing, packaging) |
| Time to first result | Medium: repository, inventory and pipeline to set up | Short for supported use cases | Longest |
| Flexibility | High within the modules or providers; extensible | Limited to adapters and activities; generic HTTP as an escape hatch | Unlimited |
| Scale (many devices, many sites) | Designed for it: inventories, variables, loops, parallel runs | Good for repeatable workflows; less suited to managing full configurations of large fleets | As good as the code you write |
| Change control and audit | Git history, merge requests, pipeline logs, plan or check output | Run history and version history inside the platform | Whatever you build (Git for the code, logs for the runs) |
| Testing before production | Linting, check or plan mode, CML simulation, pre- and post-validation stages | Platform test runs; harder to unit test | Unit, integration and simulation tests you write |
| Drift detection and desired state | Native: rerun, `terraform plan`, Ansible check mode | Not the primary purpose | Must be built |
| Maintenance burden | Module and provider versions, playbook upkeep | Mostly on the vendor; workflows to maintain | Highest: all code and dependencies are yours |
| Lock-in | Open formats, tool-specific syntax | Tied to the platform | Tied to your own code base |

Declarative tools (Terraform resources, Ansible resource modules with a `state`) describe the end state and let the tool compute the change; imperative scripts describe the steps. Declarative definitions are easier to review, rerun and check for drift; imperative steps are needed for ordered procedures (upgrades, migrations) and complex decisions.

<!-- section: requirements-to-approach | objectives: 1.5.1 -->
## From requirements to an approach

| Requirement in the scenario | Approach |
| --- | --- |
| Every configuration change must be peer reviewed, versioned, tested in a simulation and deployed by a pipeline | IaC framework in Git with CI/CD |
| Configuration of hundreds of IOS XE switches must be kept identical to a standard, and drift must be reported | IaC framework (declarative desired state, rerun or plan to detect drift) |
| Show exactly what will change, and keep a record of what is deployed, before approving | IaC framework; Terraform's plan and state fit "what will change" and "what is deployed" |
| NOC operators without programming skills must automate a recurring ticket-driven task across Meraki and ServiceNow, within weeks | Low code/no code (prebuilt adapters, drag-and-drop) |
| A help-desk form must let staff change a switch port VLAN, with an approval step, without access to the CLI | Low code/no code workflow, or a small custom application if the platform cannot meet the integration |
| Logic that no module or adapter covers: correlate telemetry, a source of truth and a ticketing system, then decide and act | Custom application |
| A self-service portal or API for other teams, with business rules and its own data model | Custom application, which can call Ansible or Terraform underneath |
| Small team, tight budget, a few repetitive tasks on a controller (Catalyst Center, Meraki) | Low code/no code or the controller's own features before writing code |
| Multivendor estate and an existing team of automation engineers | IaC framework with vendor collections or providers |

Combinations are normal and often the best answer: a low-code workflow can trigger an Ansible or Terraform run (Workflows integrates both), and a custom application can expose a simple interface while an IaC pipeline makes the actual change. Controller-level automation (Catalyst Center, Catalyst SD-WAN Manager, Meraki Dashboard) is preferred when a controller already manages the devices: the automation calls one API that applies intent to many devices, instead of talking to each device. Two tools must not write the same setting, or each run undoes the other: let the workflow change the desired state in Git and start the pipeline.

> **Exam tip.** Underline the constraint that eliminates options: "no developers on staff" removes custom applications; "every change through merge requests and a pipeline" points to IaC; "logic not covered by existing modules" or "a portal for other teams" points to a custom application; "within two weeks, using existing adapters" points to low code. If two approaches remain, the business constraint (skills, time, budget, support) decides.

<!-- section: business-factors | objectives: 1.5.1 -->
## Business factors behind the choice

| Business requirement | What it implies |
| --- | --- |
| Time to value | Prefer prebuilt capability (low code, controller features, existing collections or providers) over new code |
| Total cost of ownership | Count people and maintenance, not only licences: custom code has the highest upkeep; low-code access may already be included with existing licences |
| Team skills and hiring | Choose what the team can operate at 3 a.m.; training plans favour widely used tools |
| Compliance and audit (change records, separation of duties) | Git history, merge requests and pipeline logs, or platform approvals and run history. GitLab enforces required approvals only in Premium and Ultimate; in GitLab CE, protect the branch so that only named roles can merge |
| Risk reduction | Testable approaches (check or plan mode, CML, pre- and post-validation) and easy rollback (Git revert and redeploy) |
| Vendor support | Supported collections, providers, SDKs and platforms reduce the in-house burden |
| Scale and growth | Data-driven inventories and variables (IaC) or controller-level APIs |
| Hosting and data location | A cloud-hosted platform needs a path to the devices: an isolated network, or data that may not leave the company, rules it out |
| Portability | Open text formats in Git are easier to move than workflows stored in a platform |

A sensible progression for many teams is: use controller features and low code for quick wins, move repeatable configuration management to an IaC framework in Git, and write custom applications only where neither covers the need. Whatever the approach, keep credentials in a secret store, test before production, and record every change.

> **Exam trap.** The most powerful option is not automatically correct. A custom Python application for a team with no developers, or Terraform for a one-off task that a Workflows template already performs, fails the business requirements even if it is technically possible.

<!-- section: key-points -->
## Key points

- Three approaches: IaC framework (Ansible, Terraform: desired state in Git, reviewed and deployed by pipelines), low code/no code (graphical workflows such as Cisco Agentic Workflows in Cisco Cloud Control and the Meraki dashboard), custom applications (Python with Cisco SDKs and APIs).
- IaC wins on versioning, review, repeatability, testing and drift detection; it needs automation skills and pipeline setup.
- Low code wins on speed and accessibility for non-developers with prebuilt adapters; flexibility is limited to what the platform offers.
- Custom applications win on flexibility and integration; they carry the full software lifecycle cost.
- Declarative tools describe the end state; imperative code describes steps; ordered procedures and complex decisions may need code.
- Prefer controller-level APIs when a controller manages the devices; combine approaches when one alone does not meet every requirement.
- Decide on the eliminating constraint first (skills, governance, logic not covered, deadline), then on cost, risk and support.
