A security team that changes firewalls by hand can't follow applications deployed ten times a day. Topic 4.2 asks which feature or element an automated security infrastructure needs. This chapter covers the ones that act **before** deployment: API tooling, Infrastructure as Code (IaC) and container scanning. It explains what each one supplies, what a scanner finds, and what it can't see. Chapter 43 covers what happens after deployment; chapter 44 places these checks in a pipeline and decides whether they block.

<!-- section: three-elements | objectives: 4.2.1, 4.2.2 -->
## Three elements, three needs

| Element | Need it meets | What it doesn't do |
| --- | --- | --- |
| **API tooling** | Tools exchange data and orders with the security controls, without a person at a console | Decide whether the order is right |
| **Infrastructure as Code** | Networks, rules and servers are described in files: reviewed, repeatable, comparable with reality | See what was created outside the code |
| **Container scanning** | Known flaws in an image are found before it runs | Observe the behavior of a running container |

Look for the sentence that shows the gap:

| The stem says | Missing element |
| --- | --- |
| "The ticket system must create the firewall object itself" | API tooling |
| "Test and production differ, and nobody knows why" | IaC |
| "Three clouds must receive the same rules, reviewed before use" | IaC |
| "Images contain old libraries with published vulnerabilities" | Container scanning |
| "Nobody knows which APIs we expose" | API inventory and testing |

<!-- section: api-tooling | objectives: 4.2.1 -->
## API tooling: drive the controls, and test the APIs

The topic doesn't define "API tooling". This course reads it in two ways.

**1. Drive the security controls.** A product that can only be managed by hand can't take part in an automated design. When you compare products, check these points:

| Requirement for the API | Reason |
| --- | --- |
| Covers the actions that you need, not only reading | A read-only API reports, but can't contain anything |
| Documented in a standard format, such as OpenAPI | Clients and tests can be generated from it |
| A dedicated account per tool, with minimal rights | A stolen reporting key must not change rules |
| Encrypted transport, credentials outside the URL | URLs end up in logs |
| A record of each call and its author | Audit, investigation |
| Known request limits | A script that ignores them fails in an emergency |

The [OWASP REST guidance](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) adds two rules for a design: don't expose management endpoints to the internet, and don't rely on an API key alone for high-value resources.

A failure case to foresee: the network cuts the connection, and the tool doesn't know whether its order arrived. With an **idempotent** request, such as `PUT` or `DELETE` in [HTTP](https://www.rfc-editor.org/rfc/rfc9110.html), sending it again has the same intended effect. A repeated `POST` may create the object twice.

