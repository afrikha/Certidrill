A benchmark answers a question that no design document can: does this cluster deliver what was sized? It also gives the baseline that every later incident is compared with. Objective 4.1.1 asks you to **implement** benchmarks, so you must know which tool tests which layer, how to run it so that the figure means something, how to read its output with the right units, and what a poor result accuses. The rule of this chapter is simple: test from the bottom up, one layer at a time, and finish with the whole job.

<!-- section: benchmark-layers | objectives: 4.1.1 -->
## One tool per layer

Each benchmark includes some components and leaves others out. That is what makes it useful for isolation.

| Layer | Tool | Result | Leaves out |
| --- | --- | --- | --- |
| RDMA path between two NICs | `ib_write_bw`, `ib_write_lat` (perftest) | Gb/s, latency | Collectives, storage, most of the fabric |
| Collective operations between GPUs | NCCL tests, such as `all_reduce_perf` | Bus bandwidth in GB/s | Storage, model computation |
| Storage to GPU | `gdsio` (GPUDirect Storage) | GiB/s, latency | The GPU-to-GPU fabric |
| Storage to host | `fio` | MiB/s, IOPS, latency | GPUs |
| Storage under an AI load | MLPerf Storage | Throughput that keeps simulated accelerators busy | Real GPUs |
| Complete training job | MLPerf Training | Minutes to reach a quality target | Nothing: it can't tell you which layer is slow |

The order matters. If `ib_write_bw` between two servers is already low, an NCCL result only repeats the same bad news with more variables. If every lower test is good and the job is still slow, look at the application, the data pipeline or the CPU.

Rules that make a result usable:

- **Isolate.** Run on idle nodes. Another tenant's traffic or job turns the result into noise.
- **Change one thing at a time**: load-balancing mode, MTU, thresholds or firmware, never two together.
- **Repeat and discard outliers.** The method of MLPerf Training is to run a benchmark several times, discard the lowest and the highest result, and average the others. Even then, results vary by roughly 2.5 % (imaging) to 5 %, so a smaller difference proves little.
- **Record the context**: releases, drivers, NIC firmware, QoS policy, node list, command line.
- **Keep the baseline** taken at acceptance, and run the same command after each change.

> **Exam trap.** MLPerf is not the tool to find a bad cable or a wrong QoS policy. It measures the whole job, so it proves that something is slow without saying what. Use `ib_write_bw` for a network path, `gdsio` for the storage path.

<!-- section: network-benchmark | objectives: 4.1.1 -->
## Testing the RDMA path with ib_write_bw

`ib_write_bw` performs RDMA writes between two hosts. Start the server side, then the client with the address of the server:

```bash
# Server
ib_write_bw -d mlx5_0 -a -F --report_gbits -q 1

# Client, 10.10.1.11 is the server
ib_write_bw -d mlx5_0 -a -F --report_gbits -q 1 10.10.1.11
```

- `-d` selects the RDMA device, so you choose which **rail** you test. Repeat for each NIC of the server.
- `-a` sweeps the message sizes, from 2 bytes to 8 MiB.
- `--report_gbits` reports in gigabits per second. Without it, don't assume the unit: read the header.
- `--use_cuda=0` places the buffers in the memory of GPU 0, so the test covers **GPUDirect RDMA**. Without it, the test uses host memory. `--use_cuda_dmabuf` selects the DMA-BUF method. Both depend on how the tool was built.

```text
#bytes     #iterations    BW peak[Gb/sec]    BW average[Gb/sec]   MsgRate[Mpps]
1024       5000             59.65              58.81              7.178529
4096       5000             92.13              92.06              2.809574
65536      5000             92.39              92.38              0.176196
1048576    5000             92.40              92.40              0.011015
```

This extract of an NVIDIA example shows the normal shape. Small messages are limited by the message rate, large messages by the link. The bandwidth reaches a **plateau** a little below the link speed, because headers use part of the wire. On a 400 Gb/s interface, Cisco documents an average of **391 Gb/s**, that is 97.75 % of line rate, for messages above 64 KB, and describes it as full utilization of the link.

How to read a poor result:

| Observation | Suspect |
| --- | --- |
| Low at every size, on one NIC only | That cable, transceiver, port or PCIe slot |
| Low only for small messages | Nothing: expected |
| Good inside a leaf, poor across the spine | Uplinks, load balancing, QoS on the leaf-spine links |
| Good with host memory, poor with `--use_cuda` | GPUDirect RDMA, the driver, or a GPU and NIC far apart in the PCIe topology |
| Good alone, poor when several pairs run | Congestion: check ECN marks, PFC pauses and drops |

Test both cases that the design creates: two servers on the **same leaf** (same rail) and two servers on **different leaves**. A rail-optimized design can hide a problem on the spine for a long time, because most traffic never goes there. Use `ib_write_lat` in the same way for latency.

> **Exam trap.** 391 Gb/s on a 400 Gb/s link is a good result, not a loss of 9 Gb/s to investigate. Also watch the units: 400 Gb/s is 50 GB/s.

