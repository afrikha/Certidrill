Cloud workloads are now built and changed by pipelines: developers commit application code, Infrastructure as Code (IaC) templates and Kubernetes manifests, and a CI/CD system tests, packages and deploys them within minutes. DevSecOps puts security inside that flow instead of at the end of it, so that every commit is checked automatically and the pipeline itself is protected like a production system. Topic 3.7 asks you to describe DevSecOps through its four named parts: Infrastructure as Code security, the CI/CD pipeline, container orchestration and secure software development. Expect requirement-to-control stems ("a secret was committed to Git", "pods must not run as root", "only reviewed code may reach production") and questions on the stage where a control belongs.

<!-- section: devsecops-principles | objectives: 3.7.1 -->
## DevSecOps principles and the secure development framework

| Principle | Meaning | Example |
| --- | --- | --- |
| Shift left | Find flaws as early as possible, where they are cheapest to fix | Scans run on each commit and merge request, results shown to the developer before merge |
| Automation | Security checks are pipeline jobs, not manual gates | A failing scan blocks the merge or the deployment |
| Everything as code | Infrastructure, policies and pipelines are versioned, reviewed and tested like application code | Firewall rules and Kubernetes policies in Git |
| Least privilege | People, pipeline jobs and workloads get only the rights they need | A deploy job can update one namespace, not the whole cluster |
| Continuous monitoring | Security does not stop at deployment: rescans, logs and runtime controls | Scheduled rescans when new CVEs appear |

The reference for secure software development is the NIST **Secure Software Development Framework** (SSDF, SP 800-218 version 1.1, February 2022). It is a set of high-level practices that can be added to any software development life cycle (SDLC) model, organized in four groups:

| Group | Goal | Example practices |
| --- | --- | --- |
| Prepare the Organization (PO) | People, processes and technology ready for secure development | Documented security requirements (PO.1.2), secure development environments (PO.5) |
| Protect the Software (PS) | Protect all components from tampering and unauthorized access | Restricted access to code, provenance data for all components of each release (PS.3.2) |
| Produce Well-Secured Software (PW) | Releases with minimal vulnerabilities | Tracking security requirements and risks in design (PW.1.2), secure coding, review and testing |
| Respond to Vulnerabilities (RV) | Identify residual vulnerabilities in releases and respond | Fix them and address root causes to prevent similar ones |

> **Exam trap.** DevSecOps does not remove security reviews: it moves them earlier and automates most of them. A choice that "adds a penetration test before each yearly release" describes a late, manual gate, not DevSecOps.

<!-- section: security-testing | objectives: 3.7.1 -->
## Security testing in the pipeline

| Test | What it examines | When it runs | Finds |
| --- | --- | --- | --- |
| SAST (static application security testing) | Source code, without running it | Commit and merge request | Injection flaws, unsafe functions, hard-coded secrets in code |
| Dependency scanning (software composition analysis) | Open source libraries the application declares (package manifests and lock files in the repository) | Commit, build and scheduled rescans | Components with known CVEs |
| Secret detection | Repository content and new commits | Before or at commit | API keys, passwords, private keys pushed to Git |
| IaC scanning | Terraform, CloudFormation, Kubernetes and similar definition files | Commit and merge request | Public storage, open security groups, privileged containers |
| Container image scanning | The built image: operating system packages and libraries installed in its layers | After the image is built and pushed, before deployment | Vulnerable packages in the base image |
| DAST (dynamic application security testing) | The running application, from the outside | Test environment after deployment | Runtime flaws such as injection and misconfigured headers |
| API security testing and fuzzing | API inputs, unexpected data | Test environment | Crashes, input handling flaws |

GitLab, for example, enables these analyzers by adding templates to `.gitlab-ci.yml`; the jobs run in the `test` stage and their findings appear in the merge request:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml
  - template: Jobs/Secret-Detection.gitlab-ci.yml
  - template: Jobs/SAST-IaC.gitlab-ci.yml
