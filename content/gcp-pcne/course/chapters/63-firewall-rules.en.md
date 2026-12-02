Once the strategy is set, the exam asks you to write and fix the rules themselves: pick the priority, direction, protocol, source, destination and target that let exactly the intended traffic through, segment workloads with tags or service accounts, turn on logging to prove what happened, troubleshoot a connection that fails, and move a network from VPC firewall rules to a network firewall policy without an outage. This chapter covers rule criteria, micro-segmentation, logging, creation and troubleshooting commands, and the migration tool.

<!-- section: rule-criteria | objectives: 6.2.7 -->
## Rule criteria: priority, direction, protocol, source and destination

Every rule is **stateful**: an allowed connection's return traffic is allowed automatically (connection tracking). Rules apply to IPv4 or IPv6, never both in one rule.

| Criterion | VPC firewall rules | Firewall policy rules |
| --- | --- | --- |
| Priority | 0 to 65535, default 1000; same priority: deny wins | 0 to 2147483547, must be unique in the policy; rules have no names |
| Direction | Ingress or egress | Ingress or egress |
| Action | `allow`, `deny` | `allow`, `deny`, `goto_next`, `apply_security_profile_group` |
| Protocols and ports | `tcp`, `udp`, `icmp`, `esp`, `ah`, `sctp`, `ipip`, or a protocol number; ports for TCP, UDP, SCTP | Same; omitted means all |
| Ingress sources | IP ranges, source network tags, source service accounts | IP ranges, address groups, FQDN, geolocation, threat intelligence, secure tags, network context |
| Egress destinations | IP ranges | IP ranges, address groups, FQDN, geolocation, threat intelligence, network context |
| Targets | All instances, network tags, service accounts | All, service accounts, secure tags (and VPC networks for hierarchical, `INTERNAL_MANAGED_LB` for load balancers) |

Source ports and ICMP types are not filterable.

