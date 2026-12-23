This chapter follows one line: build systems that start secure (2.2), check that a given asset still is (2.3), and evaluate the controls of a whole environment to find gaps and recommend improvements (2.4). Items show a build file, a scan extract or a coverage table, then ask what is wrong, what is missing or what to do first. Which hardening guide to use, and which patch or service to handle, is the subject of the next chapter.

<!-- section: golden-image | objectives: 2.2.1 -->
## Why harden the image instead of the server

A machine image is a static unit with an operating system, its settings and installed software, used to create new machines quickly. A **hardened** ("golden") image already contains the approved baseline: patches, minimal packages, secure settings, logging and the security agent.

| Benefit | What it changes |
| --- | --- |
| Same start for every machine | No forgotten step, no difference between two administrators |
| No unprotected period | The server is patched and configured **before** it reaches the production network |
| Faster recovery | After an incident, rebuild from a known good image instead of cleaning |
| Easier detection of drift | Compare each difference with the approved changes. Host name and agent identity are expected differences; an approved patch missing from the image means that the image must be updated |
| Evidence for audits | One tested, versioned, approved artifact |

The image is one implementation of the **baseline configuration** of NIST SP 800-53 (CM-2): documented, formally reviewed, under change control, updated when components change, with previous versions kept for rollback.

What an image does **not** do: it does not patch machines that are already running, even when they restart (replace them in batches or patch them in place), does not replace network controls or monitoring, and does not stay secure alone. An image that was perfect in March contains nine months of known vulnerabilities in December.

> **Exam trap.** One mistake in a golden image is copied to every machine. That is why the image is tested, signed and protected like source code, with few people allowed to publish it.

<!-- section: image-pipeline | objectives: 2.2.1 -->
## Build, test, approve, publish, retire

1. **Start from a trusted source**, checked and minimal. It is better not to install a component than to remove it later: uninstall programs often leave parts behind.
2. **Patch** in an isolated build network. SP 800-123 keeps new servers there until patching and configuration are finished.
3. **Harden** from a recognized benchmark: remove what is not needed, set accounts and authentication, set permissions, enable logs. Document each deviation and its reason.
4. **Install** the agents and tools every machine needs.
5. **Clean**: no password, private key, SSH host key, token, command history or unique identifier in the image. On Windows, Sysprep must run **before** the capture; running it after the deployment isn't a supported repair.
6. **Test**: configuration check, vulnerability scan, then a functional test. A failed check stops the pipeline.
7. **Sign, version and publish** to a restricted registry or catalog.
8. **Deploy** only approved versions, **monitor**, rebuild on a schedule and after a critical fix, **retire** old versions.

An extract of a HashiCorp Packer template:

```text
build {
  sources = ["source.amazon-ebs.web"]

  provisioner "shell" {
    scripts = [
      "scripts/01-update-packages.sh",
      "scripts/02-remove-unneeded.sh",
      "scripts/03-apply-baseline.sh",
      "scripts/04-install-agent.sh",
      "scripts/05-write-db-password.sh"
    ]
  }
}
```

Three findings for a reviewer:

- **Script 05 puts a secret in the image.** Everyone who can read or start the image gets it, and changing the password requires a rebuild. Inject secrets when the machine starts, from a secret manager.
- **Nothing tests the result.** Add a compliance check and a scan after script 04. The shell provisioner accepts exit code 0 by default, so a check that returns another code fails the build, and a script that always ends with `exit 0` never stops it.
- **The order is right:** patch, reduce, harden, install. Provisioner blocks run in the order written, and the scripts of one block in the order listed.

Machine-specific values such as host name, certificates and agent identity also belong to the first start. An agent cloned with its identity makes fifty servers look like one in the console.

<!-- section: image-decisions | objectives: 2.2.1 -->
## Rebuild or change in place?

| Situation | Recommendation |
| --- | --- |
| Critical fix, stateless web servers behind a load balancer | Fix the image, test, replace the servers progressively |
| Critical fix, one database server with local state | Patch in place after a test, **and** update the image |
| An administrator fixed a setting by hand on one server | Put the change in the image source, or it disappears at the next deployment |
| Servers still launch from a version with a known flaw | Withdraw that version, update the deployment templates, then replace what runs. In AWS, a template can still launch an image that is only marked as deprecated |
| Container has a vulnerable library | Rebuild the image and redeploy; do not patch inside the running container |