```

Other good practices from OWASP: threat modeling early in the cycle, security plugins in the developer's IDE, and **artifact signing** at build time with signature validation before use, which proves integrity and provenance.

> **Exam trap.** SAST reads code and can run before anything is deployed; DAST needs a running application. "Test the code in the merge request before it is built" is SAST; "probe the staging web application" is DAST. Vulnerable third-party libraries are found by dependency scanning, not by SAST.

<!-- section: cicd-pipeline | objectives: 3.7.1 -->
## Securing the CI/CD pipeline

The pipeline holds credentials to production, so it is a prime target. The **OWASP Top 10 CI/CD Security Risks** list what goes wrong:

| Risk | Meaning | Control |
| --- | --- | --- |
| CICD-SEC-1 Insufficient Flow Control Mechanisms | One identity can push code or artifacts to production without additional review or approval | Branch protection, mandatory reviews, approvals before deployment |
| CICD-SEC-2 Inadequate Identity and Access Management | Too many, stale or over-privileged accounts across SCM, CI and registries | Central identity, MFA, least privilege, regular review |
| CICD-SEC-3 Dependency Chain Abuse | Build systems fetch and run a malicious package | Internal package proxy, pre-vetted versions, checksum and signature verification |
| CICD-SEC-4 Poisoned Pipeline Execution (PPE) | Someone with access to the repository, but not to the build environment, edits the pipeline configuration or files it uses so the build runs their commands | Run unreviewed code on isolated nodes without secrets; review or protect CI configuration files |
| CICD-SEC-5 Insufficient PBAC (Pipeline-Based Access Controls) | Malicious code in a pipeline abuses the pipeline's broad permissions to move laterally | Separate, minimal credentials and network access per pipeline and step |
| CICD-SEC-6 Insufficient Credential Hygiene | Secrets spread across code, pipelines and artifacts, or overly permissive | Least privilege per credential, temporary credentials, rotation, secret scanning |
| CICD-SEC-7 Insecure System Configuration | CI servers, runners and SCM left with default or weak settings | Hardening and patching of CI/CD systems |
| CICD-SEC-8 Ungoverned Usage of 3rd Party Services | Third-party apps and integrations get access to repositories and pipelines | Approval and periodic review of integrations |
| CICD-SEC-9 Improper Artifact Integrity Validation | Tampered code or artifacts move down the pipeline undetected | Signing and verification of code and artifacts |
| CICD-SEC-10 Insufficient Logging and Visibility | Attacks on CI/CD systems go unnoticed | Central logging of SCM, CI and registry events |

**Secrets in builds.** Docker's documentation warns that build arguments and environment variables are inappropriate for secrets because they persist in the final image. Use a secret mount, available only to the `RUN` instruction that needs it:

```bash
docker build --secret id=aws,src=$HOME/.aws/credentials .
# Dockerfile: RUN --mount=type=secret,id=aws AWS_SHARED_CREDENTIALS_FILE=/run/secrets/aws aws s3 cp ...
```

> **Exam trap.** A secret passed as a build argument stays in the image, and a secret committed to Git stays in the history even after the file is deleted in a new commit. The fix for an exposed secret is to revoke and rotate it, then add secret detection on each push and on past commits.

<!-- section: iac-security | objectives: 3.7.1 -->
## Infrastructure as Code security

IaC (Terraform, CloudFormation, Ansible, Kubernetes manifests) gives consistent, repeatable deployments, and repeats any misconfiguration everywhere. OWASP's IaC cheat sheet groups the practices by phase:

| Phase | Practices |
| --- | --- |
| Develop and distribute | IDE security plugins and linters; threat modeling; no secrets in files or Git (secret scanners); version control with infrastructure changes in the same merge request as the feature; least privilege for who may run IaC and for the permissions it grants; static analysis; dependency checks; image scanning; checks and consolidated reporting in CI/CD; artifact signing |
| Deploy | Inventory: tag, track and log each resource at commissioning; erase data and remove from inventory at decommissioning; tag cloud assets to avoid untracked "ghost" resources; dynamic analysis of the deployed environment |
| Runtime | Immutable infrastructure (replace instead of modifying in place); logging and monitoring |

**Terraform state** deserves special care: Terraform writes state as a plaintext file that includes secret values from the configuration. Marking a variable or output `sensitive = true` only hides it in CLI and UI output; it is still stored in state and plan files. Ephemeral values and write-only arguments are kept out of state and plan files. A write-only argument (for example `password_wo` on a database resource) is sent to the provider during every operation and then discarded; Terraform stores only its companion version argument (`password_wo_version`) in state, so to apply a new value you increment the version number. HashiCorp recommends storing state remotely, encrypting it at rest, restricting who can read it and auditing access.

**Drift.** Manual changes in a cloud console make the running infrastructure differ from the reviewed code. Immutability and redeployment from the repository restore the reviewed state; logging shows who changed what.

> **Exam trap.** `sensitive = true` is not encryption. A question asking how to keep a database password out of the Terraform state needs ephemeral values or write-only arguments, or at least an encrypted, access-controlled remote backend.

<!-- section: container-orchestration | objectives: 3.7.1 -->
## Container orchestration security

The Kubernetes security checklist covers four areas that map well to exam questions.

**Images.** Keep images minimal (no shells or debugging tools in production), run as an unprivileged user (`USER` in the Dockerfile), reference images by `sha256` digest instead of mutable tags such as `latest` or verify signatures at admission, and scan images in the pipeline so that only patched images reach production.

**Pod Security Standards.** Three cumulative profiles:

| Profile | Purpose | Key restrictions |
| --- | --- | --- |
| Privileged | Widest possible permissions | None; known privilege escalations allowed |
| Baseline | Prevent known privilege escalations, allow the default pod configuration | No host namespaces (`hostNetwork`, `hostPID`, `hostIPC`), no privileged containers, no `hostPath` volumes, capabilities only from a default list |
| Restricted | Current hardening best practices | Baseline plus `allowPrivilegeEscalation: false`, `runAsNonRoot: true`, non-zero `runAsUser`, seccomp `RuntimeDefault` or `Localhost`, drop `ALL` capabilities (only `NET_BIND_SERVICE` may be added), limited volume types |

The built-in **Pod Security Admission** controller (stable since Kubernetes 1.25) replaces PodSecurityPolicy, which was deprecated in Kubernetes 1.21 and removed in 1.25. It applies a profile per namespace through labels, in three modes: **enforce** rejects violating pods, **audit** records an audit annotation, **warn** returns a warning to the user. Audit and warn are also applied to workload resources such as Deployments and Jobs, to catch violations early; enforce is applied only to the resulting pod objects, so a violating Deployment is accepted and its pods are then rejected. Audit and warn let you test a stricter level before enforcing it:

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: payments
  labels:
    pod-security.kubernetes.io/enforce: baseline
    pod-security.kubernetes.io/warn: restricted
    pod-security.kubernetes.io/audit: restricted
```

