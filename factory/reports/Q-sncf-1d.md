# Q-sncf-1d — question report (2026-12-22)

52 questions in `content/sncf/questions/deployment/`: 21 for 1.3.5, 31 for 1.4.1. Types: 37 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 13 easy, 26 medium, 13 hard. `factory/validate.ts --prefix sncf-1d-`: 0 problem(s).

## Sources

Pages read with WebFetch, no refusal. WebFetch returns a summary made by a small model: values come from those summaries, not from the raw pages. The long pages are cut, and the ends of the public cloud cluster, onboarding, migration and VMware pages were not read.

- Device guide 10.x `ha-scale-cluster`; tech note 216745; `ftdv-cluster-public`, `ftdv-cluster-private`.
- Threat Defense Virtual data sheet; Threat Defense Virtual on VMware, version 10.1; Management Center Virtual introduction; admin guide 10.x `system-ha`; compatibility guide.
- Cloud-delivered manager: `cdfmc-overview`, `onboard-ftd-to-cdfmc`, `get-started-migrate-ftd`, `security-analytics-and-logging`.

## Doubts

- **Reference titles**: WebFetch often gave the short chapter title. The full form (guide name in front, product in brackets) follows the search results or the titles already used in the bank. To check: `ha-scale-cluster` and `system-ha` (10.x), and the migration and event pages of the cloud-delivered manager. The two `ftdv-cluster-*` titles and the tech note title are as WebFetch gave them.
- **CLI exhibits**: `two-primary-units`, `suspended-port-channel` and `conn-flag-backup` use output of tech note 216745, taken on version 9.12 with the states PRIMARY and SECONDARY. The output is shortened. The prompt and column spacing may differ from the page. Newer versions may show other state names.
- **`vsphere-mac-changes`**: the guide says that the setting must be Accept and that failover depends on switching the MAC address. The symptom in the stem (no traffic after failover) is deduced from that.
- **`switch-hash-symmetry`**: the guide recommends a symmetric hash (source and destination IP) and advises against the VLAN keyword. Why a source-only or a MAC hash is not symmetric is deduced.
- **`data-interface-rejoin`, `two-node-direct-cable`**: consequences combined from several sentences of the guide.

## Avoided

- Split brain with a data node that has a better priority than both control nodes: the guide only says that the node with the highest priority keeps the role. In `split-brain-merge`, the winner also has the best priority of all nodes.
- What happens to a packet that reaches a non-owner node. The forwarder role appears only in explanations and distractors; `switch-hash-symmetry` speaks of packets that nodes send to each other, which both versions of the guide support for the design rule.
- Length of the migration evaluation period (14 or 15 days on the same page); provisioning time of the cloud-delivered manager (15 to 30 minutes in the chapter, "a few minutes" on the page read).
- Control link MTU defaults per public cloud (the Azure figures in the summary do not follow the 154-byte rule).
- High availability of the Management Center Virtual by hypervisor; cloud-delivered manager with version 7.0.x devices.

## Chapter to complete

- 15: the workflow to create a cluster (register the devices as standalone, add the cluster, configure the interfaces, deploy), used by `create-cluster-order`.
- 15: a cluster data port channel goes to one switch port channel, and the `(s)` flag in `show port-channel summary`, used by `suspended-port-channel`.
- 16: vSphere standard switch settings (promiscuous mode, MAC address changes, forged transmits: Accept) and no support for VMware HA, used by `vsphere-mac-changes`.
- 16: the steps of a migration (onboard the Management Center, migration job, evaluation period with possible revert, commit), used by `migration-order`.
