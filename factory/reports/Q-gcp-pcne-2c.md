# Q-gcp-pcne-2c — report

40 standalone questions in `content/gcp-pcne/questions/vpc/`, prefix `gcppcne-2c-`, 4 per objective (2.4.2–2.4.11). Single 34, multi 6 (5 options, choose 2, "Choose two.", no scoring NOTE because `multi: all_or_nothing`). Difficulty 8 / 20 / 12 (easy / medium / hard). English only. `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-2c-` and `npm run content:validate -- --cert gcp-pcne --prefix gcppcne-2c-` both return 0 problem(s).

Before writing, I checked the existing gcp-pcne questions (`design/`, prefixes 1a–1c; nothing in `vpc/` yet). The GKE decisions they already test were avoided: private nodes with Cloud NAT, static egress, a public node pool, internal endpoint with global access, authorized networks for one CIDR, DNS endpoint for multicloud or VPC-SC, Shared VPC secondary ranges created by the host admin, PGA on a shared subnet, Pod/Service range sizing, and the GKE-managed Services range. Where a question touches a neighbouring topic, it tests a different decision. Example: `addl-pods-shared-vpc` covers the GKE-managed node pool range that fails in Shared VPC, which is not the case of initial cluster ranges.

## Pages fetched (2026-12-01) and used as references

Configure clusters with Shared VPC; Customize your network isolation in GKE; About network isolation in GKE (authorized-networks URL redirects there); GKE Dataplane V2; IP masquerade agent; Control communication between Pods and Services using network policies; Adding Pod IPv4 address ranges; Use Cloud DNS for GKE; Set up NodeLocal DNSCache; VPC-native clusters.

## Doubts and points not verified by a fetch

- **Reference title (how-to/latest/network-isolation):** the fetch gave the H1 "Customize your network isolation in GKE". I added the usual " | GKE networking | Google Cloud Documentation" suffix by analogy with the other pages. Please check.
- **`authorized-networks-replace-list`:** the fetched pages don't confirm that `--master-authorized-networks` replaces the whole list on update. The question relies on the gcloud behavior and on course chapter 24.
- **`dpv2-policy-logging-config`:** the Dataplane V2 page confirms built-in logging through a "logging CRD". The question doesn't name the resource kind (`NetworkLogging`), because I didn't fetch the network policy logging page.
- **`dpv2-existing-calico-logging`:** the concept page says existing clusters "can't be upgraded" to Dataplane V2. Course chapter 25 says in-place migration is Preview. Options and explanations are worded "not available as a generally available operation", which holds under both readings.
- **`block-google-cloud-ips`:** the stem states as an observed fact that Google Cloud external IPs reach the external endpoint despite authorized networks. The fetched page confirms that this access is a separate setting and that `--no-enable-google-cloud-access` blocks it, but not that it's on by default.
- **`authorized-networks-expanded-subnet`:** the concept page says both that cluster ranges are always allowed and that authorized networks must be updated after a subnet expansion. The question follows the explicit instruction.
- **`ranges-docker-bridge-overlap`:** the 172.17.0.0/16 restriction comes from the Shared VPC page, so the stem is set in a Shared VPC. The VPC-native page doesn't mention it.
- **`dns-stub-domain-kube-dns`:** the `stubDomains` key of the kube-dns ConfigMap wasn't fetched (the kube-dns page wasn't read). The Cloud DNS page confirms that the kube-dns ConfigMap holds stub domains.
- **`netpol-health-checks`:** the health check ranges 35.191.0.0/16 and 130.211.0.0/22 are well established but weren't fetched. The network policy page only says to allow "Application Load Balancer health check IP ranges".
- **Source discrepancy, not used:** the Shared VPC page says a subnet can have up to 30 secondary ranges, while the multi-Pod CIDR page says 170. No question depends on this limit. The course owner may want to check it.
- **Multi-Pod CIDR:** the fetched page says existing node pools don't use newly added cluster-level ranges. Questions `addl-pods-autopilot` and `addl-pods-manual-updates` are consistent with that.