Containers push the idea further. SP 800-190 recommends immutable operation, a non-privileged user, no SSH service in the container, base layers from trusted sources, secrets outside the image, signature checks before execution and quality gates that stop non-compliant images. It also warns about tags: `latest` is only a label and guarantees nothing. Deploy a precise version.

> **Exam tip.** If the same finding returns after each deployment, the correction was made on the machines and not in the image or template.

<!-- section: posture-process | objectives: 2.3.1 -->
## Evaluate the posture of one asset

The security posture of an asset is its real state of protection today, compared with what is expected of it. The order matters:

| Step | Output |
| --- | --- |
| 1. Identify the asset | Owner, role, data, exposure, dependencies, criticality |
| 2. Choose the reference | Baseline for its role, policy, legal requirements, approved exceptions |
| 3. Collect the current state | Versions, settings, open ports, accounts, agent status, logs received |
| 4. Compare | List of deviations and vulnerabilities |
| 5. Validate | False positives removed, checks that did not run identified |
| 6. Rate the risk | Severity **with** exposure, exploitation, criticality and existing, tested controls; the level given by the scanner is only a start |
| 7. Report and treat | Action, owner, date, or a documented exception |
| 8. Repeat | Continuous or periodic check, and after each important change |

Without step 1, a missing patch on a test machine and on an exposed payment server look the same. Without step 2, there is nothing to compare with.

SP 800-53A uses three assessment methods. **Examine** documents, settings and logs. **Interview** the people who operate the control. **Test** the mechanism to compare actual and expected behavior. A policy that says "logs are sent to the SIEM" is examined; generating an event and finding it in the SIEM is a test, and stronger evidence.

| Technique | Sees | Misses |
| --- | --- | --- |
| Scan without credentials | Open ports, exposed services, some versions, from the point of view of the network | Local settings, missing patches with no network trace. False positive if the vendor backported a fix without changing the version in the banner |
| Scan with credentials | Installed packages, patches, local configuration | Whether the asset can be reached from outside |
| Agent | Continuous state, also when the laptop is away | Devices that can't run it: printers, IoT, appliances |
| Passive discovery (traffic capture) | Active devices and their exchanges, with no packet sent to fragile equipment | Devices that stay silent during the capture |
| Configuration compliance check | Differences from a baseline | Vulnerabilities in custom code and business logic; a vulnerability scan has the same limit, so test a custom application separately |

> **Exam trap.** Compliant does not mean secure, and "0 vulnerabilities" may mean that the scan had no credentials. Check how the result was obtained before you report it.

<!-- section: posture-results | objectives: 2.3.1 -->
## Read a compliance result

Checklist tools based on XCCDF, the NIST-specified format, return more than pass or fail. The following worksheet uses its result values:

```text
Asset: web-pay-01 (internet-facing, payment role)   Profile: Linux server baseline v4
Rule                                      Result
Remote root login disabled                fail
Audit service enabled                     pass
Kernel package up to date                 error
Disk encryption enabled                   notchecked
Desktop packages removed                  notapplicable
Score shown on the dashboard: 91%
```

- `fail`: the rule is not satisfied. Correct it or approve an exception.
- `error`: the engine could not finish, for example because of insufficient privileges. The status is **uncertain**.
- `notchecked`: the engine did not evaluate the rule. Verify it another way.
- `notapplicable`: the rule does not concern this system.

What it proves: one real deviation, on an exposed asset. What it does not prove: that the kernel is patched or the disk encrypted. In the XCCDF scoring models, `error` counts as a rule that did not pass, so it lowers the score, while `notchecked` and `notapplicable` are left out: 91% says nothing about the encryption. Next: run the check again with the right privileges, verify encryption by hand, and correct remote root access first because the server is exposed and critical.

Posture can also decide access. Cisco Identity Services Engine moves an endpoint from *unknown* to *compliant* or *noncompliant* after its posture check, and a compliant endpoint that fails a periodic reassessment becomes noncompliant. The authorization policy can then give each state different access: full, or limited to remediation servers.