A container that passes the Restricted profile sets:

```yaml
securityContext:
  runAsNonRoot: true
  allowPrivilegeEscalation: false
  seccompProfile:
    type: RuntimeDefault
  capabilities:
    drop: ["ALL"]
```

**Access and secrets.**

- RBAC least privilege: prefer namespaced RoleBindings to ClusterRoleBindings, avoid wildcard permissions, use `cluster-admin` only when needed, never add users to `system:masters` (it bypasses all RBAC checks).
- Secret objects are only base64 encoded and stored **unencrypted in etcd by default**: configure encryption at rest, restrict `get`, `list` and `watch` on Secrets (list access reveals their contents), and remember that anyone who can create a pod using a Secret can read it. Do not use ConfigMaps for confidential data.
- Set `automountServiceAccountToken: false` for pods that do not call the API, and use bound, time-limited service account tokens.

**Network and control plane.** Apply network policies (a default deny-all for ingress and egress in each namespace, then explicit allows), keep the API server, kubelet API and etcd off the internet (etcd with mutual TLS), filter pod access to the cloud metadata API `169.254.169.254`, set memory limits, and enable seccomp and AppArmor or SELinux profiles.

> **Exam trap.** Pod Security Admission checks how pods are configured; it does not filter traffic between pods (network policies do) and does not scan images for CVEs (the pipeline does). `warn` and `audit` never block a pod; only `enforce` does, and it acts on pods, not on the Deployment that creates them.

<!-- section: key-points -->
## Key points

- DevSecOps = security automated in every pipeline stage (shift left), plus protection of the pipeline itself.
- NIST SSDF (SP 800-218 v1.1): PO, PS, PW, RV.
- SAST = code without running it; DAST = running application; dependency scanning = vulnerable libraries declared by the application; secret detection; IaC scanning; image scanning = OS packages and libraries in the built image.
- OWASP CI/CD Top 10: flow control, IAM, dependency chain abuse, poisoned pipeline execution, PBAC, credential hygiene, system configuration, third-party services, artifact integrity, logging.
- Build secrets: secret mounts, never build arguments or environment variables; a committed secret must be revoked and rotated.
- Terraform state is plaintext and keeps `sensitive` values; protect it with an encrypted, access-controlled remote backend; write-only arguments stay out of state (only their `_wo_version` companion is stored).
- Pod Security Standards: Privileged, Baseline, Restricted; Pod Security Admission modes enforce (pods only), audit and warn (also workload resources), set by namespace labels; PodSecurityPolicy was removed in 1.25.
- Kubernetes Secrets are unencrypted in etcd by default; use RBAC least privilege, network policies and minimal, non-root, digest-pinned images.
