Compliance questions on the Security Engineer exam start from a regulation or an auditor's requirement and ask which part of the work is Google's, which part is yours, which projects and services fall in scope, and which concrete control (an organization policy, an Assured Workloads boundary, a perimeter, an audit log setting) satisfies the requirement. Google provides certified infrastructure, attestations and guardrail products; you choose covered services, configure them and keep the evidence.

<!-- section: shared-responsibility | objectives: 5.1.2 -->
## Shared responsibility and shared fate

Google always secures the physical infrastructure, the hardware and the underlying network; the customer always controls its data and its access policies. Between the two, the split depends on the service model:

| Model | Examples | Google | Customer |
| --- | --- | --- | --- |
| IaaS | Compute Engine, Cloud Storage, Cloud VPN, Cloud Load Balancing, Cloud DNS | Infrastructure and physical security | Most of the rest: guest OS patching, firewall rules, IAM, encryption choices, data |
| PaaS | App Engine, GKE, BigQuery | More controls, varying by service (for example the GKE control plane) | Application-level controls, IAM, data security, client protection |
| SaaS | Google Workspace, Google Security Operations | Most security responsibilities | Access controls and the data stored in the application |
| Serverless (FaaS) | Cloud Run functions | Close to SaaS | Code, identities, data, access |

Typical exam allocations:

| Task | Owner |
| --- | --- |
| Patching the host and hypervisor of a Compute Engine VM | Google |
| Patching the guest operating system of that VM | Customer (VM Manager can automate it) |
| Securing GKE control plane components | Google |
| Node image upgrades and workload configuration in GKE Standard | Customer (auto-upgrade helps) |
| Encryption at rest by default | Google |
| Choosing CMEK, rotating and protecting customer-managed keys | Customer |
| IAM bindings, public access settings, firewall rules | Customer |
| Data classification and retention | Customer |

**Shared fate** is Google's answer to the gaps of shared responsibility (misconfiguration, unclear ownership of incident response and key management): secure-by-default blueprints (enterprise foundations blueprint, landing zones), the Risk Protection Program with insurance partners, and governance products such as Assured Workloads, Security Command Center Premium, organization policies, Policy Intelligence and Confidential Computing.

> **Exam trap.** Google's certifications (ISO/IEC 27001, SOC 2, PCI DSS) cover Google's side only. A PCI DSS audit still examines your firewall rules, IAM, logging and key management; "Google Cloud is PCI DSS compliant" never makes your workload compliant.

<!-- section: technical-needs | objectives: 5.1.1 -->
## Technical needs for compute, data, network and storage

Translate each requirement into a technical control per layer:

| Layer | Requirement | Control |
| --- | --- | --- |
| Compute | Physical isolation from other customers' VMs (licensing, regulator) | Sole-tenant nodes |
| Compute | Data protected in use, memory encrypted | Confidential VMs, Confidential GKE Nodes |
| Compute | Only approved, hardened images | `compute.trustedImageProjects` organization policy, Shielded VMs |
| Compute | Patch and configuration compliance evidence | VM Manager (OS patch management, OS inventory) |
| Data | Customer controls key lifecycle | CMEK with Cloud KMS; Cloud HSM for FIPS 140-2 Level 3 |
| Data | Keys held outside Google, justification per access | Cloud EKM with Key Access Justifications |
| Data | Discover and de-identify regulated data | Sensitive Data Protection |
| Network | No exfiltration of regulated data to other projects | VPC Service Controls perimeter |
| Network | No public IPs, private access to Google APIs | `compute.vmExternalIpAccess` constraint, Private Google Access, `restricted.googleapis.com` |
| Network | Segmentation of the regulated environment | Dedicated VPC network or Shared VPC host project, firewall policies |
| Storage | Write-once records for N years | Cloud Storage retention policy locked with Bucket Lock |
| Storage | Data in a given country or region | Regional location, `gcp.resourceLocations` |

