DevSecOps builds security into the way software is designed, built, delivered and run, instead of checking it once before release. Topic 2.10 is titled "Determine DevSecOps recommendations (implications)", so two things are expected: choose the practice that answers a finding or a constraint, and foresee its consequences for developers, delivery speed, tools and risk. The pipeline itself is described in chapter 45; this chapter decides which security belongs in it.

<!-- section: principles | objectives: 2.10.1 -->
## What changes when security joins DevOps

DORA's research describes the central idea, **shifting left**: security concerns are addressed earlier in the software development lifecycle, by the people who write the code, with the help of the security team. OWASP speaks today of "shift-everywhere", because monitoring in production remains necessary.

| Before | With DevSecOps | Implication to foresee |
| --- | --- | --- |
| Security review at the end | Security takes part from the design phase, with threat modeling | Security staff must be available early; a few experts can't attend every project, so train security champions |
| Manual tests before release | Automated tests at each commit or merge | Pipeline time, tool cost, and false positives to handle |
| Security team finds and developers wait | Developers see and fix findings in their own tools | Training and time for fixes in the backlog |
| Servers corrected by hand | Infrastructure as code, scanned and rebuilt | Manual changes in production are forbidden, even urgent ones |
| Each team chooses its libraries | Approved libraries, images and templates | Somebody must maintain them |
| Rules in a document | Policy as code, applied by the pipeline | An exception process is needed, or teams will bypass the gate |

NIST's Secure Software Development Framework (SSDF, SP 800-218 version 1.1) gives the practices in four groups: **prepare the organization** (PO), **protect the software** (PS), **produce well-secured software** (PW) and **respond to vulnerabilities** (RV). It can be added to any development model. Version 1.2 was published as a draft in December 2025; 1.1 is still the final version in December 2026.

> **Exam trap.** DevSecOps doesn't mean that developers replace the security team, nor that the security team approves each deployment by hand. Responsibility is shared: security provides the rules, tools and expertise, and the teams apply them every day.

<!-- section: security-tests | objectives: 2.10.1 -->
## Which test finds what

| Test | Examines | Finds | Doesn't find | Earliest moment |
| --- | --- | --- | --- | --- |
| Threat modeling | The design | Missing controls, bad trust assumptions | Coding errors | Before the code |
| Secret detection | Commits and history | Keys, tokens, passwords | Vulnerable logic | Before or at the push |
| SAST | Source code, not running | Injection flaws, unsafe functions, with file and line | Runtime configuration problems; many false positives | Commit |
| SCA, dependency scanning | Third-party components, including transitive ones | Known vulnerabilities, license problems | Flaws in your own code; unknown flaws | Commit, then continuously |
| IaC scanning | Infrastructure definition files | Public storage, open security groups | Changes made by hand in production | Commit |
| Container scanning | The built image | Vulnerable operating system packages | Flaws in the application's logic | After the build, before the registry |
| DAST | The running application, from outside | Runtime and configuration flaws, such as missing headers or injection that really works | The exact line of code; pages it doesn't reach | Test environment |
| Penetration test | The whole application, by a person | Business logic flaws, chains of weaknesses | Nothing between two tests | Before a major release, periodically |

Three confusions decide many questions:

- **SAST or DAST?** SAST needs the code and no running application. DAST needs a running application and no code. For a purchased product without source code, SAST isn't possible; DAST is. A DAST result is worth its coverage: if the sign-in fails, only the public pages are tested.
- **SAST or SCA?** SAST reads **your** code, SCA lists **other people's** code and compares it with vulnerability databases. "Which applications contain the vulnerable library?" is an SCA question, or a search in the SBOMs.
- **Dependency or container scanning?** The first reads manifests and lock files in the repository; the second reads what is installed in the image, operating system included. GitLab's documentation recommends both.

> **Exam trap.** Active DAST sends attack-like requests that can modify or delete data. GitLab's documentation says not to run it against a production server. The right target is a test environment close to production.

<!-- section: pipeline-exhibit | objectives: 2.10.1 -->
## Reading a pipeline and its security gate