**Implied rules** (lowest priority, can't be deleted or logged): deny all ingress, allow all egress. The `default` network also has pre-populated rules at priority 65534 (`default-allow-internal`, `-ssh`, `-rdp`, `-icmp`) that you can delete.

**Always applies regardless of rules**: traffic to the metadata server `169.254.169.254` is allowed; egress to destination TCP port 25 on external IPs is blocked for most projects.

```bash
gcloud compute firewall-rules create allow-web-ingress --network=prod-vpc \
  --direction=INGRESS --action=ALLOW --rules=tcp:443 \
  --source-ranges=0.0.0.0/0 --target-tags=web --priority=1000
gcloud compute firewall-rules create deny-egress-all --network=prod-vpc \
  --direction=EGRESS --action=DENY --rules=all \
  --destination-ranges=0.0.0.0/0 --priority=65000
gcloud compute firewall-rules create allow-egress-apis --network=prod-vpc \
  --direction=EGRESS --action=ALLOW --rules=tcp:443 \
  --destination-ranges=199.36.153.8/30 --priority=1000
```

| Requirement | Rule |
| --- | --- |
| Deny all egress except Private Google Access through `private.googleapis.com` | Egress deny `0.0.0.0/0` at a low priority plus egress allow TCP 443 to `199.36.153.8/30` at a higher priority |
| Allow IAP TCP forwarding for SSH | Ingress allow TCP 22 from `35.235.240.0/20` |
| Allow only one subnet to reach a database on 5432 | Ingress allow TCP 5432 from the subnet range, target the database tag or service account |
| Block one IP while a broad allow exists | Deny with a **lower number** (higher priority) than the allow |

> **Exam trap.** An egress rule needs a destination and an ingress rule needs a source: "egress with source tags" doesn't exist in VPC firewall rules. Source tags and source service accounts can't be mixed in one rule, nor target tags and target service accounts. Source tags (and source service accounts) match only internal addresses of VMs, never external IPv4 addresses.

<!-- section: micro-segmentation | objectives: 6.2.9 -->
## Micro-segmentation with tags and service accounts

| Identity | Where | Who can set it | Peered networks | Notes |
| --- | --- | --- | --- | --- |
| **Network tags** | VPC firewall rules and routes | Anyone who can edit the instance | Source tags don't work across peering | Free-form strings; not IAM-controlled |
| **Service accounts** | VPC rules and firewall policies | Whoever can attach the service account (Service Account User), usually at creation | | Changing a VM's service account requires stopping it |
| **Secure tags** (Resource Manager tags, purpose `GCE_FIREWALL`) | Firewall policies only | Tag User role on the tag value | Usable from peered VPCs and NCC VPC spokes | Key scoped to one VPC network or to the organization (purpose and purpose data can't be changed after creation); one value per key per VM; at most 10 values per network interface; IAM-governed, auditable |

```bash
gcloud resource-manager tags keys create app-tier \
  --parent=organizations/123456789012 --purpose=GCE_FIREWALL \
  --purpose-data=network=net-prj/prod-vpc
gcloud resource-manager tags values create web --parent=123456789012/app-tier
gcloud resource-manager tags values create db --parent=123456789012/app-tier
gcloud resource-manager tags bindings create \
  --tag-value=123456789012/app-tier/db \
  --parent=//compute.googleapis.com/projects/app-prj/zones/europe-west1-b/instances/db-1 \
  --location=europe-west1-b
gcloud compute network-firewall-policies rules create 1000 \
  --firewall-policy=prod-fwp --global-firewall-policy --direction=INGRESS \
  --action=allow --layer4-configs=tcp:5432 \
  --src-secure-tags=123456789012/app-tier/web \
  --target-secure-tags=123456789012/app-tier/db --enable-logging
```

Secure tags as **sources** match VMs in the same network, a peered network or an NCC spoke of the same hub (same region for regional policies). Secure tags are bound to VM instances (zonal bindings) and can be set in instance templates.

| Requirement | Choice |
| --- | --- |
| Developers with Compute Instance Admin must not be able to move a VM into the "db" segment | Secure tags (Tag User controlled), not network tags |
| Allow app VMs to reach DB VMs regardless of IP changes in autoscaling | Source and target by secure tag or service account |
| Segment VMs of a Shared VPC service project in host-project rules | Service accounts or secure tags |
| Reuse one list of partner CIDRs in many rules | Address group |

> **Exam trap.** Source filtering by service account or tag works on the identity of the sending VM inside Google Cloud. Traffic that arrives through a NAT, a proxy or from on-premises doesn't carry that identity: allow it by IP range.

<!-- section: create-troubleshoot | objectives: 6.2.4 -->
## Creating and troubleshooting rules and policies

Policies are created, filled and **associated**; a policy without association does nothing.

```bash
# Hierarchical policy on a folder
gcloud compute firewall-policies create --short-name=fld-baseline \
  --organization=123456789012
gcloud compute firewall-policies rules create 100 --firewall-policy=fld-baseline \
  --organization=123456789012 --direction=INGRESS --action=allow \
  --src-ip-ranges=35.191.0.0/16 --layer4-configs=tcp
gcloud compute firewall-policies rules create 2000 --firewall-policy=fld-baseline \
  --organization=123456789012 --direction=INGRESS --action=goto_next \
  --src-ip-ranges=0.0.0.0/0
gcloud compute firewall-policies associations create \
  --firewall-policy=fld-baseline --folder=345678901234 --organization=123456789012
# Global and regional network firewall policies
gcloud compute network-firewall-policies create prod-fwp --global
gcloud compute network-firewall-policies associations create \
  --firewall-policy=prod-fwp --network=prod-vpc --global-firewall-policy
gcloud compute network-firewall-policies create prod-euw1 --region=europe-west1
gcloud compute network-firewall-policies rules create 1000 --firewall-policy=prod-euw1 \
  --firewall-policy-region=europe-west1 --direction=EGRESS --action=allow \
  --dest-fqdns=api.partner.example --layer4-configs=tcp:443
```

A network has at most one global network firewall policy; a VPC network can have regional policies in several regions.

Troubleshooting sequence:

1. **Connectivity Tests** from source to destination: names the rule or route that drops the packet.
2. **Effective rules**: `gcloud compute instances network-interfaces get-effective-firewalls` lists every rule that applies to the interface, from all levels.
3. **Firewall Rules Logging** on the suspected rules (and a temporary low-priority logged deny to see dropped traffic).
4. **Firewall Insights** for shadowed rules.

| Symptom | Likely cause |
| --- | --- |
| New allow rule has no effect | A higher-priority deny, or a hierarchical `deny`/`allow` decides first; or wrong target tag or service account |
| Rule with a target tag ignored | The VM doesn't carry the tag, or the rule is in a firewall policy (network tags are VPC-rule only) |
| Egress blocked although an egress allow exists in the project | Folder or organization policy `deny` |
| Regional policy rule doesn't apply | VM in another region, or policy not associated with the network |
| Traffic allowed although the global policy denies it | VPC firewall rule allows first (`AFTER_CLASSIC_FIREWALL`) |
| Health checks fail after a "deny all ingress" rule | Allow `35.191.0.0/16` with a higher priority |

> **Exam trap.** Firewall rules don't filter traffic between a VM and on-premises at the VPN or Interconnect itself: they apply at the VM interface. A blocked on-premises source is fixed with an ingress rule for the on-premises range on the target VMs.

<!-- section: firewall-logging | objectives: 6.2.8 -->
## Firewall Rules Logging

Logging is enabled **per rule**, for allow and deny, ingress and egress, in VPC firewall rules and firewall policies (hierarchical, global, regional, regional system).

```bash
gcloud compute firewall-rules update allow-web-ingress --enable-logging \
  --logging-metadata=exclude-all
gcloud compute network-firewall-policies rules update 1000 \
  --firewall-policy=prod-fwp --global-firewall-policy --enable-logging
```

| Property | Detail |
| --- | --- |
| Protocols | TCP and UDP connections only |
| Allowed traffic | One record per connection; return traffic not logged |
| Denied traffic | One record per dropped 5-tuple, repeated every 5 seconds while packets arrive |
| Not loggable | Implied rules (add an explicit rule to log that traffic) |
| Content | Source and destination IP and port, protocol, time, rule reference, disposition (allowed, denied, or intercepted for `apply_security_profile_group`), optional metadata (VM, VPC, geographic details) |
| Limits | Connection records per VM depend on the machine type |
| Destination | Cloud Logging, `compute.googleapis.com/firewall` log |
| Cost | Cloud Logging ingestion; use `exclude-all` metadata to reduce size |

| Requirement | Choice |
| --- | --- |
| Prove which rule blocked a connection | Logging on the deny rule (or Connectivity Tests) |
| See traffic denied by the implied ingress rule | Create an explicit low-priority deny ingress rule with logging (implied rules can't be logged) |
| Feed Firewall Insights hit counts | Logging on the rules for the observation period |
| Record ICMP or GRE flows | VPC Flow Logs, not Firewall Rules Logging |

> **Exam trap.** VPC Flow Logs and Firewall Rules Logging are different: flow logs are sampled flows per subnet or attachment; Firewall Rules Logging records connections per rule and names the rule that matched.

<!-- section: migration | objectives: 6.2.6 -->
## Migrating from VPC firewall rules to network firewall policies

The migration tool (`gcloud beta compute firewall-rules migrate`) converts a network's VPC firewall rules into a **global network firewall policy**, preserving their relative order but not necessarily their numeric priorities: rules that shared a priority get unique priorities, deny before allow.

Without network tags or service accounts in the rules, one command creates the policy. With them:

```bash
# 1. Export the tags and service accounts used by the rules
gcloud beta compute firewall-rules migrate --source-network=prod-vpc \
  --export-tag-mapping --tag-mapping-file=tag-map.json
# 2. Create secure tags (purpose GCE_FIREWALL) and edit tag-map.json, e.g.
#    {"web": "tagValues/281484", "sa:app@app-prj.iam.gserviceaccount.com": "tagValues/281485"}
# 3. Bind the secure tags to running VMs
gcloud beta compute firewall-rules migrate --source-network=prod-vpc \
  --bind-tags-to-instances --tag-mapping-file=tag-map.json
# 4. Create the global network firewall policy from the rules
gcloud beta compute firewall-rules migrate --source-network=prod-vpc \
  --target-firewall-policy=prod-fwp --tag-mapping-file=tag-map.json
```

Then review and activate:

1. Review priorities, directions, actions, logging, targets and sources in the new policy.
2. Bind tags manually where the tool can't: **instance templates** (managed instance groups) and **GKE nodes**.
3. Associate the policy with the network and set `BEFORE_CLASSIC_FIREWALL` so the policy is evaluated first while the old rules still exist.
4. Validate with logging and Connectivity Tests, then disable and delete the old VPC firewall rules.

Roles: Compute Security Admin plus Tag Administrator, Tag User and Tag Viewer. Source service accounts are mapped to secure tags; target service accounts can stay service accounts. Rules created by GKE or Kubernetes load balancers are usually excluded with `--exclusion-patterns-file`; if an excluded rule sits between two migrated priorities the tool stops unless `--force`.

| Requirement | Choice |
| --- | --- |
| Use FQDN objects and IPS on an existing network | Migrate to a global network firewall policy (VPC rules can't use them) |
| Replace network tags with IAM-controlled identities | Tag mapping to secure tags during migration |
| Zero-downtime cutover | Associate the policy, `BEFORE_CLASSIC_FIREWALL`, validate, then remove the old rules |
| VMs created later by a MIG lack the secure tag | Add the tag to the instance template |

> **Exam trap.** Network tags can't be used in firewall policies. Migrating rules that use them without mapping to secure tags (or service accounts) changes their targets and opens or closes traffic unexpectedly.

<!-- section: key-points -->
## Key points

- VPC rules: priority 0 to 65535, deny wins at equal priority; policy rules: unique priorities, `goto_next`, richer sources and destinations.
- Implied deny ingress and allow egress can't be logged; rules are stateful.
- Network tags are free-form and not IAM-controlled; secure tags (`GCE_FIREWALL`) and service accounts are the segmentation identities.
- Create, add rules, then associate; troubleshoot with Connectivity Tests, effective firewalls, logging and Firewall Insights.
- Firewall Rules Logging: per rule, TCP and UDP, names the matching rule.
- Migration tool: export tag mapping, create and bind secure tags, migrate, associate with `BEFORE_CLASSIC_FIREWALL`, validate, delete old rules.