Also check that every product you plan to use is in scope of the certification (each standard publishes its list of covered products) and, for Assured Workloads, supported by the chosen boundary.

<!-- section: compliance-controls | objectives: 5.1.3 -->
## Assured Workloads, organization policies, Access Transparency and Access Approval

**Assured Workloads** creates a folder (a compliance boundary) with a data boundary, either regulatory (FedRAMP Moderate and High, CJIS, IL2, IL4, IL5, ITAR, IRS Publication 1075, US healthcare and life sciences for HIPAA and HITRUST, Canada Controlled Goods) or regional (EU, UK, Switzerland, Japan, India, Australia, Kingdom of Saudi Arabia and others), or Sovereign Controls by Partners. It enforces guardrails through organization policy constraints on the folder (allowed services, resource locations, key requirements), can restrict Google support to approved personnel (Assured Support, with Enhanced or Premium Support), monitors violations and lets you record exceptions with a justification.

- Role: Assured Workloads Administrator (`roles/assuredworkloads.admin`).
- Access Transparency is enabled automatically if needed.
- Some boundaries (CJIS, IL4, IL5, ITAR) require CMEK: create the key ring in the separate key project before adding resources.
- Existing projects can be analyzed and then moved into the folder; the organization of a workload cannot be changed afterwards.

**Organization policies** commonly used for compliance:

| Constraint | Effect |
| --- | --- |
| `gcp.resourceLocations` | Allowed locations for new resources (`in:eu-locations`); existing resources untouched; global resources not covered |
| `gcp.restrictServiceUsage` | Allowlist or denylist of services; violations in Policy Denied audit logs |
| `gcp.restrictNonCmekServices` | Listed services must use CMEK for new resources |
| `gcp.restrictCmekCryptoKeyProjects` | CMEK keys must come from approved key projects |
| `iam.allowedPolicyMemberDomains` | Only principals of your Cloud Identity customer IDs in IAM policies (legacy constraint, enforced by default in organizations created on or after May 3, 2024; the managed constraint `iam.managed.allowedPolicyMembers` is the alternative) |
| `storage.publicAccessPrevention` | No public Cloud Storage data |

```yaml
name: folders/736104829177/policies/gcp.resourceLocations
spec:
  rules:
  - values:
      allowedValues:
      - in:eu-locations
```

```bash
gcloud org-policies set-policy eu-locations.yaml
```

Test a new constraint in dry-run mode first; Security Health Analytics reports resources created before the constraint that violate it.

**Google personnel access:**

| Control | What it does | Notes |
| --- | --- | --- |
| **Access Transparency** | Logs actions of Google personnel on Customer Data: resource, action, time, justification, accessor location | A default control for every organization; logs land in `_Required`; reading them needs Private Logs Viewer |
| **Access Approval** | Google personnel must get your approval before accessing Customer Data; requests by email or Pub/Sub; approve in the console or API | Requires Access Transparency (on by default for every organization; check its status in IAM settings); enrolled at organization, folder or project level; optional signing with your own Cloud KMS or Cloud EKM key |
| **Key Access Justifications** | Every request to use a key held in Cloud EKM carries a reason you can approve or deny by policy | Control over decryption itself |

**Regionalization of data and services:** resource locations constraint for where resources are created, regional (not multi-region) storage and BigQuery datasets, log bucket locations and an organization default storage location for logs, Cloud KMS key locations matching the data, Security Command Center data residency (`eu`, `us`, `sa` locations; enabled when Security Command Center is first activated for the organization), and an Assured Workloads regional boundary when personnel and support must also be local.

> **Exam trap.** "Data must stay in the EU" alone is `gcp.resourceLocations`. "Data must stay in the EU and only EU-based Google staff may support it" needs Assured Workloads with the EU boundary and Assured Support. "Google may never access data without our consent" is Access Approval, not Access Transparency, which only records after the fact.