This GitLab pipeline shows the usual placement:

```yaml
stages:
  - build
  - test
  - deploy
  - dast

include:
  - template: Jobs/SAST.gitlab-ci.yml
  - template: Jobs/Secret-Detection.gitlab-ci.yml
  - template: Jobs/Dependency-Scanning.v2.gitlab-ci.yml
  - template: Security/DAST.gitlab-ci.yml

variables:
  DAST_TARGET_URL: "https://test.app.example.com"
```

SAST, secret detection and dependency scanning run before deployment; DAST runs after deployment to the **test** environment, since it needs a running application. What is missing for a containerized application? Scanning of the image and of the infrastructure files. And a scanner alone only **reports**: something must decide. Here, a merge request approval policy does:

```yaml
approval_policy:
  - name: New critical SAST findings need approval
    enabled: true
    rules:
      - type: scan_finding
        branches:
          - main
        scanners:
          - sast
        vulnerabilities_allowed: 0
        severity_levels:
          - critical
        vulnerability_states:
          - new_needs_triage
    actions:
      - type: require_approval
        approvals_required: 1
        role_approvers:
          - maintainer
```

Interpretation: a merge into `main` that adds one new critical SAST finding needs an approval. Old findings don't block, `high` findings don't block, and dependency findings are not covered. This is a reasonable first step for a team that starts, not a final state: next would come `high`, then the other scanners.

| Gate design | Consequence |
| --- | --- |
| Block on every finding from the first day | Delivery stops, false positives exhaust the team, the scanner gets disabled |
| Report only, forever | Findings accumulate and nobody acts |
| Observe and tune first, then block **new** critical findings, then widen; plan the old ones | Progress without a shock; the usual recommendation |

> **Exam tip.** When a stem says that developers ignore the results or bypass the scan, look for the answer that tunes the rules and shows findings in the developers' tools. Adding another scanner or removing the gate doesn't solve the problem.

<!-- section: secrets | objectives: 2.10.1 -->
## Secrets in code: prevent, detect, respond

OWASP's guidance is categorical: secrets are never hardcoded in repositories or pipeline configuration files. The recommendation is a secrets manager, with short-lived credentials limited to the job. NIST SP 800-204D adds **push protection**, which refuses the push before the secret reaches the server. It examines the changes of each commit, so a later commit that deletes the secret isn't enough:

```text
remote: PUSH BLOCKED: Secrets detected in code changes
remote: Secret push protection found the following secrets in commit: 5b1c0e7a94d2f36180ab4c7e2d9f5a6b3c8e1d04
remote:
remote: -- deploy/config.env:7 GitLab Personal Access Token
remote:
remote: To push your changes you must remove the identified secrets.
```

- **Proves**: a string that looks like a token is in line 7 of that file, and this push was refused.
- **Does not prove**: that the token is valid, that it isn't already in an older commit or another branch, or that nobody skipped the check elsewhere. GitLab lets a user skip it, and records that in the audit events.
- **Next**: remove the secret from the commit, not only from the latest version of the file; store it in the secrets manager; scan the whole history once.

If the secret **did** reach the server, the order changes:

1. **Revoke** the secret and issue a new one.
2. Search the logs for its use since the first exposed commit.
3. Clean the repository history if required.
4. Prevent the next case: push protection, short-lived credentials, training.

> **Exam trap.** Deleting the key in a new commit is the classic wrong answer. The old commit remains in the history and in every clone. A pushed secret is a compromised secret.

<!-- section: supply-chain | objectives: 2.10.1 -->
## Protecting the pipeline and the supply chain

The pipeline can deploy to production, so it is a target. NIST SP 800-204D and the OWASP CI/CD cheat sheet converge on these recommendations:

| Risk | Recommendation | Implication |
| --- | --- | --- |
| Malicious or careless change to code or pipeline | Protected branches, mandatory review, nobody approves their own merge | A second person must be available, also for urgent fixes |
| Pipeline account with too many rights | Least privilege per job, short-lived credentials, separate credentials for test and production | More identities to manage |
| Compromised build server | Hardened, isolated build environment | Build servers follow the same patching and monitoring as production |
| Modified artifact | Signature and provenance; deploy only what the trusted build produced | Key management; unsigned images are refused, even in an emergency |
| Vulnerable or malicious dependency | Pinned versions, verified hashes, SCA, and one private registry: otherwise a public package with the same name can replace an internal one | Pinned versions must be updated on purpose, or they become old and vulnerable |
| Unknown components | An SBOM for each release | It must be stored and searched to be useful |
| Drift | Changes only through the repository; compare the declared and real states | Emergency changes must return to the code |

An **SBOM** is an inventory, not a vulnerability report. SP 800-204D says it clearly: SBOMs alone can't be used for vulnerability management, because they only list the components. A component missing from an SBOM is not proof that it is absent from the software. Their value appears on the day a library flaw is announced: the question "where do we use it?" takes minutes instead of days.

If a build installed a compromised package, block the version, replace the secrets that the build could read, rebuild on a clean runner, check the SBOM, then deploy.

Scan results also expire. An image that was clean in June may contain a known critical flaw in December without a single change. SP 800-204D therefore asks for evidence of a **recent** scan before deployment.

> **Exam trap.** A signature proves **who** produced the artifact and that it was not modified. It doesn't prove that it contains no vulnerability. The signed image of a vulnerable application is authentic and vulnerable. The proof of origin also holds only while the key is safe: after the compromise of a build server, revoke the key and build again from the verified source on a clean server.

<!-- section: recommendations | objectives: 2.10.1 -->
## From the scenario to the recommendation

| Situation | Recommend | Rather than |
| --- | --- | --- |
| The same injection flaw appears in every penetration test | SAST rule at commit, secure coding training, approved library | More frequent penetration tests |
| A critical flaw is announced in a common library | Query SBOMs or SCA, update by exposure, rebuild and redeploy | Patching the running containers by hand |
| Storage buckets are repeatedly deployed as public | IaC scanning and policy as code that refuses it; secure template | A monthly manual audit |
| The security scan adds 40 minutes to each commit | Fast tests at commit, long ones at merge or at night; scan only what changed | Removing the scan |
| A critical finding can't be fixed before a legal deadline | Documented risk decision by the owner, temporary mitigation, expiry date | A silent exclusion in the scanner |
| Hotfixes are applied directly in production | Fast path through the same pipeline, with reduced but not removed checks | Accepting the drift |
| The security team learns of projects one week before release | Security in the design phase, threat model for sensitive projects | A larger review team at the end |

The operations and SOC side of the loop matters too. Applications should send useful security logs in a format the SIEM can parse, without tokens or passwords in them. If the events of one session must be linked, log a hash of the session value, not the value. The SOC must also know about deployments: a new version explains many "anomalies". In return, incidents feed the backlog, and the root cause becomes a new test. The SSDF includes this last step: analyze the causes of vulnerabilities over time and change the process so that they don't recur.

Measure the result with a few indicators: time to fix by severity, the share of findings detected before production, the number of expired exceptions, the false positive rate. Counting raw findings only rewards noise.

> **Exam tip.** Prefer the answer that is **automated, early and proportionate**: it acts where the error is made, gives feedback to the person who can correct it, and keeps a controlled path for exceptions.

<!-- section: key-points -->
## Key points

- DevSecOps shares responsibility: security provides rules and tools, teams apply them from design to production.
- SAST reads source code, DAST tests a running application, SCA inventories third-party components; IaC, container and secret scans cover the rest.
- DAST targets a test environment, never production data.
- A gate should start with new critical findings and widen. Tune false positives, and never let a scan report into the void.
- A secret that was pushed must be revoked first; deleting it in a new commit is not enough.
- Protect the pipeline: reviews, least privilege, isolated builds, signed artifacts, pinned dependencies.
- An SBOM lists components, a signature proves origin and integrity; neither proves the absence of vulnerabilities.
- Every recommendation has an implication: time, skills, cost, or an exception process.
