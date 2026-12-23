Chapter 12 explains when a hybrid model fits. This chapter covers objective 2.5.1, the next question: is a given hybrid design workable? Three points decide it. The connection must be private enough, encrypted where required and fast enough. The data must be in the right place, in the right version, and allowed to be there. The workload must be able to run on the other side without being rebuilt. Each section turns a requirement into a choice, with the arithmetic that exam scenarios expect.

<!-- section: split-by-stage | objectives: 2.5.1 -->
## What can cross the boundary, and what cannot

NIST describes the hybrid cloud as distinct infrastructures "bound together by standardized or proprietary technology that enables data and application portability (e.g., cloud bursting for load balancing between clouds)" ([SP 800-145](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf)). The useful question is therefore **where to cut** the workload:

| Pattern | What crosses the link | Verdict |
| --- | --- | --- |
| Train in the cloud, infer on-premises | Dataset out once, model weights back | Good cut: large but one-time transfers |
| Train on-premises, infer in the cloud | Model weights out at each release | Good cut: users close to the cloud region, sensitive training data stays |
| Whole jobs burst to the cloud when the local queue is long | Dataset before the job, checkpoints and results after | Good cut if the data is already there |
| RAG with the documents on-premises and the model in the cloud | The question and the retrieved passages at each request | Possible: check the data class of the passages, and add the link latency to each answer |
| **One** synchronous training job stretched over both sites | Gradients at every step | Bad cut |

The last line is the classic wrong answer. Synchronous training waits for its slowest path. A spine-leaf fabric answers in a few microseconds, a cloud region in milliseconds or tens of milliseconds, over a link far slower than the sum of the GPU ports. The lossless behavior stops at the fabric edge too: Priority Flow Control works link by link (chapter 31), so it cannot protect RoCEv2 across a provider network.

> **Exam trap.** Bursting means sending **another complete job** to the cloud, not adding cloud GPUs to a running synchronous job. Keep every GPU of one job on the same backend fabric.

<!-- section: secure-connectivity | objectives: 2.5.1 -->
## Secure connectivity

**Private does not mean encrypted.** AWS states that Direct Connect "does not encrypt your traffic that is in transit by default" ([documentation](https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html)), and Microsoft says the same of [ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption). Compare the options on four points:

| Option | Path | Encrypted | Performance | Fits |
| --- | --- | --- | --- | --- |
| IPsec site-to-site VPN | Internet | Yes, between the two gateways | Variable latency, limited by the gateways and by the provider's limit per tunnel | Fast start, modest volumes, backup path |
| Dedicated circuit | Private, through a provider location | **No, by default** | Stable latency, high fixed rate | Large and regular transfers |
| Circuit with MACsec | Same | Only the link between your router and the provider's router | Line rate, in hardware | High rates and encryption of the physical link |
| Circuit with IPsec on top | Same | Yes, from your gateway to the virtual network | Limited by the IPsec gateways | A rule that demands end-to-end encryption |

- MACsec works at Layer 2 on one link and needs a port type that supports it. On Azure it is available only on ExpressRoute Direct ports, not on a circuit bought through a provider. On AWS it is [not supported on hosted connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html): use IPsec or TLS there.
- Check what happens when MACsec fails. On AWS, `should_encrypt`, the default mode of new MACsec connections, falls back to clear text, and `must_encrypt` stops the traffic.
- MACsec and IPsec can be combined, because they protect different segments.
- IPsec adds headers. Lower the MTU or the TCP segment size of the tunnel path, or the packets are fragmented.
- Application encryption (TLS to the object store) protects the data even if the network does not. Rules often ask for both.

Cisco Catalyst SD-WAN automates the cloud side: with [Cloud OnRamp for Multicloud](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/cloudonramp/ios-xe-17/cloud-onramp-book-xe/cloud-onramp-multi-cloud-aws.html), a workflow of SD-WAN Manager creates the AWS transit gateway and a pair of virtual routers (Catalyst 8000V) in a transit VPC, then maps the SD-WAN VPNs to the VPCs by tag. This keeps the **segmentation** of the data center, so that the AI training segment reaches only the VPCs of the AI project.

Complete the evaluation with these points:

1. **Redundancy.** One circuit is a single point of failure. Use two circuits in different locations, or a VPN as a backup, and check that the backup rate is enough for the essential flows.
2. **Identity.** Use short-lived credentials from one identity source on both sides, not keys copied into containers.
3. **Direction of the connections.** A cloud-managed service should not need an inbound port. For example, in the hybrid deployment of [Cisco AI Defense on AI PODs](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/AI_defense_on_Cisco_AI_PODs_reference_architecture.html), the control plane is a cloud service, the data plane runs on the AI POD, and only the data plane opens the connection, encrypted with TLS. An air-gapped site excludes this model.

> **Exam trap.** "The traffic does not cross the internet" does not satisfy "the traffic must be encrypted in transit". Add MACsec for the link, or IPsec or TLS for the whole path.

<!-- section: bandwidth-and-time | objectives: 2.5.1 -->
## Is the link large enough?

Compute the transfer time before anything else. Capacities are in bytes, rates in bits:

```text
time = size in bytes x 8 / (rate x usable share)

200 TB over 10 Gbps, 70 % usable:   200e12 x 8 / 7e9  = 228,571 s = 63.5 hours
200 TB over 100 Gbps, 70 % usable:  200e12 x 8 / 70e9 =  22,857 s =  6.3 hours
4 TB of daily changes over 10 Gbps: 4e12 x 8 / 7e9    =   4,571 s = 76 minutes
```

If a burst must start within a day, a 200 TB dataset cannot be sent on demand over 10 Gbps. **Seed** the copy in advance and send only the changes, or buy a faster link.

**Latency also limits a single transfer.** A TCP connection cannot have more data in flight than its window. The bandwidth-delay product gives the window it needs:

```text
10 Gbps x 40 ms round trip = 400 Mbit = 50 MB in flight
With a 4 MB window: 4 MB x 8 / 40 ms = 800 Mbps, whatever the link speed
```

The remedy is parallel streams or larger windows, not a faster circuit. A copy that stays at the same rate after an upgrade from 10 to 100 Gbps is the typical symptom.

<!-- section: data-synchronization | objectives: 2.5.1 -->
## Data synchronization

| Method | How it behaves | Use it for |
| --- | --- | --- |
| Full copy | Sends everything | First seeding, small sets such as a model release |
| Scheduled replication of snapshots | Sends changed blocks at each interval, and the copy is a consistent point in time | Datasets on file or block storage, disaster recovery |
| Object replication | Asynchronous, object by object | Copies between buckets and regions |
| Remote cache | Fetches data on first read, keeps the active part | Bursts that read a small part of a large set |

Two documented examples show what to check:

- In the [FlexPod hybrid cloud design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_cvo_ico_ntap.html), NetApp SnapMirror replicates blocks from on-premises storage to the cloud, incrementally, compressed and deduplicated, over a site-to-site VPN or a Direct Connect circuit. The schedule sets the recovery point.
- [Amazon S3 live replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html) copies objects automatically and asynchronously, but only those written **after** the rule is created. Existing objects need Batch Replication. S3 Replication Time Control adds a 15-minute target for new objects, with metrics and events for those that miss it.

**The recovery point objective (RPO) must include the transfer time.** Example: a 1.5 TB checkpoint is replicated every hour over 10 Gbps at 70 %.

```text
Transfer:              1.5e12 x 8 / 7e9 = 1,714 s = 29 minutes
Worst case data loss:  60 + 29          = 89 minutes
```

If the site fails just before a transfer ends, the last complete copy is the previous one, already 89 minutes old. A 60-minute RPO is not met. If the transfer takes longer than the interval, the copies fall further behind each time.

Rules that avoid most failures:

- **One source of truth.** One side writes, the other holds a read-only copy. Two writers need conflict handling.
- **Version the dataset, the model and the vector index together.** A new embedding model makes the old index unusable, so synchronize them as one release.
- **Verify the copy** with checksums before you start a job that costs thousands of GPU hours.
- **Classify before you copy.** Replication, caches, checkpoints, embeddings and logs all create copies. A residency rule applies to each of them, and encryption does not remove it.

> **Exam trap.** Replication is not a backup. A copy that follows every change also receives a corrupted file or a deletion. S3 is a partial exception: it [does not replicate](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html) the deletion of an object version, but a new, corrupted version is copied like any other. Keep snapshots or versions with their own retention.