<!-- section: compliance-scope | objectives: 5.1.4 -->
## Determining the environment in scope

1. **Locate the regulated data and flows**: where cardholder data, PHI or personal data is stored, processed or transmitted (Sensitive Data Protection discovery profiles help find it).
2. **Isolate it**: dedicated folder (Assured Workloads folder if a control package applies), dedicated projects, VPC network or Shared VPC host, VPC Service Controls perimeter. Everything that connects to the regulated systems or can affect their security is in scope too: shared CI/CD, identity, logging projects, peered networks.
3. **Reduce scope**: tokenize card numbers at ingestion so downstream systems see only tokens; keep regulated data out of development projects; do not peer regulated networks with general-purpose ones.
4. **Use only covered services**: products in scope of the certification or the HIPAA Business Associate Agreement; for Assured Workloads, the products supported by the data boundary (`gcp.restrictServiceUsage` enforces it).
5. **Collect Google's evidence**: ISO certificates, SOC reports and PCI DSS attestation from **Compliance Reports Manager**.

> **Exam tip.** The smallest defensible scope wins: "Which projects must the QSA assess?" includes the cardholder data projects and every system connected to them, not the whole organization, provided segmentation (separate projects, perimeter, no peering) is proven.

<!-- section: control-mapping | objectives: 5.1.5 -->
## Mapping requirements to controls

| Requirement (generic wording) | Google Cloud control |
| --- | --- |
| Network segmentation of the regulated environment | Separate VPC networks or projects, hierarchical firewall policies, no peering, VPC Service Controls perimeter |
| Restrict administrative access, least privilege | IAM predefined roles on the regulated folder, Privileged Access Manager for just-in-time elevation, IAM deny policies |
| Strong authentication for admins | 2-step verification enforced, security keys, SSO, context-aware access |
| Audit log coverage of all access to regulated data | Admin Activity (always on) plus Data Access logs (`DATA_READ`, `DATA_WRITE`) on the regulated services, enabled at folder level |
| Log retention and integrity | Aggregated sink to a locked log bucket or Bucket Lock retention policy in a security project |
| Encryption with customer-controlled keys | CMEK, `gcp.restrictNonCmekServices`, rotation period on keys |
| Vulnerability management and configuration baseline | Security Command Center Premium (Security Health Analytics), VM Manager patching, Artifact Analysis scanning |
| Continuous compliance reporting | Security Command Center compliance monitoring, Compliance Manager frameworks (CIS, NIST SP 800-53, PCI DSS 4.0, ISO 27001, SOC 2 on Premium) |
| Records of Google access | Access Transparency, Access Approval |

Compliance Manager deploys frameworks of cloud controls to an organization, folder or project in detective mode and, on Premium, collects audit evidence; on Standard, only the Security Essentials framework is available.

> **Exam trap.** Admin Activity logs alone do not satisfy "log every read of cardholder data": reads appear only in Data Access logs, which are off by default for everything except BigQuery. Enable them at the folder of the regulated environment so new projects inherit them.

<!-- section: key-points -->
## Key points

- Google secures the infrastructure; you always own data, identities, access and configuration. IaaS leaves you the most, SaaS the least.
- Google's certifications cover Google's side; collect them from Compliance Reports Manager and certify your own controls.
- Assured Workloads: compliance folder with regulatory or regional boundaries, organization policy guardrails, Assured Support, violation monitoring.
- `gcp.resourceLocations` governs new resources only; `gcp.restrictServiceUsage` limits services; CMEK constraints enforce customer keys.
- Access Transparency records Google access; Access Approval requires your approval first (and needs Access Transparency); Key Access Justifications gate Cloud EKM key use.
- Scope = regulated systems plus everything connected; shrink it with isolation, perimeters and tokenization.
- Map each requirement to a control and to its evidence: segmentation, IAM and PAM, Data Access logs, locked retention, SCC Premium compliance reporting.