<!-- section: control-gaps | objectives: 2.4.1 -->
## Diagnose gaps in the controls of an environment

For each control, ask four questions in order. The first "no" names the gap.

| Question | Type of gap | Example |
| --- | --- | --- |
| Is there a control for this risk? | Missing | No check on data leaving through personal cloud storage |
| Does it cover all the assets? | Coverage | The agent is on 82% of servers |
| Is it configured to do its work? | Configuration | The intrusion prevention rule is in alert-only mode by mistake |
| Does it work, and does someone act on it? | Operation | The alert was raised for six nights and nobody read it |

Also check the balance between **prevent, detect, respond and recover**. An environment with strong prevention and no detection does not know when prevention fails.

CSF 2.0 gives a method for a whole organization: define the scope, gather information, describe the **Current Profile** and the **Target Profile**, analyze the gaps, build a prioritized action plan, then implement and update. In SP 800-53A, a finding is *satisfied* or *other than satisfied*, and the second also covers the case where the assessor lacked information.

```text
Scenario tested: stolen VPN password used to reach the file servers
Control                     Expected              Observed
VPN multifactor             All users             All, except 14 supplier accounts
Segmentation                Suppliers to 1 app    Supplier pool reaches all server VLANs
Endpoint agent, servers     100%                 82%; the 2 file servers have none
SIEM, VPN logs              Real time             Received
SIEM, file server logs      Real time             No event for 41 days
Backup restore test         Every 6 months        Last test 19 months ago
```

Reading it line by line gives six findings; reading it as a **path** shows the real problem. A supplier password, without a second factor, reaches the file servers, where no agent and no log would show the theft. VPN logs would record a successful login that looks normal. When several paths share one point, a change at that point can be worth more than a change at the entry of one path.

Priority: multifactor for the 14 accounts (fast, stops the entry), restrict the supplier pool to its application, restore the file server logs, then install the agents. The restore test limits the damage of ransomware and is planned next. Check also that multifactor has no way around it: a legacy mail protocol such as IMAP that accepts the password alone must be blocked.

> **Exam trap.** Buying a tool is seldom the best answer to a coverage, configuration or operation gap. Extending and repairing what exists usually comes first.

<!-- section: recommend | objectives: 2.4.1 -->
## Recommend the improvement

| Gap | Recommendation | Weak answer |
| --- | --- | --- |
| Legacy device can't be patched | Compensating controls: isolate it, allow only needed flows, monitor it, plan its replacement | Accept with no date |
| Flat network, one infected host reaches everything | Segmentation, starting with critical assets | A second firewall at the internet edge |
| A control exists but nobody receives its alerts | Send them to the SIEM, name an owner, write the procedure | Replace the product |
| Agent missing on a third of servers | Compare inventory with agent list each day, put the agent in the image | One installation campaign with no follow-up |
| One control fails and the data is exposed | Independent layers: identity, network, host, data | Two products of the same type at the same point |
| Shared administrator account | Individual accounts, least privilege, multifactor, logging | A longer shared password |

A **compensating control** replaces a control that can't be applied and must give equivalent or comparable protection. It answers the same risk, is documented, and is reviewed: awareness training does not compensate for a missing patch on an exposed server.

A good recommendation names the risk reduced, the scope, an owner, a date and the test that will prove the result. Remediation that takes time goes into a plan of action and milestones (POA&M, SP 800-53 CA-5), updated from new assessments. Retest after the correction: a closed ticket is not evidence.

> **Exam tip.** Between two correct improvements, choose the one that breaks the attack path earliest on the most critical asset with the resources given in the stem.

<!-- section: key-points -->
## Key points

- A hardened image is a tested, versioned baseline: machines start patched and identical, and recovery is faster.
- Order: trusted source, isolated patching, hardening, agents, cleaning, tests, signature, controlled publication, retirement.
- No secret or unique identity in an image. Fix the image source, not only the machine.
- Posture: identify the asset, choose the reference, collect, compare, validate, rate, treat, repeat.
- `error` and `notchecked` are unknown, not good. A scan without credentials sees less.
- Gap types: missing, coverage, configuration, operation. Read controls as an attack path.
- Current Profile, Target Profile, gap analysis, prioritized plan.
- Compensating controls give comparable protection for the same risk; then test and document.
