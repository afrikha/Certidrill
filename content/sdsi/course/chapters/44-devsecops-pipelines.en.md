Automated deployment repeats what it is given, good or bad, within minutes and everywhere. Topic 4.3 asks you to select the next step in a workflow or pipeline so that this speed doesn't multiply the risk. This chapter places the controls in order, decides which ones block, and gives a method for the question "what comes next?" when a check fails, when the pipeline itself is in doubt, and when the version is already in production. What each scanner finds is in chapter 42.

<!-- section: ordered-controls | objectives: 4.3.1 -->
## The order of the controls

Each stage answers one question. The next step is allowed only when the answer exists.

```text
Stage       Question                                    Evidence to continue
1 Push      Does the change contain a secret?           Push accepted by the secret check
2 Merge     Is the change correct, and who agrees?      Code and IaC scans, review by another person
3 Build     Where and from what was this built?         Isolated build, signed provenance, SBOM
4 Image     What does the finished image contain?       Image scan, before the registry
5 Test      How does it behave when it runs?            Dynamic test in a test environment
6 Admit     Is this the artifact we approved?           Signature and provenance checked at deployment
7 Release   Does it work for a few users?               Small share of traffic, health and security signals
8 Run       Does it stay as approved?                   Drift detection, new vulnerabilities, alerts
```

Two principles explain this order:

- **Put a control before the damage that it prevents.** A secret check after the push finds a secret that is already exposed. An image scan after deployment finds a flaw that is already reachable.
- **Give each stage what it needs.** A dynamic test needs a running application, so it can't stand before the build. An image scan needs the image: a scan of the source code doesn't see the packages of the base image.

NIST's guide on [supply chain security in pipelines](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf) (SP 800-204D) asks for both ends: scan an image as soon as it is built, even before it reaches a registry, and require evidence of a scan at deployment. The more **recent** the scan, the better the assurance.

> **Exam trap.** "Add a scan" is often a distractor. If a scan already found the problem and the release went out anyway, the missing step is a **gate**, not a second scanner.

<!-- section: warn-or-block | objectives: 4.3.1 -->
## Warn or block

A scanner reports. A gate decides. Read this extract:

```yaml
stages: [build, scan, deploy]

image_scan:
  stage: scan
  script: scan-image --fail-on critical
  allow_failure: true

deploy_production:
  stage: deploy
  script: deploy production
```

The scan finds a critical flaw and the job fails. Because the job is allowed to fail, the pipeline continues and production receives the flaw. GitLab's [reference](https://docs.gitlab.com/ci/yaml/) confirms that with `allow_failure: true`, later jobs still run. The next step is to make this job blocking.

| Behavior | Requirement it meets | Limit or failure mode |
| --- | --- | --- |
| **Warn** | Introduce a new rule without stopping the teams; measure false positives | Nothing is prevented; warnings become a habit |
| **Block, narrow rule** (new, critical, fix available) | Stop serious risk and keep the pace | Other findings need an owner and a deadline |
| **Block everything** | Very strict environment, few releases | Delivery stops; people look for a way around |
| **Block, with approved exception** | An urgent release with a known, accepted risk | Needs an owner, a reason and an end date |

**When the control itself doesn't answer.** The scan may be canceled, or the policy service unreachable. Then the gate needs a rule:

- **Fail closed**: no result, no release. This meets "nothing unverified in production", and the scanner becomes a component that must be available: run several instances.
- **Fail open**: the release continues, with an alert. This meets "a fix must go out at any time", and an unverified version can enter.

For example, a Kubernetes [admission webhook](https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/) that can't be reached either rejects the request (the default) or lets it pass.

> **Exam trap.** "No critical finding" and "no scan result" are different. A gate that counts findings and forgets to check that the scan ran accepts an empty report.

<!-- section: protect-pipeline | objectives: 4.3.1 -->
## Protecting the pipeline itself

The pipeline can write to production: whoever controls it doesn't need to attack the application.

