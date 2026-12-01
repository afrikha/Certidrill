# QZ-gcp-pcne-24-gke-cluster-access — report

Quiz: `content/gcp-pcne/quizzes/24-gke-cluster-access.yaml` (10 questions, 8 single, 2 multi). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): About network isolation in GKE; Configure clusters with Shared VPC; VPC-native clusters (alias-ips); Advertised routes (Cloud Router, fetched for chapter 22). The how-to page `kubernetes-engine/docs/how-to/network-isolation` returned an error.

## Doubts and possible chapter issues

- Flag names (`--enable-private-endpoint`, `--no-enable-ip-access`, `--enable-master-global-access`, `--no-enable-google-cloud-access`, `--enable-authorized-networks-on-private-endpoint`, `--enable-k8s-tokens-via-dns`, `--dns-endpoint`) and the `container.clusters.connect` permission were not on the fetched concept page; the quiz avoids them (Q8 describes control plane global access in words).
- Q8: the concept page says internal access can be limited to the cluster's VPC network or opened to any Google Cloud region / on-premises network, but doesn't state the default; the explanation is phrased "unless access from any region is allowed".
- Network isolation page: "Disable the external endpoint before enabling authorized networks. Otherwise, allowlisted external addresses can still reach the internal endpoint." The chapter's authorized-networks table presents this differently (internal endpoint filtered only with `--enable-authorized-networks-on-private-endpoint`); worth reconciling with the how-to page.
- 100 authorized ranges count external and internal ranges together (page); the chapter's "50 for some clusters created before 1.29" wasn't seen on the page fetched.
- Shared VPC page: `list-usable` empty when the host project's GKE service agent is missing or the GKE API isn't enabled in the host project (Q6) — the chapter lists only enabling the API in both projects as step 1; could add the symptom. The page also says the console grants Host Service Agent User automatically but Compute Network User must be added manually; and a subnet supports up to 30 secondary ranges.
- Chapter says VPC-native "Anti-spoofing: the VPC checks Pod source addresses"; not on the VPC-native page fetched (not used).
- Q7 relies on Cloud Router custom-only advertisement omitting unlisted ranges (Advertised routes page) and on Pod ranges being reachable from on-premises through Cloud Router (VPC-native page).