<!-- section: workload-mobility | objectives: 2.5.1 -->
## Workload mobility

A training or inference job moves if everything around it is portable:

| Layer | Portable choice | What blocks the move |
| --- | --- | --- |
| Packaging | Container image in a registry both sites can reach, with a pinned version | Software installed by hand on the servers |
| Orchestration | Kubernetes on both sides, with the same manifests | Scripts tied to one scheduler or one cloud API |
| GPU | Same vendor, enough GPU memory, compatible driver | An image built for another GPU software stack |
| CPU | Same architecture, or a [multi-architecture image](https://kubernetes.io/docs/concepts/containers/images/) under one name | An amd64 image on arm64 nodes: the container stops with `exec format error` |
| Data access | Same protocol and paths (S3 or NFS), address supplied by a [ConfigMap](https://kubernetes.io/docs/concepts/configuration/configmap/) of each cluster | A local path written in the code |
| State | Checkpoints in shared storage | State kept only in GPU or local memory |

Kubernetes makes the request portable, not the hardware. According to its [GPU documentation](https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/), the administrator installs the vendor's driver and device plugin on the nodes. The cluster then exposes a resource such as `nvidia.com/gpu`, and node labels direct a Pod to a type of GPU:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: finetune-burst
spec:
  restartPolicy: OnFailure
  nodeSelector:
    accelerator: gpu-96gb
  containers:
    - name: trainer
      image: registry.example.com/ai/finetune:1.4
      env:
        - name: DATASET_URI
          value: s3://datasets-replica/v12
      resources:
        limits:
          nvidia.com/gpu: 1
```

The same manifest works on both sites if each cluster carries the label `accelerator: gpu-96gb` and holds the replica `v12`. If no node in the cloud cluster has the label, the Pod stays `Pending`: the image is portable, the placement rule was not prepared.

**Moving a running training job** means stopping it: write a checkpoint, copy it, start the containers on the other side and load it. The interruption is the checkpoint time, plus the transfer, plus the work done since the checkpoint if the stop was not planned. Inference moves more easily: start replicas on the other side, wait until their [readiness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/) succeed, then shift the user traffic.

> **Exam tip.** When the image runs on-premises and fails in the cloud, look at what the container does not include: GPU driver and device plugin, node labels, data path, credentials.

<!-- section: evaluate | objectives: 2.5.1 -->
## Evaluating a hybrid proposal

Apply the constraints in this order. The first one that fails ends the evaluation:

1. **Is the data allowed to leave**, including copies, embeddings and logs?
2. **Does the cut avoid step-by-step traffic** over the WAN?
3. **Does the transfer fit** in the time available, at the real usable rate?
4. **Is the path encrypted and redundant** as the rules require?
5. **Can the workload run there**: GPU type, driver, labels, storage protocol?
6. **What does it cost**, including the data leaving the cloud? Results are smaller than datasets, so prefer designs where little comes back.

| Requirement | Answer |
| --- | --- |
| Encrypted end to end, stable latency, large regular transfers | Dedicated circuit with IPsec |
| Encryption of a 100 Gbps physical link without loss of rate | MACsec on a port that supports it |
| Connection in a few days, small volumes | IPsec VPN over the internet |
| Patient records must stay on site, more GPUs needed for a public dataset | Burst only the jobs on public data |
| Burst must start in one hour with a 200 TB dataset | Replica seeded in advance, incremental updates |
| RPO of 15 minutes for checkpoints | Interval **plus** transfer time below 15 minutes |
| Nightly retraining in the cloud, answers in the factory | Model weights replicated to the site, local inference |

<!-- section: key-points -->
## Key points

- Cut a hybrid workload where little and infrequent data crosses: datasets, weights, checkpoints. Never stretch one synchronous job over a WAN.
- A dedicated circuit is private but not encrypted by default. MACsec protects the link, IPsec the path between gateways.
- Compute the transfer time with bits, bytes and a usable share. High latency needs a large window or parallel streams.
- Replication is asynchronous: worst-case loss is the interval plus the transfer time. It is not a backup.
- Residency rules cover replicas, embeddings, checkpoints and logs. Encryption does not replace them.
- Containers and Kubernetes make jobs portable, but drivers, device plugins, labels, storage access and GPU memory must match on the other side.