<!-- section: collective-benchmark | objectives: 4.1.1 -->
## Testing collectives with the NCCL tests

Training doesn't use one pair of NICs, it uses all of them at the same time. The NCCL tests run the real collective operations: AllReduce, AllGather, ReduceScatter, AlltoAll, Broadcast. Each has its own program, and all accept the same arguments.

```bash
mpirun -np 4 -map-by slot all_reduce_perf_mpi -b 8 -e 16G -f 2 -g 8
```

Four processes with eight GPUs each make **32 ranks**. Sizes run from 8 bytes (`-b`) to 16 GiB (`-e`), multiplied by 2 at each step (`-f`). An extract of NVIDIA's published result for this command:

```text
#       size         count      type   redop    root     time   algbw   busbw #wrong
#        (B)    (elements)                               (us)  (GB/s)  (GB/s)
  4294967296    1073741824     float     sum      -1    28187  152.37  295.22      0
  8589934592    2147483648     float     sum      -1    56366  152.39  295.26      0
# Out of bounds values : 0 OK
# Avg bus bandwidth    : 94.9049
```

- **algbw** (algorithm bandwidth) = size / time. Here 4,294,967,296 bytes in 28,187 µs give 152.37 GB/s.
- **busbw** (bus bandwidth) corrects that value for the amount of data the operation really moves, so that it can be compared with the hardware. For AllReduce with n ranks, the factor is 2 × (n − 1) / n. With 32 ranks, it is 1.9375, and 152.37 × 1.9375 = 295.22 GB/s.
- **#wrong** must be 0. Anything else is a data integrity problem, more serious than a slow run.

**Which number to quote.** The "Avg bus bandwidth" line averages every size, including the tiny ones. In this run it says 94.9 while large messages reach about 295. Compare the **plateau at large sizes**, and use the average only against an identical command.

**Which collective to run.** AllReduce is the usual acceptance test for training. **AlltoAll** loads the leaf-spine links much more, so it is the one that shows the effect of load balancing. Cisco publishes these results for a non-blocking fabric:

| Load balancing | AlltoAll bus bandwidth | Gain over ECMP |
| --- | --- | --- |
| ECMP | 36.66 GB/s | Reference |
| Dynamic, flowlet | 43.48 GB/s | 18.6 % |
| Dynamic, per packet | 50.39 GB/s | 37.5 % |

The gain exists only where flows compete for uplinks. In a **rail-optimized** design, most traffic between GPUs stays on the leaf switches, and Cisco considers the default ECMP sufficient there.

Run the test on one node first, then on two nodes, then on all. A single-node test stays on NVLink, so it validates the server and **says nothing about the Ethernet fabric**. When the result falls as you add a specific node, you have found the straggler: remove it and run again to confirm.

> **Exam tip.** One node good, two nodes bad: the problem is in the scale-out network or in GPUDirect RDMA, not in NVLink. If `ib_write_bw` is good on every rail, check the job environment too: `NCCL_IB_DISABLE=1` makes NCCL use IP sockets instead of RDMA.

<!-- section: storage-benchmark | objectives: 4.1.1 -->
## Testing storage with gdsio and fio

`gdsio` measures the path between a file system and GPU memory, and its strength is the transfer type `-x`:

| `-x` | Path |
| --- | --- |
| 0 | Storage to GPU, with GPUDirect Storage |
| 1 | Storage to CPU memory only |
| 2 | Storage to CPU, then to GPU |

```bash
# Read (-I 0) with GPUDirect Storage, GPU 2, 8 threads, 1 GiB files, 1 MiB I/O, 300 seconds
gdsio -D /mnt/train/gds -d 2 -w 8 -s 1G -i 1M -x 0 -I 0 -T 300

# Same load through the CPU, for comparison
gdsio -D /mnt/train/gds -d 2 -w 8 -s 1G -i 1M -x 2 -I 0 -T 300
```

`-I 1` writes, 2 and 3 are random read and random write. With `-D`, run a **write test first**: it creates the files that the read test needs. Run the pair with **only `-x` changed**. If `-x 0` isn't faster with large I/O, GPUDirect Storage isn't bringing its benefit: check the driver, the file system support and the topology. Read the unit: `gdsio` prints **GiB/s**. A result of 6.32 GiB/s is about 6.79 GB/s, or 54.3 Gb/s on the wire before headers.

`fio` tests storage without a GPU. It suits local NVMe drives, or a storage array before the GPU software is installed:

```bash
fio --name=seqread --directory=/mnt/train --rw=read --bs=1M --size=20G \
    --numjobs=8 --iodepth=32 --ioengine=libaio --direct=1 \
    --runtime=120 --time_based --group_reporting
```

- `--direct=1` bypasses the page cache. The default is buffered I/O. `fio` invalidates the cached pages of its files before it starts, but files smaller than the memory that are read again in a loop (`--time_based`) then come from the page cache, and the result can exceed the speed of the network interface.
- `--iodepth` has **no effect beyond 1 with synchronous engines**, and the default engine on Linux, `psync`, is synchronous. Name an asynchronous engine such as `libaio`.
- Defaults are small: 4 KiB blocks, depth 1, one job. A bare `fio --rw=read` doesn't represent a training load.