**2. Know and test the APIs that you publish.** An inventory answers "which API, which version, which environment, open to whom?". OWASP places [improper inventory management](https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management/) among the main API risks: a forgotten test version can offer the same data without the same protection. An [API security test](https://docs.gitlab.com/user/application_security/api_security_testing/) then sends requests to the running API, guided by its specification. It belongs in a test environment, never against production, because it can modify or delete data.

> **Exam trap.** An API gateway or a web application firewall protects only the APIs behind it. If the stem mentions an unknown or forgotten API, the first need is the **inventory**.

<!-- section: infrastructure-as-code | objectives: 4.2.1 -->
## Infrastructure as Code: control the change

With IaC, the file in the repository describes the wanted state, and a tool applies it. Security gains four controls:

| Control | Requirement it meets | Limit |
| --- | --- | --- |
| **Review and history** | Two people for each change; who changed what, and when | A tired reviewer approves everything |
| **IaC scan** | Find risky settings in the files, before anything exists | Knows general rules, not your intention |
| **Policy as code** | Refuse a plan that breaks **your** rules | A rule must be written, tested and maintained |
| **Drift detection** | Notice that reality no longer matches the code | Sees only the resources that the code manages |

An [IaC scan](https://docs.gitlab.com/user/application_security/iac_scanning/) reads the files. [Policy as code](https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement) evaluates the planned change: "no database gets a public address", "production only in these regions". A failed policy can stop the run.

This extract is readable without knowing a product. Which line fails a rule "administration only from the internal network"?

```yaml
firewall_rules:
  - name: web
    source: any
    port: 443
  - name: admin
    source: any
    port: 22
```

The second rule opens administration to every source. A scan or a policy finds it before anything is deployed. The first rule is normal for a public site: a tool that knows only "any is bad" would report it as well.

**Drift.** Somebody opens a port by hand at night to repair a service. The code doesn't know it. NIST [SP 800-204D](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf) asks for changes to go through the repository, and gives two answers to a deviation:

- **Return automatically** to the described state: strict, but it can cut the emergency repair.
- **Notify**, then a person corrects: the repair survives, and so does a dangerous opening until somebody acts.

**What IaC makes worse.** One error reaches every site at once. The account that applies the code has wide rights. The [state file](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) can hold secret values. So protect the repository, the account and the state as strictly as the firewall itself.

> **Exam trap.** A clean IaC scan proves that the files contain no known bad setting. It says nothing about resources created by hand. The need "detect changes made in the console" is drift detection, or monitoring of the cloud account (chapter 43).

<!-- section: container-scanning | objectives: 4.2.2 -->
## Container scanning: what it finds

An image is a static package: the application, its libraries and parts of an operating system. A scanner lists these components and compares them with databases of **known** vulnerabilities. NIST [SP 800-190](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf) names five image risks:

| Risk in the image | Found by | Design answer |
| --- | --- | --- |
| Vulnerable components | Vulnerability scan, on **all layers** | Rebuild with a corrected version |
| Bad configuration, such as running with excessive privileges | Configuration check | Correct the build file |
| Embedded malware | Malware scan | Refuse the image; review its source |
| Embedded secrets | Secret scan | Revoke the secret, then supply it at run time |
| Untrusted image | Origin and signature check | Accept approved registries and signed images only |

**When to scan?** An image without a known flaw today can have one next week: the image hasn't changed, the knowledge has. One scan at build time isn't enough.

| Moment | What it catches | What it misses |
| --- | --- | --- |
| **Build** | Flaws known today, when correction is cheap | Flaws published later; images that avoid the pipeline |
| **Registry**, repeatedly | Flaws published since the build | Images from other registries |
| **Admission** to the cluster | Images that are unscanned, unsigned or refused by policy | Containers that already run |
| **Run time** | Behavior: unexpected process, file or connection | Nothing is prevented before the start |

The last line isn't scanning. **Runtime detection**, for example with Tetragon, watches what the container does. An unknown flaw is invisible to a scanner, but its exploitation may show there.

**Correct the image, not the container.** SP 800-190 explains that updates are made in the image, which is then deployed again. A patch applied inside a running container disappears with it.

An inventory of components, the **SBOM**, answers another question quickly: "a flaw in this library was published this morning: which images contain it?" It lists; it doesn't judge.

> **Exam trap.** "The image passed the scan" doesn't mean "the application is safe". The scan knows published flaws in recognized components. An error in your own code needs a code analysis or a test of the running application.

<!-- section: which-scan | objectives: 4.2.1, 4.2.2 -->
## Which check for which problem

| Problem | Right check | Tempting wrong answer |
| --- | --- | --- |
| A storage space will be created public | IaC scan or policy as code | Container scan |
| The operating system packages of an image are old | Container scan | Code analysis |
| A library declared by the application is vulnerable | Dependency scan; a container scan may see it, depending on its settings | IaC scan |
| An API returns another customer's order | API test on the running service | IaC scan |
| A container starts mining cryptocurrency | Runtime detection | A second image scan |
| Someone changed a rule in the console | Drift detection | IaC scan of the files |
| A critical flaw appears in an image deployed last month | Repeated scan of the registry, or SBOM search | Scan at build only |

**Handling the findings.** A first scan can report hundreds of lines. Start with what is severe, exposed and correctable. Some flaws have no correction yet: record an exception with an owner and an end date, and limit exposure meanwhile. A scanner whose results nobody reads is a cost, not a control.

<!-- section: worked-example | objectives: 4.2.1, 4.2.2 -->
## Worked example: an online ticket seller

The company runs its shop in containers on two clouds and updates it every day.

```text
R1  Firewall rules are identical in both clouds, reviewed by a second
    person, and traceable
R2  A rule changed by hand is noticed within an hour
R3  An image with a known critical flaw that has a correction doesn't
    start in production
R4  A flaw published after the deployment is linked to the images
    concerned within a day
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. Script that calls both cloud APIs, run by an administrator | **Fails**: no review | **Fails** | Not covered | Not covered |
| B. IaC with review; image scan at build, for information | Met | **Fails**: no comparison | **Fails**: nothing stops the image | **Fails**: a single scan |
| C. IaC with review and hourly drift check; blocking scan at build, admission check, daily scan of the registry | Met | Met | Met | Met |
| D. Runtime detection on all containers | Not covered | Not covered | **Fails**: acts after the start | **Fails** |

**C** is the answer. B has the right tools: a comparison, a decision and a repetition are missing. The admission check matters because an image can reach the cluster without passing through the pipeline.

**What remains open.** A flaw nobody has published, an error in the company's own code, a stolen pipeline account, and a rule created by hand that the code never described. Add runtime detection, application tests, minimal rights and monitoring of the cloud accounts. If the admission service stops, the design must choose: refuse new containers and lose the ability to grow, or accept them unchecked. R3 requires refusal.

**Change one requirement.** Without R4, the daily scan of the registry could go; the rest stays.

<!-- section: key-points -->
## Key points

- API tooling lets tools drive the controls: complete, documented, minimal rights, logged. It also means knowing and testing your own APIs.
- IaC gives review, repeatability and comparison. Scan the files, apply your policies to the plan, watch for drift.
- An IaC scan reads files; drift detection compares with reality.
- A container scan finds known flaws in an image. Repeat it, because knowledge changes while the image doesn't.
- Admission control stops an unscanned image; runtime detection sees behavior.
- Correct the image and redeploy; never patch the running container.
- An SBOM tells you where a component is, not whether it is dangerous.
