# Q-dcai-1c — 43 questions, 300-640 DCAI v1.0, domain `fundamentals` (English only)

Date: 2026-12-22. Files: `content/dcai/questions/fundamentals/dcai-1c-*.yaml`.

- 1.5.3: 6, 1.5.4: 6, 1.5.5: 6, 1.5.6: 7, 1.6.1: 6, 1.6.2: 6, 1.6.3: 6 (1.5.3 has one less than asked and 1.5.6 one more).
- Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 11 easy, 21 medium, 11 hard. Exhibits in 15 questions.
- Check: `CERT=dcai npx tsx factory/validate.ts --prefix dcai-1c-` → `43 files, 0 problem(s)`.
- The correct option is strictly the longest in 4 of the 32 `single` questions.
- Figures recomputed by script: GPUs per script and per pool, reclaim (4 + 8 within 16), scale units (256 GPUs → 4 leaves), MIG counts for eight GPUs.

## Sources

- www.cisco.com, one page per message: AI PODs data sheet, Secure AI Factory FAQ, AI POD training design guide (first 100,000 characters), three Nexus Hyperfabric pages, Cloud Control Canvas article, Nexus Dashboard 4.3.1 integrations, MDS 9.x interface buffers, NVMe over FC overview.
- kubernetes.io, slurm.schedmd.com, docs.nvidia.com (GPU Operator, MIG, vGPU, Run:ai, DCGM, Xid, Container Toolkit), Intersight metrics catalog (read with Playwright).
- NIST SP 800-209 and the NVMe/TCP presentation: PDF text read directly. NVMe Overview and GPUDirect Storage Overview: text of the same PDFs, extracted earlier by C-dcai-1.
- WebFetch answers with summaries and short quotes, so the wording of the web pages was not read in full.
- No page used here refused access.

## Doubts

1. **DCGM Exporter with time-slicing: two NVIDIA pages differ.** The GPU Operator page says that metrics are not associated with containers when time-slicing is enabled. The DCGM Exporter page has the option `--kubernetes-virtual-gpus` for "supported sharing strategies". No question on it.
2. `canvas-permission-scope`: the article says that the permissions of the account decide which products and data a user can access. That existing cards stay visible to an Editor without this access is assumed in the stem, not quoted.
3. `canvas-evidence-limits`: the exhibit is an invented summary. The article only says that results include evidence, limitations and next steps.
4. `isolated-site-no-hyperfabric`: the FAQ says that no air-gapped operation is planned. "Nexus Dashboard is on premises" rests on the Hyperfabric data sheet as quoted in R-cisco-21.
5. `hyperfabric-license-tier`: Premier is for the "full stack option only" (AI data sheet) or for "AI fabrics" (general data sheet). The question uses the full-stack option, where both agree.
6. `intersight-pcie-lanes`, `gds-compatibility-mode`, `idle-inference-memory`: invented values. The table layout is not an Intersight screen. The factor of two follows from the number of lanes.
7. `rwx-checkpoint-volume` uses the access mode table of the in-tree volume plugins; a CSI driver can offer other modes. The stem says "Fibre Channel LUN" and the explanation says "Fibre Channel volume plugin".
8. `ai-pod-who-operates`: that the customer's team operates an AI POD is a deduction from the management tools, not a quote.

## Avoided on purpose

General availability of AI Canvas, the workflow and attachment limits of AI Canvas, Hyperfabric switch models, DCGM metric names, gang scheduling as a Kubernetes default, MIG-backed vGPU support by GPU, zoning of FC-NVMe, storage bandwidth per GPU, meaning of a given Xid number, orderable AI POD models.

## Chapter to complete / correct

- `15-containers-orchestration-monitoring`, section on vGPU, row "GPU memory per VM": correct, but it could add that a time-sliced vGPU also has memory isolation (enforced by the IOMMU); only the compute engines are shared in time. Without it, a reader may confuse it with Kubernetes time-slicing, which has none. Source: https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/reference/index.html
- `15-containers-orchestration-monitoring`, sentence "Workload priority" is missing: add that in Run:ai the priority applies only inside a project; between projects, quota and fairness decide. Source: https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works
- `15-containers-orchestration-monitoring`: XID errors are only named. Add one sentence: an Xid message is a driver report in the kernel log, whose cause can be hardware, NVIDIA software or the application. Source: https://docs.nvidia.com/deploy/xid-errors/introduction.html
- `13-network-storage-components`, section `block-file-object`: add the Kubernetes access modes (`ReadWriteOnce`, `ReadOnlyMany`, `ReadWriteMany`) that show the difference between block and file. Source: https://kubernetes.io/docs/concepts/storage/persistent-volumes/
- `16-cisco-ai-solutions`: nothing to correct.