| Risk | Next step in the design | What it doesn't cover |
| --- | --- | --- |
| One person changes the code and releases it | Protected branch without direct push; authors can't approve their own merge; a new commit [removes the approvals](https://docs.gitlab.com/user/project/merge_requests/approvals/settings/) | Two people who agree; a careless review |
| A developer removes the scan from the pipeline file | Scans required by a central policy, outside the project | A poor rule in that policy |
| Permanent cloud key stored in the pipeline | Short-lived credentials, issued to one job by identity federation; the cloud role [checks the project and the branch](https://docs.gitlab.com/ci/cloud_services/) | A malicious step inside that job |
| A test job reads production secrets | Separate identities and secrets for each environment | Errors in the production job |
| Outside contributions run on the build platform | No secrets for these runs, or approval by a maintainer first | Harmful code that a reviewer misses |
| A new version of an open-source package is malicious | [Exact versions with their hashes](https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html), from an internal registry | A flaw in the approved version |
| The artifact is replaced after the build | Signed provenance, checked at deployment; image named by its [digest](https://kubernetes.io/docs/concepts/containers/images/), because a tag can move to another content | A flaw that was in the source |

[SLSA](https://slsa.dev/spec/v1.2/build-track-basics) describes the build in levels, which help to match an answer to a requirement:

| Level | What exists | Focus |
| --- | --- | --- |
| Build L1 | Provenance: how the package was built. It can be forged | Mistakes, documentation |
| Build L2 | Provenance signed by a hosted build platform | Tampering **after** the build |
| Build L3 | Hardened platform: runs can't influence one another, and build steps can't read the signing key | Tampering **during** the build |

Provenance has value only if somebody checks it. The [verification](https://slsa.dev/spec/v1.2/verifying-artifacts) compares the signature, the build platform and the source repository with expected values. If images are signed and any image still starts in production, the next step is the check at admission, not a stronger signature.

> **Exam trap.** A valid signature says who produced the artifact and that it wasn't changed. It doesn't say that it is free of flaws. You need the signature **and** the scan.

<!-- section: next-step | objectives: 4.3.1 -->
## Selecting the next step

Ask three questions: **how far did the problem travel, what is exposed now, and which evidence is missing?**

| Situation | Next step | Why not the tempting answer |
| --- | --- | --- |
| Push refused: it contains a key | Remove the key from the commits, use a secrets manager | Skipping the check exposes the key |
| A key is found in the shared repository | **Revoke and replace it**, then look for its use | Deleting the line leaves the key in the history, and valid |
| Critical flaw in an image, not deployed | Stop; update the base image or package, rebuild, scan again | Patching a running container is lost at the next deployment |
| The infrastructure plan shows a rule open to the internet | Refuse the change, correct the code, make a new plan | Correcting by hand after deployment creates drift |
| A plan was approved last week, and the environment changed since | Make and review a new plan, then apply that plan | The approval concerned another result |
| New critical flaw published for a version in production | Find where the component runs (SBOM), reduce exposure, rebuild, redeploy | Waiting for the next planned build |
| Errors increase in the first 5 % of traffic | Stop and return to the previous version, then analyze | Continuing to 100 % "to get more data" |
| The build server was compromised | Stop releases, revoke its credentials and keys, rebuild from verified source on a clean platform | Scanning the images: a scanner looks for known flaws |

GitLab's documentation agrees on the [leaked key](https://docs.gitlab.com/user/application_security/secret_detection/): "always revoke and replace exposed secrets as soon as possible".

Terraform's [documentation](https://developer.hashicorp.com/terraform/cli/commands/plan) explains the old plan: other changes made in the meantime can alter its effect. A plan can be saved, reviewed, then passed to the apply step. The file can hold sensitive data in clear text: protect it.

> **Exam tip.** "Already deployed" or "already pushed": first limit the damage, then correct the pipeline. Stopped before: correct the source and run the pipeline again.

<!-- section: after-deployment | objectives: 4.3.1 -->
## Limiting the damage of a release

Every gate misses something; the last stages limit the effect.

| Element | Requirement it meets | Limit |
| --- | --- | --- |
| **Canary release** | Few users see a faulty version | Needs enough traffic and signals to compare. A sudden fall in refused requests is suspicious too: an access check may be missing |
| **Automatic rollback** | Quick return without a person | Doesn't undo a data change or a leak; the old version may contain the flaw, or be unable to read the data that the new one wrote |
| **Reconciliation with the repository** (GitOps) | Manual changes are detected or reversed | Whoever can write to the repository can write to production |
| **Continuous comparison of the SBOM with new advisories** | A new flaw is known without a new build | Needs a record of the deployed digests, to know [where each version runs](https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html) |
| **Runtime detection** (chapter 25) | Unknown behavior is seen | Acts after the start |

**Prepare the return before the release**, as part of the [plan for unsuccessful changes](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_plan_for_unsucessful_changes.html). When a data format changes, first release a version that reads both formats, then one that writes the new format. If the old version has a worse flaw, turn off the faulty function instead of going back.

In [GitOps](https://opengitops.dev/), software agents pull the desired state from its source and continuously try to apply it. An urgent correction made by hand may therefore be reversed. The next step is an emergency path through the same repository, with fewer approvals but no missing evidence.

Admission control has a limit too: in Kubernetes, it examines [requests](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/) to create, change or delete objects. The publication of a flaw isn't such a request, so a container admitted last month keeps running.

<!-- section: worked-example | objectives: 4.3.1 -->
## Worked example: an online insurer

**Situation.** Six teams release about twenty times a day. Last quarter, a cloud key was pushed to the shared repository, and an image built on a laptop reached production.

```text
R1  A push that contains a recognizable key is refused
R2  Only images built by the company's build platform run in production
R3  A release stops for a critical flaw with an available fix; other findings don't stop it
R4  Nobody can change code and release it alone
R5  A critical flaw published after a release is known within a day, without a new build
R6  A faulty version reaches at most 5 % of users before it is stopped
```

| Option | Verdict |
| --- | --- |
| A. Weekly security review of the releases | Fails R1, R2 and R5; it can't follow twenty releases a day |
| B. All scanners at merge, results as warnings | Fails R1 (after the push), R2, R3 |
| C. Block on every finding; developers sign their images | Fails R2 (built on laptops), R3 |
| D. Push protection, second reviewer, gate on critical fixable flaws, signed images, no check at admission | Fails R2 (an unsigned image still starts), R5, R6 |
| **E. As D, plus provenance checked at admission, SBOM compared daily with advisories, and a 5 % canary with automatic stop** | **Meets all six** |

**The next step for this company.** The two incidents give the order: revoke the leaked key, turn on push protection, then check provenance at admission, first as a warning to find legitimate images that would be refused, then as a block.

**What remains open.** Push protection recognizes known patterns, and some tools let a user skip it: log and review each skip. Two colluding developers defeat R4. Medium findings need a deadline.

**If one requirement changes.** If the insurer had to deploy fixes even when the scanner is unavailable, the gate would fail open for a named emergency path, with an alert and a scan afterward.

<!-- section: key-points -->
## Key points

- Place each control before the damage that it prevents, and where its input exists.
- A scanner reports, a gate decides. Check whether a failure stops the pipeline, and what happens without a result.
- Begin with warnings, then block new, critical, fixable findings; exceptions have an owner and an end date.
- Protect the pipeline: second reviewer of the latest commit, central policy, short-lived credentials tied to a project and a branch, exact package versions, isolated builds.
- Signed provenance is useful only if admission checks it, and it doesn't prove the absence of flaws.
- Leaked secret: revoke first. Compromised build: stop, revoke, rebuild on a clean platform.
- After release: canary, a rollback that can read the data, drift detection, SBOM of the deployed digests against new advisories.