Match the pattern to the workload:

| Phase to validate | Pattern |
| --- | --- |
| Loading large samples | Sequential read, 1 MiB blocks, several jobs |
| Many small images or files | Random read, small blocks, judge IOPS and latency |
| Checkpoint | Sequential **write**, large blocks, from all the nodes at the same time |

The last point is often forgotten. Storage that reads fast can write much more slowly, and a synchronous checkpoint stops every GPU. One client doesn't prove the array either: increase the number of clients until the total stops growing.

**MLPerf Storage** goes further without needing GPUs. It simulates accelerators and accepts a training result only if they stay busy: at least 90 % accelerator utilization for 3D U-Net, 85 % for RetinaNet. It also has checkpoint workloads for several model sizes. Its rules keep the client memory from hiding the storage: the dataset must be at least **five times** the total memory of the clients, and a checkpoint test must write more than three times the memory of each client, unless the caches are dropped before reading.

<!-- section: job-benchmark | objectives: 4.1.1 -->
## Testing the whole job

**MLPerf Training** measures the wall-clock time needed to train a model to a **target quality**. Time to quality is a better measure than samples per second, because a configuration can process more samples and still converge more slowly.

- **Closed** division: same model as the reference, for a fair comparison of systems. **Open** division: a different model or method is allowed.
- Availability: Available, Preview, or Research, Development or Internal (RDI).
- Compare results of the **same benchmark, division, version and scale** only. The suite changes with each round.

Use **MLPerf Inference** for serving. A load generator sends the requests in the pattern of a **scenario**, such as Offline or Server, and each scenario has its own metric, so compare results of the same scenario only. A cluster with excellent training results isn't automatically good at serving.

On your own workload, measure **scaling efficiency**: the throughput obtained divided by the throughput expected from perfect scaling. If one node processes 1,000 samples per second and eight nodes process 7,040, the efficiency is 7,040 / 8,000 = **88 %**. A drop when you add nodes points to communication. A low figure on a single node points to the GPU, the CPU or the data pipeline.

<!-- section: read-results | objectives: 4.1.1 -->
## From results to a conclusion

| `ib_write_bw` | NCCL, several nodes | `gdsio` | Job | Conclusion |
| --- | --- | --- | --- | --- |
| Good | Good | Poor | Slow | Storage path |
| Poor on one rail | Poor | Good | Slow | One link, NIC or port |
| Good for each pair | Poor | Good | Slow | Congestion, load balancing, or one slow node |
| Good | Good | Good | Slow | Application, data preparation, CPU |
| Good | Good | Good | Good, then slower after weeks | Compare with the baseline, then with monitoring data |

While a benchmark runs, watch the switches. A good NCCL figure obtained with a constantly growing number of PFC pauses isn't a good result: the fabric is close to its limit, and the ECN thresholds probably act too late. A lossless class must show **no drops** during the test. For the switch side, start from `show queuing interface` and `show interface priority-flow-control`.

> **Exam trap.** A higher average is not proof of a better configuration if the test changed too. Message sizes, number of GPUs and transfer type must be the same before and after.

<!-- section: key-points -->
## Key points

- Bottom up: `ib_write_bw` (one RDMA path), NCCL tests (collectives), `gdsio` and `fio` (storage), MLPerf (whole job).
- `ib_write_bw`: plateau at large messages, about 391 Gb/s on a 400 Gb/s link; test each rail, same leaf and across the spine; `--use_cuda` adds GPUDirect RDMA.
- NCCL: algbw = size / time; busbw applies the factor of the collective, 2 × (n − 1) / n for AllReduce; compare large sizes, not the average line; `#wrong` must be 0.
- One node tests NVLink; two or more nodes test the fabric. AlltoAll shows load-balancing differences.
- `gdsio -x 0` is GPUDirect Storage, `-x 2` goes through the CPU; it reports GiB/s.
- `fio`: `--direct=1`, an asynchronous engine for `--iodepth`, a pattern that matches the workload, including checkpoint writes.
- MLPerf Training: time to a target quality; compare the same division, version and scale.
- Idle nodes, one change at a time, several runs, and a stored baseline.

Sources: [Cisco Nexus 9000 Series Switches for AI Clusters](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html); NVIDIA: [Networking troubleshooting (NCCL)](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/networking_troubleshooting.html), [GPUDirect RDMA and GPUDirect Storage](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html), [Cluster level NCCL test](https://docs.nvidia.com/dgx-basepod/deployment-guide-dgx-basepod/latest/mn-nccl.html), [Benchmarking GPUDirect Storage](https://docs.nvidia.com/gpudirect-storage/configuration-guide/benchmarking-gpudirect-storage.html); [fio documentation](https://fio.readthedocs.io/en/latest/fio_doc.html); MLCommons: [MLPerf Training](https://mlcommons.org/benchmarks/training/), [MLPerf Storage](https://mlcommons.org/benchmarks/storage/), [MLPerf Inference: Datacenter](https://mlcommons.org/benchmarks/inference-datacenter/).
